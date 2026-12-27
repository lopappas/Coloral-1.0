(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="176",as={ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,Ru=1,Hd=2,lf=1,zd=2,Ii=3,zi=0,Dn=1,$n=2,ar=0,cs=1,Cu=2,Pu=3,Lu=4,Vd=5,br=100,Gd=101,Wd=102,Xd=103,qd=104,jd=200,Yd=201,Kd=202,$d=203,Dc=204,Ic=205,Zd=206,Jd=207,Qd=208,ep=209,tp=210,np=211,ip=212,rp=213,sp=214,Nc=0,Uc=1,Fc=2,fs=3,Oc=4,Bc=5,kc=6,Hc=7,uf=0,op=1,ap=2,cr=0,cp=1,lp=2,up=3,hp=4,fp=5,dp=6,pp=7,Du="attached",mp="detached",hf=300,ds=301,ps=302,zc=303,Vc=304,Sa=306,ms=1e3,rr=1001,ha=1002,Tn=1003,ff=1004,Ys=1005,On=1006,Qo=1007,Fi=1008,di=1009,df=1010,pf=1011,to=1012,kl=1013,Lr=1014,Qn=1015,uo=1016,Hl=1017,zl=1018,no=1020,mf=35902,gf=1021,_f=1022,Wn=1023,io=1026,ro=1027,Vl=1028,Gl=1029,xf=1030,Wl=1031,Xl=1033,ea=33776,ta=33777,na=33778,ia=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,jc=36196,Yc=37492,Kc=37496,$c=37808,Zc=37809,Jc=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,rl=37816,sl=37817,ol=37818,al=37819,cl=37820,ll=37821,ra=36492,ul=36494,hl=36495,vf=36283,fl=36284,dl=36285,pl=36286,so=2300,oo=2301,Va=2302,Iu=2400,Nu=2401,Uu=2402,gp=2500,_p=0,yf=1,ml=2,xp=3200,vp=3201,Mf=0,yp=1,ir="",cn="srgb",An="srgb-linear",fa="linear",kt="srgb",Gr=7680,Fu=519,Mp=512,Sp=513,Ep=514,Sf=515,Tp=516,bp=517,Ap=518,wp=519,gl=35044,Ou="300 es",Oi=2e3,da=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const $s=Math.PI/180,gs=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function ql(i,e){return(i%e+e)%e}function Rp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Cp(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function Pp(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function Lp(i,e=1){return e-Math.abs(ql(i,e*2)-e)}function Dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Np(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Up(i,e){return i+Math.random()*(e-i)}function Fp(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bp(i){return i*$s}function kp(i){return i*gs}function Hp(i){return(i&i-1)===0&&i!==0}function zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gp(i,e,t,n,r){const s=Math.cos,a=Math.sin,c=s(t/2),u=a(t/2),h=s((e+n)/2),p=a((e+n)/2),m=s((e-n)/2),_=a((e-n)/2),v=s((n-e)/2),E=a((n-e)/2);switch(r){case"XYX":i.set(c*p,u*m,u*_,c*h);break;case"YZY":i.set(u*_,c*p,u*m,c*h);break;case"ZXZ":i.set(u*m,u*_,c*p,c*h);break;case"XZX":i.set(c*p,u*E,u*v,c*h);break;case"YXY":i.set(u*v,c*p,u*E,c*h);break;case"ZYZ":i.set(u*E,u*v,c*p,c*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cr={DEG2RAD:$s,RAD2DEG:gs,generateUUID:ei,clamp:pt,euclideanModulo:ql,mapLinear:Rp,inverseLerp:Cp,lerp:Zs,damp:Pp,pingpong:Lp,smoothstep:Dp,smootherstep:Ip,randInt:Np,randFloat:Up,randFloatSpread:Fp,seededRandom:Op,degToRad:Bp,radToDeg:kp,isPowerOfTwo:Hp,ceilPowerOfTwo:zp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Gp,normalize:Ot,denormalize:Zn};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,n,r,s,a,c,u,h){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,c,u,h)}set(e,t,n,r,s,a,c,u,h){const p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],c=n[3],u=n[6],h=n[1],p=n[4],m=n[7],_=n[2],v=n[5],E=n[8],T=r[0],y=r[3],x=r[6],U=r[1],I=r[4],P=r[7],W=r[2],k=r[5],f=r[8];return s[0]=a*T+c*U+u*W,s[3]=a*y+c*I+u*k,s[6]=a*x+c*P+u*f,s[1]=h*T+p*U+m*W,s[4]=h*y+p*I+m*k,s[7]=h*x+p*P+m*f,s[2]=_*T+v*U+E*W,s[5]=_*y+v*I+E*k,s[8]=_*x+v*P+E*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*c*h-n*s*p+n*c*u+r*s*h-r*a*u}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],h=e[7],p=e[8],m=p*a-c*h,_=c*u-p*s,v=h*s-a*u,E=t*m+n*_+r*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=m*T,e[1]=(r*h-p*n)*T,e[2]=(c*n-r*a)*T,e[3]=_*T,e[4]=(p*t-r*u)*T,e[5]=(r*s-c*t)*T,e[6]=v*T,e[7]=(n*u-h*t)*T,e[8]=(a*t-n*s)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,c){const u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*a+h*c)+a+e,-r*h,r*u,-r*(-h*a+u*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new ot;function Ef(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){const i=ao("canvas");return i.style.display="block",i}const ku={};function sa(i){i in ku||(ku[i]=!0,console.warn(i))}function Xp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function qp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Hu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===kt&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ir?fa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:Hu,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Hu,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const Rt=Yp();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wr;class Kp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=ao("canvas")),Wr.width=e.width,Wr.height=e.height;const r=Wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ki(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $p=0;class jl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?s.push(Wa(r[a].image)):s.push(Wa(r[a]))}else s=Wa(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zp=0;class un extends Fr{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,n=rr,r=rr,s=On,a=Fi,c=Wn,u=di,h=un.DEFAULT_ANISOTROPY,p=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ei(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=hf;un.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,n=0,r=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const u=e.elements,h=u[0],p=u[4],m=u[8],_=u[1],v=u[5],E=u[9],T=u[2],y=u[6],x=u[10];if(Math.abs(p-_)<.01&&Math.abs(m-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(p+_)<.1&&Math.abs(m+T)<.1&&Math.abs(E+y)<.1&&Math.abs(h+v+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(h+1)/2,P=(v+1)/2,W=(x+1)/2,k=(p+_)/4,f=(m+T)/4,j=(E+y)/4;return I>P&&I>W?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=k/n,s=f/n):P>W?P<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(P),n=k/r,s=j/r):W<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(W),n=f/s,r=j/s),this.set(n,r,s,t),this}let U=Math.sqrt((y-E)*(y-E)+(m-T)*(m-T)+(_-p)*(_-p));return Math.abs(U)<.001&&(U=1),this.x=(y-E)/U,this.y=(m-T)/U,this.z=(_-p)/U,this.w=Math.acos((h+v+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jp extends Fr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth?n.depth:1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const r={width:e,height:t,depth:this.depth};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},n);const s=new un(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let c=0;c<a;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new jl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dr extends Jp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tf extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qp extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,c){let u=n[r+0],h=n[r+1],p=n[r+2],m=n[r+3];const _=s[a+0],v=s[a+1],E=s[a+2],T=s[a+3];if(c===0){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=m;return}if(c===1){e[t+0]=_,e[t+1]=v,e[t+2]=E,e[t+3]=T;return}if(m!==T||u!==_||h!==v||p!==E){let y=1-c;const x=u*_+h*v+p*E+m*T,U=x>=0?1:-1,I=1-x*x;if(I>Number.EPSILON){const W=Math.sqrt(I),k=Math.atan2(W,x*U);y=Math.sin(y*k)/W,c=Math.sin(c*k)/W}const P=c*U;if(u=u*y+_*P,h=h*y+v*P,p=p*y+E*P,m=m*y+T*P,y===1-c){const W=1/Math.sqrt(u*u+h*h+p*p+m*m);u*=W,h*=W,p*=W,m*=W}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,a){const c=n[r],u=n[r+1],h=n[r+2],p=n[r+3],m=s[a],_=s[a+1],v=s[a+2],E=s[a+3];return e[t]=c*E+p*m+u*v-h*_,e[t+1]=u*E+p*_+h*m-c*v,e[t+2]=h*E+p*v+c*_-u*m,e[t+3]=p*E-c*m-u*_-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,c=Math.cos,u=Math.sin,h=c(n/2),p=c(r/2),m=c(s/2),_=u(n/2),v=u(r/2),E=u(s/2);switch(a){case"XYZ":this._x=_*p*m+h*v*E,this._y=h*v*m-_*p*E,this._z=h*p*E+_*v*m,this._w=h*p*m-_*v*E;break;case"YXZ":this._x=_*p*m+h*v*E,this._y=h*v*m-_*p*E,this._z=h*p*E-_*v*m,this._w=h*p*m+_*v*E;break;case"ZXY":this._x=_*p*m-h*v*E,this._y=h*v*m+_*p*E,this._z=h*p*E+_*v*m,this._w=h*p*m-_*v*E;break;case"ZYX":this._x=_*p*m-h*v*E,this._y=h*v*m+_*p*E,this._z=h*p*E-_*v*m,this._w=h*p*m+_*v*E;break;case"YZX":this._x=_*p*m+h*v*E,this._y=h*v*m+_*p*E,this._z=h*p*E-_*v*m,this._w=h*p*m-_*v*E;break;case"XZY":this._x=_*p*m-h*v*E,this._y=h*v*m-_*p*E,this._z=h*p*E+_*v*m,this._w=h*p*m+_*v*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],c=t[5],u=t[9],h=t[2],p=t[6],m=t[10],_=n+c+m;if(_>0){const v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(p-u)*v,this._y=(s-h)*v,this._z=(a-r)*v}else if(n>c&&n>m){const v=2*Math.sqrt(1+n-c-m);this._w=(p-u)/v,this._x=.25*v,this._y=(r+a)/v,this._z=(s+h)/v}else if(c>m){const v=2*Math.sqrt(1+c-n-m);this._w=(s-h)/v,this._x=(r+a)/v,this._y=.25*v,this._z=(u+p)/v}else{const v=2*Math.sqrt(1+m-n-c);this._w=(a-r)/v,this._x=(s+h)/v,this._y=(u+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,c=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*c+r*h-s*u,this._y=r*p+a*u+s*c-n*h,this._z=s*p+a*h+n*u-r*c,this._w=a*p-n*c-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let c=a*e._w+n*e._x+r*e._y+s*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const u=1-c*c;if(u<=Number.EPSILON){const v=1-t;return this._w=v*a+t*this._w,this._x=v*n+t*this._x,this._y=v*r+t*this._y,this._z=v*s+t*this._z,this.normalize(),this}const h=Math.sqrt(u),p=Math.atan2(h,c),m=Math.sin((1-t)*p)/h,_=Math.sin(t*p)/h;return this._w=a*m+this._w*_,this._x=n*m+this._x*_,this._y=r*m+this._y*_,this._z=s*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,c=e.z,u=e.w,h=2*(a*r-c*n),p=2*(c*t-s*r),m=2*(s*n-a*t);return this.x=t+u*h+a*m-c*p,this.y=n+u*p+c*h-s*m,this.z=r+u*m+s*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,c=t.y,u=t.z;return this.x=r*u-s*c,this.y=s*a-n*u,this.z=n*c-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new V,Vu=new ti;class Vi{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(s,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),To.subVectors(this.max,ks),Xr.subVectors(e.a,ks),qr.subVectors(e.b,ks),jr.subVectors(e.c,ks),Ki.subVectors(qr,Xr),$i.subVectors(jr,qr),mr.subVectors(Xr,jr);let t=[0,-Ki.z,Ki.y,0,-$i.z,$i.y,0,-mr.z,mr.y,Ki.z,0,-Ki.x,$i.z,0,-$i.x,mr.z,0,-mr.x,-Ki.y,Ki.x,0,-$i.y,$i.x,0,-mr.y,mr.x,0];return!qa(t,Xr,qr,jr,To)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,Xr,qr,jr,To))?!1:(bo.crossVectors(Ki,$i),t=[bo.x,bo.y,bo.z],qa(t,Xr,qr,jr,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wi=[new V,new V,new V,new V,new V,new V,new V,new V],jn=new V,Eo=new Vi,Xr=new V,qr=new V,jr=new V,Ki=new V,$i=new V,mr=new V,ks=new V,To=new V,bo=new V,gr=new V;function qa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){gr.fromArray(i,s);const c=r.x*Math.abs(gr.x)+r.y*Math.abs(gr.y)+r.z*Math.abs(gr.z),u=e.dot(gr),h=t.dot(gr),p=n.dot(gr);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>c)return!1}return!0}const em=new Vi,Hs=new V,ja=new V;class xi{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);const t=Hs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(ja)),this.expandByPoint(Hs.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new V,Ya=new V,Ao=new V,Zi=new V,Ka=new V,wo=new V,$a=new V;class ho{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ya.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Ya);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ao),c=Zi.dot(this.direction),u=-Zi.dot(Ao),h=Zi.lengthSq(),p=Math.abs(1-a*a);let m,_,v,E;if(p>0)if(m=a*u-c,_=a*c-u,E=s*p,m>=0)if(_>=-E)if(_<=E){const T=1/p;m*=T,_*=T,v=m*(m+a*_+2*c)+_*(a*m+_+2*u)+h}else _=s,m=Math.max(0,-(a*_+c)),v=-m*m+_*(_+2*u)+h;else _=-s,m=Math.max(0,-(a*_+c)),v=-m*m+_*(_+2*u)+h;else _<=-E?(m=Math.max(0,-(-a*s+c)),_=m>0?-s:Math.min(Math.max(-s,-u),s),v=-m*m+_*(_+2*u)+h):_<=E?(m=0,_=Math.min(Math.max(-s,-u),s),v=_*(_+2*u)+h):(m=Math.max(0,-(a*s+c)),_=m>0?s:Math.min(Math.max(-s,-u),s),v=-m*m+_*(_+2*u)+h);else _=a>0?-s:s,m=Math.max(0,-(a*_+c)),v=-m*m+_*(_+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Ya).addScaledVector(Ao,_),v}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),c=n-a,u=n+a;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,c,u;const h=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,_=this.origin;return h>=0?(n=(e.min.x-_.x)*h,r=(e.max.x-_.x)*h):(n=(e.max.x-_.x)*h,r=(e.min.x-_.x)*h),p>=0?(s=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(s=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(c=(e.min.z-_.z)*m,u=(e.max.z-_.z)*m):(c=(e.max.z-_.z)*m,u=(e.min.z-_.z)*m),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,s){Ka.subVectors(t,e),wo.subVectors(n,e),$a.crossVectors(Ka,wo);let a=this.direction.dot($a),c;if(a>0){if(r)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Zi.subVectors(this.origin,e);const u=c*this.direction.dot(wo.crossVectors(Zi,wo));if(u<0)return null;const h=c*this.direction.dot(Ka.cross(Zi));if(h<0||u+h>a)return null;const p=-c*Zi.dot($a);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(e,t,n,r,s,a,c,u,h,p,m,_,v,E,T,y){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,c,u,h,p,m,_,v,E,T,y)}set(e,t,n,r,s,a,c,u,h,p,m,_,v,E,T,y){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=a,x[9]=c,x[13]=u,x[2]=h,x[6]=p,x[10]=m,x[14]=_,x[3]=v,x[7]=E,x[11]=T,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Yr.setFromMatrixColumn(e,0).length(),s=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),c=Math.sin(n),u=Math.cos(r),h=Math.sin(r),p=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const _=a*p,v=a*m,E=c*p,T=c*m;t[0]=u*p,t[4]=-u*m,t[8]=h,t[1]=v+E*h,t[5]=_-T*h,t[9]=-c*u,t[2]=T-_*h,t[6]=E+v*h,t[10]=a*u}else if(e.order==="YXZ"){const _=u*p,v=u*m,E=h*p,T=h*m;t[0]=_+T*c,t[4]=E*c-v,t[8]=a*h,t[1]=a*m,t[5]=a*p,t[9]=-c,t[2]=v*c-E,t[6]=T+_*c,t[10]=a*u}else if(e.order==="ZXY"){const _=u*p,v=u*m,E=h*p,T=h*m;t[0]=_-T*c,t[4]=-a*m,t[8]=E+v*c,t[1]=v+E*c,t[5]=a*p,t[9]=T-_*c,t[2]=-a*h,t[6]=c,t[10]=a*u}else if(e.order==="ZYX"){const _=a*p,v=a*m,E=c*p,T=c*m;t[0]=u*p,t[4]=E*h-v,t[8]=_*h+T,t[1]=u*m,t[5]=T*h+_,t[9]=v*h-E,t[2]=-h,t[6]=c*u,t[10]=a*u}else if(e.order==="YZX"){const _=a*u,v=a*h,E=c*u,T=c*h;t[0]=u*p,t[4]=T-_*m,t[8]=E*m+v,t[1]=m,t[5]=a*p,t[9]=-c*p,t[2]=-h*p,t[6]=v*m+E,t[10]=_-T*m}else if(e.order==="XZY"){const _=a*u,v=a*h,E=c*u,T=c*h;t[0]=u*p,t[4]=-m,t[8]=h*p,t[1]=_*m+T,t[5]=a*p,t[9]=v*m-E,t[2]=E*m-v,t[6]=c*p,t[10]=T*m+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){const r=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ji.crossVectors(n,Nn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ji.crossVectors(n,Nn)),Ji.normalize(),Ro.crossVectors(Nn,Ji),r[0]=Ji.x,r[4]=Ro.x,r[8]=Nn.x,r[1]=Ji.y,r[5]=Ro.y,r[9]=Nn.y,r[2]=Ji.z,r[6]=Ro.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],c=n[4],u=n[8],h=n[12],p=n[1],m=n[5],_=n[9],v=n[13],E=n[2],T=n[6],y=n[10],x=n[14],U=n[3],I=n[7],P=n[11],W=n[15],k=r[0],f=r[4],j=r[8],C=r[12],R=r[1],H=r[5],ue=r[9],Y=r[13],de=r[2],me=r[6],fe=r[10],pe=r[14],se=r[3],Me=r[7],Ie=r[11],Ve=r[15];return s[0]=a*k+c*R+u*de+h*se,s[4]=a*f+c*H+u*me+h*Me,s[8]=a*j+c*ue+u*fe+h*Ie,s[12]=a*C+c*Y+u*pe+h*Ve,s[1]=p*k+m*R+_*de+v*se,s[5]=p*f+m*H+_*me+v*Me,s[9]=p*j+m*ue+_*fe+v*Ie,s[13]=p*C+m*Y+_*pe+v*Ve,s[2]=E*k+T*R+y*de+x*se,s[6]=E*f+T*H+y*me+x*Me,s[10]=E*j+T*ue+y*fe+x*Ie,s[14]=E*C+T*Y+y*pe+x*Ve,s[3]=U*k+I*R+P*de+W*se,s[7]=U*f+I*H+P*me+W*Me,s[11]=U*j+I*ue+P*fe+W*Ie,s[15]=U*C+I*Y+P*pe+W*Ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],c=e[5],u=e[9],h=e[13],p=e[2],m=e[6],_=e[10],v=e[14],E=e[3],T=e[7],y=e[11],x=e[15];return E*(+s*u*m-r*h*m-s*c*_+n*h*_+r*c*v-n*u*v)+T*(+t*u*v-t*h*_+s*a*_-r*a*v+r*h*p-s*u*p)+y*(+t*h*m-t*c*v-s*a*m+n*a*v+s*c*p-n*h*p)+x*(-r*c*p-t*u*m+t*c*_+r*a*m-n*a*_+n*u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],h=e[7],p=e[8],m=e[9],_=e[10],v=e[11],E=e[12],T=e[13],y=e[14],x=e[15],U=m*y*h-T*_*h+T*u*v-c*y*v-m*u*x+c*_*x,I=E*_*h-p*y*h-E*u*v+a*y*v+p*u*x-a*_*x,P=p*T*h-E*m*h+E*c*v-a*T*v-p*c*x+a*m*x,W=E*m*u-p*T*u-E*c*_+a*T*_+p*c*y-a*m*y,k=t*U+n*I+r*P+s*W;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const f=1/k;return e[0]=U*f,e[1]=(T*_*s-m*y*s-T*r*v+n*y*v+m*r*x-n*_*x)*f,e[2]=(c*y*s-T*u*s+T*r*h-n*y*h-c*r*x+n*u*x)*f,e[3]=(m*u*s-c*_*s-m*r*h+n*_*h+c*r*v-n*u*v)*f,e[4]=I*f,e[5]=(p*y*s-E*_*s+E*r*v-t*y*v-p*r*x+t*_*x)*f,e[6]=(E*u*s-a*y*s-E*r*h+t*y*h+a*r*x-t*u*x)*f,e[7]=(a*_*s-p*u*s+p*r*h-t*_*h-a*r*v+t*u*v)*f,e[8]=P*f,e[9]=(E*m*s-p*T*s-E*n*v+t*T*v+p*n*x-t*m*x)*f,e[10]=(a*T*s-E*c*s+E*n*h-t*T*h-a*n*x+t*c*x)*f,e[11]=(p*c*s-a*m*s-p*n*h+t*m*h+a*n*v-t*c*v)*f,e[12]=W*f,e[13]=(p*T*r-E*m*r+E*n*_-t*T*_-p*n*y+t*m*y)*f,e[14]=(E*c*r-a*T*r-E*n*u+t*T*u+a*n*y-t*c*y)*f,e[15]=(a*m*r-p*c*r+p*n*u-t*m*u-a*n*_+t*c*_)*f,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,c=e.y,u=e.z,h=s*a,p=s*c;return this.set(h*a+n,h*c-r*u,h*u+r*c,0,h*c+r*u,p*c+n,p*u-r*a,0,h*u-r*c,p*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,c=t._z,u=t._w,h=s+s,p=a+a,m=c+c,_=s*h,v=s*p,E=s*m,T=a*p,y=a*m,x=c*m,U=u*h,I=u*p,P=u*m,W=n.x,k=n.y,f=n.z;return r[0]=(1-(T+x))*W,r[1]=(v+P)*W,r[2]=(E-I)*W,r[3]=0,r[4]=(v-P)*k,r[5]=(1-(_+x))*k,r[6]=(y+U)*k,r[7]=0,r[8]=(E+I)*f,r[9]=(y-U)*f,r[10]=(1-(_+T))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Yr.set(r[0],r[1],r[2]).length();const a=Yr.set(r[4],r[5],r[6]).length(),c=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yn.copy(this);const h=1/s,p=1/a,m=1/c;return Yn.elements[0]*=h,Yn.elements[1]*=h,Yn.elements[2]*=h,Yn.elements[4]*=p,Yn.elements[5]*=p,Yn.elements[6]*=p,Yn.elements[8]*=m,Yn.elements[9]*=m,Yn.elements[10]*=m,t.setFromRotationMatrix(Yn),n.x=s,n.y=a,n.z=c,this}makePerspective(e,t,n,r,s,a,c=Oi){const u=this.elements,h=2*s/(t-e),p=2*s/(n-r),m=(t+e)/(t-e),_=(n+r)/(n-r);let v,E;if(c===Oi)v=-(a+s)/(a-s),E=-2*a*s/(a-s);else if(c===da)v=-a/(a-s),E=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,c=Oi){const u=this.elements,h=1/(t-e),p=1/(n-r),m=1/(a-s),_=(t+e)*h,v=(n+r)*p;let E,T;if(c===Oi)E=(a+s)*m,T=-2*m;else if(c===da)E=s*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=2*h,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=T,u[14]=-E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yr=new V,Yn=new at,tm=new V(0,0,0),nm=new V(1,1,1),Ji=new V,Ro=new V,Nn=new V,Gu=new at,Wu=new ti;class pi{constructor(e=0,t=0,n=0,r=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],c=r[8],u=r[1],h=r[5],p=r[9],m=r[2],_=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class bf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let im=0;const Xu=new V,Kr=new ti,Ci=new at,Co=new V,zs=new V,rm=new V,sm=new ti,qu=new V(1,0,0),ju=new V(0,1,0),Yu=new V(0,0,1),Ku={type:"added"},om={type:"removed"},$r={type:"childadded",child:null},Za={type:"childremoved",child:null};class Wt extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new V,t=new pi,n=new ti,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new ot}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(zs,Co,this.up):Ci.lookAt(Co,zs,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),Kr.setFromRotationMatrix(Ci),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?{min:c.boundingBox.min.toArray(),max:c.boundingBox.max.toArray()}:void 0,boundingSphere:c.boundingSphere?{radius:c.boundingSphere.radius,center:c.boundingSphere.center.toArray()}:void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function s(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const u=c.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){const m=u[h];s(e.shapes,m)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(s(e.materials,this.material[u]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const u=this.animations[c];r.animations.push(s(e.animations,u))}}if(t){const c=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),m=a(e.shapes),_=a(e.skeletons),v=a(e.animations),E=a(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),E.length>0&&(n.nodes=E)}return n.object=r,n;function a(c){const u=[];for(const h in c){const p=c[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Wt.DEFAULT_UP=new V(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new V,Pi=new V,Ja=new V,Li=new V,Zr=new V,Jr=new V,$u=new V,Qa=new V,ec=new V,tc=new V,nc=new It,ic=new It,rc=new It;class Jn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kn.subVectors(r,t),Pi.subVectors(n,t),Ja.subVectors(e,t);const a=Kn.dot(Kn),c=Kn.dot(Pi),u=Kn.dot(Ja),h=Pi.dot(Pi),p=Pi.dot(Ja),m=a*h-c*c;if(m===0)return s.set(0,0,0),null;const _=1/m,v=(h*u-c*p)*_,E=(a*p-c*u)*_;return s.set(1-v-E,E,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,r,s,a,c,u){return this.getBarycoord(e,t,n,r,Li)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Li.x),u.addScaledVector(a,Li.y),u.addScaledVector(c,Li.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return nc.setScalar(0),ic.setScalar(0),rc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nc,s.x),a.addScaledVector(ic,s.y),a.addScaledVector(rc,s.z),a}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),Pi.subVectors(e,t),Kn.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Kn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,c;Zr.subVectors(r,n),Jr.subVectors(s,n),Qa.subVectors(e,n);const u=Zr.dot(Qa),h=Jr.dot(Qa);if(u<=0&&h<=0)return t.copy(n);ec.subVectors(e,r);const p=Zr.dot(ec),m=Jr.dot(ec);if(p>=0&&m<=p)return t.copy(r);const _=u*m-p*h;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Zr,a);tc.subVectors(e,s);const v=Zr.dot(tc),E=Jr.dot(tc);if(E>=0&&v<=E)return t.copy(s);const T=v*h-u*E;if(T<=0&&h>=0&&E<=0)return c=h/(h-E),t.copy(n).addScaledVector(Jr,c);const y=p*E-v*m;if(y<=0&&m-p>=0&&v-E>=0)return $u.subVectors(s,r),c=(m-p)/(m-p+(v-E)),t.copy(r).addScaledVector($u,c);const x=1/(y+T+_);return a=T*x,c=_*x,t.copy(n).addScaledVector(Zr,a).addScaledVector(Jr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=ql(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=sc(a,s,e+1/3),this.g=sc(a,s,e),this.b=sc(a,s,e-1/3)}return Rt.toWorkingColorSpace(this,r),this}setStyle(e,t=cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return Rt.fromWorkingColorSpace(mn.copy(this),e),Math.round(pt(mn.r*255,0,255))*65536+Math.round(pt(mn.g*255,0,255))*256+Math.round(pt(mn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(mn.copy(this),t);const n=mn.r,r=mn.g,s=mn.b,a=Math.max(n,r,s),c=Math.min(n,r,s);let u,h;const p=(c+a)/2;if(c===a)u=0,h=0;else{const m=a-c;switch(h=p<=.5?m/(a+c):m/(2-a-c),a){case n:u=(r-s)/m+(r<s?6:0);break;case r:u=(s-n)/m+2;break;case s:u=(n-r)/m+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=cn){Rt.fromWorkingColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,r=mn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Po);const n=Zs(Qi.h,Po.h,t),r=Zs(Qi.s,Po.s,t),s=Zs(Qi.l,Po.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new st;st.NAMES=Af;let am=0;class fi extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=cs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Ic,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==br&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const c in s){const u=s[c];delete u.metadata,a.push(u)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bi extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new V,Lo=new rt;let cm=0;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gl&&(e.usage=this.usage),e}}class wf extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rf extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Hi extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let lm=0;const zn=new at,oc=new Wt,Qr=new V,Un=new Vi,Vs=new Vi,on=new V;class vi extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ef(e)?Rf:wf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Hi(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const c=t[s];Vs.setFromBufferAttribute(c),this.morphTargetsRelative?(on.addVectors(Un.min,Vs.min),Un.expandByPoint(on),on.addVectors(Un.max,Vs.max),Un.expandByPoint(on)):(Un.expandByPoint(Vs.min),Un.expandByPoint(Vs.max))}Un.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,a=t.length;s<a;s++){const c=t[s],u=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)on.fromBufferAttribute(c,h),u&&(Qr.fromBufferAttribute(e,h),on.add(Qr)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),c=[],u=[];for(let j=0;j<n.count;j++)c[j]=new V,u[j]=new V;const h=new V,p=new V,m=new V,_=new rt,v=new rt,E=new rt,T=new V,y=new V;function x(j,C,R){h.fromBufferAttribute(n,j),p.fromBufferAttribute(n,C),m.fromBufferAttribute(n,R),_.fromBufferAttribute(s,j),v.fromBufferAttribute(s,C),E.fromBufferAttribute(s,R),p.sub(h),m.sub(h),v.sub(_),E.sub(_);const H=1/(v.x*E.y-E.x*v.y);isFinite(H)&&(T.copy(p).multiplyScalar(E.y).addScaledVector(m,-v.y).multiplyScalar(H),y.copy(m).multiplyScalar(v.x).addScaledVector(p,-E.x).multiplyScalar(H),c[j].add(T),c[C].add(T),c[R].add(T),u[j].add(y),u[C].add(y),u[R].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let j=0,C=U.length;j<C;++j){const R=U[j],H=R.start,ue=R.count;for(let Y=H,de=H+ue;Y<de;Y+=3)x(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const I=new V,P=new V,W=new V,k=new V;function f(j){W.fromBufferAttribute(r,j),k.copy(W);const C=c[j];I.copy(C),I.sub(W.multiplyScalar(W.dot(C))).normalize(),P.crossVectors(k,C);const H=P.dot(u[j])<0?-1:1;a.setXYZW(j,I.x,I.y,I.z,H)}for(let j=0,C=U.length;j<C;++j){const R=U[j],H=R.start,ue=R.count;for(let Y=H,de=H+ue;Y<de;Y+=3)f(e.getX(Y+0)),f(e.getX(Y+1)),f(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);const r=new V,s=new V,a=new V,c=new V,u=new V,h=new V,p=new V,m=new V;if(e)for(let _=0,v=e.count;_<v;_+=3){const E=e.getX(_+0),T=e.getX(_+1),y=e.getX(_+2);r.fromBufferAttribute(t,E),s.fromBufferAttribute(t,T),a.fromBufferAttribute(t,y),p.subVectors(a,s),m.subVectors(r,s),p.cross(m),c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),c.add(p),u.add(p),h.add(p),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(T,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let _=0,v=t.count;_<v;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,s),m.subVectors(r,s),p.cross(m),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(c,u){const h=c.array,p=c.itemSize,m=c.normalized,_=new h.constructor(u.length*p);let v=0,E=0;for(let T=0,y=u.length;T<y;T++){c.isInterleavedBufferAttribute?v=u[T]*c.data.stride+c.offset:v=u[T]*p;for(let x=0;x<p;x++)_[E++]=h[v++]}return new bn(_,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vi,n=this.index.array,r=this.attributes;for(const c in r){const u=r[c],h=e(u,n);t.setAttribute(c,h)}const s=this.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,m=h.length;p<m;p++){const _=h[p],v=e(_,n);u.push(v)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const h=n[u];e.data.attributes[u]=h.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],p=[];for(let m=0,_=h.length;m<_;m++){const v=h[m];p.push(v.toJSON(e.data))}p.length>0&&(r[u]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(t))}const s=e.morphAttributes;for(const h in s){const p=[],m=s[h];for(let _=0,v=m.length;_<v;_++)p.push(m[_].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,p=a.length;h<p;h++){const m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zu=new at,_r=new ho,Do=new xi,Ju=new V,Io=new V,No=new V,Uo=new V,ac=new V,Fo=new V,Qu=new V,Oo=new V;class En extends Wt{constructor(e=new vi,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(s&&c){Fo.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const p=c[u],m=s[u];p!==0&&(ac.fromBufferAttribute(m,e),a?Fo.addScaledVector(ac,p):Fo.addScaledVector(ac.sub(t),p))}t.add(Fo)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),_r.copy(e.ray).recast(e.near),!(Do.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Do,Ju)===null||_r.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(s).invert(),_r.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,c=s.index,u=s.attributes.position,h=s.attributes.uv,p=s.attributes.uv1,m=s.attributes.normal,_=s.groups,v=s.drawRange;if(c!==null)if(Array.isArray(a))for(let E=0,T=_.length;E<T;E++){const y=_[E],x=a[y.materialIndex],U=Math.max(y.start,v.start),I=Math.min(c.count,Math.min(y.start+y.count,v.start+v.count));for(let P=U,W=I;P<W;P+=3){const k=c.getX(P),f=c.getX(P+1),j=c.getX(P+2);r=Bo(this,x,e,n,h,p,m,k,f,j),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const E=Math.max(0,v.start),T=Math.min(c.count,v.start+v.count);for(let y=E,x=T;y<x;y+=3){const U=c.getX(y),I=c.getX(y+1),P=c.getX(y+2);r=Bo(this,a,e,n,h,p,m,U,I,P),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let E=0,T=_.length;E<T;E++){const y=_[E],x=a[y.materialIndex],U=Math.max(y.start,v.start),I=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let P=U,W=I;P<W;P+=3){const k=P,f=P+1,j=P+2;r=Bo(this,x,e,n,h,p,m,k,f,j),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const E=Math.max(0,v.start),T=Math.min(u.count,v.start+v.count);for(let y=E,x=T;y<x;y+=3){const U=y,I=y+1,P=y+2;r=Bo(this,a,e,n,h,p,m,U,I,P),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}}function um(i,e,t,n,r,s,a,c){let u;if(e.side===Dn?u=n.intersectTriangle(a,s,r,!0,c):u=n.intersectTriangle(r,s,a,e.side===zi,c),u===null)return null;Oo.copy(c),Oo.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Oo);return h<t.near||h>t.far?null:{distance:h,point:Oo.clone(),object:i}}function Bo(i,e,t,n,r,s,a,c,u,h){i.getVertexPosition(c,Io),i.getVertexPosition(u,No),i.getVertexPosition(h,Uo);const p=um(i,e,t,n,Io,No,Uo,Qu);if(p){const m=new V;Jn.getBarycoord(Qu,Io,No,Uo,m),r&&(p.uv=Jn.getInterpolatedAttribute(r,c,u,h,m,new rt)),s&&(p.uv1=Jn.getInterpolatedAttribute(s,c,u,h,m,new rt)),a&&(p.normal=Jn.getInterpolatedAttribute(a,c,u,h,m,new V),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const _={a:c,b:u,c:h,normal:new V,materialIndex:0};Jn.getNormal(Io,No,Uo,_.normal),p.face=_,p.barycoord=m}return p}class bs extends vi{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const c=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],h=[],p=[],m=[];let _=0,v=0;E("z","y","x",-1,-1,n,t,e,a,s,0),E("z","y","x",1,-1,n,t,-e,a,s,1),E("x","z","y",1,1,e,n,t,r,a,2),E("x","z","y",1,-1,e,n,-t,r,a,3),E("x","y","z",1,-1,e,t,n,r,s,4),E("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new Hi(h,3)),this.setAttribute("normal",new Hi(p,3)),this.setAttribute("uv",new Hi(m,2));function E(T,y,x,U,I,P,W,k,f,j,C){const R=P/f,H=W/j,ue=P/2,Y=W/2,de=k/2,me=f+1,fe=j+1;let pe=0,se=0;const Me=new V;for(let Ie=0;Ie<fe;Ie++){const Ve=Ie*H-Y;for(let ct=0;ct<me;ct++){const Lt=ct*R-ue;Me[T]=Lt*U,Me[y]=Ve*I,Me[x]=de,h.push(Me.x,Me.y,Me.z),Me[T]=0,Me[y]=0,Me[x]=k>0?1:-1,p.push(Me.x,Me.y,Me.z),m.push(ct/f),m.push(1-Ie/j),pe+=1}}for(let Ie=0;Ie<j;Ie++)for(let Ve=0;Ve<f;Ve++){const ct=_+Ve+me*Ie,Lt=_+Ve+me*(Ie+1),le=_+(Ve+1)+me*(Ie+1),ye=_+(Ve+1)+me*Ie;u.push(ct,Lt,ye),u.push(Lt,le,ye),se+=6}c.addGroup(v,se,C),v+=se,_+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yn(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const r in n)e[r]=n[r]}return e}function hm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const fm={clone:_s,merge:yn};var dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class lr extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Pf extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const er=new V,eh=new rt,th=new rt;class Mn extends Pf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/h,r*=a.width/u,n*=a.height/h}const c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const es=-90,ts=1;class mm extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Mn(es,ts,e,t);r.layers=this.layers,this.add(r);const s=new Mn(es,ts,e,t);s.layers=this.layers,this.add(s);const a=new Mn(es,ts,e,t);a.layers=this.layers,this.add(a);const c=new Mn(es,ts,e,t);c.layers=this.layers,this.add(c);const u=new Mn(es,ts,e,t);u.layers=this.layers,this.add(u);const h=new Mn(es,ts,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,c,u]=t;for(const h of t)this.remove(h);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,c,u,h,p]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,c),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=T,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(m,_,v),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class Lf extends un{constructor(e=[],t=ds,n,r,s,a,c,u,h,p){super(e,t,n,r,s,a,c,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gm extends Dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Lf(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bs(5,5,5),s=new lr({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ar});s.uniforms.tEquirect.value=t;const a=new En(r,s),c=t.minFilter;return t.minFilter===Fi&&(t.minFilter=On),new mm(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class wr extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _m={type:"move"};class cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const c=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const T of e.hand.values()){const y=t.getJointPose(T,n),x=this._getHandJoint(h,T);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const p=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],_=p.position.distanceTo(m.position),v=.02,E=.005;h.inputState.pinching&&_>v+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=v-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class xm extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new V;class Yl{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const nh=new V,ih=new It,rh=new It,ym=new V,sh=new at,ko=new V,lc=new xi,oh=new at,uc=new ho;class Mm extends En{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(r),e.ray.intersectsSphere(lc)!==!1&&(oh.copy(r).invert(),uc.copy(e.ray).applyMatrix4(oh),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;ih.fromBufferAttribute(r.attributes.skinIndex,e),rh.fromBufferAttribute(r.attributes.skinWeight,e),nh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=rh.getComponent(s);if(a!==0){const c=ih.getComponent(s);sh.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(ym.copy(nh).applyMatrix4(sh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Df extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class If extends un{constructor(e=null,t=1,n=1,r,s,a,c,u,h=Tn,p=Tn,m,_){super(null,a,c,u,h,p,r,s,m,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ah=new at,Sm=new at;class Kl{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const c=e[s]?e[s].matrixWorld:Sm;ah.multiplyMatrices(c,t[s]),ah.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Kl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new If(t,e,e,Wn,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Df),this.bones.push(a),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const c=n[r];e.boneInverses.push(c.toArray())}return e}}class _l extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new at,ch=new at,Ho=[],lh=new Vi,Em=new at,Gs=new En,Ws=new xi;class Tm extends En{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Em)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),lh.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(lh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ws.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[a+c]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),ch.multiplyMatrices(n,ns),Gs.matrixWorld=ch,Gs.raycast(e,Ho);for(let a=0,c=Ho.length;a<c;a++){const u=Ho[a];u.instanceId=s,u.object=this,t.push(u)}Ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new If(new Float32Array(r*this.count),r,this.count,Vl,Qn));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const c=this.geometry.morphTargetsRelative?1:1-a,u=r*e;s[u]=c,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hc=new V,bm=new V,Am=new ot;class nr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=hc.subVectors(n,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(hc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Am.getNormalMatrix(e),r=this.coplanarPoint(hc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new xi,zo=new V;class $l{constructor(e=new nr,t=new nr,n=new nr,r=new nr,s=new nr,a=new nr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){const n=this.planes,r=e.elements,s=r[0],a=r[1],c=r[2],u=r[3],h=r[4],p=r[5],m=r[6],_=r[7],v=r[8],E=r[9],T=r[10],y=r[11],x=r[12],U=r[13],I=r[14],P=r[15];if(n[0].setComponents(u-s,_-h,y-v,P-x).normalize(),n[1].setComponents(u+s,_+h,y+v,P+x).normalize(),n[2].setComponents(u+a,_+p,y+E,P+U).normalize(),n[3].setComponents(u-a,_-p,y-E,P-U).normalize(),n[4].setComponents(u-c,_-m,y-T,P-I).normalize(),t===Oi)n[5].setComponents(u+c,_+m,y+T,P+I).normalize();else if(t===da)n[5].setComponents(c,m,T,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nf extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pa=new V,ma=new V,uh=new at,Xs=new ho,Vo=new xi,fc=new V,hh=new V;class Zl extends Wt{constructor(e=new vi,t=new Nf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)pa.fromBufferAttribute(t,r-1),ma.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new Hi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Vo.radius+=s,e.ray.intersectsSphere(Vo)===!1)return;uh.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(uh);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){const v=Math.max(0,a.start),E=Math.min(p.count,a.start+a.count);for(let T=v,y=E-1;T<y;T+=h){const x=p.getX(T),U=p.getX(T+1),I=Go(this,e,Xs,u,x,U,T);I&&t.push(I)}if(this.isLineLoop){const T=p.getX(E-1),y=p.getX(v),x=Go(this,e,Xs,u,T,y,E-1);x&&t.push(x)}}else{const v=Math.max(0,a.start),E=Math.min(_.count,a.start+a.count);for(let T=v,y=E-1;T<y;T+=h){const x=Go(this,e,Xs,u,T,T+1,T);x&&t.push(x)}if(this.isLineLoop){const T=Go(this,e,Xs,u,E-1,v,E-1);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function Go(i,e,t,n,r,s,a){const c=i.geometry.attributes.position;if(pa.fromBufferAttribute(c,r),ma.fromBufferAttribute(c,s),t.distanceSqToSegment(pa,ma,fc,hh)>n)return;fc.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(fc);if(!(h<e.near||h>e.far))return{distance:h,point:hh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const fh=new V,dh=new V;class wm extends Zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)fh.fromBufferAttribute(t,r),dh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+fh.distanceTo(dh);e.setAttribute("lineDistance",new Hi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rm extends Zl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Uf extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ph=new at,xl=new ho,Wo=new xi,Xo=new V;class Cm extends Wt{constructor(e=new vi,t=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,e.ray.intersectsSphere(Wo)===!1)return;ph.copy(r).invert(),xl.copy(e.ray).applyMatrix4(ph);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=n.index,m=n.attributes.position;if(h!==null){const _=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let E=_,T=v;E<T;E++){const y=h.getX(E);Xo.fromBufferAttribute(m,y),mh(Xo,y,u,r,e,t,this)}}else{const _=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let E=_,T=v;E<T;E++)Xo.fromBufferAttribute(m,E),mh(Xo,E,u,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function mh(i,e,t,n,r,s,a){const c=xl.distanceSqToPoint(i);if(c<t){const u=new V;xl.closestPointToPoint(i,u),u.applyMatrix4(n);const h=r.ray.origin.distanceTo(u);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ff extends un{constructor(e,t,n=Lr,r,s,a,c=Tn,u=Tn,h,p=io){if(p!==io&&p!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,a,c,u,p,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class fo extends vi{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,c=Math.floor(n),u=Math.floor(r),h=c+1,p=u+1,m=e/c,_=t/u,v=[],E=[],T=[],y=[];for(let x=0;x<p;x++){const U=x*_-a;for(let I=0;I<h;I++){const P=I*m-s;E.push(P,-U,0),T.push(0,0,1),y.push(I/c),y.push(1-x/u)}}for(let x=0;x<u;x++)for(let U=0;U<c;U++){const I=U+h*x,P=U+h*(x+1),W=U+1+h*(x+1),k=U+1+h*x;v.push(I,P,k),v.push(P,W,k)}this.setIndex(v),this.setAttribute("position",new Hi(E,3)),this.setAttribute("normal",new Hi(T,3)),this.setAttribute("uv",new Hi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jl extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yi extends Jl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pm extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lm extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function qo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Im(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function gh(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){const c=t[s]*e;for(let u=0;u!==e;++u)r[a++]=i[c+u]}return r}function Of(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}class po{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){const c=t[1];e<c&&(n=2,s=c);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const c=n+a>>>1;e<t[c]?a=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Nm extends po{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,a=e+1,c=r[s],u=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case Nu:s=e,c=2*t-n;break;case Uu:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Nu:a=e,u=2*n-t;break;case Uu:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}const h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,p=this._offsetPrev,m=this._offsetNext,_=this._weightPrev,v=this._weightNext,E=(n-t)/(r-t),T=E*E,y=T*E,x=-_*y+2*_*T-_*E,U=(1+_)*y+(-1.5-2*_)*T+(-.5+_)*E+1,I=(-1-v)*y+(1.5+v)*T+.5*E,P=v*y-v*T;for(let W=0;W!==c;++W)s[W]=x*a[p+W]+U*a[h+W]+I*a[u+W]+P*a[m+W];return s}}class Um extends po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,p=(n-t)/(r-t),m=1-p;for(let _=0;_!==c;++_)s[_]=a[h+_]*m+a[u+_]*p;return s}}class Fm extends po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qo(t,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qo(e.times,Array),values:qo(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==s;c++){const u=n[c];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,u,a),e=!1;break}a=u}if(r!==void 0&&Dm(r))for(let c=0,u=r.length;c!==u;++c){const h=r[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Va,s=e.length-1;let a=1;for(let c=1;c<s;++c){let u=!1;const h=e[c],p=e[c+1];if(h!==p&&(c!==1||h!==e[0]))if(r)u=!0;else{const m=c*n,_=m-n,v=m+n;for(let E=0;E!==n;++E){const T=t[m+E];if(T!==t[_+E]||T!==t[v+E]){u=!0;break}}}if(u){if(c!==a){e[a]=e[c];const m=c*n,_=a*n;for(let v=0;v!==n;++v)t[_+v]=t[m+v]}++a}}if(s>0){e[a]=e[s];for(let c=s*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[c+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=oo;class As extends ii{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=so;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class Bf extends ii{constructor(e,t,n,r){super(e,t,n,r)}}Bf.prototype.ValueTypeName="color";class xs extends ii{constructor(e,t,n,r){super(e,t,n,r)}}xs.prototype.ValueTypeName="number";class Om extends po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t);let h=e*c;for(let p=h+c;h!==p;h+=4)ti.slerpFlat(s,0,a,h-c,a,h,u);return s}}class vs extends ii{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Om(this.times,this.values,this.getValueSize(),e)}}vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;class ws extends ii{constructor(e,t,n){super(e,t,n)}}ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=so;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends ii{constructor(e,t,n,r){super(e,t,n,r)}}ys.prototype.ValueTypeName="vector";class Bm{constructor(e="",t=-1,n=[],r=gp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ei(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(Hm(n[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(ii.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,a=[];for(let c=0;c<s;c++){let u=[],h=[];u.push((c+s-1)%s,c,(c+1)%s),h.push(0,1,0);const p=Im(u);u=gh(u,1,p),h=gh(h,1,p),!r&&u[0]===0&&(u.push(s),h.push(h[0])),a.push(new xs(".morphTargetInfluences["+t[c].name+"]",u,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let c=0,u=e.length;c<u;c++){const h=e[c],p=h.name.match(s);if(p&&p.length>1){const m=p[1];let _=r[m];_||(r[m]=_=[]),_.push(h)}}const a=[];for(const c in r)a.push(this.CreateFromMorphTargetSequence(c,r[c],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(m,_,v,E,T){if(v.length!==0){const y=[],x=[];Of(v,y,x,E),y.length!==0&&T.push(new m(_,y,x))}},r=[],s=e.name||"default",a=e.fps||30,c=e.blendMode;let u=e.length||-1;const h=e.hierarchy||[];for(let m=0;m<h.length;m++){const _=h[m].keys;if(!(!_||_.length===0))if(_[0].morphTargets){const v={};let E;for(E=0;E<_.length;E++)if(_[E].morphTargets)for(let T=0;T<_[E].morphTargets.length;T++)v[_[E].morphTargets[T]]=-1;for(const T in v){const y=[],x=[];for(let U=0;U!==_[E].morphTargets.length;++U){const I=_[E];y.push(I.time),x.push(I.morphTarget===T?1:0)}r.push(new xs(".morphTargetInfluence["+T+"]",y,x))}u=v.length*a}else{const v=".bones["+t[m].name+"]";n(ys,v+".position",_,"pos",r),n(vs,v+".quaternion",_,"rot",r),n(ys,v+".scale",_,"scl",r)}}return r.length===0?null:new this(s,u,r,c)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function km(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return Bf;case"quaternion":return vs;case"bool":case"boolean":return As;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Hm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=km(i.type);if(i.times===void 0){const t=[],n=[];Of(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const sr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class zm{constructor(e,t,n){const r=this;let s=!1,a=0,c=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){c++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,c),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,c),a===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return h.push(p,m),this},this.removeHandler=function(p){const m=h.indexOf(p);return m!==-1&&h.splice(m,2),this},this.getHandler=function(p){for(let m=0,_=h.length;m<_;m+=2){const v=h[m],E=h[m+1];if(v.global&&(v.lastIndex=0),v.test(p))return E}return null}}}const Vm=new zm;class Or{constructor(e){this.manager=e!==void 0?e:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Or.DEFAULT_MATERIAL_NAME="__DEFAULT";const Di={};class Gm extends Error{constructor(e,t){super(e),this.response=t}}class Ql extends Or{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=sr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:r});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,u=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const p=Di[e],m=h.body.getReader(),_=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),v=_?parseInt(_):0,E=v!==0;let T=0;const y=new ReadableStream({start(x){U();function U(){m.read().then(({done:I,value:P})=>{if(I)x.close();else{T+=P.byteLength;const W=new ProgressEvent("progress",{lengthComputable:E,loaded:T,total:v});for(let k=0,f=p.length;k<f;k++){const j=p[k];j.onProgress&&j.onProgress(W)}x.enqueue(P),U()}},I=>{x.error(I)})}}});return new Response(y)}else throw new Gm(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(p=>new DOMParser().parseFromString(p,c));case"json":return h.json();default:if(c==="")return h.text();{const m=/charset="?([^;"\s]*)"?/i.exec(c),_=m&&m[1]?m[1].toLowerCase():void 0,v=new TextDecoder(_);return h.arrayBuffer().then(E=>v.decode(E))}}}).then(h=>{sr.add(e,h);const p=Di[e];delete Di[e];for(let m=0,_=p.length;m<_;m++){const v=p[m];v.onLoad&&v.onLoad(h)}}).catch(h=>{const p=Di[e];if(p===void 0)throw this.manager.itemError(e),h;delete Di[e];for(let m=0,_=p.length;m<_;m++){const v=p[m];v.onError&&v.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Wm extends Or{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=sr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const c=ao("img");function u(){p(),sr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(m){p(),r&&r(m),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){c.removeEventListener("load",u,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",u,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),s.manager.itemStart(e),c.src=e,c}}class kf extends Or{constructor(e){super(e)}load(e,t,n,r){const s=new un,a=new Wm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class eu extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const dc=new at,_h=new V,xh=new V;class tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xh),t.updateMatrixWorld(),dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xm extends tu{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=gs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class qm extends eu{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Xm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const vh=new at,qs=new V,pc=new V;class jm extends tu{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(qs),pc.copy(n.position),pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pc),n.updateMatrixWorld(),r.makeTranslation(-qs.x,-qs.y,-qs.z),vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh)}}class Ym extends eu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class nu extends Pf{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,c-=p*this.view.offsetY,u=c-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,c,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Km extends tu{constructor(){super(new nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $m extends eu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Km}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Js{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Zm extends Or{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=sr.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{r&&r(h)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;const u=fetch(e,c).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return sr.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),sr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});sr.add(e,u),s.manager.itemStart(e)}}let jo;class Hf{static getContext(){return jo===void 0&&(jo=new(window.AudioContext||window.webkitAudioContext)),jo}static setContext(e){jo=e}}class Jm extends Or{constructor(e){super(e)}load(e,t,n,r){const s=this,a=new Ql(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(u){try{const h=u.slice(0);Hf.getContext().decodeAudioData(h,function(m){t(m)}).catch(c)}catch(h){c(h)}},n,r);function c(u){r?r(u):console.error(u),s.manager.itemError(e)}}}class Qm extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class zf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=yh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function yh(){return performance.now()}const vr=new V,Mh=new ti,eg=new V,yr=new V;class tg extends Wt{constructor(){super(),this.type="AudioListener",this.context=Hf.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new zf}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(vr,Mh,eg),yr.set(0,0,-1).applyQuaternion(Mh),t.positionX){const r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(vr.x,r),t.positionY.linearRampToValueAtTime(vr.y,r),t.positionZ.linearRampToValueAtTime(vr.z,r),t.forwardX.linearRampToValueAtTime(yr.x,r),t.forwardY.linearRampToValueAtTime(yr.y,r),t.forwardZ.linearRampToValueAtTime(yr.z,r),t.upX.linearRampToValueAtTime(n.x,r),t.upY.linearRampToValueAtTime(n.y,r),t.upZ.linearRampToValueAtTime(n.z,r)}else t.setPosition(vr.x,vr.y,vr.z),t.setOrientation(yr.x,yr.y,yr.z,n.x,n.y,n.z)}}class mc extends Wt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}}const iu="\\[\\]\\.:\\/",ng=new RegExp("["+iu+"]","g"),ru="[^"+iu+"]",ig="[^"+iu.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",ru),sg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),cg=new RegExp("^"+rg+sg+og+ag+"$"),lg=["material","materials","bones","map"];class ug{constructor(e,t,n){const r=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Bt{constructor(e,t,n){this.path=t,this.parsedPath=n||Bt.parseTrackName(t),this.node=Bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Bt.Composite(e,t,n):new Bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){const t=cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);lg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const c=s[a];if(c.name===t||c.uuid===t)return c;const u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=Bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[r];if(a===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Bt.Composite=ug;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Sh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hg extends Fr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Eh(i,e,t,n){const r=fg(n);switch(t){case gf:return i*e;case Vl:return i*e/r.components*r.byteLength;case Gl:return i*e/r.components*r.byteLength;case xf:return i*e*2/r.components*r.byteLength;case Wl:return i*e*2/r.components*r.byteLength;case _f:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Xl:return i*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(e,8)/4;case Gc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ra:case ul:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vf:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fg(i){switch(i){case di:case df:return{byteLength:1,components:1};case to:case pf:case uo:return{byteLength:2,components:1};case Hl:case zl:return{byteLength:2,components:4};case Lr:case kl:case Qn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function dg(i){const e=new WeakMap;function t(c,u){const h=c.array,p=c.usage,m=h.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,h,p),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,u,h){const p=u.array,m=u.updateRanges;if(i.bindBuffer(h,c),m.length===0)i.bufferSubData(h,0,p);else{m.sort((v,E)=>v.start-E.start);let _=0;for(let v=1;v<m.length;v++){const E=m[_],T=m[v];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,m[_]=T)}m.length=_+1;for(let v=0,E=m.length;v<E;v++){const T=m[v];i.bufferSubData(h,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function a(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:r,remove:s,update:a}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,f_=`struct PhysicalMaterial {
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
}`,d_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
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
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:_g,alphatest_fragment:xg,alphatest_pars_fragment:vg,aomap_fragment:yg,aomap_pars_fragment:Mg,batching_pars_vertex:Sg,batching_vertex:Eg,begin_vertex:Tg,beginnormal_vertex:bg,bsdfs:Ag,iridescence_fragment:wg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Dg,color_fragment:Ig,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:Fg,common:Og,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Hg,displacementmap_vertex:zg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Gg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Yg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:o_,envmap_vertex:$g,fog_vertex:Zg,fog_pars_vertex:Jg,fog_fragment:Qg,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:r_,lights_pars_begin:s_,lights_toon_fragment:a_,lights_toon_pars_fragment:c_,lights_phong_fragment:l_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:f_,lights_fragment_begin:d_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:v_,map_fragment:y_,map_pars_fragment:M_,map_particle_fragment:S_,map_particle_pars_fragment:E_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:b_,morphinstance_vertex:A_,morphcolor_vertex:w_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:L_,normal_fragment_maps:D_,normal_pars_fragment:I_,normal_pars_vertex:N_,normal_vertex:U_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:H_,opaque_fragment:z_,packing:V_,premultiplied_alpha_fragment:G_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:$_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:Q_,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:rx,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:cx,uv_pars_fragment:lx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:_x,cube_frag:xx,depth_vert:vx,depth_frag:yx,distanceRGBA_vert:Mx,distanceRGBA_frag:Sx,equirect_vert:Ex,equirect_frag:Tx,linedashed_vert:bx,linedashed_frag:Ax,meshbasic_vert:wx,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Ix,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:kx,meshtoon_frag:Hx,points_vert:zx,points_frag:Vx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},Ee={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},li={basic:{uniforms:yn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:yn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new st(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:yn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:yn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:yn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new st(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:yn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:yn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:yn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:yn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:yn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:yn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:yn([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:yn([Ee.lights,Ee.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};li.physical={uniforms:yn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Yo={r:0,b:0,g:0},Mr=new pi,jx=new at;function Yx(i,e,t,n,r,s,a){const c=new st(0);let u=s===!0?0:1,h,p,m=null,_=0,v=null;function E(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?t:e).get(P)),P}function T(I){let P=!1;const W=E(I);W===null?x(c,u):W&&W.isColor&&(x(W,1),P=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,P){const W=E(P);W&&(W.isCubeTexture||W.mapping===Sa)?(p===void 0&&(p=new En(new bs(1,1,1),new lr({name:"BackgroundCubeMaterial",uniforms:_s(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(k,f,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Mr.copy(P.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,W.isCubeTexture&&W.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),p.material.uniforms.envMap.value=W,p.material.uniforms.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(Mr)),p.material.toneMapped=Rt.getTransfer(W.colorSpace)!==kt,(m!==W||_!==W.version||v!==i.toneMapping)&&(p.material.needsUpdate=!0,m=W,_=W.version,v=i.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null)):W&&W.isTexture&&(h===void 0&&(h=new En(new fo(2,2),new lr({name:"BackgroundMaterial",uniforms:_s(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=W,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(W.colorSpace)!==kt,W.matrixAutoUpdate===!0&&W.updateMatrix(),h.material.uniforms.uvTransform.value.copy(W.matrix),(m!==W||_!==W.version||v!==i.toneMapping)&&(h.material.needsUpdate=!0,m=W,_=W.version,v=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function x(I,P){I.getRGB(Yo,Cf(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,P,a)}function U(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(I,P=1){c.set(I),u=P,x(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(I){u=I,x(c,u)},render:T,addToRenderList:y,dispose:U}}function Kx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null);let s=r,a=!1;function c(R,H,ue,Y,de){let me=!1;const fe=m(Y,ue,H);s!==fe&&(s=fe,h(s.object)),me=v(R,Y,ue,de),me&&E(R,Y,ue,de),de!==null&&e.update(de,i.ELEMENT_ARRAY_BUFFER),(me||a)&&(a=!1,P(R,H,ue,Y),de!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function u(){return i.createVertexArray()}function h(R){return i.bindVertexArray(R)}function p(R){return i.deleteVertexArray(R)}function m(R,H,ue){const Y=ue.wireframe===!0;let de=n[R.id];de===void 0&&(de={},n[R.id]=de);let me=de[H.id];me===void 0&&(me={},de[H.id]=me);let fe=me[Y];return fe===void 0&&(fe=_(u()),me[Y]=fe),fe}function _(R){const H=[],ue=[],Y=[];for(let de=0;de<t;de++)H[de]=0,ue[de]=0,Y[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ue,attributeDivisors:Y,object:R,attributes:{},index:null}}function v(R,H,ue,Y){const de=s.attributes,me=H.attributes;let fe=0;const pe=ue.getAttributes();for(const se in pe)if(pe[se].location>=0){const Ie=de[se];let Ve=me[se];if(Ve===void 0&&(se==="instanceMatrix"&&R.instanceMatrix&&(Ve=R.instanceMatrix),se==="instanceColor"&&R.instanceColor&&(Ve=R.instanceColor)),Ie===void 0||Ie.attribute!==Ve||Ve&&Ie.data!==Ve.data)return!0;fe++}return s.attributesNum!==fe||s.index!==Y}function E(R,H,ue,Y){const de={},me=H.attributes;let fe=0;const pe=ue.getAttributes();for(const se in pe)if(pe[se].location>=0){let Ie=me[se];Ie===void 0&&(se==="instanceMatrix"&&R.instanceMatrix&&(Ie=R.instanceMatrix),se==="instanceColor"&&R.instanceColor&&(Ie=R.instanceColor));const Ve={};Ve.attribute=Ie,Ie&&Ie.data&&(Ve.data=Ie.data),de[se]=Ve,fe++}s.attributes=de,s.attributesNum=fe,s.index=Y}function T(){const R=s.newAttributes;for(let H=0,ue=R.length;H<ue;H++)R[H]=0}function y(R){x(R,0)}function x(R,H){const ue=s.newAttributes,Y=s.enabledAttributes,de=s.attributeDivisors;ue[R]=1,Y[R]===0&&(i.enableVertexAttribArray(R),Y[R]=1),de[R]!==H&&(i.vertexAttribDivisor(R,H),de[R]=H)}function U(){const R=s.newAttributes,H=s.enabledAttributes;for(let ue=0,Y=H.length;ue<Y;ue++)H[ue]!==R[ue]&&(i.disableVertexAttribArray(ue),H[ue]=0)}function I(R,H,ue,Y,de,me,fe){fe===!0?i.vertexAttribIPointer(R,H,ue,de,me):i.vertexAttribPointer(R,H,ue,Y,de,me)}function P(R,H,ue,Y){T();const de=Y.attributes,me=ue.getAttributes(),fe=H.defaultAttributeValues;for(const pe in me){const se=me[pe];if(se.location>=0){let Me=de[pe];if(Me===void 0&&(pe==="instanceMatrix"&&R.instanceMatrix&&(Me=R.instanceMatrix),pe==="instanceColor"&&R.instanceColor&&(Me=R.instanceColor)),Me!==void 0){const Ie=Me.normalized,Ve=Me.itemSize,ct=e.get(Me);if(ct===void 0)continue;const Lt=ct.buffer,le=ct.type,ye=ct.bytesPerElement,Oe=le===i.INT||le===i.UNSIGNED_INT||Me.gpuType===kl;if(Me.isInterleavedBufferAttribute){const be=Me.data,Ke=be.stride,bt=Me.offset;if(be.isInstancedInterleavedBuffer){for(let He=0;He<se.locationSize;He++)x(se.location+He,be.meshPerAttribute);R.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let He=0;He<se.locationSize;He++)y(se.location+He);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let He=0;He<se.locationSize;He++)I(se.location+He,Ve/se.locationSize,le,Ie,Ke*ye,(bt+Ve/se.locationSize*He)*ye,Oe)}else{if(Me.isInstancedBufferAttribute){for(let be=0;be<se.locationSize;be++)x(se.location+be,Me.meshPerAttribute);R.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let be=0;be<se.locationSize;be++)y(se.location+be);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let be=0;be<se.locationSize;be++)I(se.location+be,Ve/se.locationSize,le,Ie,Ve*ye,Ve/se.locationSize*be*ye,Oe)}}else if(fe!==void 0){const Ie=fe[pe];if(Ie!==void 0)switch(Ie.length){case 2:i.vertexAttrib2fv(se.location,Ie);break;case 3:i.vertexAttrib3fv(se.location,Ie);break;case 4:i.vertexAttrib4fv(se.location,Ie);break;default:i.vertexAttrib1fv(se.location,Ie)}}}}U()}function W(){j();for(const R in n){const H=n[R];for(const ue in H){const Y=H[ue];for(const de in Y)p(Y[de].object),delete Y[de];delete H[ue]}delete n[R]}}function k(R){if(n[R.id]===void 0)return;const H=n[R.id];for(const ue in H){const Y=H[ue];for(const de in Y)p(Y[de].object),delete Y[de];delete H[ue]}delete n[R.id]}function f(R){for(const H in n){const ue=n[H];if(ue[R.id]===void 0)continue;const Y=ue[R.id];for(const de in Y)p(Y[de].object),delete Y[de];delete ue[R.id]}}function j(){C(),a=!0,s!==r&&(s=r,h(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:j,resetDefaultState:C,dispose:W,releaseStatesOfGeometry:k,releaseStatesOfProgram:f,initAttributes:T,enableAttribute:y,disableUnusedAttributes:U}}function $x(i,e,t){let n;function r(h){n=h}function s(h,p){i.drawArrays(n,h,p),t.update(p,n,1)}function a(h,p,m){m!==0&&(i.drawArraysInstanced(n,h,p,m),t.update(p,n,m))}function c(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,m);let v=0;for(let E=0;E<m;E++)v+=p[E];t.update(v,n,1)}function u(h,p,m,_){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let E=0;E<h.length;E++)a(h[E],p[E],_[E]);else{v.multiDrawArraysInstancedWEBGL(n,h,0,p,0,_,0,m);let E=0;for(let T=0;T<m;T++)E+=p[T]*_[T];t.update(E,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Zx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(f){return!(f!==Wn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){const j=f===uo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==di&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&f!==Qn&&!j)}function u(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=u(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const m=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:U,maxVaryings:I,maxFragmentUniforms:P,vertexTextures:W,maxSamples:k}}function Jx(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new nr,c=new ot,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const v=m.length!==0||_||n!==0||r;return r=_,n=m.length,v},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,_){t=p(m,_,0)},this.setState=function(m,_,v){const E=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,x=i.get(m);if(!r||E===null||E.length===0||s&&!y)s?p(null):h();else{const U=s?0:n,I=U*4;let P=x.clippingState||null;u.value=P,P=p(E,_,I,v);for(let W=0;W!==I;++W)P[W]=t[W];x.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(m,_,v,E){const T=m!==null?m.length:0;let y=null;if(T!==0){if(y=u.value,E!==!0||y===null){const x=v+T*4,U=_.matrixWorldInverse;c.getNormalMatrix(U),(y===null||y.length<x)&&(y=new Float32Array(x));for(let I=0,P=v;I!==T;++I,P+=4)a.copy(m[I]).applyMatrix4(U,c),a.normal.toArray(y,P),y[P+3]=a.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function Qx(i){let e=new WeakMap;function t(a,c){return c===zc?a.mapping=ds:c===Vc&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const c=a.mapping;if(c===zc||c===Vc)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const h=new gm(u.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){const c=a.target;c.removeEventListener("dispose",r);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ss=4,Th=[.125,.215,.35,.446,.526,.582],Ar=20,gc=new nu,bh=new st;let _c=null,xc=0,vc=0,yc=!1;const Tr=(1+Math.sqrt(5))/2,is=1/Tr,Ah=[new V(-Tr,is,0),new V(Tr,is,0),new V(-is,0,Tr),new V(is,0,Tr),new V(0,Tr,-is),new V(0,Tr,is),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],ev=new V;class wh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:c=ev}=s;_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,r,u,c),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,xc,vc),this._renderer.xr.enabled=yc,e.scissorTest=!1,Ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:uo,format:Wn,colorSpace:An,depthBuffer:!1},r=Rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(s)),this._blurMaterial=nv(s,e,t)}return r}_compileMaterial(e){const t=new En(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,r,s){const u=new Mn(90,1,t,n),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,v=m.toneMapping;m.getClearColor(bh),m.toneMapping=cr,m.autoClear=!1;const E=new Bi({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),T=new En(new bs,E);let y=!1;const x=e.background;x?x.isColor&&(E.color.copy(x),e.background=null,y=!0):(E.color.copy(bh),y=!0);for(let U=0;U<6;U++){const I=U%3;I===0?(u.up.set(0,h[U],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[U],s.y,s.z)):I===1?(u.up.set(0,0,h[U]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[U],s.z)):(u.up.set(0,h[U],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[U]));const P=this._cubeSize;Ko(r,I*P,U>2?P:0,P,P),m.setRenderTarget(r),y&&m.render(T,u),m.render(e,u)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=v,m.autoClear=_,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ds||e.mapping===ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new En(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=e;const u=this._cubeSize;Ko(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,gc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=Ah[(r-s-1)%Ah.length];this._blur(e,s-1,s,a,c)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,c){const u=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new En(this._lodPlanes[r],h),_=h.uniforms,v=this._sizeLods[n]-1,E=isFinite(s)?Math.PI/(2*v):2*Math.PI/(2*Ar-1),T=s/E,y=isFinite(s)?1+Math.floor(p*T):Ar;y>Ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ar}`);const x=[];let U=0;for(let f=0;f<Ar;++f){const j=f/T,C=Math.exp(-j*j/2);x.push(C),f===0?U+=C:f<y&&(U+=2*C)}for(let f=0;f<x.length;f++)x[f]=x[f]/U;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=x,_.latitudinal.value=a==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:I}=this;_.dTheta.value=E,_.mipInt.value=I-n;const P=this._sizeLods[r],W=3*P*(r>I-ss?r-I+ss:0),k=4*(this._cubeSize-P);Ko(t,W,k,3*P,2*P),u.setRenderTarget(t),u.render(m,gc)}}function tv(i){const e=[],t=[],n=[];let r=i;const s=i-ss+1+Th.length;for(let a=0;a<s;a++){const c=Math.pow(2,r);t.push(c);let u=1/c;a>i-ss?u=Th[a-i+ss-1]:a===0&&(u=0),n.push(u);const h=1/(c-2),p=-h,m=1+h,_=[p,p,m,p,m,m,p,p,m,m,p,m],v=6,E=6,T=3,y=2,x=1,U=new Float32Array(T*E*v),I=new Float32Array(y*E*v),P=new Float32Array(x*E*v);for(let k=0;k<v;k++){const f=k%3*2/3-1,j=k>2?0:-1,C=[f,j,0,f+2/3,j,0,f+2/3,j+1,0,f,j,0,f+2/3,j+1,0,f,j+1,0];U.set(C,T*E*k),I.set(_,y*E*k);const R=[k,k,k,k,k,k];P.set(R,x*E*k)}const W=new vi;W.setAttribute("position",new bn(U,T)),W.setAttribute("uv",new bn(I,y)),W.setAttribute("faceIndex",new bn(P,x)),e.push(W),r>ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rh(i,e,t){const n=new Dr(i,e,t);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function nv(i,e,t){const n=new Float32Array(Ar),r=new V(0,1,0);return new lr({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:su(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Ch(){return new lr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Ph(){return new lr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function iv(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){const u=c.mapping,h=u===zc||u===Vc,p=u===ds||u===ps;if(h||p){let m=e.get(c);const _=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return t===null&&(t=new wh(i)),m=h?t.fromEquirectangular(c,m):t.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{const v=c.image;return h&&v&&v.height>0||p&&v&&r(v)?(t===null&&(t=new wh(i)),m=h?t.fromEquirectangular(c):t.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",s),m.texture):null}}}return c}function r(c){let u=0;const h=6;for(let p=0;p<h;p++)c[p]!==void 0&&u++;return u===h}function s(c){const u=c.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&sa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function sv(i,e,t,n){const r={},s=new WeakMap;function a(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",a),delete r[_.id];const v=s.get(_);v&&(e.remove(v),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function u(m){const _=m.attributes;for(const v in _)e.update(_[v],i.ARRAY_BUFFER)}function h(m){const _=[],v=m.index,E=m.attributes.position;let T=0;if(v!==null){const U=v.array;T=v.version;for(let I=0,P=U.length;I<P;I+=3){const W=U[I+0],k=U[I+1],f=U[I+2];_.push(W,k,k,f,f,W)}}else if(E!==void 0){const U=E.array;T=E.version;for(let I=0,P=U.length/3-1;I<P;I+=3){const W=I+0,k=I+1,f=I+2;_.push(W,k,k,f,f,W)}}else return;const y=new(Ef(_)?Rf:wf)(_,1);y.version=T;const x=s.get(m);x&&e.remove(x),s.set(m,y)}function p(m){const _=s.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&h(m)}else h(m);return s.get(m)}return{get:c,update:u,getWireframeAttribute:p}}function ov(i,e,t){let n;function r(_){n=_}let s,a;function c(_){s=_.type,a=_.bytesPerElement}function u(_,v){i.drawElements(n,v,s,_*a),t.update(v,n,1)}function h(_,v,E){E!==0&&(i.drawElementsInstanced(n,v,s,_*a,E),t.update(v,n,E))}function p(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,s,_,0,E);let y=0;for(let x=0;x<E;x++)y+=v[x];t.update(y,n,1)}function m(_,v,E,T){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<_.length;x++)h(_[x]/a,v[x],T[x]);else{y.multiDrawElementsInstancedWEBGL(n,v,0,s,_,0,T,0,E);let x=0;for(let U=0;U<E;U++)x+=v[U]*T[U];t.update(x,n,1)}}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function av(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function cv(i,e,t){const n=new WeakMap,r=new It;function s(a,c,u){const h=a.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0;let _=n.get(c);if(_===void 0||_.count!==m){let R=function(){j.dispose(),n.delete(c),c.removeEventListener("dispose",R)};var v=R;_!==void 0&&_.texture.dispose();const E=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],U=c.morphAttributes.normal||[],I=c.morphAttributes.color||[];let P=0;E===!0&&(P=1),T===!0&&(P=2),y===!0&&(P=3);let W=c.attributes.position.count*P,k=1;W>e.maxTextureSize&&(k=Math.ceil(W/e.maxTextureSize),W=e.maxTextureSize);const f=new Float32Array(W*k*4*m),j=new Tf(f,W,k,m);j.type=Qn,j.needsUpdate=!0;const C=P*4;for(let H=0;H<m;H++){const ue=x[H],Y=U[H],de=I[H],me=W*k*4*H;for(let fe=0;fe<ue.count;fe++){const pe=fe*C;E===!0&&(r.fromBufferAttribute(ue,fe),f[me+pe+0]=r.x,f[me+pe+1]=r.y,f[me+pe+2]=r.z,f[me+pe+3]=0),T===!0&&(r.fromBufferAttribute(Y,fe),f[me+pe+4]=r.x,f[me+pe+5]=r.y,f[me+pe+6]=r.z,f[me+pe+7]=0),y===!0&&(r.fromBufferAttribute(de,fe),f[me+pe+8]=r.x,f[me+pe+9]=r.y,f[me+pe+10]=r.z,f[me+pe+11]=de.itemSize===4?r.w:1)}}_={count:m,texture:j,size:new rt(W,k)},n.set(c,_),c.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const T=c.morphTargetsRelative?1:1-E;u.getUniforms().setValue(i,"morphTargetBaseInfluence",T),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function lv(i,e,t,n){let r=new WeakMap;function s(u){const h=n.render.frame,p=u.geometry,m=e.get(u,p);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const _=u.skeleton;r.get(_)!==h&&(_.update(),r.set(_,h))}return m}function a(){r=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}const Gf=new un,Lh=new Ff(1,1),Wf=new Tf,Xf=new Qp,qf=new Lf,Dh=[],Ih=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function Rs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Dh[r];if(s===void 0&&(s=new Float32Array(r),Dh[r]=s),e!==0){n.toArray(s,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(s,c)}return s}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),nn(t,n)}}function mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),nn(t,n)}}function gv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),nn(t,n)}}function _v(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Mv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function bv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=Sf,s=Lh):s=Gf,t.setTexture2D(e||s,r)}function Av(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xf,r)}function wv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qf,r)}function Rv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wf,r)}function Cv(i){switch(i){case 5126:return uv;case 35664:return hv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return _v;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){const t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Dv(i,e){const t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){const t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Nv(i,e){const t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uv(i,e){const t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){const t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ov(i,e){i.uniform1iv(this.addr,e)}function Bv(i,e){i.uniform2iv(this.addr,e)}function kv(i,e){i.uniform3iv(this.addr,e)}function Hv(i,e){i.uniform4iv(this.addr,e)}function zv(i,e){i.uniform1uiv(this.addr,e)}function Vv(i,e){i.uniform2uiv(this.addr,e)}function Gv(i,e){i.uniform3uiv(this.addr,e)}function Wv(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){const n=this.cache,r=e.length,s=Ea(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Gf,s[a])}function qv(i,e,t){const n=this.cache,r=e.length,s=Ea(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Xf,s[a])}function jv(i,e,t){const n=this.cache,r=e.length,s=Ea(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qf,s[a])}function Yv(i,e,t){const n=this.cache,r=e.length,s=Ea(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Wf,s[a])}function Kv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Iv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return zv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Yv}}class $v{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}}class Jv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const c=r[s];c.setValue(e,t[c.id],n)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){const n=i.name,r=n.length;for(Mc.lastIndex=0;;){const s=Mc.exec(n),a=Mc.lastIndex;let c=s[1];const u=s[2]==="]",h=s[3];if(u&&(c=c|0),h===void 0||h==="["&&a+2===r){Oh(t,h===void 0?new $v(c,i,e):new Zv(c,i,e));break}else{let m=t.map[c];m===void 0&&(m=new Jv(c),Oh(t,m)),t=m}}}class oa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Qv(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const c=t[s],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Bh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const e0=37297;let t0=0;function n0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}const kh=new ot;function i0(i){Rt._getMatrix(kh,Rt.workingColorSpace,i);const e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case fa:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+n0(i.getShaderSource(e),a)}else return r}function r0(i,e){const t=i0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s0(i,e){let t;switch(e){case cp:t="Linear";break;case lp:t="Reinhard";break;case up:t="Cineon";break;case hp:t="ACESFilmic";break;case dp:t="AgX";break;case pp:t="Neutral";break;case fp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $o=new V;function o0(){Rt.getLuminanceCoefficients($o);const i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function c0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Ks(i){return i!==""}function zh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(u0,f0)}const h0=new Map;function f0(i,e){let t=ut[e];if(t===void 0){const n=h0.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vl(t)}const d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(d0,p0)}function p0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function g0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case Sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function x0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case op:e="ENVMAP_BLENDING_MIX";break;case ap:e="ENVMAP_BLENDING_ADD";break}return e}function v0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function y0(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,c=t.fragmentShader;const u=m0(t),h=g0(t),p=_0(t),m=x0(t),_=v0(t),v=a0(t),E=c0(s),T=r.createProgram();let y,x,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ks).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ks).join(`
`),x.length>0&&(x+=`
`)):(y=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),x=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?ut.tonemapping_pars_fragment:"",t.toneMapping!==cr?s0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,r0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=vl(a),a=zh(a,t),a=Vh(a,t),c=vl(c),c=zh(c,t),c=Vh(c,t),a=Gh(a),c=Gh(c),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const I=U+y+a,P=U+x+c,W=Bh(r,r.VERTEX_SHADER,I),k=Bh(r,r.FRAGMENT_SHADER,P);r.attachShader(T,W),r.attachShader(T,k),t.index0AttributeName!==void 0?r.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function f(H){if(i.debug.checkShaderErrors){const ue=r.getProgramInfoLog(T).trim(),Y=r.getShaderInfoLog(W).trim(),de=r.getShaderInfoLog(k).trim();let me=!0,fe=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(me=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,T,W,k);else{const pe=Hh(r,W,"vertex"),se=Hh(r,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ue+`
`+pe+`
`+se)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(Y===""||de==="")&&(fe=!1);fe&&(H.diagnostics={runnable:me,programLog:ue,vertexShader:{log:Y,prefix:y},fragmentShader:{log:de,prefix:x}})}r.deleteShader(W),r.deleteShader(k),j=new oa(r,T),C=l0(r,T)}let j;this.getUniforms=function(){return j===void 0&&f(this),j};let C;this.getAttributes=function(){return C===void 0&&f(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(T,e0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=W,this.fragmentShader=k,this}let M0=0;class S0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}}class E0{constructor(e){this.id=M0++,this.code=e,this.usedTimes=0}}function T0(i,e,t,n,r,s,a){const c=new bf,u=new S0,h=new Set,p=[],m=r.logarithmicDepthBuffer,_=r.vertexTextures;let v=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(C){return h.add(C),C===0?"uv":`uv${C}`}function y(C,R,H,ue,Y){const de=ue.fog,me=Y.geometry,fe=C.isMeshStandardMaterial?ue.environment:null,pe=(C.isMeshStandardMaterial?t:e).get(C.envMap||fe),se=pe&&pe.mapping===Sa?pe.image.height:null,Me=E[C.type];C.precision!==null&&(v=r.getMaxPrecision(C.precision),v!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",v,"instead."));const Ie=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Ve=Ie!==void 0?Ie.length:0;let ct=0;me.morphAttributes.position!==void 0&&(ct=1),me.morphAttributes.normal!==void 0&&(ct=2),me.morphAttributes.color!==void 0&&(ct=3);let Lt,le,ye,Oe;if(Me){const Dt=li[Me];Lt=Dt.vertexShader,le=Dt.fragmentShader}else Lt=C.vertexShader,le=C.fragmentShader,u.update(C),ye=u.getVertexShaderID(C),Oe=u.getFragmentShaderID(C);const be=i.getRenderTarget(),Ke=i.state.buffers.depth.getReversed(),bt=Y.isInstancedMesh===!0,He=Y.isBatchedMesh===!0,qt=!!C.map,Nt=!!C.matcap,ht=!!pe,O=!!C.aoMap,wn=!!C.lightMap,gt=!!C.bumpMap,ft=!!C.normalMap,Fe=!!C.displacementMap,zt=!!C.emissiveMap,Ge=!!C.metalnessMap,D=!!C.roughnessMap,A=C.anisotropy>0,$=C.clearcoat>0,ce=C.dispersion>0,Z=C.iridescence>0,re=C.sheen>0,ke=C.transmission>0,Ae=A&&!!C.anisotropyMap,$e=$&&!!C.clearcoatMap,Ze=$&&!!C.clearcoatNormalMap,_e=$&&!!C.clearcoatRoughnessMap,De=Z&&!!C.iridescenceMap,ze=Z&&!!C.iridescenceThicknessMap,je=re&&!!C.sheenColorMap,Le=re&&!!C.sheenRoughnessMap,St=!!C.specularMap,nt=!!C.specularColorMap,Ut=!!C.specularIntensityMap,G=ke&&!!C.transmissionMap,we=ke&&!!C.thicknessMap,ie=!!C.gradientMap,he=!!C.alphaMap,Re=C.alphaTest>0,Te=!!C.alphaHash,qe=!!C.extensions;let _t=cr;C.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(_t=i.toneMapping);const Kt={shaderID:Me,shaderType:C.type,shaderName:C.name,vertexShader:Lt,fragmentShader:le,defines:C.defines,customVertexShaderID:ye,customFragmentShaderID:Oe,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:v,batching:He,batchingColor:He&&Y._colorsTexture!==null,instancing:bt,instancingColor:bt&&Y.instanceColor!==null,instancingMorph:bt&&Y.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:An,alphaToCoverage:!!C.alphaToCoverage,map:qt,matcap:Nt,envMap:ht,envMapMode:ht&&pe.mapping,envMapCubeUVHeight:se,aoMap:O,lightMap:wn,bumpMap:gt,normalMap:ft,displacementMap:_&&Fe,emissiveMap:zt,normalMapObjectSpace:ft&&C.normalMapType===yp,normalMapTangentSpace:ft&&C.normalMapType===Mf,metalnessMap:Ge,roughnessMap:D,anisotropy:A,anisotropyMap:Ae,clearcoat:$,clearcoatMap:$e,clearcoatNormalMap:Ze,clearcoatRoughnessMap:_e,dispersion:ce,iridescence:Z,iridescenceMap:De,iridescenceThicknessMap:ze,sheen:re,sheenColorMap:je,sheenRoughnessMap:Le,specularMap:St,specularColorMap:nt,specularIntensityMap:Ut,transmission:ke,transmissionMap:G,thicknessMap:we,gradientMap:ie,opaque:C.transparent===!1&&C.blending===cs&&C.alphaToCoverage===!1,alphaMap:he,alphaTest:Re,alphaHash:Te,combine:C.combine,mapUv:qt&&T(C.map.channel),aoMapUv:O&&T(C.aoMap.channel),lightMapUv:wn&&T(C.lightMap.channel),bumpMapUv:gt&&T(C.bumpMap.channel),normalMapUv:ft&&T(C.normalMap.channel),displacementMapUv:Fe&&T(C.displacementMap.channel),emissiveMapUv:zt&&T(C.emissiveMap.channel),metalnessMapUv:Ge&&T(C.metalnessMap.channel),roughnessMapUv:D&&T(C.roughnessMap.channel),anisotropyMapUv:Ae&&T(C.anisotropyMap.channel),clearcoatMapUv:$e&&T(C.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&T(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&T(C.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&T(C.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&T(C.iridescenceThicknessMap.channel),sheenColorMapUv:je&&T(C.sheenColorMap.channel),sheenRoughnessMapUv:Le&&T(C.sheenRoughnessMap.channel),specularMapUv:St&&T(C.specularMap.channel),specularColorMapUv:nt&&T(C.specularColorMap.channel),specularIntensityMapUv:Ut&&T(C.specularIntensityMap.channel),transmissionMapUv:G&&T(C.transmissionMap.channel),thicknessMapUv:we&&T(C.thicknessMap.channel),alphaMapUv:he&&T(C.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(ft||A),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!me.attributes.uv&&(qt||he),fog:!!de,useFog:C.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Ke,skinning:Y.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:ct,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:qt&&C.map.isVideoTexture===!0&&Rt.getTransfer(C.map.colorSpace)===kt,decodeVideoTextureEmissive:zt&&C.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(C.emissiveMap.colorSpace)===kt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===$n,flipSided:C.side===Dn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:qe&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&C.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Kt.vertexUv1s=h.has(1),Kt.vertexUv2s=h.has(2),Kt.vertexUv3s=h.has(3),h.clear(),Kt}function x(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)R.push(H),R.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(U(R,C),I(R,C),R.push(i.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function U(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function I(C,R){c.disableAll(),R.supportsVertexTextures&&c.enable(0),R.instancing&&c.enable(1),R.instancingColor&&c.enable(2),R.instancingMorph&&c.enable(3),R.matcap&&c.enable(4),R.envMap&&c.enable(5),R.normalMapObjectSpace&&c.enable(6),R.normalMapTangentSpace&&c.enable(7),R.clearcoat&&c.enable(8),R.iridescence&&c.enable(9),R.alphaTest&&c.enable(10),R.vertexColors&&c.enable(11),R.vertexAlphas&&c.enable(12),R.vertexUv1s&&c.enable(13),R.vertexUv2s&&c.enable(14),R.vertexUv3s&&c.enable(15),R.vertexTangents&&c.enable(16),R.anisotropy&&c.enable(17),R.alphaHash&&c.enable(18),R.batching&&c.enable(19),R.dispersion&&c.enable(20),R.batchingColor&&c.enable(21),C.push(c.mask),c.disableAll(),R.fog&&c.enable(0),R.useFog&&c.enable(1),R.flatShading&&c.enable(2),R.logarithmicDepthBuffer&&c.enable(3),R.reverseDepthBuffer&&c.enable(4),R.skinning&&c.enable(5),R.morphTargets&&c.enable(6),R.morphNormals&&c.enable(7),R.morphColors&&c.enable(8),R.premultipliedAlpha&&c.enable(9),R.shadowMapEnabled&&c.enable(10),R.doubleSided&&c.enable(11),R.flipSided&&c.enable(12),R.useDepthPacking&&c.enable(13),R.dithering&&c.enable(14),R.transmission&&c.enable(15),R.sheen&&c.enable(16),R.opaque&&c.enable(17),R.pointsUvs&&c.enable(18),R.decodeVideoTexture&&c.enable(19),R.decodeVideoTextureEmissive&&c.enable(20),R.alphaToCoverage&&c.enable(21),C.push(c.mask)}function P(C){const R=E[C.type];let H;if(R){const ue=li[R];H=fm.clone(ue.uniforms)}else H=C.uniforms;return H}function W(C,R){let H;for(let ue=0,Y=p.length;ue<Y;ue++){const de=p[ue];if(de.cacheKey===R){H=de,++H.usedTimes;break}}return H===void 0&&(H=new y0(i,R,C,s),p.push(H)),H}function k(C){if(--C.usedTimes===0){const R=p.indexOf(C);p[R]=p[p.length-1],p.pop(),C.destroy()}}function f(C){u.remove(C)}function j(){u.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:P,acquireProgram:W,releaseProgram:k,releaseShaderCache:f,programs:p,dispose:j}}function b0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function r(a,c,u){i.get(a)[c]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(m,_,v,E,T,y){let x=i[e];return x===void 0?(x={id:m.id,object:m,geometry:_,material:v,groupOrder:E,renderOrder:m.renderOrder,z:T,group:y},i[e]=x):(x.id=m.id,x.object=m,x.geometry=_,x.material=v,x.groupOrder=E,x.renderOrder=m.renderOrder,x.z=T,x.group=y),e++,x}function c(m,_,v,E,T,y){const x=a(m,_,v,E,T,y);v.transmission>0?n.push(x):v.transparent===!0?r.push(x):t.push(x)}function u(m,_,v,E,T,y){const x=a(m,_,v,E,T,y);v.transmission>0?n.unshift(x):v.transparent===!0?r.unshift(x):t.unshift(x)}function h(m,_){t.length>1&&t.sort(m||A0),n.length>1&&n.sort(_||Xh),r.length>1&&r.sort(_||Xh)}function p(){for(let m=e,_=i.length;m<_;m++){const v=i[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:p,sort:h}}function w0(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new qh,i.set(n,[a])):r>=s.length?(a=new qh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new st};break;case"SpotLight":t={position:new V,direction:new V,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function C0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let P0=0;function L0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D0(i){const e=new R0,t=C0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new V);const r=new V,s=new at,a=new at;function c(h){let p=0,m=0,_=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let v=0,E=0,T=0,y=0,x=0,U=0,I=0,P=0,W=0,k=0,f=0;h.sort(L0);for(let C=0,R=h.length;C<R;C++){const H=h[C],ue=H.color,Y=H.intensity,de=H.distance,me=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)p+=ue.r*Y,m+=ue.g*Y,_+=ue.b*Y;else if(H.isLightProbe){for(let fe=0;fe<9;fe++)n.probe[fe].addScaledVector(H.sh.coefficients[fe],Y);f++}else if(H.isDirectionalLight){const fe=e.get(H);if(fe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const pe=H.shadow,se=t.get(H);se.shadowIntensity=pe.intensity,se.shadowBias=pe.bias,se.shadowNormalBias=pe.normalBias,se.shadowRadius=pe.radius,se.shadowMapSize=pe.mapSize,n.directionalShadow[v]=se,n.directionalShadowMap[v]=me,n.directionalShadowMatrix[v]=H.shadow.matrix,U++}n.directional[v]=fe,v++}else if(H.isSpotLight){const fe=e.get(H);fe.position.setFromMatrixPosition(H.matrixWorld),fe.color.copy(ue).multiplyScalar(Y),fe.distance=de,fe.coneCos=Math.cos(H.angle),fe.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),fe.decay=H.decay,n.spot[T]=fe;const pe=H.shadow;if(H.map&&(n.spotLightMap[W]=H.map,W++,pe.updateMatrices(H),H.castShadow&&k++),n.spotLightMatrix[T]=pe.matrix,H.castShadow){const se=t.get(H);se.shadowIntensity=pe.intensity,se.shadowBias=pe.bias,se.shadowNormalBias=pe.normalBias,se.shadowRadius=pe.radius,se.shadowMapSize=pe.mapSize,n.spotShadow[T]=se,n.spotShadowMap[T]=me,P++}T++}else if(H.isRectAreaLight){const fe=e.get(H);fe.color.copy(ue).multiplyScalar(Y),fe.halfWidth.set(H.width*.5,0,0),fe.halfHeight.set(0,H.height*.5,0),n.rectArea[y]=fe,y++}else if(H.isPointLight){const fe=e.get(H);if(fe.color.copy(H.color).multiplyScalar(H.intensity),fe.distance=H.distance,fe.decay=H.decay,H.castShadow){const pe=H.shadow,se=t.get(H);se.shadowIntensity=pe.intensity,se.shadowBias=pe.bias,se.shadowNormalBias=pe.normalBias,se.shadowRadius=pe.radius,se.shadowMapSize=pe.mapSize,se.shadowCameraNear=pe.camera.near,se.shadowCameraFar=pe.camera.far,n.pointShadow[E]=se,n.pointShadowMap[E]=me,n.pointShadowMatrix[E]=H.shadow.matrix,I++}n.point[E]=fe,E++}else if(H.isHemisphereLight){const fe=e.get(H);fe.skyColor.copy(H.color).multiplyScalar(Y),fe.groundColor.copy(H.groundColor).multiplyScalar(Y),n.hemi[x]=fe,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=_;const j=n.hash;(j.directionalLength!==v||j.pointLength!==E||j.spotLength!==T||j.rectAreaLength!==y||j.hemiLength!==x||j.numDirectionalShadows!==U||j.numPointShadows!==I||j.numSpotShadows!==P||j.numSpotMaps!==W||j.numLightProbes!==f)&&(n.directional.length=v,n.spot.length=T,n.rectArea.length=y,n.point.length=E,n.hemi.length=x,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=P+W-k,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=f,j.directionalLength=v,j.pointLength=E,j.spotLength=T,j.rectAreaLength=y,j.hemiLength=x,j.numDirectionalShadows=U,j.numPointShadows=I,j.numSpotShadows=P,j.numSpotMaps=W,j.numLightProbes=f,n.version=P0++)}function u(h,p){let m=0,_=0,v=0,E=0,T=0;const y=p.matrixWorldInverse;for(let x=0,U=h.length;x<U;x++){const I=h[x];if(I.isDirectionalLight){const P=n.directional[m];P.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),m++}else if(I.isSpotLight){const P=n.spot[v];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),v++}else if(I.isRectAreaLight){const P=n.rectArea[E];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(y),a.identity(),s.copy(I.matrixWorld),s.premultiply(y),a.extractRotation(s),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),E++}else if(I.isPointLight){const P=n.point[_];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(y),_++}else if(I.isHemisphereLight){const P=n.hemi[T];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(y),T++}}}return{setup:c,setupView:u,state:n}}function jh(i){const e=new D0(i),t=[],n=[];function r(p){h.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function c(){e.setup(t)}function u(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:a}}function I0(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let c;return a===void 0?(c=new jh(i),e.set(r,[c])):s>=a.length?(c=new jh(i),a.push(c)):c=a[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function F0(i,e,t){let n=new $l;const r=new rt,s=new rt,a=new It,c=new Pm({depthPacking:vp}),u=new Lm,h={},p=t.maxTextureSize,m={[zi]:Dn,[Dn]:zi,[$n]:$n},_=new lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:N0,fragmentShader:U0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const E=new vi;E.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new En(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let x=this.type;this.render=function(k,f,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;const C=i.getRenderTarget(),R=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),ue=i.state;ue.setBlending(ar),ue.buffers.color.setClear(1,1,1,1),ue.buffers.depth.setTest(!0),ue.setScissorTest(!1);const Y=x!==Ii&&this.type===Ii,de=x===Ii&&this.type!==Ii;for(let me=0,fe=k.length;me<fe;me++){const pe=k[me],se=pe.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;r.copy(se.mapSize);const Me=se.getFrameExtents();if(r.multiply(Me),s.copy(se.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/Me.x),r.x=s.x*Me.x,se.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/Me.y),r.y=s.y*Me.y,se.mapSize.y=s.y)),se.map===null||Y===!0||de===!0){const Ve=this.type!==Ii?{minFilter:Tn,magFilter:Tn}:{};se.map!==null&&se.map.dispose(),se.map=new Dr(r.x,r.y,Ve),se.map.texture.name=pe.name+".shadowMap",se.camera.updateProjectionMatrix()}i.setRenderTarget(se.map),i.clear();const Ie=se.getViewportCount();for(let Ve=0;Ve<Ie;Ve++){const ct=se.getViewport(Ve);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),ue.viewport(a),se.updateMatrices(pe,Ve),n=se.getFrustum(),P(f,j,se.camera,pe,this.type)}se.isPointLightShadow!==!0&&this.type===Ii&&U(se,j),se.needsUpdate=!1}x=this.type,y.needsUpdate=!1,i.setRenderTarget(C,R,H)};function U(k,f){const j=e.update(T);_.defines.VSM_SAMPLES!==k.blurSamples&&(_.defines.VSM_SAMPLES=k.blurSamples,v.defines.VSM_SAMPLES=k.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Dr(r.x,r.y)),_.uniforms.shadow_pass.value=k.map.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(f,null,j,_,T,null),v.uniforms.shadow_pass.value=k.mapPass.texture,v.uniforms.resolution.value=k.mapSize,v.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(f,null,j,v,T,null)}function I(k,f,j,C){let R=null;const H=j.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(H!==void 0)R=H;else if(R=j.isPointLight===!0?u:c,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const ue=R.uuid,Y=f.uuid;let de=h[ue];de===void 0&&(de={},h[ue]=de);let me=de[Y];me===void 0&&(me=R.clone(),de[Y]=me,f.addEventListener("dispose",W)),R=me}if(R.visible=f.visible,R.wireframe=f.wireframe,C===Ii?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:m[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,j.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ue=i.properties.get(R);ue.light=j}return R}function P(k,f,j,C,R){if(k.visible===!1)return;if(k.layers.test(f.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&R===Ii)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,k.matrixWorld);const Y=e.update(k),de=k.material;if(Array.isArray(de)){const me=Y.groups;for(let fe=0,pe=me.length;fe<pe;fe++){const se=me[fe],Me=de[se.materialIndex];if(Me&&Me.visible){const Ie=I(k,Me,C,R);k.onBeforeShadow(i,k,f,j,Y,Ie,se),i.renderBufferDirect(j,null,Y,Ie,k,se),k.onAfterShadow(i,k,f,j,Y,Ie,se)}}}else if(de.visible){const me=I(k,de,C,R);k.onBeforeShadow(i,k,f,j,Y,me,null),i.renderBufferDirect(j,null,Y,me,k,null),k.onAfterShadow(i,k,f,j,Y,me,null)}}const ue=k.children;for(let Y=0,de=ue.length;Y<de;Y++)P(ue[Y],f,j,C,R)}function W(k){k.target.removeEventListener("dispose",W);for(const j in h){const C=h[j],R=k.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const O0={[Nc]:Uc,[Fc]:kc,[Oc]:Hc,[fs]:Bc,[Uc]:Nc,[kc]:Fc,[Hc]:Oc,[Bc]:fs};function B0(i,e){function t(){let G=!1;const we=new It;let ie=null;const he=new It(0,0,0,0);return{setMask:function(Re){ie!==Re&&!G&&(i.colorMask(Re,Re,Re,Re),ie=Re)},setLocked:function(Re){G=Re},setClear:function(Re,Te,qe,_t,Kt){Kt===!0&&(Re*=_t,Te*=_t,qe*=_t),we.set(Re,Te,qe,_t),he.equals(we)===!1&&(i.clearColor(Re,Te,qe,_t),he.copy(we))},reset:function(){G=!1,ie=null,he.set(-1,0,0,0)}}}function n(){let G=!1,we=!1,ie=null,he=null,Re=null;return{setReversed:function(Te){if(we!==Te){const qe=e.get("EXT_clip_control");Te?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),we=Te;const _t=Re;Re=null,this.setClear(_t)}},getReversed:function(){return we},setTest:function(Te){Te?be(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(Te){ie!==Te&&!G&&(i.depthMask(Te),ie=Te)},setFunc:function(Te){if(we&&(Te=O0[Te]),he!==Te){switch(Te){case Nc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Oc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case Hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Te}},setLocked:function(Te){G=Te},setClear:function(Te){Re!==Te&&(we&&(Te=1-Te),i.clearDepth(Te),Re=Te)},reset:function(){G=!1,ie=null,he=null,Re=null,we=!1}}}function r(){let G=!1,we=null,ie=null,he=null,Re=null,Te=null,qe=null,_t=null,Kt=null;return{setTest:function(Dt){G||(Dt?be(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Dt){we!==Dt&&!G&&(i.stencilMask(Dt),we=Dt)},setFunc:function(Dt,Rn,Bn){(ie!==Dt||he!==Rn||Re!==Bn)&&(i.stencilFunc(Dt,Rn,Bn),ie=Dt,he=Rn,Re=Bn)},setOp:function(Dt,Rn,Bn){(Te!==Dt||qe!==Rn||_t!==Bn)&&(i.stencilOp(Dt,Rn,Bn),Te=Dt,qe=Rn,_t=Bn)},setLocked:function(Dt){G=Dt},setClear:function(Dt){Kt!==Dt&&(i.clearStencil(Dt),Kt=Dt)},reset:function(){G=!1,we=null,ie=null,he=null,Re=null,Te=null,qe=null,_t=null,Kt=null}}}const s=new t,a=new n,c=new r,u=new WeakMap,h=new WeakMap;let p={},m={},_=new WeakMap,v=[],E=null,T=!1,y=null,x=null,U=null,I=null,P=null,W=null,k=null,f=new st(0,0,0),j=0,C=!1,R=null,H=null,ue=null,Y=null,de=null;const me=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let fe=!1,pe=0;const se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(se)[1]),fe=pe>=1):se.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),fe=pe>=2);let Me=null,Ie={};const Ve=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Lt=new It().fromArray(Ve),le=new It().fromArray(ct);function ye(G,we,ie,he){const Re=new Uint8Array(4),Te=i.createTexture();i.bindTexture(G,Te),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ie;qe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(we+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Te}const Oe={};Oe[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),c.setClear(0),be(i.DEPTH_TEST),a.setFunc(fs),gt(!1),ft(Ru),be(i.CULL_FACE),O(ar);function be(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function Ke(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function bt(G,we){return m[G]!==we?(i.bindFramebuffer(G,we),m[G]=we,G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=we),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=we),!0):!1}function He(G,we){let ie=v,he=!1;if(G){ie=_.get(we),ie===void 0&&(ie=[],_.set(we,ie));const Re=G.textures;if(ie.length!==Re.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,qe=Re.length;Te<qe;Te++)ie[Te]=i.COLOR_ATTACHMENT0+Te;ie.length=Re.length,he=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,he=!0);he&&i.drawBuffers(ie)}function qt(G){return E!==G?(i.useProgram(G),E=G,!0):!1}const Nt={[br]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};Nt[Xd]=i.MIN,Nt[qd]=i.MAX;const ht={[jd]:i.ZERO,[Yd]:i.ONE,[Kd]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[$d]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(G,we,ie,he,Re,Te,qe,_t,Kt,Dt){if(G===ar){T===!0&&(Ke(i.BLEND),T=!1);return}if(T===!1&&(be(i.BLEND),T=!0),G!==Vd){if(G!==y||Dt!==C){if((x!==br||P!==br)&&(i.blendEquation(i.FUNC_ADD),x=br,P=br),Dt)switch(G){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}U=null,I=null,W=null,k=null,f.set(0,0,0),j=0,y=G,C=Dt}return}Re=Re||we,Te=Te||ie,qe=qe||he,(we!==x||Re!==P)&&(i.blendEquationSeparate(Nt[we],Nt[Re]),x=we,P=Re),(ie!==U||he!==I||Te!==W||qe!==k)&&(i.blendFuncSeparate(ht[ie],ht[he],ht[Te],ht[qe]),U=ie,I=he,W=Te,k=qe),(_t.equals(f)===!1||Kt!==j)&&(i.blendColor(_t.r,_t.g,_t.b,Kt),f.copy(_t),j=Kt),y=G,C=!1}function wn(G,we){G.side===$n?Ke(i.CULL_FACE):be(i.CULL_FACE);let ie=G.side===Dn;we&&(ie=!ie),gt(ie),G.blending===cs&&G.transparent===!1?O(ar):O(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const he=G.stencilWrite;c.setTest(he),he&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(G){R!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),R=G)}function ft(G){G!==kd?(be(i.CULL_FACE),G!==H&&(G===Ru?i.cullFace(i.BACK):G===Hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),H=G}function Fe(G){G!==ue&&(fe&&i.lineWidth(G),ue=G)}function zt(G,we,ie){G?(be(i.POLYGON_OFFSET_FILL),(Y!==we||de!==ie)&&(i.polygonOffset(we,ie),Y=we,de=ie)):Ke(i.POLYGON_OFFSET_FILL)}function Ge(G){G?be(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function D(G){G===void 0&&(G=i.TEXTURE0+me-1),Me!==G&&(i.activeTexture(G),Me=G)}function A(G,we,ie){ie===void 0&&(Me===null?ie=i.TEXTURE0+me-1:ie=Me);let he=Ie[ie];he===void 0&&(he={type:void 0,texture:void 0},Ie[ie]=he),(he.type!==G||he.texture!==we)&&(Me!==ie&&(i.activeTexture(ie),Me=ie),i.bindTexture(G,we||Oe[G]),he.type=G,he.texture=we)}function $(){const G=Ie[Me];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ze(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(G){Lt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Lt.copy(G))}function Le(G){le.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),le.copy(G))}function St(G,we){let ie=h.get(we);ie===void 0&&(ie=new WeakMap,h.set(we,ie));let he=ie.get(G);he===void 0&&(he=i.getUniformBlockIndex(we,G.name),ie.set(G,he))}function nt(G,we){const he=h.get(we).get(G);u.get(we)!==he&&(i.uniformBlockBinding(we,he,G.__bindingPointIndex),u.set(we,he))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Me=null,Ie={},m={},_=new WeakMap,v=[],E=null,T=!1,y=null,x=null,U=null,I=null,P=null,W=null,k=null,f=new st(0,0,0),j=0,C=!1,R=null,H=null,ue=null,Y=null,de=null,Lt.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),c.reset()}return{buffers:{color:s,depth:a,stencil:c},enable:be,disable:Ke,bindFramebuffer:bt,drawBuffers:He,useProgram:qt,setBlending:O,setMaterial:wn,setFlipSided:gt,setCullFace:ft,setLineWidth:Fe,setPolygonOffset:zt,setScissorTest:Ge,activeTexture:D,bindTexture:A,unbindTexture:$,compressedTexImage2D:ce,compressedTexImage3D:Z,texImage2D:De,texImage3D:ze,updateUBOMapping:St,uniformBlockBinding:nt,texStorage2D:Ze,texStorage3D:_e,texSubImage2D:re,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:$e,scissor:je,viewport:Le,reset:Ut}}function k0(i,e,t,n,r,s,a){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new rt,p=new WeakMap;let m;const _=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,A){return v?new OffscreenCanvas(D,A):ao("canvas")}function T(D,A,$){let ce=1;const Z=Ge(D);if((Z.width>$||Z.height>$)&&(ce=$/Math.max(Z.width,Z.height)),ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const re=Math.floor(ce*Z.width),ke=Math.floor(ce*Z.height);m===void 0&&(m=E(re,ke));const Ae=A?E(re,ke):m;return Ae.width=re,Ae.height=ke,Ae.getContext("2d").drawImage(D,0,0,re,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+ke+")."),Ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function y(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(D,A,$,ce,Z=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re=A;if(A===i.RED&&($===i.FLOAT&&(re=i.R32F),$===i.HALF_FLOAT&&(re=i.R16F),$===i.UNSIGNED_BYTE&&(re=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.R8UI),$===i.UNSIGNED_SHORT&&(re=i.R16UI),$===i.UNSIGNED_INT&&(re=i.R32UI),$===i.BYTE&&(re=i.R8I),$===i.SHORT&&(re=i.R16I),$===i.INT&&(re=i.R32I)),A===i.RG&&($===i.FLOAT&&(re=i.RG32F),$===i.HALF_FLOAT&&(re=i.RG16F),$===i.UNSIGNED_BYTE&&(re=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RG8UI),$===i.UNSIGNED_SHORT&&(re=i.RG16UI),$===i.UNSIGNED_INT&&(re=i.RG32UI),$===i.BYTE&&(re=i.RG8I),$===i.SHORT&&(re=i.RG16I),$===i.INT&&(re=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGB8UI),$===i.UNSIGNED_SHORT&&(re=i.RGB16UI),$===i.UNSIGNED_INT&&(re=i.RGB32UI),$===i.BYTE&&(re=i.RGB8I),$===i.SHORT&&(re=i.RGB16I),$===i.INT&&(re=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),$===i.UNSIGNED_INT&&(re=i.RGBA32UI),$===i.BYTE&&(re=i.RGBA8I),$===i.SHORT&&(re=i.RGBA16I),$===i.INT&&(re=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),A===i.RGBA){const ke=Z?fa:Rt.getTransfer(ce);$===i.FLOAT&&(re=i.RGBA32F),$===i.HALF_FLOAT&&(re=i.RGBA16F),$===i.UNSIGNED_BYTE&&(re=ke===kt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function P(D,A){let $;return D?A===null||A===Lr||A===no?$=i.DEPTH24_STENCIL8:A===Qn?$=i.DEPTH32F_STENCIL8:A===to&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Lr||A===no?$=i.DEPTH_COMPONENT24:A===Qn?$=i.DEPTH_COMPONENT32F:A===to&&($=i.DEPTH_COMPONENT16),$}function W(D,A){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Tn&&D.minFilter!==On?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function k(D){const A=D.target;A.removeEventListener("dispose",k),j(A),A.isVideoTexture&&p.delete(A)}function f(D){const A=D.target;A.removeEventListener("dispose",f),R(A)}function j(D){const A=n.get(D);if(A.__webglInit===void 0)return;const $=D.source,ce=_.get($);if(ce){const Z=ce[A.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&C(D),Object.keys(ce).length===0&&_.delete($)}n.remove(D)}function C(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const $=D.source,ce=_.get($);delete ce[A.__cacheKey],a.memory.textures--}function R(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let Z=0;Z<A.__webglFramebuffer[ce].length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[ce][Z]);else i.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ce]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=D.textures;for(let ce=0,Z=$.length;ce<Z;ce++){const re=n.get($[ce]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove($[ce])}n.remove(D)}let H=0;function ue(){H=0}function Y(){const D=H;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),H+=1,D}function de(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function me(D,A){const $=n.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){const ce=D.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le($,D,A);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function fe(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){le($,D,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function pe(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){le($,D,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function se(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){ye($,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const Me={[ms]:i.REPEAT,[rr]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},Ie={[Tn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Ve={[Mp]:i.NEVER,[wp]:i.ALWAYS,[Sp]:i.LESS,[Sf]:i.LEQUAL,[Ep]:i.EQUAL,[Ap]:i.GEQUAL,[Tp]:i.GREATER,[bp]:i.NOTEQUAL};function ct(D,A){if(A.type===Qn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===On||A.magFilter===Qo||A.magFilter===Ys||A.magFilter===Fi||A.minFilter===On||A.minFilter===Qo||A.minFilter===Ys||A.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Me[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Me[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Me[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ie[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ie[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==Ys&&A.minFilter!==Fi||A.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(D,A){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",k));const ce=A.source;let Z=_.get(ce);Z===void 0&&(Z={},_.set(ce,Z));const re=de(A);if(re!==D.__cacheKey){Z[re]===void 0&&(Z[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),Z[re].usedTimes++;const ke=Z[D.__cacheKey];ke!==void 0&&(Z[D.__cacheKey].usedTimes--,ke.usedTimes===0&&C(A)),D.__cacheKey=re,D.__webglTexture=Z[re].texture}return $}function le(D,A,$){let ce=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=i.TEXTURE_3D);const Z=Lt(D,A),re=A.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+$);const ke=n.get(re);if(re.version!==ke.__version||Z===!0){t.activeTexture(i.TEXTURE0+$);const Ae=Rt.getPrimaries(Rt.workingColorSpace),$e=A.colorSpace===ir?null:Rt.getPrimaries(A.colorSpace),Ze=A.colorSpace===ir||Ae===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let _e=T(A.image,!1,r.maxTextureSize);_e=zt(A,_e);const De=s.convert(A.format,A.colorSpace),ze=s.convert(A.type);let je=I(A.internalFormat,De,ze,A.colorSpace,A.isVideoTexture);ct(ce,A);let Le;const St=A.mipmaps,nt=A.isVideoTexture!==!0,Ut=ke.__version===void 0||Z===!0,G=re.dataReady,we=W(A,_e);if(A.isDepthTexture)je=P(A.format===ro,A.type),Ut&&(nt?t.texStorage2D(i.TEXTURE_2D,1,je,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,je,_e.width,_e.height,0,De,ze,null));else if(A.isDataTexture)if(St.length>0){nt&&Ut&&t.texStorage2D(i.TEXTURE_2D,we,je,St[0].width,St[0].height);for(let ie=0,he=St.length;ie<he;ie++)Le=St[ie],nt?G&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Le.width,Le.height,De,ze,Le.data):t.texImage2D(i.TEXTURE_2D,ie,je,Le.width,Le.height,0,De,ze,Le.data);A.generateMipmaps=!1}else nt?(Ut&&t.texStorage2D(i.TEXTURE_2D,we,je,_e.width,_e.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,De,ze,_e.data)):t.texImage2D(i.TEXTURE_2D,0,je,_e.width,_e.height,0,De,ze,_e.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){nt&&Ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,je,St[0].width,St[0].height,_e.depth);for(let ie=0,he=St.length;ie<he;ie++)if(Le=St[ie],A.format!==Wn)if(De!==null)if(nt){if(G)if(A.layerUpdates.size>0){const Re=Eh(Le.width,Le.height,A.format,A.type);for(const Te of A.layerUpdates){const qe=Le.data.subarray(Te*Re/Le.data.BYTES_PER_ELEMENT,(Te+1)*Re/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Te,Le.width,Le.height,1,De,qe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,_e.depth,De,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,je,Le.width,Le.height,_e.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,_e.depth,De,ze,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,je,Le.width,Le.height,_e.depth,0,De,ze,Le.data)}else{nt&&Ut&&t.texStorage2D(i.TEXTURE_2D,we,je,St[0].width,St[0].height);for(let ie=0,he=St.length;ie<he;ie++)Le=St[ie],A.format!==Wn?De!==null?nt?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Le.width,Le.height,De,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Le.width,Le.height,De,ze,Le.data):t.texImage2D(i.TEXTURE_2D,ie,je,Le.width,Le.height,0,De,ze,Le.data)}else if(A.isDataArrayTexture)if(nt){if(Ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,je,_e.width,_e.height,_e.depth),G)if(A.layerUpdates.size>0){const ie=Eh(_e.width,_e.height,A.format,A.type);for(const he of A.layerUpdates){const Re=_e.data.subarray(he*ie/_e.data.BYTES_PER_ELEMENT,(he+1)*ie/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,_e.width,_e.height,1,De,ze,Re)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,De,ze,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,je,_e.width,_e.height,_e.depth,0,De,ze,_e.data);else if(A.isData3DTexture)nt?(Ut&&t.texStorage3D(i.TEXTURE_3D,we,je,_e.width,_e.height,_e.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,De,ze,_e.data)):t.texImage3D(i.TEXTURE_3D,0,je,_e.width,_e.height,_e.depth,0,De,ze,_e.data);else if(A.isFramebufferTexture){if(Ut)if(nt)t.texStorage2D(i.TEXTURE_2D,we,je,_e.width,_e.height);else{let ie=_e.width,he=_e.height;for(let Re=0;Re<we;Re++)t.texImage2D(i.TEXTURE_2D,Re,je,ie,he,0,De,ze,null),ie>>=1,he>>=1}}else if(St.length>0){if(nt&&Ut){const ie=Ge(St[0]);t.texStorage2D(i.TEXTURE_2D,we,je,ie.width,ie.height)}for(let ie=0,he=St.length;ie<he;ie++)Le=St[ie],nt?G&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,De,ze,Le):t.texImage2D(i.TEXTURE_2D,ie,je,De,ze,Le);A.generateMipmaps=!1}else if(nt){if(Ut){const ie=Ge(_e);t.texStorage2D(i.TEXTURE_2D,we,je,ie.width,ie.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,ze,_e)}else t.texImage2D(i.TEXTURE_2D,0,je,De,ze,_e);y(A)&&x(ce),ke.__version=re.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ye(D,A,$){if(A.image.length!==6)return;const ce=Lt(D,A),Z=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);const re=n.get(Z);if(Z.version!==re.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);const ke=Rt.getPrimaries(Rt.workingColorSpace),Ae=A.colorSpace===ir?null:Rt.getPrimaries(A.colorSpace),$e=A.colorSpace===ir||ke===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);const Ze=A.isCompressedTexture||A.image[0].isCompressedTexture,_e=A.image[0]&&A.image[0].isDataTexture,De=[];for(let he=0;he<6;he++)!Ze&&!_e?De[he]=T(A.image[he],!0,r.maxCubemapSize):De[he]=_e?A.image[he].image:A.image[he],De[he]=zt(A,De[he]);const ze=De[0],je=s.convert(A.format,A.colorSpace),Le=s.convert(A.type),St=I(A.internalFormat,je,Le,A.colorSpace),nt=A.isVideoTexture!==!0,Ut=re.__version===void 0||ce===!0,G=Z.dataReady;let we=W(A,ze);ct(i.TEXTURE_CUBE_MAP,A);let ie;if(Ze){nt&&Ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,St,ze.width,ze.height);for(let he=0;he<6;he++){ie=De[he].mipmaps;for(let Re=0;Re<ie.length;Re++){const Te=ie[Re];A.format!==Wn?je!==null?nt?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,0,0,Te.width,Te.height,je,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,St,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,0,0,Te.width,Te.height,je,Le,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,St,Te.width,Te.height,0,je,Le,Te.data)}}}else{if(ie=A.mipmaps,nt&&Ut){ie.length>0&&we++;const he=Ge(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,St,he.width,he.height)}for(let he=0;he<6;he++)if(_e){nt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,De[he].width,De[he].height,je,Le,De[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,St,De[he].width,De[he].height,0,je,Le,De[he].data);for(let Re=0;Re<ie.length;Re++){const qe=ie[Re].image[he].image;nt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,0,0,qe.width,qe.height,je,Le,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,St,qe.width,qe.height,0,je,Le,qe.data)}}else{nt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je,Le,De[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,St,je,Le,De[he]);for(let Re=0;Re<ie.length;Re++){const Te=ie[Re];nt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,0,0,je,Le,Te.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,St,je,Le,Te.image[he])}}}y(A)&&x(i.TEXTURE_CUBE_MAP),re.__version=Z.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Oe(D,A,$,ce,Z,re){const ke=s.convert($.format,$.colorSpace),Ae=s.convert($.type),$e=I($.internalFormat,ke,Ae,$.colorSpace),Ze=n.get(A),_e=n.get($);if(_e.__renderTarget=A,!Ze.__hasExternalTextures){const De=Math.max(1,A.width>>re),ze=Math.max(1,A.height>>re);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,$e,De,ze,A.depth,0,ke,Ae,null):t.texImage2D(Z,re,$e,De,ze,0,ke,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ft(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,_e.__webglTexture,0,gt(A)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,_e.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(D,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const ce=A.depthTexture,Z=ce&&ce.isDepthTexture?ce.type:null,re=P(A.stencilBuffer,Z),ke=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=gt(A);ft(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,re,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,D)}else{const ce=A.textures;for(let Z=0;Z<ce.length;Z++){const re=ce[Z],ke=s.convert(re.format,re.colorSpace),Ae=s.convert(re.type),$e=I(re.internalFormat,ke,Ae,re.colorSpace),Ze=gt(A);$&&ft(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,$e,A.width,A.height):ft(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,$e,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$e,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=n.get(A.depthTexture);ce.__renderTarget=A,(!ce.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),me(A.depthTexture,0);const Z=ce.__webglTexture,re=gt(A);if(A.depthTexture.format===io)ft(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(A.depthTexture.format===ro)ft(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function bt(D){const A=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const ce=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){const Z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",Z)};ce.addEventListener("dispose",Z),A.__depthDisposeCallback=Z}A.__boundDepthTexture=ce}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ce=D.texture.mipmaps;ce&&ce.length>0?Ke(A.__webglFramebuffer[0],D):Ke(A.__webglFramebuffer,D)}else if($){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=i.createRenderbuffer(),be(A.__webglDepthbuffer[ce],D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,re)}}else{const ce=D.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),be(A.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(D,A,$){const ce=n.get(D);A!==void 0&&Oe(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&bt(D)}function qt(D){const A=D.texture,$=n.get(D),ce=n.get(A);D.addEventListener("dispose",f);const Z=D.textures,re=D.isWebGLCubeRenderTarget===!0,ke=Z.length>1;if(ke||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=A.version,a.memory.textures++),re){$.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Ae]=[];for(let $e=0;$e<A.mipmaps.length;$e++)$.__webglFramebuffer[Ae][$e]=i.createFramebuffer()}else $.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)$.__webglFramebuffer[Ae]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ke)for(let Ae=0,$e=Z.length;Ae<$e;Ae++){const Ze=n.get(Z[Ae]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ft(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ae=0;Ae<Z.length;Ae++){const $e=Z[Ae];$.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ae]);const Ze=s.convert($e.format,$e.colorSpace),_e=s.convert($e.type),De=I($e.internalFormat,Ze,_e,$e.colorSpace,D.isXRRenderTarget===!0),ze=gt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,De,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),be($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ct(i.TEXTURE_CUBE_MAP,A);for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let $e=0;$e<A.mipmaps.length;$e++)Oe($.__webglFramebuffer[Ae][$e],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e);else Oe($.__webglFramebuffer[Ae],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(A)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Ae=0,$e=Z.length;Ae<$e;Ae++){const Ze=Z[Ae],_e=n.get(Ze);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),ct(i.TEXTURE_2D,Ze),Oe($.__webglFramebuffer,D,Ze,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,0),y(Ze)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ae=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ce.__webglTexture),ct(Ae,A),A.mipmaps&&A.mipmaps.length>0)for(let $e=0;$e<A.mipmaps.length;$e++)Oe($.__webglFramebuffer[$e],D,A,i.COLOR_ATTACHMENT0,Ae,$e);else Oe($.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Ae,0);y(A)&&x(Ae),t.unbindTexture()}D.depthBuffer&&bt(D)}function Nt(D){const A=D.textures;for(let $=0,ce=A.length;$<ce;$++){const Z=A[$];if(y(Z)){const re=U(D),ke=n.get(Z).__webglTexture;t.bindTexture(re,ke),x(re),t.unbindTexture()}}}const ht=[],O=[];function wn(D){if(D.samples>0){if(ft(D)===!1){const A=D.textures,$=D.width,ce=D.height;let Z=i.COLOR_BUFFER_BIT;const re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(D),Ae=A.length>1;if(Ae)for(let Ze=0;Ze<A.length;Ze++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const $e=D.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ze=0;Ze<A.length;Ze++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ze]);const _e=n.get(A[Ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,$,ce,0,0,$,ce,Z,i.NEAREST),u===!0&&(ht.length=0,O.length=0,ht.push(i.COLOR_ATTACHMENT0+Ze),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ht.push(re),O.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Ze=0;Ze<A.length;Ze++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ze]);const _e=n.get(A[Ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function gt(D){return Math.min(r.maxSamples,D.samples)}function ft(D){const A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Fe(D){const A=a.render.frame;p.get(D)!==A&&(p.set(D,A),D.update())}function zt(D,A){const $=D.colorSpace,ce=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==An&&$!==ir&&(Rt.getTransfer($)===kt?(ce!==Wn||Z!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=ue,this.setTexture2D=me,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=se,this.rebindTextures=He,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=wn,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=ft}function H0(i,e){function t(n,r=ir){let s;const a=Rt.getTransfer(r);if(n===di)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.BYTE;if(n===pf)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===Lr)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===uo)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===_f)return i.RGB;if(n===Wn)return i.RGBA;if(n===io)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(a===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Yc||n===Kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jc||n===Yc)return a===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Zc||n===Jc||n===Qc||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===cl||n===ll)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$c)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===ul||n===hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ra)return a===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vf||n===fl||n===dl||n===pl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ra)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const z0=`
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

}`;class G0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new un,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new lr({vertexShader:z0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new En(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W0 extends Fr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,c="local-floor",u=1,h=null,p=null,m=null,_=null,v=null,E=null;const T=new G0,y=t.getContextAttributes();let x=null,U=null;const I=[],P=[],W=new rt;let k=null;const f=new Mn;f.viewport=new It;const j=new Mn;j.viewport=new It;const C=[f,j],R=new Qm;let H=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ye=I[le];return ye===void 0&&(ye=new cc,I[le]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(le){let ye=I[le];return ye===void 0&&(ye=new cc,I[le]=ye),ye.getGripSpace()},this.getHand=function(le){let ye=I[le];return ye===void 0&&(ye=new cc,I[le]=ye),ye.getHandSpace()};function Y(le){const ye=P.indexOf(le.inputSource);if(ye===-1)return;const Oe=I[ye];Oe!==void 0&&(Oe.update(le.inputSource,le.frame,h||a),Oe.dispatchEvent({type:le.type,data:le.inputSource}))}function de(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",de),r.removeEventListener("inputsourceschange",me);for(let le=0;le<I.length;le++){const ye=P[le];ye!==null&&(P[le]=null,I[le].disconnect(ye))}H=null,ue=null,T.reset(),e.setRenderTarget(x),v=null,_=null,m=null,r=null,U=null,Lt.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){c=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(le){h=le},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",de),r.addEventListener("inputsourceschange",me),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(W),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,be=null,Ke=null;y.depth&&(Ke=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=y.stencil?ro:io,be=y.stencil?no:Lr);const bt={colorFormat:t.RGBA8,depthFormat:Ke,scaleFactor:s};m=new XRWebGLBinding(r,t),_=m.createProjectionLayer(bt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),U=new Dr(_.textureWidth,_.textureHeight,{format:Wn,type:di,depthTexture:new Ff(_.textureWidth,_.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,t,Oe),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),U=new Dr(v.framebufferWidth,v.framebufferHeight,{format:Wn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await r.requestReferenceSpace(c),Lt.setContext(r),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function me(le){for(let ye=0;ye<le.removed.length;ye++){const Oe=le.removed[ye],be=P.indexOf(Oe);be>=0&&(P[be]=null,I[be].disconnect(Oe))}for(let ye=0;ye<le.added.length;ye++){const Oe=le.added[ye];let be=P.indexOf(Oe);if(be===-1){for(let bt=0;bt<I.length;bt++)if(bt>=P.length){P.push(Oe),be=bt;break}else if(P[bt]===null){P[bt]=Oe,be=bt;break}if(be===-1)break}const Ke=I[be];Ke&&Ke.connect(Oe)}}const fe=new V,pe=new V;function se(le,ye,Oe){fe.setFromMatrixPosition(ye.matrixWorld),pe.setFromMatrixPosition(Oe.matrixWorld);const be=fe.distanceTo(pe),Ke=ye.projectionMatrix.elements,bt=Oe.projectionMatrix.elements,He=Ke[14]/(Ke[10]-1),qt=Ke[14]/(Ke[10]+1),Nt=(Ke[9]+1)/Ke[5],ht=(Ke[9]-1)/Ke[5],O=(Ke[8]-1)/Ke[0],wn=(bt[8]+1)/bt[0],gt=He*O,ft=He*wn,Fe=be/(-O+wn),zt=Fe*-O;if(ye.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(zt),le.translateZ(Fe),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Ke[10]===-1)le.projectionMatrix.copy(ye.projectionMatrix),le.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{const Ge=He+Fe,D=qt+Fe,A=gt-zt,$=ft+(be-zt),ce=Nt*qt/D*Ge,Z=ht*qt/D*Ge;le.projectionMatrix.makePerspective(A,$,ce,Z,Ge,D),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Me(le,ye){ye===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ye.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let ye=le.near,Oe=le.far;T.texture!==null&&(T.depthNear>0&&(ye=T.depthNear),T.depthFar>0&&(Oe=T.depthFar)),R.near=j.near=f.near=ye,R.far=j.far=f.far=Oe,(H!==R.near||ue!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,ue=R.far),f.layers.mask=le.layers.mask|2,j.layers.mask=le.layers.mask|4,R.layers.mask=f.layers.mask|j.layers.mask;const be=le.parent,Ke=R.cameras;Me(R,be);for(let bt=0;bt<Ke.length;bt++)Me(Ke[bt],be);Ke.length===2?se(R,f,j):R.projectionMatrix.copy(f.projectionMatrix),Ie(le,R,be)};function Ie(le,ye,Oe){Oe===null?le.matrix.copy(ye.matrixWorld):(le.matrix.copy(Oe.matrixWorld),le.matrix.invert(),le.matrix.multiply(ye.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ye.projectionMatrix),le.projectionMatrixInverse.copy(ye.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=gs*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(_===null&&v===null))return u},this.setFoveation=function(le){u=le,_!==null&&(_.fixedFoveation=le),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=le)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let Ve=null;function ct(le,ye){if(p=ye.getViewerPose(h||a),E=ye,p!==null){const Oe=p.views;v!==null&&(e.setRenderTargetFramebuffer(U,v.framebuffer),e.setRenderTarget(U));let be=!1;Oe.length!==R.cameras.length&&(R.cameras.length=0,be=!0);for(let He=0;He<Oe.length;He++){const qt=Oe[He];let Nt=null;if(v!==null)Nt=v.getViewport(qt);else{const O=m.getViewSubImage(_,qt);Nt=O.viewport,He===0&&(e.setRenderTargetTextures(U,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(U))}let ht=C[He];ht===void 0&&(ht=new Mn,ht.layers.enable(He),ht.viewport=new It,C[He]=ht),ht.matrix.fromArray(qt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(qt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),He===0&&(R.matrix.copy(ht.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),be===!0&&R.cameras.push(ht)}const Ke=r.enabledFeatures;if(Ke&&Ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){const He=m.getDepthInformation(Oe[0]);He&&He.isValid&&He.texture&&T.init(e,He,r.renderState)}}for(let Oe=0;Oe<I.length;Oe++){const be=P[Oe],Ke=I[Oe];be!==null&&Ke!==void 0&&Ke.update(be,ye,h||a)}Ve&&Ve(le,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),E=null}const Lt=new Vf;Lt.setAnimationLoop(ct),this.setAnimationLoop=function(le){Ve=le},this.dispose=function(){}}}const Sr=new pi,X0=new at;function q0(i,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function n(y,x){x.color.getRGB(y.fogColor.value,Cf(i)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function r(y,x,U,I,P){x.isMeshBasicMaterial||x.isMeshLambertMaterial?s(y,x):x.isMeshToonMaterial?(s(y,x),m(y,x)):x.isMeshPhongMaterial?(s(y,x),p(y,x)):x.isMeshStandardMaterial?(s(y,x),_(y,x),x.isMeshPhysicalMaterial&&v(y,x,P)):x.isMeshMatcapMaterial?(s(y,x),E(y,x)):x.isMeshDepthMaterial?s(y,x):x.isMeshDistanceMaterial?(s(y,x),T(y,x)):x.isMeshNormalMaterial?s(y,x):x.isLineBasicMaterial?(a(y,x),x.isLineDashedMaterial&&c(y,x)):x.isPointsMaterial?u(y,x,U,I):x.isSpriteMaterial?h(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Dn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Dn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const U=e.get(x),I=U.envMap,P=U.envMapRotation;I&&(y.envMap.value=I,Sr.copy(P),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),y.envMapRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Sr)),y.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function a(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function c(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function u(y,x,U,I){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*U,y.scale.value=I*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function m(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function _(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function v(y,x,U){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,x){x.matcap&&(y.matcap.value=x.matcap)}function T(y,x){const U=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function j0(i,e,t,n){let r={},s={},a=[];const c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(U,I){const P=I.program;n.uniformBlockBinding(U,P)}function h(U,I){let P=r[U.id];P===void 0&&(E(U),P=p(U),r[U.id]=P,U.addEventListener("dispose",y));const W=I.program;n.updateUBOMapping(U,W);const k=e.render.frame;s[U.id]!==k&&(_(U),s[U.id]=k)}function p(U){const I=m();U.__bindingPointIndex=I;const P=i.createBuffer(),W=U.__size,k=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,W,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,P),P}function m(){for(let U=0;U<c;U++)if(a.indexOf(U)===-1)return a.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const I=r[U.id],P=U.uniforms,W=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let k=0,f=P.length;k<f;k++){const j=Array.isArray(P[k])?P[k]:[P[k]];for(let C=0,R=j.length;C<R;C++){const H=j[C];if(v(H,k,C,W)===!0){const ue=H.__offset,Y=Array.isArray(H.value)?H.value:[H.value];let de=0;for(let me=0;me<Y.length;me++){const fe=Y[me],pe=T(fe);typeof fe=="number"||typeof fe=="boolean"?(H.__data[0]=fe,i.bufferSubData(i.UNIFORM_BUFFER,ue+de,H.__data)):fe.isMatrix3?(H.__data[0]=fe.elements[0],H.__data[1]=fe.elements[1],H.__data[2]=fe.elements[2],H.__data[3]=0,H.__data[4]=fe.elements[3],H.__data[5]=fe.elements[4],H.__data[6]=fe.elements[5],H.__data[7]=0,H.__data[8]=fe.elements[6],H.__data[9]=fe.elements[7],H.__data[10]=fe.elements[8],H.__data[11]=0):(fe.toArray(H.__data,de),de+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ue,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(U,I,P,W){const k=U.value,f=I+"_"+P;if(W[f]===void 0)return typeof k=="number"||typeof k=="boolean"?W[f]=k:W[f]=k.clone(),!0;{const j=W[f];if(typeof k=="number"||typeof k=="boolean"){if(j!==k)return W[f]=k,!0}else if(j.equals(k)===!1)return j.copy(k),!0}return!1}function E(U){const I=U.uniforms;let P=0;const W=16;for(let f=0,j=I.length;f<j;f++){const C=Array.isArray(I[f])?I[f]:[I[f]];for(let R=0,H=C.length;R<H;R++){const ue=C[R],Y=Array.isArray(ue.value)?ue.value:[ue.value];for(let de=0,me=Y.length;de<me;de++){const fe=Y[de],pe=T(fe),se=P%W,Me=se%pe.boundary,Ie=se+Me;P+=Me,Ie!==0&&W-Ie<pe.storage&&(P+=W-Ie),ue.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),ue.__offset=P,P+=pe.storage}}}const k=P%W;return k>0&&(P+=W-k),U.__size=P,U.__cache={},this}function T(U){const I={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(I.boundary=4,I.storage=4):U.isVector2?(I.boundary=8,I.storage=8):U.isVector3||U.isColor?(I.boundary=16,I.storage=12):U.isVector4?(I.boundary=16,I.storage=16):U.isMatrix3?(I.boundary=48,I.storage=48):U.isMatrix4?(I.boundary=64,I.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),I}function y(U){const I=U.target;I.removeEventListener("dispose",y);const P=a.indexOf(I.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function x(){for(const U in r)i.deleteBuffer(r[U]);a=[],r={},s={}}return{bind:u,update:h,dispose:x}}class Y0{constructor(e={}){const{canvas:t=Wp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const E=new Uint32Array(4),T=new Int32Array(4);let y=null,x=null;const U=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let W=!1;this._outputColorSpace=cn;let k=0,f=0,j=null,C=-1,R=null;const H=new It,ue=new It;let Y=null;const de=new st(0);let me=0,fe=t.width,pe=t.height,se=1,Me=null,Ie=null;const Ve=new It(0,0,fe,pe),ct=new It(0,0,fe,pe);let Lt=!1;const le=new $l;let ye=!1,Oe=!1;const be=new at,Ke=new at,bt=new V,He=new It,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function ht(){return j===null?se:1}let O=n;function wn(w,X){return t.getContext(w,X)}try{const w={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bl}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){const X="webgl2";if(O=wn(X,w),O===null)throw wn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let gt,ft,Fe,zt,Ge,D,A,$,ce,Z,re,ke,Ae,$e,Ze,_e,De,ze,je,Le,St,nt,Ut,G;function we(){gt=new rv(O),gt.init(),nt=new H0(O,gt),ft=new Zx(O,gt,e,nt),Fe=new B0(O,gt),ft.reverseDepthBuffer&&_&&Fe.buffers.depth.setReversed(!0),zt=new av(O),Ge=new b0,D=new k0(O,gt,Fe,Ge,ft,nt,zt),A=new Qx(P),$=new iv(P),ce=new dg(O),Ut=new Kx(O,ce),Z=new sv(O,ce,zt,Ut),re=new lv(O,Z,ce,zt),je=new cv(O,ft,D),_e=new Jx(Ge),ke=new T0(P,A,$,gt,ft,Ut,_e),Ae=new q0(P,Ge),$e=new w0,Ze=new I0(gt),ze=new Yx(P,A,$,Fe,re,v,u),De=new F0(P,re,ft),G=new j0(O,zt,ft,Fe),Le=new $x(O,gt,zt),St=new ov(O,gt,zt),zt.programs=ke.programs,P.capabilities=ft,P.extensions=gt,P.properties=Ge,P.renderLists=$e,P.shadowMap=De,P.state=Fe,P.info=zt}we();const ie=new W0(P,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(w){w!==void 0&&(se=w,this.setSize(fe,pe,!1))},this.getSize=function(w){return w.set(fe,pe)},this.setSize=function(w,X,Q=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}fe=w,pe=X,t.width=Math.floor(w*se),t.height=Math.floor(X*se),Q===!0&&(t.style.width=w+"px",t.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(fe*se,pe*se).floor()},this.setDrawingBufferSize=function(w,X,Q){fe=w,pe=X,se=Q,t.width=Math.floor(w*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(Ve)},this.setViewport=function(w,X,Q,ee){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,X,Q,ee),Fe.viewport(H.copy(Ve).multiplyScalar(se).round())},this.getScissor=function(w){return w.copy(ct)},this.setScissor=function(w,X,Q,ee){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,X,Q,ee),Fe.scissor(ue.copy(ct).multiplyScalar(se).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(w){Fe.setScissorTest(Lt=w)},this.setOpaqueSort=function(w){Me=w},this.setTransparentSort=function(w){Ie=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,Q=!0){let ee=0;if(w){let q=!1;if(j!==null){const xe=j.texture.format;q=xe===Xl||xe===Wl||xe===Gl}if(q){const xe=j.texture.type,Se=xe===di||xe===Lr||xe===to||xe===no||xe===Hl||xe===zl,Ne=ze.getClearColor(),Ue=ze.getClearAlpha(),et=Ne.r,Je=Ne.g,Xe=Ne.b;Se?(E[0]=et,E[1]=Je,E[2]=Xe,E[3]=Ue,O.clearBufferuiv(O.COLOR,0,E)):(T[0]=et,T[1]=Je,T[2]=Xe,T[3]=Ue,O.clearBufferiv(O.COLOR,0,T))}else ee|=O.COLOR_BUFFER_BIT}X&&(ee|=O.DEPTH_BUFFER_BIT),Q&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ze.dispose(),$e.dispose(),Ze.dispose(),Ge.dispose(),A.dispose(),$.dispose(),re.dispose(),Ut.dispose(),G.dispose(),ke.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Mi),ie.removeEventListener("sessionend",Si),Xn.stop()};function he(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const w=zt.autoReset,X=De.enabled,Q=De.autoUpdate,ee=De.needsUpdate,q=De.type;we(),zt.autoReset=w,De.enabled=X,De.autoUpdate=Q,De.needsUpdate=ee,De.type=q}function Te(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qe(w){const X=w.target;X.removeEventListener("dispose",qe),_t(X)}function _t(w){Kt(w),Ge.remove(w)}function Kt(w){const X=Ge.get(w).programs;X!==void 0&&(X.forEach(function(Q){ke.releaseProgram(Q)}),w.isShaderMaterial&&ke.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,Q,ee,q,xe){X===null&&(X=qt);const Se=q.isMesh&&q.matrixWorld.determinant()<0,Ne=wa(w,X,Q,ee,q);Fe.setMaterial(ee,Se);let Ue=Q.index,et=1;if(ee.wireframe===!0){if(Ue=Z.getWireframeAttribute(Q),Ue===void 0)return;et=2}const Je=Q.drawRange,Xe=Q.attributes.position;let Et=Je.start*et,At=(Je.start+Je.count)*et;xe!==null&&(Et=Math.max(Et,xe.start*et),At=Math.min(At,(xe.start+xe.count)*et)),Ue!==null?(Et=Math.max(Et,0),At=Math.min(At,Ue.count)):Xe!=null&&(Et=Math.max(Et,0),At=Math.min(At,Xe.count));const jt=At-Et;if(jt<0||jt===1/0)return;Ut.setup(q,ee,Ne,Q,Ue);let xt,dt=Le;if(Ue!==null&&(xt=ce.get(Ue),dt=St,dt.setIndex(xt)),q.isMesh)ee.wireframe===!0?(Fe.setLineWidth(ee.wireframeLinewidth*ht()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(q.isLine){let We=ee.linewidth;We===void 0&&(We=1),Fe.setLineWidth(We*ht()),q.isLineSegments?dt.setMode(O.LINES):q.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else q.isPoints?dt.setMode(O.POINTS):q.isSprite&&dt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const We=q._multiDrawStarts,Jt=q._multiDrawCounts,Pt=q._multiDrawCount,_n=Ue?ce.get(Ue).bytesPerElement:1,Ei=Ge.get(ee).currentProgram.getUniforms();for(let rn=0;rn<Pt;rn++)Ei.setValue(O,"_gl_DrawID",rn),dt.render(We[rn]/_n,Jt[rn])}else if(q.isInstancedMesh)dt.renderInstances(Et,jt,q.count);else if(Q.isInstancedBufferGeometry){const We=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Jt=Math.min(Q.instanceCount,We);dt.renderInstances(Et,jt,Jt)}else dt.render(Et,jt)};function Dt(w,X,Q){w.transparent===!0&&w.side===$n&&w.forceSinglePass===!1?(w.side=Dn,w.needsUpdate=!0,kr(w,X,Q),w.side=zi,w.needsUpdate=!0,kr(w,X,Q),w.side=$n):kr(w,X,Q)}this.compile=function(w,X,Q=null){Q===null&&(Q=w),x=Ze.get(Q),x.init(X),I.push(x),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),w!==Q&&w.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),x.setupLights();const ee=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const xe=q.material;if(xe)if(Array.isArray(xe))for(let Se=0;Se<xe.length;Se++){const Ne=xe[Se];Dt(Ne,Q,q),ee.add(Ne)}else Dt(xe,Q,q),ee.add(xe)}),x=I.pop(),ee},this.compileAsync=function(w,X,Q=null){const ee=this.compile(w,X,Q);return new Promise(q=>{function xe(){if(ee.forEach(function(Se){Ge.get(Se).currentProgram.isReady()&&ee.delete(Se)}),ee.size===0){q(w);return}setTimeout(xe,10)}gt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Rn=null;function Bn(w){Rn&&Rn(w)}function Mi(){Xn.stop()}function Si(){Xn.start()}const Xn=new Vf;Xn.setAnimationLoop(Bn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(w){Rn=w,ie.setAnimationLoop(w),w===null?Xn.stop():Xn.start()},ie.addEventListener("sessionstart",Mi),ie.addEventListener("sessionend",Si),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(X),X=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,X,j),x=Ze.get(w,I.length),x.init(X),I.push(x),Ke.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),le.setFromProjectionMatrix(Ke),Oe=this.localClippingEnabled,ye=_e.init(this.clippingPlanes,Oe),y=$e.get(w,U.length),y.init(),U.push(y),ie.enabled===!0&&ie.isPresenting===!0){const xe=P.xr.getDepthSensingMesh();xe!==null&&Gi(xe,X,-1/0,P.sortObjects)}Gi(w,X,0,P.sortObjects),y.finish(),P.sortObjects===!0&&y.sort(Me,Ie),Nt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Nt&&ze.addToRenderList(y,w),this.info.render.frame++,ye===!0&&_e.beginShadows();const Q=x.state.shadowsArray;De.render(Q,w,X),ye===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=y.opaque,q=y.transmissive;if(x.setupLights(),X.isArrayCamera){const xe=X.cameras;if(q.length>0)for(let Se=0,Ne=xe.length;Se<Ne;Se++){const Ue=xe[Se];go(ee,q,w,Ue)}Nt&&ze.render(w);for(let Se=0,Ne=xe.length;Se<Ne;Se++){const Ue=xe[Se];mo(y,w,Ue,Ue.viewport)}}else q.length>0&&go(ee,q,w,X),Nt&&ze.render(w),mo(y,w,X);j!==null&&f===0&&(D.updateMultisampleRenderTarget(j),D.updateRenderTargetMipmap(j)),w.isScene===!0&&w.onAfterRender(P,w,X),Ut.resetDefaultState(),C=-1,R=null,I.pop(),I.length>0?(x=I[I.length-1],ye===!0&&_e.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function Gi(w,X,Q,ee){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||le.intersectsSprite(w)){ee&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ke);const Se=re.update(w),Ne=w.material;Ne.visible&&y.push(w,Se,Ne,Q,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||le.intersectsObject(w))){const Se=re.update(w),Ne=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ne)){const Ue=Se.groups;for(let et=0,Je=Ue.length;et<Je;et++){const Xe=Ue[et],Et=Ne[Xe.materialIndex];Et&&Et.visible&&y.push(w,Se,Et,Q,He.z,Xe)}}else Ne.visible&&y.push(w,Se,Ne,Q,He.z,null)}}const xe=w.children;for(let Se=0,Ne=xe.length;Se<Ne;Se++)Gi(xe[Se],X,Q,ee)}function mo(w,X,Q,ee){const q=w.opaque,xe=w.transmissive,Se=w.transparent;x.setupLightsView(Q),ye===!0&&_e.setGlobalState(P.clippingPlanes,Q),ee&&Fe.viewport(H.copy(ee)),q.length>0&&Br(q,X,Q),xe.length>0&&Br(xe,X,Q),Se.length>0&&Br(Se,X,Q),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function go(w,X,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ee.id]===void 0&&(x.state.transmissionRenderTarget[ee.id]=new Dr(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?uo:di,minFilter:Fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));const xe=x.state.transmissionRenderTarget[ee.id],Se=ee.viewport||H;xe.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);const Ne=P.getRenderTarget();P.setRenderTarget(xe),P.getClearColor(de),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),Nt&&ze.render(Q);const Ue=P.toneMapping;P.toneMapping=cr;const et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),ye===!0&&_e.setGlobalState(P.clippingPlanes,ee),Br(w,Q,ee),D.updateMultisampleRenderTarget(xe),D.updateRenderTargetMipmap(xe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Xe=0,Et=X.length;Xe<Et;Xe++){const At=X[Xe],jt=At.object,xt=At.geometry,dt=At.material,We=At.group;if(dt.side===$n&&jt.layers.test(ee.layers)){const Jt=dt.side;dt.side=Dn,dt.needsUpdate=!0,Cs(jt,Q,ee,xt,dt,We),dt.side=Jt,dt.needsUpdate=!0,Je=!0}}Je===!0&&(D.updateMultisampleRenderTarget(xe),D.updateRenderTargetMipmap(xe))}P.setRenderTarget(Ne),P.setClearColor(de,me),et!==void 0&&(ee.viewport=et),P.toneMapping=Ue}function Br(w,X,Q){const ee=X.isScene===!0?X.overrideMaterial:null;for(let q=0,xe=w.length;q<xe;q++){const Se=w[q],Ne=Se.object,Ue=Se.geometry,et=Se.group;let Je=Se.material;Je.allowOverride===!0&&ee!==null&&(Je=ee),Ne.layers.test(Q.layers)&&Cs(Ne,X,Q,Ue,Je,et)}}function Cs(w,X,Q,ee,q,xe){w.onBeforeRender(P,X,Q,ee,q,xe),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(P,X,Q,ee,w,xe),q.transparent===!0&&q.side===$n&&q.forceSinglePass===!1?(q.side=Dn,q.needsUpdate=!0,P.renderBufferDirect(Q,X,ee,q,w,xe),q.side=zi,q.needsUpdate=!0,P.renderBufferDirect(Q,X,ee,q,w,xe),q.side=$n):P.renderBufferDirect(Q,X,ee,q,w,xe),w.onAfterRender(P,X,Q,ee,q,xe)}function kr(w,X,Q){X.isScene!==!0&&(X=qt);const ee=Ge.get(w),q=x.state.lights,xe=x.state.shadowsArray,Se=q.state.version,Ne=ke.getParameters(w,q.state,xe,X,Q),Ue=ke.getProgramCacheKey(Ne);let et=ee.programs;ee.environment=w.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(w.isMeshStandardMaterial?$:A).get(w.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,et===void 0&&(w.addEventListener("dispose",qe),et=new Map,ee.programs=et);let Je=et.get(Ue);if(Je!==void 0){if(ee.currentProgram===Je&&ee.lightsStateVersion===Se)return Ps(w,Ne),Je}else Ne.uniforms=ke.getUniforms(w),w.onBeforeCompile(Ne,P),Je=ke.acquireProgram(Ne,Ue),et.set(Ue,Je),ee.uniforms=Ne.uniforms;const Xe=ee.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xe.clippingPlanes=_e.uniform),Ps(w,Ne),ee.needsLights=xo(w),ee.lightsStateVersion=Se,ee.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.lightProbe.value=q.state.probe,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.directionalShadowMap.value=q.state.directionalShadowMap,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotShadowMap.value=q.state.spotShadowMap,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMap.value=q.state.pointShadowMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Je,ee.uniformsList=null,Je}function _o(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=oa.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Ps(w,X){const Q=Ge.get(w);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function wa(w,X,Q,ee,q){X.isScene!==!0&&(X=qt),D.resetTextureUnits();const xe=X.fog,Se=ee.isMeshStandardMaterial?X.environment:null,Ne=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:An,Ue=(ee.isMeshStandardMaterial?$:A).get(ee.envMap||Se),et=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Je=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!Q.morphAttributes.position,Et=!!Q.morphAttributes.normal,At=!!Q.morphAttributes.color;let jt=cr;ee.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=P.toneMapping);const xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dt=xt!==void 0?xt.length:0,We=Ge.get(ee),Jt=x.state.lights;if(ye===!0&&(Oe===!0||w!==R)){const sn=w===R&&ee.id===C;_e.setState(ee,w,sn)}let Pt=!1;ee.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Jt.state.version||We.outputColorSpace!==Ne||q.isBatchedMesh&&We.batching===!1||!q.isBatchedMesh&&We.batching===!0||q.isBatchedMesh&&We.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&We.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&We.instancing===!1||!q.isInstancedMesh&&We.instancing===!0||q.isSkinnedMesh&&We.skinning===!1||!q.isSkinnedMesh&&We.skinning===!0||q.isInstancedMesh&&We.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&We.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&We.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&We.instancingMorph===!1&&q.morphTexture!==null||We.envMap!==Ue||ee.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==_e.numPlanes||We.numIntersection!==_e.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==Je||We.morphTargets!==Xe||We.morphNormals!==Et||We.morphColors!==At||We.toneMapping!==jt||We.morphTargetsCount!==dt)&&(Pt=!0):(Pt=!0,We.__version=ee.version);let _n=We.currentProgram;Pt===!0&&(_n=kr(ee,X,q));let Ei=!1,rn=!1,Xi=!1;const Vt=_n.getUniforms(),Cn=We.uniforms;if(Fe.useProgram(_n.program)&&(Ei=!0,rn=!0,Xi=!0),ee.id!==C&&(C=ee.id,rn=!0),Ei||R!==w){Fe.buffers.depth.getReversed()?(be.copy(w.projectionMatrix),qp(be),jp(be),Vt.setValue(O,"projectionMatrix",be)):Vt.setValue(O,"projectionMatrix",w.projectionMatrix),Vt.setValue(O,"viewMatrix",w.matrixWorldInverse);const $t=Vt.map.cameraPosition;$t!==void 0&&$t.setValue(O,bt.setFromMatrixPosition(w.matrixWorld)),ft.logarithmicDepthBuffer&&Vt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Vt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,rn=!0,Xi=!0)}if(q.isSkinnedMesh){Vt.setOptional(O,q,"bindMatrix"),Vt.setOptional(O,q,"bindMatrixInverse");const sn=q.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Vt.setValue(O,"boneTexture",sn.boneTexture,D))}q.isBatchedMesh&&(Vt.setOptional(O,q,"batchingTexture"),Vt.setValue(O,"batchingTexture",q._matricesTexture,D),Vt.setOptional(O,q,"batchingIdTexture"),Vt.setValue(O,"batchingIdTexture",q._indirectTexture,D),Vt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Vt.setValue(O,"batchingColorTexture",q._colorsTexture,D));const Xt=Q.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&je.update(q,Q,_n),(rn||We.receiveShadow!==q.receiveShadow)&&(We.receiveShadow=q.receiveShadow,Vt.setValue(O,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Cn.envMap.value=Ue,Cn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(Cn.envMapIntensity.value=X.environmentIntensity),rn&&(Vt.setValue(O,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&Wi(Cn,Xi),xe&&ee.fog===!0&&Ae.refreshFogUniforms(Cn,xe),Ae.refreshMaterialUniforms(Cn,ee,se,pe,x.state.transmissionRenderTarget[w.id]),oa.upload(O,_o(We),Cn,D)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(oa.upload(O,_o(We),Cn,D),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Vt.setValue(O,"center",q.center),Vt.setValue(O,"modelViewMatrix",q.modelViewMatrix),Vt.setValue(O,"normalMatrix",q.normalMatrix),Vt.setValue(O,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const sn=ee.uniformsGroups;for(let $t=0,Is=sn.length;$t<Is;$t++){const Ti=sn[$t];G.update(Ti,_n),G.bind(Ti,_n)}}return _n}function Wi(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function xo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return f},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,X,Q){const ee=Ge.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=X,Ge.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const Q=Ge.get(w);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};const Ls=O.createFramebuffer();this.setRenderTarget=function(w,X=0,Q=0){j=w,k=X,f=Q;let ee=!0,q=null,xe=!1,Se=!1;if(w){const Ue=Ge.get(w);if(Ue.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Ue.__webglFramebuffer===void 0)D.setupRenderTarget(w);else if(Ue.__hasExternalTextures)D.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xe=w.depthTexture;if(Ue.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(w)}}const et=w.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Se=!0);const Je=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?q=Je[X][Q]:q=Je[X],xe=!0):w.samples>0&&D.useMultisampledRTT(w)===!1?q=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[Q]:q=Je,H.copy(w.viewport),ue.copy(w.scissor),Y=w.scissorTest}else H.copy(Ve).multiplyScalar(se).floor(),ue.copy(ct).multiplyScalar(se).floor(),Y=Lt;if(Q!==0&&(q=Ls),Fe.bindFramebuffer(O.FRAMEBUFFER,q)&&ee&&Fe.drawBuffers(w,q),Fe.viewport(H),Fe.scissor(ue),Fe.setScissorTest(Y),xe){const Ue=Ge.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,Q)}else if(Se){const Ue=Ge.get(w.texture),et=X;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,Q,et)}else if(w!==null&&Q!==0){const Ue=Ge.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,Q)}C=-1},this.readRenderTargetPixels=function(w,X,Q,ee,q,xe,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ne=Ne[Se]),Ne){Fe.bindFramebuffer(O.FRAMEBUFFER,Ne);try{const Ue=w.texture,et=Ue.format,Je=Ue.type;if(!ft.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-ee&&Q>=0&&Q<=w.height-q&&O.readPixels(X,Q,ee,q,nt.convert(et),nt.convert(Je),xe)}finally{const Ue=j!==null?Ge.get(j).__webglFramebuffer:null;Fe.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,X,Q,ee,q,xe,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ne=Ne[Se]),Ne)if(X>=0&&X<=w.width-ee&&Q>=0&&Q<=w.height-q){Fe.bindFramebuffer(O.FRAMEBUFFER,Ne);const Ue=w.texture,et=Ue.format,Je=Ue.type;if(!ft.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Xe),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(X,Q,ee,q,nt.convert(et),nt.convert(Je),0);const Et=j!==null?Ge.get(j).__webglFramebuffer:null;Fe.bindFramebuffer(O.FRAMEBUFFER,Et);const At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xp(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Xe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.deleteBuffer(Xe),O.deleteSync(At),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,Q=0){const ee=Math.pow(2,-Q),q=Math.floor(w.image.width*ee),xe=Math.floor(w.image.height*ee),Se=X!==null?X.x:0,Ne=X!==null?X.y:0;D.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Se,Ne,q,xe),Fe.unbindTexture()};const Ds=O.createFramebuffer(),Hr=O.createFramebuffer();this.copyTextureToTexture=function(w,X,Q=null,ee=null,q=0,xe=null){xe===null&&(q!==0?(sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=q,q=0):xe=0);let Se,Ne,Ue,et,Je,Xe,Et,At,jt;const xt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(Q!==null)Se=Q.max.x-Q.min.x,Ne=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,et=Q.min.x,Je=Q.min.y,Xe=Q.isBox3?Q.min.z:0;else{const Xt=Math.pow(2,-q);Se=Math.floor(xt.width*Xt),Ne=Math.floor(xt.height*Xt),w.isDataArrayTexture?Ue=xt.depth:w.isData3DTexture?Ue=Math.floor(xt.depth*Xt):Ue=1,et=0,Je=0,Xe=0}ee!==null?(Et=ee.x,At=ee.y,jt=ee.z):(Et=0,At=0,jt=0);const dt=nt.convert(X.format),We=nt.convert(X.type);let Jt;X.isData3DTexture?(D.setTexture3D(X,0),Jt=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(D.setTexture2DArray(X,0),Jt=O.TEXTURE_2D_ARRAY):(D.setTexture2D(X,0),Jt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const Pt=O.getParameter(O.UNPACK_ROW_LENGTH),_n=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ei=O.getParameter(O.UNPACK_SKIP_PIXELS),rn=O.getParameter(O.UNPACK_SKIP_ROWS),Xi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,xt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,et),O.pixelStorei(O.UNPACK_SKIP_ROWS,Je),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xe);const Vt=w.isDataArrayTexture||w.isData3DTexture,Cn=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const Xt=Ge.get(w),sn=Ge.get(X),$t=Ge.get(Xt.__renderTarget),Is=Ge.get(sn.__renderTarget);Fe.bindFramebuffer(O.READ_FRAMEBUFFER,$t.__webglFramebuffer),Fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Is.__webglFramebuffer);for(let Ti=0;Ti<Ue;Ti++)Vt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,q,Xe+Ti),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(X).__webglTexture,xe,jt+Ti)),O.blitFramebuffer(et,Je,Se,Ne,Et,At,Se,Ne,O.DEPTH_BUFFER_BIT,O.NEAREST);Fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ge.has(w)){const Xt=Ge.get(w),sn=Ge.get(X);Fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ds),Fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Hr);for(let $t=0;$t<Ue;$t++)Vt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.__webglTexture,q,Xe+$t):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xt.__webglTexture,q),Cn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,xe,jt+$t):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,xe),q!==0?O.blitFramebuffer(et,Je,Se,Ne,Et,At,Se,Ne,O.COLOR_BUFFER_BIT,O.NEAREST):Cn?O.copyTexSubImage3D(Jt,xe,Et,At,jt+$t,et,Je,Se,Ne):O.copyTexSubImage2D(Jt,xe,Et,At,et,Je,Se,Ne);Fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Cn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Jt,xe,Et,At,jt,Se,Ne,Ue,dt,We,xt.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Jt,xe,Et,At,jt,Se,Ne,Ue,dt,xt.data):O.texSubImage3D(Jt,xe,Et,At,jt,Se,Ne,Ue,dt,We,xt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Et,At,Se,Ne,dt,We,xt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Et,At,xt.width,xt.height,dt,xt.data):O.texSubImage2D(O.TEXTURE_2D,xe,Et,At,Se,Ne,dt,We,xt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_n),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ei),O.pixelStorei(O.UNPACK_SKIP_ROWS,rn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xi),xe===0&&X.generateMipmaps&&O.generateMipmap(Jt),Fe.unbindTexture()},this.copyTextureToTexture3D=function(w,X,Q=null,ee=null,q=0){return sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,X,Q,ee,q)},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&D.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?D.setTextureCube(w,0):w.isData3DTexture?D.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?D.setTexture2DArray(w,0):D.setTexture2D(w,0),Fe.unbindTexture()},this.resetState=function(){k=0,f=0,j=null,Fe.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}const Yh={type:"change"},ou={type:"start"},jf={type:"end"},Zo=new ho,Kh=new nr,K0=Math.cos(70*Cr.DEG2RAD),en=new V,Ln=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sc=1e-6;class $0 extends hg{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new ti,this._lastTargetPosition=new V,this._quat=new ti().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sh,this._sphericalDelta=new Sh,this._scale=1,this._panOffset=new V,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new V,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J0.bind(this),this._onPointerDown=Z0.bind(this),this._onPointerUp=Q0.bind(this),this._onContextMenu=oy.bind(this),this._onMouseWheel=ny.bind(this),this._onKeyDown=iy.bind(this),this._onTouchStart=ry.bind(this),this._onTouchMove=sy.bind(this),this._onMouseDown=ey.bind(this),this._onMouseMove=ty.bind(this),this._interceptControlDown=ay.bind(this),this._interceptControlUp=cy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yh),this.update(),this.state=Ht.NONE}update(e=null){const t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),r<-Math.PI?r+=Ln:r>Math.PI&&(r-=Ln),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const c=en.length();a=this._clampDistance(c*this._scale);const u=c-a;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;const h=new V(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(c),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zo.origin.copy(this.object.position),Zo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zo.direction))<K0?this.object.lookAt(this.target):(Kh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zo.intersectPlane(Kh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Sc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sc||this._lastTargetPosition.distanceToSquared(this.target)>Sc?(this.dispatchEvent(Yh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;en.copy(r).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,c=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new rt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Z0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function J0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Q0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jf),this.state=Ht.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ey(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(ou)}function ty(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ny(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(ou),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jf))}function iy(i){this.enabled!==!1&&this._handleKeyDown(i)}function ry(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(ou)}function sy(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function oy(i){this.enabled!==!1&&i.preventDefault()}function ay(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $h(i,e){if(e===_p)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ml||e===yf){let t=i.getIndex();if(t===null){const a=[],c=i.getAttribute("position");if(c!==void 0){for(let u=0;u<c.count;u++)a.push(u);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===ml)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class ly extends Or{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new py(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ry(t)})}load(e,t,n,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const h=Js.extractUrlBase(e);a=Js.resolveURL(h,this.path)}else a=Js.extractUrlBase(e);this.manager.itemStart(e);const c=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},u=new Ql(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{s.parse(h,a,function(p){t(p),s.manager.itemEnd(e)},c)}catch(p){c(p)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const a={},c={},u=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===Yf){try{a[Mt.KHR_BINARY_GLTF]=new Cy(e)}catch(m){r&&r(m);return}s=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else s=JSON.parse(u.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Vy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const m=this.pluginCallbacks[p](h);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,a[m.name]=!0}if(s.extensionsUsed)for(let p=0;p<s.extensionsUsed.length;++p){const m=s.extensionsUsed[p],_=s.extensionsRequired||[];switch(m){case Mt.KHR_MATERIALS_UNLIT:a[m]=new fy;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[m]=new Py(s,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[m]=new Ly;break;case Mt.KHR_MESH_QUANTIZATION:a[m]=new Dy;break;default:_.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}h.setExtensions(a),h.setPlugins(c),h.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function uy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class hy{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,u=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let h;const p=new st(16777215);u.color!==void 0&&p.setRGB(u.color[0],u.color[1],u.color[2],An);const m=u.range!==void 0?u.range:0;switch(u.type){case"directional":h=new $m(p),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ym(p),h.distance=m;break;case"spot":h=new qm(p),h.distance=m,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,h.angle=u.spot.outerConeAngle,h.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return h.position.set(0,0,0),Ni(h,u),u.intensity!==void 0&&(h.intensity=u.intensity),h.name=t.createUniqueName(u.name||"light_"+e),r=Promise.resolve(h),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],c=(s.extensions&&s.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(u){return n._getNodeRef(t.cache,c,u)})}}class fy{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,t,n){const r=[];e.color=new st(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],An),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,cn))}return Promise.all(r)}}class dy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class py{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const c=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(c,c)}return Promise.all(s)}}class my{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class gy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class _y{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const c=a.sheenColorFactor;t.sheenColor.setRGB(c[0],c[1],c[2],An)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,cn)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class xy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class vy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const c=a.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(c[0],c[1],c[2],An),Promise.all(s)}}class yy{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class My{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const c=a.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(c[0],c[1],c[2],An),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,cn)),Promise.all(s)}}class Sy{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class Ey{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Ty{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class by{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],c=r.images[a.source];let u=n.textureLoader;if(c.uri){const h=n.options.manager.getHandler(c.uri);h!==null&&(u=h)}return n.loadTextureImage(e,a.source,u)}}class Ay{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],c=r.images[a.source];let u=n.textureLoader;if(c.uri){const h=n.options.manager.getHandler(c.uri);h!==null&&(u=h)}return n.loadTextureImage(e,a.source,u)}}class wy{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(c){const u=r.byteOffset||0,h=r.byteLength||0,p=r.count,m=r.byteStride,_=new Uint8Array(c,u,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,m,_,r.mode,r.filter).then(function(v){return v.buffer}):a.ready.then(function(){const v=new ArrayBuffer(p*m);return a.decodeGltfBuffer(new Uint8Array(v),p,m,_,r.mode,r.filter),v})})}else return null}}class Ry{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const h of r.primitives)if(h.mode!==Gn.TRIANGLES&&h.mode!==Gn.TRIANGLE_STRIP&&h.mode!==Gn.TRIANGLE_FAN&&h.mode!==void 0)return null;const a=n.extensions[this.name].attributes,c=[],u={};for(const h in a)c.push(this.parser.getDependency("accessor",a[h]).then(p=>(u[h]=p,u[h])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(h=>{const p=h.pop(),m=p.isGroup?p.children:[p],_=h[0].count,v=[];for(const E of m){const T=new at,y=new V,x=new ti,U=new V(1,1,1),I=new Tm(E.geometry,E.material,_);for(let P=0;P<_;P++)u.TRANSLATION&&y.fromBufferAttribute(u.TRANSLATION,P),u.ROTATION&&x.fromBufferAttribute(u.ROTATION,P),u.SCALE&&U.fromBufferAttribute(u.SCALE,P),I.setMatrixAt(P,T.compose(y,x,U));for(const P in u)if(P==="_COLOR_0"){const W=u[P];I.instanceColor=new _l(W.array,W.itemSize,W.normalized)}else P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"&&E.geometry.setAttribute(P,u[P]);Wt.prototype.copy.call(I,E),this.parser.assignFinalMaterial(I),v.push(I)}return p.isGroup?(p.clear(),p.add(...v),p):v[0]}))}}const Yf="glTF",js=12,Zh={JSON:1313821514,BIN:5130562};class Cy{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-js,s=new DataView(e,js);let a=0;for(;a<r;){const c=s.getUint32(a,!0);a+=4;const u=s.getUint32(a,!0);if(a+=4,u===Zh.JSON){const h=new Uint8Array(e,js+a,c);this.content=n.decode(h)}else if(u===Zh.BIN){const h=js+a;this.body=e.slice(h,h+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Py{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},u={},h={};for(const p in a){const m=yl[p]||p.toLowerCase();c[m]=a[p]}for(const p in e.attributes){const m=yl[p]||p.toLowerCase();if(a[p]!==void 0){const _=n.accessors[e.attributes[p]],v=us[_.componentType];h[m]=v.name,u[m]=_.normalized===!0}}return t.getDependency("bufferView",s).then(function(p){return new Promise(function(m,_){r.decodeDracoFile(p,function(v){for(const E in v.attributes){const T=v.attributes[E],y=u[E];y!==void 0&&(T.normalized=y)}m(v)},c,h,An,_)})})}}class Ly{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Dy{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}}class Kf extends po{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=c*2,h=c*3,p=r-t,m=(n-t)/p,_=m*m,v=_*m,E=e*h,T=E-h,y=-2*v+3*_,x=v-_,U=1-y,I=x-_+m;for(let P=0;P!==c;P++){const W=a[T+P+c],k=a[T+P+u]*p,f=a[E+P+c],j=a[E+P]*p;s[P]=U*W+I*k+y*f+x*j}return s}}const Iy=new ti;class Ny extends Kf{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return Iy.fromArray(s).normalize().toArray(s),s}}const Gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jh={9728:Tn,9729:On,9984:ff,9985:Qo,9986:Ys,9987:Fi},Qh={33071:rr,33648:ha,10497:ms},Ec={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uy={CUBICSPLINE:void 0,LINEAR:oo,STEP:so},Tc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),i.DefaultMaterial}function Er(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Oy(i,e,t){let n=!1,r=!1,s=!1;for(let h=0,p=e.length;h<p;h++){const m=e[h];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(r=!0),m.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const a=[],c=[],u=[];for(let h=0,p=e.length;h<p;h++){const m=e[h];if(n){const _=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):i.attributes.position;a.push(_)}if(r){const _=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):i.attributes.normal;c.push(_)}if(s){const _=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):i.attributes.color;u.push(_)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(u)]).then(function(h){const p=h[0],m=h[1],_=h[2];return n&&(i.morphAttributes.position=p),r&&(i.morphAttributes.normal=m),s&&(i.morphAttributes.color=_),i.morphTargetsRelative=!0,i})}function By(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ky(i){let e;const t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bc(t.attributes):e=i.indices+":"+bc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+bc(i.targets[n]);return e}function bc(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ml(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zy=new at;class Vy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){const c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;const u=c.match(/Version\/(\d+)/);r=n&&u?parseInt(u[1],10):-1,s=c.indexOf("Firefox")>-1,a=s?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new kf(this.options.manager):this.textureLoader=new Zm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ql(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const c={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Er(s,c,r),Ni(c,r),Promise.all(n._invokeAll(function(u){return u.afterRoot&&u.afterRoot(c)})).then(function(){for(const u of c.scenes)u.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let c=0,u=a.length;c<u;c++)e[a[c]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(a,c)=>{const u=this.associations.get(a);u!=null&&this.associations.set(c,u);for(const[h,p]of a.children.entries())s(p,c.children[h])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){n.load(Js.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Ec[r.type],c=us[r.componentType],u=r.normalized===!0,h=new c(r.count*a);return Promise.resolve(new bn(h,a,u))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const c=a[0],u=Ec[r.type],h=us[r.componentType],p=h.BYTES_PER_ELEMENT,m=p*u,_=r.byteOffset||0,v=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,E=r.normalized===!0;let T,y;if(v&&v!==m){const x=Math.floor(_/v),U="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count;let I=t.cache.get(U);I||(T=new h(c,x*v,r.count*v/p),I=new vm(T,v/p),t.cache.add(U,I)),y=new Yl(I,u,_%v/p,E)}else c===null?T=new h(r.count*u):T=new h(c,_,r.count*u),y=new bn(T,u,E);if(r.sparse!==void 0){const x=Ec.SCALAR,U=us[r.sparse.indices.componentType],I=r.sparse.indices.byteOffset||0,P=r.sparse.values.byteOffset||0,W=new U(a[1],I,r.sparse.count*x),k=new h(a[2],P,r.sparse.count*u);c!==null&&(y=new bn(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let f=0,j=W.length;f<j;f++){const C=W[f];if(y.setX(C,k[f*u]),u>=2&&y.setY(C,k[f*u+1]),u>=3&&y.setZ(C,k[f*u+2]),u>=4&&y.setW(C,k[f*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=E}return y})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let c=this.textureLoader;if(a.uri){const u=n.manager.getHandler(a.uri);u!==null&&(c=u)}return this.loadTextureImage(e,s,c)}loadTextureImage(e,t,n){const r=this,s=this.json,a=s.textures[e],c=s.images[t],u=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[u])return this.textureCache[u];const h=this.loadImageSource(t,n).then(function(p){p.flipY=!1,p.name=a.name||c.name||"",p.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(p.name=c.uri);const _=(s.samplers||{})[a.sampler]||{};return p.magFilter=Jh[_.magFilter]||On,p.minFilter=Jh[_.minFilter]||Fi,p.wrapS=Qh[_.wrapS]||ms,p.wrapT=Qh[_.wrapT]||ms,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==Tn&&p.minFilter!==On,r.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[u]=h,h}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());const a=r.images[e],c=self.URL||self.webkitURL;let u=a.uri||"",h=!1;if(a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(m){h=!0;const _=new Blob([m],{type:a.mimeType});return u=c.createObjectURL(_),u});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const p=Promise.resolve(u).then(function(m){return new Promise(function(_,v){let E=_;t.isImageBitmapLoader===!0&&(E=function(T){const y=new un(T);y.needsUpdate=!0,_(y)}),t.load(Js.resolveURL(m,s.path),E,void 0,v)})}).then(function(m){return h===!0&&c.revokeObjectURL(u),Ni(m,a),m.userData.mimeType=a.mimeType||Hy(a.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),m});return this.sourceCache[e]=p,p}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Mt.KHR_TEXTURE_TRANSFORM]){const c=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const u=s.associations.get(a);a=s.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),s.associations.set(a,u)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const c="PointsMaterial:"+n.uuid;let u=this.cache.get(c);u||(u=new Uf,fi.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,u.sizeAttenuation=!1,this.cache.add(c,u)),n=u}else if(e.isLine){const c="LineBasicMaterial:"+n.uuid;let u=this.cache.get(c);u||(u=new Nf,fi.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,this.cache.add(c,u)),n=u}if(r||s||a){let c="ClonedMaterial:"+n.uuid+":";r&&(c+="derivative-tangents:"),s&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let u=this.cache.get(c);u||(u=n.clone(),s&&(u.vertexColors=!0),a&&(u.flatShading=!0),r&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(c,u),this.associations.set(u,this.associations.get(n))),n=u}e.material=n}getMaterialType(){return Jl}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let a;const c={},u=s.extensions||{},h=[];if(u[Mt.KHR_MATERIALS_UNLIT]){const m=r[Mt.KHR_MATERIALS_UNLIT];a=m.getMaterialType(),h.push(m.extendParams(c,s,t))}else{const m=s.pbrMetallicRoughness||{};if(c.color=new st(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){const _=m.baseColorFactor;c.color.setRGB(_[0],_[1],_[2],An),c.opacity=_[3]}m.baseColorTexture!==void 0&&h.push(t.assignTexture(c,"map",m.baseColorTexture,cn)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),h.push(t.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),a=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,c)})))}s.doubleSided===!0&&(c.side=$n);const p=s.alphaMode||Tc.OPAQUE;if(p===Tc.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,p===Tc.MASK&&(c.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Bi&&(h.push(t.assignTexture(c,"normalMap",s.normalTexture)),c.normalScale=new rt(1,1),s.normalTexture.scale!==void 0)){const m=s.normalTexture.scale;c.normalScale.set(m,m)}if(s.occlusionTexture!==void 0&&a!==Bi&&(h.push(t.assignTexture(c,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Bi){const m=s.emissiveFactor;c.emissive=new st().setRGB(m[0],m[1],m[2],An)}return s.emissiveTexture!==void 0&&a!==Bi&&h.push(t.assignTexture(c,"emissiveMap",s.emissiveTexture,cn)),Promise.all(h).then(function(){const m=new a(c);return s.name&&(m.name=s.name),Ni(m,s),t.associations.set(m,{materials:e}),s.extensions&&Er(r,m,s),m})}createUniqueName(e){const t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(c){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(u){return ef(u,c,t)})}const a=[];for(let c=0,u=e.length;c<u;c++){const h=e[c],p=ky(h),m=r[p];if(m)a.push(m.promise);else{let _;h.extensions&&h.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?_=s(h):_=ef(new vi,h,t),r[p]={primitive:h,promise:_},a.push(_)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,c=[];for(let u=0,h=a.length;u<h;u++){const p=a[u].material===void 0?Fy(this.cache):this.getDependency("material",a[u].material);c.push(p)}return c.push(t.loadGeometries(a)),Promise.all(c).then(function(u){const h=u.slice(0,u.length-1),p=u[u.length-1],m=[];for(let v=0,E=p.length;v<E;v++){const T=p[v],y=a[v];let x;const U=h[v];if(y.mode===Gn.TRIANGLES||y.mode===Gn.TRIANGLE_STRIP||y.mode===Gn.TRIANGLE_FAN||y.mode===void 0)x=s.isSkinnedMesh===!0?new Mm(T,U):new En(T,U),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),y.mode===Gn.TRIANGLE_STRIP?x.geometry=$h(x.geometry,yf):y.mode===Gn.TRIANGLE_FAN&&(x.geometry=$h(x.geometry,ml));else if(y.mode===Gn.LINES)x=new wm(T,U);else if(y.mode===Gn.LINE_STRIP)x=new Zl(T,U);else if(y.mode===Gn.LINE_LOOP)x=new Rm(T,U);else if(y.mode===Gn.POINTS)x=new Cm(T,U);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(x.geometry.morphAttributes).length>0&&By(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Ni(x,s),y.extensions&&Er(r,x,y),t.assignFinalMaterial(x),m.push(x)}for(let v=0,E=m.length;v<E;v++)t.associations.set(m[v],{meshes:e,primitives:v});if(m.length===1)return s.extensions&&Er(r,m[0],s),m[0];const _=new wr;s.extensions&&Er(r,_,s),t.associations.set(_,{meshes:e});for(let v=0,E=m.length;v<E;v++)_.add(m[v]);return _})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(Cr.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new nu(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),a=r,c=[],u=[];for(let h=0,p=a.length;h<p;h++){const m=a[h];if(m){c.push(m);const _=new at;s!==null&&_.fromArray(s.array,h*16),u.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Kl(c,u)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],c=[],u=[],h=[],p=[];for(let m=0,_=r.channels.length;m<_;m++){const v=r.channels[m],E=r.samplers[v.sampler],T=v.target,y=T.node,x=r.parameters!==void 0?r.parameters[E.input]:E.input,U=r.parameters!==void 0?r.parameters[E.output]:E.output;T.node!==void 0&&(a.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",x)),u.push(this.getDependency("accessor",U)),h.push(E),p.push(T))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(u),Promise.all(h),Promise.all(p)]).then(function(m){const _=m[0],v=m[1],E=m[2],T=m[3],y=m[4],x=[];for(let U=0,I=_.length;U<I;U++){const P=_[U],W=v[U],k=E[U],f=T[U],j=y[U];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const C=n._createAnimationTracks(P,W,k,f,j);if(C)for(let R=0;R<C.length;R++)x.push(C[R])}return new Bm(s,void 0,x)})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let u=0,h=r.weights.length;u<h;u++)c.morphTargetInfluences[u]=r.weights[u]}),a})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],c=r.children||[];for(let h=0,p=c.length;h<p;h++)a.push(n.getDependency("node",c[h]));const u=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),u]).then(function(h){const p=h[0],m=h[1],_=h[2];_!==null&&p.traverse(function(v){v.isSkinnedMesh&&v.bind(_,zy)});for(let v=0,E=m.length;v<E;v++)p.add(m[v]);return p})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",c=[],u=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return u&&c.push(u),s.camera!==void 0&&c.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){c.push(h)}),this.nodeCache[e]=Promise.all(c).then(function(h){let p;if(s.isBone===!0?p=new Df:h.length>1?p=new wr:h.length===1?p=h[0]:p=new Wt,p!==h[0])for(let m=0,_=h.length;m<_;m++)p.add(h[m]);if(s.name&&(p.userData.name=s.name,p.name=a),Ni(p,s),s.extensions&&Er(n,p,s),s.matrix!==void 0){const m=new at;m.fromArray(s.matrix),p.applyMatrix4(m)}else s.translation!==void 0&&p.position.fromArray(s.translation),s.rotation!==void 0&&p.quaternion.fromArray(s.rotation),s.scale!==void 0&&p.scale.fromArray(s.scale);return r.associations.has(p)||r.associations.set(p,{}),r.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new wr;n.name&&(s.name=r.createUniqueName(n.name)),Ni(s,n),n.extensions&&Er(t,s,n);const a=n.nodes||[],c=[];for(let u=0,h=a.length;u<h;u++)c.push(r.getDependency("node",a[u]));return Promise.all(c).then(function(u){for(let p=0,m=u.length;p<m;p++)s.add(u[p]);const h=p=>{const m=new Map;for(const[_,v]of r.associations)(_ instanceof fi||_ instanceof un)&&m.set(_,v);return p.traverse(_=>{const v=r.associations.get(_);v!=null&&m.set(_,v)}),m};return r.associations=h(s),s})}_createAnimationTracks(e,t,n,r,s){const a=[],c=e.name?e.name:e.uuid,u=[];tr[s.path]===tr.weights?e.traverse(function(_){_.morphTargetInfluences&&u.push(_.name?_.name:_.uuid)}):u.push(c);let h;switch(tr[s.path]){case tr.weights:h=xs;break;case tr.rotation:h=vs;break;case tr.translation:case tr.scale:h=ys;break;default:switch(n.itemSize){case 1:h=xs;break;case 2:case 3:default:h=ys;break}break}const p=r.interpolation!==void 0?Uy[r.interpolation]:oo,m=this._getArrayFromAccessor(n);for(let _=0,v=u.length;_<v;_++){const E=new h(u[_]+"."+tr[s.path],t.array,m,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),a.push(E)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ml(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof vs?Ny:Kf;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Gy(i,e,t){const n=e.attributes,r=new Vi;if(n.POSITION!==void 0){const c=t.json.accessors[n.POSITION],u=c.min,h=c.max;if(u!==void 0&&h!==void 0){if(r.set(new V(u[0],u[1],u[2]),new V(h[0],h[1],h[2])),c.normalized){const p=Ml(us[c.componentType]);r.min.multiplyScalar(p),r.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const c=new V,u=new V;for(let h=0,p=s.length;h<p;h++){const m=s[h];if(m.POSITION!==void 0){const _=t.json.accessors[m.POSITION],v=_.min,E=_.max;if(v!==void 0&&E!==void 0){if(u.setX(Math.max(Math.abs(v[0]),Math.abs(E[0]))),u.setY(Math.max(Math.abs(v[1]),Math.abs(E[1]))),u.setZ(Math.max(Math.abs(v[2]),Math.abs(E[2]))),_.normalized){const T=Ml(us[_.componentType]);u.multiplyScalar(T)}c.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(c)}i.boundingBox=r;const a=new xi;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function ef(i,e,t){const n=e.attributes,r=[];function s(a,c){return t.getDependency("accessor",a).then(function(u){i.setAttribute(c,u)})}for(const a in n){const c=yl[a]||a.toLowerCase();c in i.attributes||r.push(s(n[a],c))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});r.push(a)}return Rt.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),Ni(i,e),Gy(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Oy(i,e.targets,t):i})}function Wy(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var aa={exports:{}};/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */var Xy=aa.exports,tf;function qy(){return tf||(tf=1,function(i){(function(e,t){i.exports=e.document?t(e,!0):function(n){if(!n.document)throw new Error("jQuery requires a window with a document");return t(n)}})(typeof window<"u"?window:Xy,function(e,t){var n=[],r=Object.getPrototypeOf,s=n.slice,a=n.flat?function(o){return n.flat.call(o)}:function(o){return n.concat.apply([],o)},c=n.push,u=n.indexOf,h={},p=h.toString,m=h.hasOwnProperty,_=m.toString,v=_.call(Object),E={},T=function(l){return typeof l=="function"&&typeof l.nodeType!="number"&&typeof l.item!="function"},y=function(l){return l!=null&&l===l.window},x=e.document,U={type:!0,src:!0,nonce:!0,noModule:!0};function I(o,l,d){d=d||x;var g,M,S=d.createElement("script");if(S.text=o,l)for(g in U)M=l[g]||l.getAttribute&&l.getAttribute(g),M&&S.setAttribute(g,M);d.head.appendChild(S).parentNode.removeChild(S)}function P(o){return o==null?o+"":typeof o=="object"||typeof o=="function"?h[p.call(o)]||"object":typeof o}var W="3.7.1",k=/HTML$/i,f=function(o,l){return new f.fn.init(o,l)};f.fn=f.prototype={jquery:W,constructor:f,length:0,toArray:function(){return s.call(this)},get:function(o){return o==null?s.call(this):o<0?this[o+this.length]:this[o]},pushStack:function(o){var l=f.merge(this.constructor(),o);return l.prevObject=this,l},each:function(o){return f.each(this,o)},map:function(o){return this.pushStack(f.map(this,function(l,d){return o.call(l,d,l)}))},slice:function(){return this.pushStack(s.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(f.grep(this,function(o,l){return(l+1)%2}))},odd:function(){return this.pushStack(f.grep(this,function(o,l){return l%2}))},eq:function(o){var l=this.length,d=+o+(o<0?l:0);return this.pushStack(d>=0&&d<l?[this[d]]:[])},end:function(){return this.prevObject||this.constructor()},push:c,sort:n.sort,splice:n.splice},f.extend=f.fn.extend=function(){var o,l,d,g,M,S,b=arguments[0]||{},F=1,N=arguments.length,z=!1;for(typeof b=="boolean"&&(z=b,b=arguments[F]||{},F++),typeof b!="object"&&!T(b)&&(b={}),F===N&&(b=this,F--);F<N;F++)if((o=arguments[F])!=null)for(l in o)g=o[l],!(l==="__proto__"||b===g)&&(z&&g&&(f.isPlainObject(g)||(M=Array.isArray(g)))?(d=b[l],M&&!Array.isArray(d)?S=[]:!M&&!f.isPlainObject(d)?S={}:S=d,M=!1,b[l]=f.extend(z,S,g)):g!==void 0&&(b[l]=g));return b},f.extend({expando:"jQuery"+(W+Math.random()).replace(/\D/g,""),isReady:!0,error:function(o){throw new Error(o)},noop:function(){},isPlainObject:function(o){var l,d;return!o||p.call(o)!=="[object Object]"?!1:(l=r(o),l?(d=m.call(l,"constructor")&&l.constructor,typeof d=="function"&&_.call(d)===v):!0)},isEmptyObject:function(o){var l;for(l in o)return!1;return!0},globalEval:function(o,l,d){I(o,{nonce:l&&l.nonce},d)},each:function(o,l){var d,g=0;if(j(o))for(d=o.length;g<d&&l.call(o[g],g,o[g])!==!1;g++);else for(g in o)if(l.call(o[g],g,o[g])===!1)break;return o},text:function(o){var l,d="",g=0,M=o.nodeType;if(!M)for(;l=o[g++];)d+=f.text(l);return M===1||M===11?o.textContent:M===9?o.documentElement.textContent:M===3||M===4?o.nodeValue:d},makeArray:function(o,l){var d=l||[];return o!=null&&(j(Object(o))?f.merge(d,typeof o=="string"?[o]:o):c.call(d,o)),d},inArray:function(o,l,d){return l==null?-1:u.call(l,o,d)},isXMLDoc:function(o){var l=o&&o.namespaceURI,d=o&&(o.ownerDocument||o).documentElement;return!k.test(l||d&&d.nodeName||"HTML")},merge:function(o,l){for(var d=+l.length,g=0,M=o.length;g<d;g++)o[M++]=l[g];return o.length=M,o},grep:function(o,l,d){for(var g,M=[],S=0,b=o.length,F=!d;S<b;S++)g=!l(o[S],S),g!==F&&M.push(o[S]);return M},map:function(o,l,d){var g,M,S=0,b=[];if(j(o))for(g=o.length;S<g;S++)M=l(o[S],S,d),M!=null&&b.push(M);else for(S in o)M=l(o[S],S,d),M!=null&&b.push(M);return a(b)},guid:1,support:E}),typeof Symbol=="function"&&(f.fn[Symbol.iterator]=n[Symbol.iterator]),f.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(o,l){h["[object "+l+"]"]=l.toLowerCase()});function j(o){var l=!!o&&"length"in o&&o.length,d=P(o);return T(o)||y(o)?!1:d==="array"||l===0||typeof l=="number"&&l>0&&l-1 in o}function C(o,l){return o.nodeName&&o.nodeName.toLowerCase()===l.toLowerCase()}var R=n.pop,H=n.sort,ue=n.splice,Y="[\\x20\\t\\r\\n\\f]",de=new RegExp("^"+Y+"+|((?:^|[^\\\\])(?:\\\\.)*)"+Y+"+$","g");f.contains=function(o,l){var d=l&&l.parentNode;return o===d||!!(d&&d.nodeType===1&&(o.contains?o.contains(d):o.compareDocumentPosition&&o.compareDocumentPosition(d)&16))};var me=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;function fe(o,l){return l?o==="\0"?"�":o.slice(0,-1)+"\\"+o.charCodeAt(o.length-1).toString(16)+" ":"\\"+o}f.escapeSelector=function(o){return(o+"").replace(me,fe)};var pe=x,se=c;(function(){var o,l,d,g,M,S=se,b,F,N,z,ne,ae=f.expando,J=0,ge=0,tt=vo(),wt=vo(),lt=vo(),hn=vo(),Qt=function(L,B){return L===B&&(M=!0),0},ri="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",si="(?:\\\\[\\da-fA-F]{1,6}"+Y+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",Tt="\\["+Y+"*("+si+")(?:"+Y+"*([*^$|!~]?=)"+Y+`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(`+si+"))|)"+Y+"*\\]",dr=":("+si+`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|`+Tt+")*)|.*)\\)|)",Ct=new RegExp(Y+"+","g"),Yt=new RegExp("^"+Y+"*,"+Y+"*"),Fs=new RegExp("^"+Y+"*([>+~]|"+Y+")"+Y+"*"),Ua=new RegExp(Y+"|>"),oi=new RegExp(dr),Os=new RegExp("^"+si+"$"),ai={ID:new RegExp("^#("+si+")"),CLASS:new RegExp("^\\.("+si+")"),TAG:new RegExp("^("+si+"|[*])"),ATTR:new RegExp("^"+Tt),PSEUDO:new RegExp("^"+dr),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+Y+"*(even|odd|(([+-]|)(\\d*)n|)"+Y+"*(?:([+-]|)"+Y+"*(\\d+)|))"+Y+"*\\)|)","i"),bool:new RegExp("^(?:"+ri+")$","i"),needsContext:new RegExp("^"+Y+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+Y+"*((?:-\\d)?\\d*)"+Y+"*\\)|)(?=[^-]|$)","i")},qi=/^(?:input|select|textarea|button)$/i,ji=/^h\d$/i,kn=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Fa=/[+~]/,bi=new RegExp("\\\\[\\da-fA-F]{1,6}"+Y+"?|\\\\([^\\r\\n\\f])","g"),Ai=function(L,B){var K="0x"+L.slice(1)-65536;return B||(K<0?String.fromCharCode(K+65536):String.fromCharCode(K>>10|55296,K&1023|56320))},Dd=function(){Yi()},Id=Mo(function(L){return L.disabled===!0&&C(L,"fieldset")},{dir:"parentNode",next:"legend"});function Nd(){try{return b.activeElement}catch{}}try{S.apply(n=s.call(pe.childNodes),pe.childNodes),n[pe.childNodes.length].nodeType}catch{S={apply:function(B,K){se.apply(B,s.call(K))},call:function(B){se.apply(B,s.call(arguments,1))}}}function Ft(L,B,K,te){var oe,ve,Ce,Be,Pe,vt,Qe,it=B&&B.ownerDocument,yt=B?B.nodeType:9;if(K=K||[],typeof L!="string"||!L||yt!==1&&yt!==9&&yt!==11)return K;if(!te&&(Yi(B),B=B||b,N)){if(yt!==11&&(Pe=kn.exec(L)))if(oe=Pe[1]){if(yt===9)if(Ce=B.getElementById(oe)){if(Ce.id===oe)return S.call(K,Ce),K}else return K;else if(it&&(Ce=it.getElementById(oe))&&Ft.contains(B,Ce)&&Ce.id===oe)return S.call(K,Ce),K}else{if(Pe[2])return S.apply(K,B.getElementsByTagName(L)),K;if((oe=Pe[3])&&B.getElementsByClassName)return S.apply(K,B.getElementsByClassName(oe)),K}if(!hn[L+" "]&&(!z||!z.test(L))){if(Qe=L,it=B,yt===1&&(Ua.test(L)||Fs.test(L))){for(it=Fa.test(L)&&Oa(B.parentNode)||B,(it!=B||!E.scope)&&((Be=B.getAttribute("id"))?Be=f.escapeSelector(Be):B.setAttribute("id",Be=ae)),vt=Bs(L),ve=vt.length;ve--;)vt[ve]=(Be?"#"+Be:":scope")+" "+yo(vt[ve]);Qe=vt.join(",")}try{return S.apply(K,it.querySelectorAll(Qe)),K}catch{hn(L,!0)}finally{Be===ae&&B.removeAttribute("id")}}}return wu(L.replace(de,"$1"),B,K,te)}function vo(){var L=[];function B(K,te){return L.push(K+" ")>l.cacheLength&&delete B[L.shift()],B[K+" "]=te}return B}function qn(L){return L[ae]=!0,L}function zr(L){var B=b.createElement("fieldset");try{return!!L(B)}catch{return!1}finally{B.parentNode&&B.parentNode.removeChild(B),B=null}}function Ud(L){return function(B){return C(B,"input")&&B.type===L}}function Fd(L){return function(B){return(C(B,"input")||C(B,"button"))&&B.type===L}}function bu(L){return function(B){return"form"in B?B.parentNode&&B.disabled===!1?"label"in B?"label"in B.parentNode?B.parentNode.disabled===L:B.disabled===L:B.isDisabled===L||B.isDisabled!==!L&&Id(B)===L:B.disabled===L:"label"in B?B.disabled===L:!1}}function pr(L){return qn(function(B){return B=+B,qn(function(K,te){for(var oe,ve=L([],K.length,B),Ce=ve.length;Ce--;)K[oe=ve[Ce]]&&(K[oe]=!(te[oe]=K[oe]))})})}function Oa(L){return L&&typeof L.getElementsByTagName<"u"&&L}function Yi(L){var B,K=L?L.ownerDocument||L:pe;return K==b||K.nodeType!==9||!K.documentElement||(b=K,F=b.documentElement,N=!f.isXMLDoc(b),ne=F.matches||F.webkitMatchesSelector||F.msMatchesSelector,F.msMatchesSelector&&pe!=b&&(B=b.defaultView)&&B.top!==B&&B.addEventListener("unload",Dd),E.getById=zr(function(te){return F.appendChild(te).id=f.expando,!b.getElementsByName||!b.getElementsByName(f.expando).length}),E.disconnectedMatch=zr(function(te){return ne.call(te,"*")}),E.scope=zr(function(){return b.querySelectorAll(":scope")}),E.cssHas=zr(function(){try{return b.querySelector(":has(*,:jqfake)"),!1}catch{return!0}}),E.getById?(l.filter.ID=function(te){var oe=te.replace(bi,Ai);return function(ve){return ve.getAttribute("id")===oe}},l.find.ID=function(te,oe){if(typeof oe.getElementById<"u"&&N){var ve=oe.getElementById(te);return ve?[ve]:[]}}):(l.filter.ID=function(te){var oe=te.replace(bi,Ai);return function(ve){var Ce=typeof ve.getAttributeNode<"u"&&ve.getAttributeNode("id");return Ce&&Ce.value===oe}},l.find.ID=function(te,oe){if(typeof oe.getElementById<"u"&&N){var ve,Ce,Be,Pe=oe.getElementById(te);if(Pe){if(ve=Pe.getAttributeNode("id"),ve&&ve.value===te)return[Pe];for(Be=oe.getElementsByName(te),Ce=0;Pe=Be[Ce++];)if(ve=Pe.getAttributeNode("id"),ve&&ve.value===te)return[Pe]}return[]}}),l.find.TAG=function(te,oe){return typeof oe.getElementsByTagName<"u"?oe.getElementsByTagName(te):oe.querySelectorAll(te)},l.find.CLASS=function(te,oe){if(typeof oe.getElementsByClassName<"u"&&N)return oe.getElementsByClassName(te)},z=[],zr(function(te){var oe;F.appendChild(te).innerHTML="<a id='"+ae+"' href='' disabled='disabled'></a><select id='"+ae+"-\r\\' disabled='disabled'><option selected=''></option></select>",te.querySelectorAll("[selected]").length||z.push("\\["+Y+"*(?:value|"+ri+")"),te.querySelectorAll("[id~="+ae+"-]").length||z.push("~="),te.querySelectorAll("a#"+ae+"+*").length||z.push(".#.+[+~]"),te.querySelectorAll(":checked").length||z.push(":checked"),oe=b.createElement("input"),oe.setAttribute("type","hidden"),te.appendChild(oe).setAttribute("name","D"),F.appendChild(te).disabled=!0,te.querySelectorAll(":disabled").length!==2&&z.push(":enabled",":disabled"),oe=b.createElement("input"),oe.setAttribute("name",""),te.appendChild(oe),te.querySelectorAll("[name='']").length||z.push("\\["+Y+"*name"+Y+"*="+Y+`*(?:''|"")`)}),E.cssHas||z.push(":has"),z=z.length&&new RegExp(z.join("|")),Qt=function(te,oe){if(te===oe)return M=!0,0;var ve=!te.compareDocumentPosition-!oe.compareDocumentPosition;return ve||(ve=(te.ownerDocument||te)==(oe.ownerDocument||oe)?te.compareDocumentPosition(oe):1,ve&1||!E.sortDetached&&oe.compareDocumentPosition(te)===ve?te===b||te.ownerDocument==pe&&Ft.contains(pe,te)?-1:oe===b||oe.ownerDocument==pe&&Ft.contains(pe,oe)?1:g?u.call(g,te)-u.call(g,oe):0:ve&4?-1:1)}),b}Ft.matches=function(L,B){return Ft(L,null,null,B)},Ft.matchesSelector=function(L,B){if(Yi(L),N&&!hn[B+" "]&&(!z||!z.test(B)))try{var K=ne.call(L,B);if(K||E.disconnectedMatch||L.document&&L.document.nodeType!==11)return K}catch{hn(B,!0)}return Ft(B,b,null,[L]).length>0},Ft.contains=function(L,B){return(L.ownerDocument||L)!=b&&Yi(L),f.contains(L,B)},Ft.attr=function(L,B){(L.ownerDocument||L)!=b&&Yi(L);var K=l.attrHandle[B.toLowerCase()],te=K&&m.call(l.attrHandle,B.toLowerCase())?K(L,B,!N):void 0;return te!==void 0?te:L.getAttribute(B)},Ft.error=function(L){throw new Error("Syntax error, unrecognized expression: "+L)},f.uniqueSort=function(L){var B,K=[],te=0,oe=0;if(M=!E.sortStable,g=!E.sortStable&&s.call(L,0),H.call(L,Qt),M){for(;B=L[oe++];)B===L[oe]&&(te=K.push(oe));for(;te--;)ue.call(L,K[te],1)}return g=null,L},f.fn.uniqueSort=function(){return this.pushStack(f.uniqueSort(s.apply(this)))},l=f.expr={cacheLength:50,createPseudo:qn,match:ai,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(L){return L[1]=L[1].replace(bi,Ai),L[3]=(L[3]||L[4]||L[5]||"").replace(bi,Ai),L[2]==="~="&&(L[3]=" "+L[3]+" "),L.slice(0,4)},CHILD:function(L){return L[1]=L[1].toLowerCase(),L[1].slice(0,3)==="nth"?(L[3]||Ft.error(L[0]),L[4]=+(L[4]?L[5]+(L[6]||1):2*(L[3]==="even"||L[3]==="odd")),L[5]=+(L[7]+L[8]||L[3]==="odd")):L[3]&&Ft.error(L[0]),L},PSEUDO:function(L){var B,K=!L[6]&&L[2];return ai.CHILD.test(L[0])?null:(L[3]?L[2]=L[4]||L[5]||"":K&&oi.test(K)&&(B=Bs(K,!0))&&(B=K.indexOf(")",K.length-B)-K.length)&&(L[0]=L[0].slice(0,B),L[2]=K.slice(0,B)),L.slice(0,3))}},filter:{TAG:function(L){var B=L.replace(bi,Ai).toLowerCase();return L==="*"?function(){return!0}:function(K){return C(K,B)}},CLASS:function(L){var B=tt[L+" "];return B||(B=new RegExp("(^|"+Y+")"+L+"("+Y+"|$)"))&&tt(L,function(K){return B.test(typeof K.className=="string"&&K.className||typeof K.getAttribute<"u"&&K.getAttribute("class")||"")})},ATTR:function(L,B,K){return function(te){var oe=Ft.attr(te,L);return oe==null?B==="!=":B?(oe+="",B==="="?oe===K:B==="!="?oe!==K:B==="^="?K&&oe.indexOf(K)===0:B==="*="?K&&oe.indexOf(K)>-1:B==="$="?K&&oe.slice(-K.length)===K:B==="~="?(" "+oe.replace(Ct," ")+" ").indexOf(K)>-1:B==="|="?oe===K||oe.slice(0,K.length+1)===K+"-":!1):!0}},CHILD:function(L,B,K,te,oe){var ve=L.slice(0,3)!=="nth",Ce=L.slice(-4)!=="last",Be=B==="of-type";return te===1&&oe===0?function(Pe){return!!Pe.parentNode}:function(Pe,vt,Qe){var it,yt,Ye,Gt,Pn,dn=ve!==Ce?"nextSibling":"previousSibling",Hn=Pe.parentNode,ci=Be&&Pe.nodeName.toLowerCase(),Vr=!Qe&&!Be,xn=!1;if(Hn){if(ve){for(;dn;){for(Ye=Pe;Ye=Ye[dn];)if(Be?C(Ye,ci):Ye.nodeType===1)return!1;Pn=dn=L==="only"&&!Pn&&"nextSibling"}return!0}if(Pn=[Ce?Hn.firstChild:Hn.lastChild],Ce&&Vr){for(yt=Hn[ae]||(Hn[ae]={}),it=yt[L]||[],Gt=it[0]===J&&it[1],xn=Gt&&it[2],Ye=Gt&&Hn.childNodes[Gt];Ye=++Gt&&Ye&&Ye[dn]||(xn=Gt=0)||Pn.pop();)if(Ye.nodeType===1&&++xn&&Ye===Pe){yt[L]=[J,Gt,xn];break}}else if(Vr&&(yt=Pe[ae]||(Pe[ae]={}),it=yt[L]||[],Gt=it[0]===J&&it[1],xn=Gt),xn===!1)for(;(Ye=++Gt&&Ye&&Ye[dn]||(xn=Gt=0)||Pn.pop())&&!((Be?C(Ye,ci):Ye.nodeType===1)&&++xn&&(Vr&&(yt=Ye[ae]||(Ye[ae]={}),yt[L]=[J,xn]),Ye===Pe)););return xn-=oe,xn===te||xn%te===0&&xn/te>=0}}},PSEUDO:function(L,B){var K,te=l.pseudos[L]||l.setFilters[L.toLowerCase()]||Ft.error("unsupported pseudo: "+L);return te[ae]?te(B):te.length>1?(K=[L,L,"",B],l.setFilters.hasOwnProperty(L.toLowerCase())?qn(function(oe,ve){for(var Ce,Be=te(oe,B),Pe=Be.length;Pe--;)Ce=u.call(oe,Be[Pe]),oe[Ce]=!(ve[Ce]=Be[Pe])}):function(oe){return te(oe,0,K)}):te}},pseudos:{not:qn(function(L){var B=[],K=[],te=za(L.replace(de,"$1"));return te[ae]?qn(function(oe,ve,Ce,Be){for(var Pe,vt=te(oe,null,Be,[]),Qe=oe.length;Qe--;)(Pe=vt[Qe])&&(oe[Qe]=!(ve[Qe]=Pe))}):function(oe,ve,Ce){return B[0]=oe,te(B,null,Ce,K),B[0]=null,!K.pop()}}),has:qn(function(L){return function(B){return Ft(L,B).length>0}}),contains:qn(function(L){return L=L.replace(bi,Ai),function(B){return(B.textContent||f.text(B)).indexOf(L)>-1}}),lang:qn(function(L){return Os.test(L||"")||Ft.error("unsupported lang: "+L),L=L.replace(bi,Ai).toLowerCase(),function(B){var K;do if(K=N?B.lang:B.getAttribute("xml:lang")||B.getAttribute("lang"))return K=K.toLowerCase(),K===L||K.indexOf(L+"-")===0;while((B=B.parentNode)&&B.nodeType===1);return!1}}),target:function(L){var B=e.location&&e.location.hash;return B&&B.slice(1)===L.id},root:function(L){return L===F},focus:function(L){return L===Nd()&&b.hasFocus()&&!!(L.type||L.href||~L.tabIndex)},enabled:bu(!1),disabled:bu(!0),checked:function(L){return C(L,"input")&&!!L.checked||C(L,"option")&&!!L.selected},selected:function(L){return L.parentNode&&L.parentNode.selectedIndex,L.selected===!0},empty:function(L){for(L=L.firstChild;L;L=L.nextSibling)if(L.nodeType<6)return!1;return!0},parent:function(L){return!l.pseudos.empty(L)},header:function(L){return ji.test(L.nodeName)},input:function(L){return qi.test(L.nodeName)},button:function(L){return C(L,"input")&&L.type==="button"||C(L,"button")},text:function(L){var B;return C(L,"input")&&L.type==="text"&&((B=L.getAttribute("type"))==null||B.toLowerCase()==="text")},first:pr(function(){return[0]}),last:pr(function(L,B){return[B-1]}),eq:pr(function(L,B,K){return[K<0?K+B:K]}),even:pr(function(L,B){for(var K=0;K<B;K+=2)L.push(K);return L}),odd:pr(function(L,B){for(var K=1;K<B;K+=2)L.push(K);return L}),lt:pr(function(L,B,K){var te;for(K<0?te=K+B:K>B?te=B:te=K;--te>=0;)L.push(te);return L}),gt:pr(function(L,B,K){for(var te=K<0?K+B:K;++te<B;)L.push(te);return L})}},l.pseudos.nth=l.pseudos.eq;for(o in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})l.pseudos[o]=Ud(o);for(o in{submit:!0,reset:!0})l.pseudos[o]=Fd(o);function Au(){}Au.prototype=l.filters=l.pseudos,l.setFilters=new Au;function Bs(L,B){var K,te,oe,ve,Ce,Be,Pe,vt=wt[L+" "];if(vt)return B?0:vt.slice(0);for(Ce=L,Be=[],Pe=l.preFilter;Ce;){(!K||(te=Yt.exec(Ce)))&&(te&&(Ce=Ce.slice(te[0].length)||Ce),Be.push(oe=[])),K=!1,(te=Fs.exec(Ce))&&(K=te.shift(),oe.push({value:K,type:te[0].replace(de," ")}),Ce=Ce.slice(K.length));for(ve in l.filter)(te=ai[ve].exec(Ce))&&(!Pe[ve]||(te=Pe[ve](te)))&&(K=te.shift(),oe.push({value:K,type:ve,matches:te}),Ce=Ce.slice(K.length));if(!K)break}return B?Ce.length:Ce?Ft.error(L):wt(L,Be).slice(0)}function yo(L){for(var B=0,K=L.length,te="";B<K;B++)te+=L[B].value;return te}function Mo(L,B,K){var te=B.dir,oe=B.next,ve=oe||te,Ce=K&&ve==="parentNode",Be=ge++;return B.first?function(Pe,vt,Qe){for(;Pe=Pe[te];)if(Pe.nodeType===1||Ce)return L(Pe,vt,Qe);return!1}:function(Pe,vt,Qe){var it,yt,Ye=[J,Be];if(Qe){for(;Pe=Pe[te];)if((Pe.nodeType===1||Ce)&&L(Pe,vt,Qe))return!0}else for(;Pe=Pe[te];)if(Pe.nodeType===1||Ce)if(yt=Pe[ae]||(Pe[ae]={}),oe&&C(Pe,oe))Pe=Pe[te]||Pe;else{if((it=yt[ve])&&it[0]===J&&it[1]===Be)return Ye[2]=it[2];if(yt[ve]=Ye,Ye[2]=L(Pe,vt,Qe))return!0}return!1}}function Ba(L){return L.length>1?function(B,K,te){for(var oe=L.length;oe--;)if(!L[oe](B,K,te))return!1;return!0}:L[0]}function Od(L,B,K){for(var te=0,oe=B.length;te<oe;te++)Ft(L,B[te],K);return K}function So(L,B,K,te,oe){for(var ve,Ce=[],Be=0,Pe=L.length,vt=B!=null;Be<Pe;Be++)(ve=L[Be])&&(!K||K(ve,te,oe))&&(Ce.push(ve),vt&&B.push(Be));return Ce}function ka(L,B,K,te,oe,ve){return te&&!te[ae]&&(te=ka(te)),oe&&!oe[ae]&&(oe=ka(oe,ve)),qn(function(Ce,Be,Pe,vt){var Qe,it,yt,Ye,Gt=[],Pn=[],dn=Be.length,Hn=Ce||Od(B||"*",Pe.nodeType?[Pe]:Pe,[]),ci=L&&(Ce||!B)?So(Hn,Gt,L,Pe,vt):Hn;if(K?(Ye=oe||(Ce?L:dn||te)?[]:Be,K(ci,Ye,Pe,vt)):Ye=ci,te)for(Qe=So(Ye,Pn),te(Qe,[],Pe,vt),it=Qe.length;it--;)(yt=Qe[it])&&(Ye[Pn[it]]=!(ci[Pn[it]]=yt));if(Ce){if(oe||L){if(oe){for(Qe=[],it=Ye.length;it--;)(yt=Ye[it])&&Qe.push(ci[it]=yt);oe(null,Ye=[],Qe,vt)}for(it=Ye.length;it--;)(yt=Ye[it])&&(Qe=oe?u.call(Ce,yt):Gt[it])>-1&&(Ce[Qe]=!(Be[Qe]=yt))}}else Ye=So(Ye===Be?Ye.splice(dn,Ye.length):Ye),oe?oe(null,Be,Ye,vt):S.apply(Be,Ye)})}function Ha(L){for(var B,K,te,oe=L.length,ve=l.relative[L[0].type],Ce=ve||l.relative[" "],Be=ve?1:0,Pe=Mo(function(it){return it===B},Ce,!0),vt=Mo(function(it){return u.call(B,it)>-1},Ce,!0),Qe=[function(it,yt,Ye){var Gt=!ve&&(Ye||yt!=d)||((B=yt).nodeType?Pe(it,yt,Ye):vt(it,yt,Ye));return B=null,Gt}];Be<oe;Be++)if(K=l.relative[L[Be].type])Qe=[Mo(Ba(Qe),K)];else{if(K=l.filter[L[Be].type].apply(null,L[Be].matches),K[ae]){for(te=++Be;te<oe&&!l.relative[L[te].type];te++);return ka(Be>1&&Ba(Qe),Be>1&&yo(L.slice(0,Be-1).concat({value:L[Be-2].type===" "?"*":""})).replace(de,"$1"),K,Be<te&&Ha(L.slice(Be,te)),te<oe&&Ha(L=L.slice(te)),te<oe&&yo(L))}Qe.push(K)}return Ba(Qe)}function Bd(L,B){var K=B.length>0,te=L.length>0,oe=function(ve,Ce,Be,Pe,vt){var Qe,it,yt,Ye=0,Gt="0",Pn=ve&&[],dn=[],Hn=d,ci=ve||te&&l.find.TAG("*",vt),Vr=J+=Hn==null?1:Math.random()||.1,xn=ci.length;for(vt&&(d=Ce==b||Ce||vt);Gt!==xn&&(Qe=ci[Gt])!=null;Gt++){if(te&&Qe){for(it=0,!Ce&&Qe.ownerDocument!=b&&(Yi(Qe),Be=!N);yt=L[it++];)if(yt(Qe,Ce||b,Be)){S.call(Pe,Qe);break}vt&&(J=Vr)}K&&((Qe=!yt&&Qe)&&Ye--,ve&&Pn.push(Qe))}if(Ye+=Gt,K&&Gt!==Ye){for(it=0;yt=B[it++];)yt(Pn,dn,Ce,Be);if(ve){if(Ye>0)for(;Gt--;)Pn[Gt]||dn[Gt]||(dn[Gt]=R.call(Pe));dn=So(dn)}S.apply(Pe,dn),vt&&!ve&&dn.length>0&&Ye+B.length>1&&f.uniqueSort(Pe)}return vt&&(J=Vr,d=Hn),Pn};return K?qn(oe):oe}function za(L,B){var K,te=[],oe=[],ve=lt[L+" "];if(!ve){for(B||(B=Bs(L)),K=B.length;K--;)ve=Ha(B[K]),ve[ae]?te.push(ve):oe.push(ve);ve=lt(L,Bd(oe,te)),ve.selector=L}return ve}function wu(L,B,K,te){var oe,ve,Ce,Be,Pe,vt=typeof L=="function"&&L,Qe=!te&&Bs(L=vt.selector||L);if(K=K||[],Qe.length===1){if(ve=Qe[0]=Qe[0].slice(0),ve.length>2&&(Ce=ve[0]).type==="ID"&&B.nodeType===9&&N&&l.relative[ve[1].type]){if(B=(l.find.ID(Ce.matches[0].replace(bi,Ai),B)||[])[0],B)vt&&(B=B.parentNode);else return K;L=L.slice(ve.shift().value.length)}for(oe=ai.needsContext.test(L)?0:ve.length;oe--&&(Ce=ve[oe],!l.relative[Be=Ce.type]);)if((Pe=l.find[Be])&&(te=Pe(Ce.matches[0].replace(bi,Ai),Fa.test(ve[0].type)&&Oa(B.parentNode)||B))){if(ve.splice(oe,1),L=te.length&&yo(ve),!L)return S.apply(K,te),K;break}}return(vt||za(L,Qe))(te,B,!N,K,!B||Fa.test(L)&&Oa(B.parentNode)||B),K}E.sortStable=ae.split("").sort(Qt).join("")===ae,Yi(),E.sortDetached=zr(function(L){return L.compareDocumentPosition(b.createElement("fieldset"))&1}),f.find=Ft,f.expr[":"]=f.expr.pseudos,f.unique=f.uniqueSort,Ft.compile=za,Ft.select=wu,Ft.setDocument=Yi,Ft.tokenize=Bs,Ft.escape=f.escapeSelector,Ft.getText=f.text,Ft.isXML=f.isXMLDoc,Ft.selectors=f.expr,Ft.support=f.support,Ft.uniqueSort=f.uniqueSort})();var Me=function(o,l,d){for(var g=[],M=d!==void 0;(o=o[l])&&o.nodeType!==9;)if(o.nodeType===1){if(M&&f(o).is(d))break;g.push(o)}return g},Ie=function(o,l){for(var d=[];o;o=o.nextSibling)o.nodeType===1&&o!==l&&d.push(o);return d},Ve=f.expr.match.needsContext,ct=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function Lt(o,l,d){return T(l)?f.grep(o,function(g,M){return!!l.call(g,M,g)!==d}):l.nodeType?f.grep(o,function(g){return g===l!==d}):typeof l!="string"?f.grep(o,function(g){return u.call(l,g)>-1!==d}):f.filter(l,o,d)}f.filter=function(o,l,d){var g=l[0];return d&&(o=":not("+o+")"),l.length===1&&g.nodeType===1?f.find.matchesSelector(g,o)?[g]:[]:f.find.matches(o,f.grep(l,function(M){return M.nodeType===1}))},f.fn.extend({find:function(o){var l,d,g=this.length,M=this;if(typeof o!="string")return this.pushStack(f(o).filter(function(){for(l=0;l<g;l++)if(f.contains(M[l],this))return!0}));for(d=this.pushStack([]),l=0;l<g;l++)f.find(o,M[l],d);return g>1?f.uniqueSort(d):d},filter:function(o){return this.pushStack(Lt(this,o||[],!1))},not:function(o){return this.pushStack(Lt(this,o||[],!0))},is:function(o){return!!Lt(this,typeof o=="string"&&Ve.test(o)?f(o):o||[],!1).length}});var le,ye=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,Oe=f.fn.init=function(o,l,d){var g,M;if(!o)return this;if(d=d||le,typeof o=="string")if(o[0]==="<"&&o[o.length-1]===">"&&o.length>=3?g=[null,o,null]:g=ye.exec(o),g&&(g[1]||!l))if(g[1]){if(l=l instanceof f?l[0]:l,f.merge(this,f.parseHTML(g[1],l&&l.nodeType?l.ownerDocument||l:x,!0)),ct.test(g[1])&&f.isPlainObject(l))for(g in l)T(this[g])?this[g](l[g]):this.attr(g,l[g]);return this}else return M=x.getElementById(g[2]),M&&(this[0]=M,this.length=1),this;else return!l||l.jquery?(l||d).find(o):this.constructor(l).find(o);else{if(o.nodeType)return this[0]=o,this.length=1,this;if(T(o))return d.ready!==void 0?d.ready(o):o(f)}return f.makeArray(o,this)};Oe.prototype=f.fn,le=f(x);var be=/^(?:parents|prev(?:Until|All))/,Ke={children:!0,contents:!0,next:!0,prev:!0};f.fn.extend({has:function(o){var l=f(o,this),d=l.length;return this.filter(function(){for(var g=0;g<d;g++)if(f.contains(this,l[g]))return!0})},closest:function(o,l){var d,g=0,M=this.length,S=[],b=typeof o!="string"&&f(o);if(!Ve.test(o)){for(;g<M;g++)for(d=this[g];d&&d!==l;d=d.parentNode)if(d.nodeType<11&&(b?b.index(d)>-1:d.nodeType===1&&f.find.matchesSelector(d,o))){S.push(d);break}}return this.pushStack(S.length>1?f.uniqueSort(S):S)},index:function(o){return o?typeof o=="string"?u.call(f(o),this[0]):u.call(this,o.jquery?o[0]:o):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(o,l){return this.pushStack(f.uniqueSort(f.merge(this.get(),f(o,l))))},addBack:function(o){return this.add(o==null?this.prevObject:this.prevObject.filter(o))}});function bt(o,l){for(;(o=o[l])&&o.nodeType!==1;);return o}f.each({parent:function(o){var l=o.parentNode;return l&&l.nodeType!==11?l:null},parents:function(o){return Me(o,"parentNode")},parentsUntil:function(o,l,d){return Me(o,"parentNode",d)},next:function(o){return bt(o,"nextSibling")},prev:function(o){return bt(o,"previousSibling")},nextAll:function(o){return Me(o,"nextSibling")},prevAll:function(o){return Me(o,"previousSibling")},nextUntil:function(o,l,d){return Me(o,"nextSibling",d)},prevUntil:function(o,l,d){return Me(o,"previousSibling",d)},siblings:function(o){return Ie((o.parentNode||{}).firstChild,o)},children:function(o){return Ie(o.firstChild)},contents:function(o){return o.contentDocument!=null&&r(o.contentDocument)?o.contentDocument:(C(o,"template")&&(o=o.content||o),f.merge([],o.childNodes))}},function(o,l){f.fn[o]=function(d,g){var M=f.map(this,l,d);return o.slice(-5)!=="Until"&&(g=d),g&&typeof g=="string"&&(M=f.filter(g,M)),this.length>1&&(Ke[o]||f.uniqueSort(M),be.test(o)&&M.reverse()),this.pushStack(M)}});var He=/[^\x20\t\r\n\f]+/g;function qt(o){var l={};return f.each(o.match(He)||[],function(d,g){l[g]=!0}),l}f.Callbacks=function(o){o=typeof o=="string"?qt(o):f.extend({},o);var l,d,g,M,S=[],b=[],F=-1,N=function(){for(M=M||o.once,g=l=!0;b.length;F=-1)for(d=b.shift();++F<S.length;)S[F].apply(d[0],d[1])===!1&&o.stopOnFalse&&(F=S.length,d=!1);o.memory||(d=!1),l=!1,M&&(d?S=[]:S="")},z={add:function(){return S&&(d&&!l&&(F=S.length-1,b.push(d)),function ne(ae){f.each(ae,function(J,ge){T(ge)?(!o.unique||!z.has(ge))&&S.push(ge):ge&&ge.length&&P(ge)!=="string"&&ne(ge)})}(arguments),d&&!l&&N()),this},remove:function(){return f.each(arguments,function(ne,ae){for(var J;(J=f.inArray(ae,S,J))>-1;)S.splice(J,1),J<=F&&F--}),this},has:function(ne){return ne?f.inArray(ne,S)>-1:S.length>0},empty:function(){return S&&(S=[]),this},disable:function(){return M=b=[],S=d="",this},disabled:function(){return!S},lock:function(){return M=b=[],!d&&!l&&(S=d=""),this},locked:function(){return!!M},fireWith:function(ne,ae){return M||(ae=ae||[],ae=[ne,ae.slice?ae.slice():ae],b.push(ae),l||N()),this},fire:function(){return z.fireWith(this,arguments),this},fired:function(){return!!g}};return z};function Nt(o){return o}function ht(o){throw o}function O(o,l,d,g){var M;try{o&&T(M=o.promise)?M.call(o).done(l).fail(d):o&&T(M=o.then)?M.call(o,l,d):l.apply(void 0,[o].slice(g))}catch(S){d.apply(void 0,[S])}}f.extend({Deferred:function(o){var l=[["notify","progress",f.Callbacks("memory"),f.Callbacks("memory"),2],["resolve","done",f.Callbacks("once memory"),f.Callbacks("once memory"),0,"resolved"],["reject","fail",f.Callbacks("once memory"),f.Callbacks("once memory"),1,"rejected"]],d="pending",g={state:function(){return d},always:function(){return M.done(arguments).fail(arguments),this},catch:function(S){return g.then(null,S)},pipe:function(){var S=arguments;return f.Deferred(function(b){f.each(l,function(F,N){var z=T(S[N[4]])&&S[N[4]];M[N[1]](function(){var ne=z&&z.apply(this,arguments);ne&&T(ne.promise)?ne.promise().progress(b.notify).done(b.resolve).fail(b.reject):b[N[0]+"With"](this,z?[ne]:arguments)})}),S=null}).promise()},then:function(S,b,F){var N=0;function z(ne,ae,J,ge){return function(){var tt=this,wt=arguments,lt=function(){var Qt,ri;if(!(ne<N)){if(Qt=J.apply(tt,wt),Qt===ae.promise())throw new TypeError("Thenable self-resolution");ri=Qt&&(typeof Qt=="object"||typeof Qt=="function")&&Qt.then,T(ri)?ge?ri.call(Qt,z(N,ae,Nt,ge),z(N,ae,ht,ge)):(N++,ri.call(Qt,z(N,ae,Nt,ge),z(N,ae,ht,ge),z(N,ae,Nt,ae.notifyWith))):(J!==Nt&&(tt=void 0,wt=[Qt]),(ge||ae.resolveWith)(tt,wt))}},hn=ge?lt:function(){try{lt()}catch(Qt){f.Deferred.exceptionHook&&f.Deferred.exceptionHook(Qt,hn.error),ne+1>=N&&(J!==ht&&(tt=void 0,wt=[Qt]),ae.rejectWith(tt,wt))}};ne?hn():(f.Deferred.getErrorHook?hn.error=f.Deferred.getErrorHook():f.Deferred.getStackHook&&(hn.error=f.Deferred.getStackHook()),e.setTimeout(hn))}}return f.Deferred(function(ne){l[0][3].add(z(0,ne,T(F)?F:Nt,ne.notifyWith)),l[1][3].add(z(0,ne,T(S)?S:Nt)),l[2][3].add(z(0,ne,T(b)?b:ht))}).promise()},promise:function(S){return S!=null?f.extend(S,g):g}},M={};return f.each(l,function(S,b){var F=b[2],N=b[5];g[b[1]]=F.add,N&&F.add(function(){d=N},l[3-S][2].disable,l[3-S][3].disable,l[0][2].lock,l[0][3].lock),F.add(b[3].fire),M[b[0]]=function(){return M[b[0]+"With"](this===M?void 0:this,arguments),this},M[b[0]+"With"]=F.fireWith}),g.promise(M),o&&o.call(M,M),M},when:function(o){var l=arguments.length,d=l,g=Array(d),M=s.call(arguments),S=f.Deferred(),b=function(F){return function(N){g[F]=this,M[F]=arguments.length>1?s.call(arguments):N,--l||S.resolveWith(g,M)}};if(l<=1&&(O(o,S.done(b(d)).resolve,S.reject,!l),S.state()==="pending"||T(M[d]&&M[d].then)))return S.then();for(;d--;)O(M[d],b(d),S.reject);return S.promise()}});var wn=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;f.Deferred.exceptionHook=function(o,l){e.console&&e.console.warn&&o&&wn.test(o.name)&&e.console.warn("jQuery.Deferred exception: "+o.message,o.stack,l)},f.readyException=function(o){e.setTimeout(function(){throw o})};var gt=f.Deferred();f.fn.ready=function(o){return gt.then(o).catch(function(l){f.readyException(l)}),this},f.extend({isReady:!1,readyWait:1,ready:function(o){(o===!0?--f.readyWait:f.isReady)||(f.isReady=!0,!(o!==!0&&--f.readyWait>0)&&gt.resolveWith(x,[f]))}}),f.ready.then=gt.then;function ft(){x.removeEventListener("DOMContentLoaded",ft),e.removeEventListener("load",ft),f.ready()}x.readyState==="complete"||x.readyState!=="loading"&&!x.documentElement.doScroll?e.setTimeout(f.ready):(x.addEventListener("DOMContentLoaded",ft),e.addEventListener("load",ft));var Fe=function(o,l,d,g,M,S,b){var F=0,N=o.length,z=d==null;if(P(d)==="object"){M=!0;for(F in d)Fe(o,l,F,d[F],!0,S,b)}else if(g!==void 0&&(M=!0,T(g)||(b=!0),z&&(b?(l.call(o,g),l=null):(z=l,l=function(ne,ae,J){return z.call(f(ne),J)})),l))for(;F<N;F++)l(o[F],d,b?g:g.call(o[F],F,l(o[F],d)));return M?o:z?l.call(o):N?l(o[0],d):S},zt=/^-ms-/,Ge=/-([a-z])/g;function D(o,l){return l.toUpperCase()}function A(o){return o.replace(zt,"ms-").replace(Ge,D)}var $=function(o){return o.nodeType===1||o.nodeType===9||!+o.nodeType};function ce(){this.expando=f.expando+ce.uid++}ce.uid=1,ce.prototype={cache:function(o){var l=o[this.expando];return l||(l={},$(o)&&(o.nodeType?o[this.expando]=l:Object.defineProperty(o,this.expando,{value:l,configurable:!0}))),l},set:function(o,l,d){var g,M=this.cache(o);if(typeof l=="string")M[A(l)]=d;else for(g in l)M[A(g)]=l[g];return M},get:function(o,l){return l===void 0?this.cache(o):o[this.expando]&&o[this.expando][A(l)]},access:function(o,l,d){return l===void 0||l&&typeof l=="string"&&d===void 0?this.get(o,l):(this.set(o,l,d),d!==void 0?d:l)},remove:function(o,l){var d,g=o[this.expando];if(g!==void 0){if(l!==void 0)for(Array.isArray(l)?l=l.map(A):(l=A(l),l=l in g?[l]:l.match(He)||[]),d=l.length;d--;)delete g[l[d]];(l===void 0||f.isEmptyObject(g))&&(o.nodeType?o[this.expando]=void 0:delete o[this.expando])}},hasData:function(o){var l=o[this.expando];return l!==void 0&&!f.isEmptyObject(l)}};var Z=new ce,re=new ce,ke=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Ae=/[A-Z]/g;function $e(o){return o==="true"?!0:o==="false"?!1:o==="null"?null:o===+o+""?+o:ke.test(o)?JSON.parse(o):o}function Ze(o,l,d){var g;if(d===void 0&&o.nodeType===1)if(g="data-"+l.replace(Ae,"-$&").toLowerCase(),d=o.getAttribute(g),typeof d=="string"){try{d=$e(d)}catch{}re.set(o,l,d)}else d=void 0;return d}f.extend({hasData:function(o){return re.hasData(o)||Z.hasData(o)},data:function(o,l,d){return re.access(o,l,d)},removeData:function(o,l){re.remove(o,l)},_data:function(o,l,d){return Z.access(o,l,d)},_removeData:function(o,l){Z.remove(o,l)}}),f.fn.extend({data:function(o,l){var d,g,M,S=this[0],b=S&&S.attributes;if(o===void 0){if(this.length&&(M=re.get(S),S.nodeType===1&&!Z.get(S,"hasDataAttrs"))){for(d=b.length;d--;)b[d]&&(g=b[d].name,g.indexOf("data-")===0&&(g=A(g.slice(5)),Ze(S,g,M[g])));Z.set(S,"hasDataAttrs",!0)}return M}return typeof o=="object"?this.each(function(){re.set(this,o)}):Fe(this,function(F){var N;if(S&&F===void 0)return N=re.get(S,o),N!==void 0||(N=Ze(S,o),N!==void 0)?N:void 0;this.each(function(){re.set(this,o,F)})},null,l,arguments.length>1,null,!0)},removeData:function(o){return this.each(function(){re.remove(this,o)})}}),f.extend({queue:function(o,l,d){var g;if(o)return l=(l||"fx")+"queue",g=Z.get(o,l),d&&(!g||Array.isArray(d)?g=Z.access(o,l,f.makeArray(d)):g.push(d)),g||[]},dequeue:function(o,l){l=l||"fx";var d=f.queue(o,l),g=d.length,M=d.shift(),S=f._queueHooks(o,l),b=function(){f.dequeue(o,l)};M==="inprogress"&&(M=d.shift(),g--),M&&(l==="fx"&&d.unshift("inprogress"),delete S.stop,M.call(o,b,S)),!g&&S&&S.empty.fire()},_queueHooks:function(o,l){var d=l+"queueHooks";return Z.get(o,d)||Z.access(o,d,{empty:f.Callbacks("once memory").add(function(){Z.remove(o,[l+"queue",d])})})}}),f.fn.extend({queue:function(o,l){var d=2;return typeof o!="string"&&(l=o,o="fx",d--),arguments.length<d?f.queue(this[0],o):l===void 0?this:this.each(function(){var g=f.queue(this,o,l);f._queueHooks(this,o),o==="fx"&&g[0]!=="inprogress"&&f.dequeue(this,o)})},dequeue:function(o){return this.each(function(){f.dequeue(this,o)})},clearQueue:function(o){return this.queue(o||"fx",[])},promise:function(o,l){var d,g=1,M=f.Deferred(),S=this,b=this.length,F=function(){--g||M.resolveWith(S,[S])};for(typeof o!="string"&&(l=o,o=void 0),o=o||"fx";b--;)d=Z.get(S[b],o+"queueHooks"),d&&d.empty&&(g++,d.empty.add(F));return F(),M.promise(l)}});var _e=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,De=new RegExp("^(?:([+-])=|)("+_e+")([a-z%]*)$","i"),ze=["Top","Right","Bottom","Left"],je=x.documentElement,Le=function(o){return f.contains(o.ownerDocument,o)},St={composed:!0};je.getRootNode&&(Le=function(o){return f.contains(o.ownerDocument,o)||o.getRootNode(St)===o.ownerDocument});var nt=function(o,l){return o=l||o,o.style.display==="none"||o.style.display===""&&Le(o)&&f.css(o,"display")==="none"};function Ut(o,l,d,g){var M,S,b=20,F=g?function(){return g.cur()}:function(){return f.css(o,l,"")},N=F(),z=d&&d[3]||(f.cssNumber[l]?"":"px"),ne=o.nodeType&&(f.cssNumber[l]||z!=="px"&&+N)&&De.exec(f.css(o,l));if(ne&&ne[3]!==z){for(N=N/2,z=z||ne[3],ne=+N||1;b--;)f.style(o,l,ne+z),(1-S)*(1-(S=F()/N||.5))<=0&&(b=0),ne=ne/S;ne=ne*2,f.style(o,l,ne+z),d=d||[]}return d&&(ne=+ne||+N||0,M=d[1]?ne+(d[1]+1)*d[2]:+d[2],g&&(g.unit=z,g.start=ne,g.end=M)),M}var G={};function we(o){var l,d=o.ownerDocument,g=o.nodeName,M=G[g];return M||(l=d.body.appendChild(d.createElement(g)),M=f.css(l,"display"),l.parentNode.removeChild(l),M==="none"&&(M="block"),G[g]=M,M)}function ie(o,l){for(var d,g,M=[],S=0,b=o.length;S<b;S++)g=o[S],g.style&&(d=g.style.display,l?(d==="none"&&(M[S]=Z.get(g,"display")||null,M[S]||(g.style.display="")),g.style.display===""&&nt(g)&&(M[S]=we(g))):d!=="none"&&(M[S]="none",Z.set(g,"display",d)));for(S=0;S<b;S++)M[S]!=null&&(o[S].style.display=M[S]);return o}f.fn.extend({show:function(){return ie(this,!0)},hide:function(){return ie(this)},toggle:function(o){return typeof o=="boolean"?o?this.show():this.hide():this.each(function(){nt(this)?f(this).show():f(this).hide()})}});var he=/^(?:checkbox|radio)$/i,Re=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,Te=/^$|^module$|\/(?:java|ecma)script/i;(function(){var o=x.createDocumentFragment(),l=o.appendChild(x.createElement("div")),d=x.createElement("input");d.setAttribute("type","radio"),d.setAttribute("checked","checked"),d.setAttribute("name","t"),l.appendChild(d),E.checkClone=l.cloneNode(!0).cloneNode(!0).lastChild.checked,l.innerHTML="<textarea>x</textarea>",E.noCloneChecked=!!l.cloneNode(!0).lastChild.defaultValue,l.innerHTML="<option></option>",E.option=!!l.lastChild})();var qe={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};qe.tbody=qe.tfoot=qe.colgroup=qe.caption=qe.thead,qe.th=qe.td,E.option||(qe.optgroup=qe.option=[1,"<select multiple='multiple'>","</select>"]);function _t(o,l){var d;return typeof o.getElementsByTagName<"u"?d=o.getElementsByTagName(l||"*"):typeof o.querySelectorAll<"u"?d=o.querySelectorAll(l||"*"):d=[],l===void 0||l&&C(o,l)?f.merge([o],d):d}function Kt(o,l){for(var d=0,g=o.length;d<g;d++)Z.set(o[d],"globalEval",!l||Z.get(l[d],"globalEval"))}var Dt=/<|&#?\w+;/;function Rn(o,l,d,g,M){for(var S,b,F,N,z,ne,ae=l.createDocumentFragment(),J=[],ge=0,tt=o.length;ge<tt;ge++)if(S=o[ge],S||S===0)if(P(S)==="object")f.merge(J,S.nodeType?[S]:S);else if(!Dt.test(S))J.push(l.createTextNode(S));else{for(b=b||ae.appendChild(l.createElement("div")),F=(Re.exec(S)||["",""])[1].toLowerCase(),N=qe[F]||qe._default,b.innerHTML=N[1]+f.htmlPrefilter(S)+N[2],ne=N[0];ne--;)b=b.lastChild;f.merge(J,b.childNodes),b=ae.firstChild,b.textContent=""}for(ae.textContent="",ge=0;S=J[ge++];){if(g&&f.inArray(S,g)>-1){M&&M.push(S);continue}if(z=Le(S),b=_t(ae.appendChild(S),"script"),z&&Kt(b),d)for(ne=0;S=b[ne++];)Te.test(S.type||"")&&d.push(S)}return ae}var Bn=/^([^.]*)(?:\.(.+)|)/;function Mi(){return!0}function Si(){return!1}function Xn(o,l,d,g,M,S){var b,F;if(typeof l=="object"){typeof d!="string"&&(g=g||d,d=void 0);for(F in l)Xn(o,F,d,g,l[F],S);return o}if(g==null&&M==null?(M=d,g=d=void 0):M==null&&(typeof d=="string"?(M=g,g=void 0):(M=g,g=d,d=void 0)),M===!1)M=Si;else if(!M)return o;return S===1&&(b=M,M=function(N){return f().off(N),b.apply(this,arguments)},M.guid=b.guid||(b.guid=f.guid++)),o.each(function(){f.event.add(this,l,M,g,d)})}f.event={global:{},add:function(o,l,d,g,M){var S,b,F,N,z,ne,ae,J,ge,tt,wt,lt=Z.get(o);if($(o))for(d.handler&&(S=d,d=S.handler,M=S.selector),M&&f.find.matchesSelector(je,M),d.guid||(d.guid=f.guid++),(N=lt.events)||(N=lt.events=Object.create(null)),(b=lt.handle)||(b=lt.handle=function(hn){return typeof f<"u"&&f.event.triggered!==hn.type?f.event.dispatch.apply(o,arguments):void 0}),l=(l||"").match(He)||[""],z=l.length;z--;)F=Bn.exec(l[z])||[],ge=wt=F[1],tt=(F[2]||"").split(".").sort(),ge&&(ae=f.event.special[ge]||{},ge=(M?ae.delegateType:ae.bindType)||ge,ae=f.event.special[ge]||{},ne=f.extend({type:ge,origType:wt,data:g,handler:d,guid:d.guid,selector:M,needsContext:M&&f.expr.match.needsContext.test(M),namespace:tt.join(".")},S),(J=N[ge])||(J=N[ge]=[],J.delegateCount=0,(!ae.setup||ae.setup.call(o,g,tt,b)===!1)&&o.addEventListener&&o.addEventListener(ge,b)),ae.add&&(ae.add.call(o,ne),ne.handler.guid||(ne.handler.guid=d.guid)),M?J.splice(J.delegateCount++,0,ne):J.push(ne),f.event.global[ge]=!0)},remove:function(o,l,d,g,M){var S,b,F,N,z,ne,ae,J,ge,tt,wt,lt=Z.hasData(o)&&Z.get(o);if(!(!lt||!(N=lt.events))){for(l=(l||"").match(He)||[""],z=l.length;z--;){if(F=Bn.exec(l[z])||[],ge=wt=F[1],tt=(F[2]||"").split(".").sort(),!ge){for(ge in N)f.event.remove(o,ge+l[z],d,g,!0);continue}for(ae=f.event.special[ge]||{},ge=(g?ae.delegateType:ae.bindType)||ge,J=N[ge]||[],F=F[2]&&new RegExp("(^|\\.)"+tt.join("\\.(?:.*\\.|)")+"(\\.|$)"),b=S=J.length;S--;)ne=J[S],(M||wt===ne.origType)&&(!d||d.guid===ne.guid)&&(!F||F.test(ne.namespace))&&(!g||g===ne.selector||g==="**"&&ne.selector)&&(J.splice(S,1),ne.selector&&J.delegateCount--,ae.remove&&ae.remove.call(o,ne));b&&!J.length&&((!ae.teardown||ae.teardown.call(o,tt,lt.handle)===!1)&&f.removeEvent(o,ge,lt.handle),delete N[ge])}f.isEmptyObject(N)&&Z.remove(o,"handle events")}},dispatch:function(o){var l,d,g,M,S,b,F=new Array(arguments.length),N=f.event.fix(o),z=(Z.get(this,"events")||Object.create(null))[N.type]||[],ne=f.event.special[N.type]||{};for(F[0]=N,l=1;l<arguments.length;l++)F[l]=arguments[l];if(N.delegateTarget=this,!(ne.preDispatch&&ne.preDispatch.call(this,N)===!1)){for(b=f.event.handlers.call(this,N,z),l=0;(M=b[l++])&&!N.isPropagationStopped();)for(N.currentTarget=M.elem,d=0;(S=M.handlers[d++])&&!N.isImmediatePropagationStopped();)(!N.rnamespace||S.namespace===!1||N.rnamespace.test(S.namespace))&&(N.handleObj=S,N.data=S.data,g=((f.event.special[S.origType]||{}).handle||S.handler).apply(M.elem,F),g!==void 0&&(N.result=g)===!1&&(N.preventDefault(),N.stopPropagation()));return ne.postDispatch&&ne.postDispatch.call(this,N),N.result}},handlers:function(o,l){var d,g,M,S,b,F=[],N=l.delegateCount,z=o.target;if(N&&z.nodeType&&!(o.type==="click"&&o.button>=1)){for(;z!==this;z=z.parentNode||this)if(z.nodeType===1&&!(o.type==="click"&&z.disabled===!0)){for(S=[],b={},d=0;d<N;d++)g=l[d],M=g.selector+" ",b[M]===void 0&&(b[M]=g.needsContext?f(M,this).index(z)>-1:f.find(M,this,null,[z]).length),b[M]&&S.push(g);S.length&&F.push({elem:z,handlers:S})}}return z=this,N<l.length&&F.push({elem:z,handlers:l.slice(N)}),F},addProp:function(o,l){Object.defineProperty(f.Event.prototype,o,{enumerable:!0,configurable:!0,get:T(l)?function(){if(this.originalEvent)return l(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[o]},set:function(d){Object.defineProperty(this,o,{enumerable:!0,configurable:!0,writable:!0,value:d})}})},fix:function(o){return o[f.expando]?o:new f.Event(o)},special:{load:{noBubble:!0},click:{setup:function(o){var l=this||o;return he.test(l.type)&&l.click&&C(l,"input")&&Gi(l,"click",!0),!1},trigger:function(o){var l=this||o;return he.test(l.type)&&l.click&&C(l,"input")&&Gi(l,"click"),!0},_default:function(o){var l=o.target;return he.test(l.type)&&l.click&&C(l,"input")&&Z.get(l,"click")||C(l,"a")}},beforeunload:{postDispatch:function(o){o.result!==void 0&&o.originalEvent&&(o.originalEvent.returnValue=o.result)}}}};function Gi(o,l,d){if(!d){Z.get(o,l)===void 0&&f.event.add(o,l,Mi);return}Z.set(o,l,!1),f.event.add(o,l,{namespace:!1,handler:function(g){var M,S=Z.get(this,l);if(g.isTrigger&1&&this[l]){if(S)(f.event.special[l]||{}).delegateType&&g.stopPropagation();else if(S=s.call(arguments),Z.set(this,l,S),this[l](),M=Z.get(this,l),Z.set(this,l,!1),S!==M)return g.stopImmediatePropagation(),g.preventDefault(),M}else S&&(Z.set(this,l,f.event.trigger(S[0],S.slice(1),this)),g.stopPropagation(),g.isImmediatePropagationStopped=Mi)}})}f.removeEvent=function(o,l,d){o.removeEventListener&&o.removeEventListener(l,d)},f.Event=function(o,l){if(!(this instanceof f.Event))return new f.Event(o,l);o&&o.type?(this.originalEvent=o,this.type=o.type,this.isDefaultPrevented=o.defaultPrevented||o.defaultPrevented===void 0&&o.returnValue===!1?Mi:Si,this.target=o.target&&o.target.nodeType===3?o.target.parentNode:o.target,this.currentTarget=o.currentTarget,this.relatedTarget=o.relatedTarget):this.type=o,l&&f.extend(this,l),this.timeStamp=o&&o.timeStamp||Date.now(),this[f.expando]=!0},f.Event.prototype={constructor:f.Event,isDefaultPrevented:Si,isPropagationStopped:Si,isImmediatePropagationStopped:Si,isSimulated:!1,preventDefault:function(){var o=this.originalEvent;this.isDefaultPrevented=Mi,o&&!this.isSimulated&&o.preventDefault()},stopPropagation:function(){var o=this.originalEvent;this.isPropagationStopped=Mi,o&&!this.isSimulated&&o.stopPropagation()},stopImmediatePropagation:function(){var o=this.originalEvent;this.isImmediatePropagationStopped=Mi,o&&!this.isSimulated&&o.stopImmediatePropagation(),this.stopPropagation()}},f.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,char:!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},f.event.addProp),f.each({focus:"focusin",blur:"focusout"},function(o,l){function d(g){if(x.documentMode){var M=Z.get(this,"handle"),S=f.event.fix(g);S.type=g.type==="focusin"?"focus":"blur",S.isSimulated=!0,M(g),S.target===S.currentTarget&&M(S)}else f.event.simulate(l,g.target,f.event.fix(g))}f.event.special[o]={setup:function(){var g;if(Gi(this,o,!0),x.documentMode)g=Z.get(this,l),g||this.addEventListener(l,d),Z.set(this,l,(g||0)+1);else return!1},trigger:function(){return Gi(this,o),!0},teardown:function(){var g;if(x.documentMode)g=Z.get(this,l)-1,g?Z.set(this,l,g):(this.removeEventListener(l,d),Z.remove(this,l));else return!1},_default:function(g){return Z.get(g.target,o)},delegateType:l},f.event.special[l]={setup:function(){var g=this.ownerDocument||this.document||this,M=x.documentMode?this:g,S=Z.get(M,l);S||(x.documentMode?this.addEventListener(l,d):g.addEventListener(o,d,!0)),Z.set(M,l,(S||0)+1)},teardown:function(){var g=this.ownerDocument||this.document||this,M=x.documentMode?this:g,S=Z.get(M,l)-1;S?Z.set(M,l,S):(x.documentMode?this.removeEventListener(l,d):g.removeEventListener(o,d,!0),Z.remove(M,l))}}}),f.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(o,l){f.event.special[o]={delegateType:l,bindType:l,handle:function(d){var g,M=this,S=d.relatedTarget,b=d.handleObj;return(!S||S!==M&&!f.contains(M,S))&&(d.type=b.origType,g=b.handler.apply(this,arguments),d.type=l),g}}}),f.fn.extend({on:function(o,l,d,g){return Xn(this,o,l,d,g)},one:function(o,l,d,g){return Xn(this,o,l,d,g,1)},off:function(o,l,d){var g,M;if(o&&o.preventDefault&&o.handleObj)return g=o.handleObj,f(o.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;if(typeof o=="object"){for(M in o)this.off(M,l,o[M]);return this}return(l===!1||typeof l=="function")&&(d=l,l=void 0),d===!1&&(d=Si),this.each(function(){f.event.remove(this,o,d,l)})}});var mo=/<script|<style|<link/i,go=/checked\s*(?:[^=]|=\s*.checked.)/i,Br=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function Cs(o,l){return C(o,"table")&&C(l.nodeType!==11?l:l.firstChild,"tr")&&f(o).children("tbody")[0]||o}function kr(o){return o.type=(o.getAttribute("type")!==null)+"/"+o.type,o}function _o(o){return(o.type||"").slice(0,5)==="true/"?o.type=o.type.slice(5):o.removeAttribute("type"),o}function Ps(o,l){var d,g,M,S,b,F,N;if(l.nodeType===1){if(Z.hasData(o)&&(S=Z.get(o),N=S.events,N)){Z.remove(l,"handle events");for(M in N)for(d=0,g=N[M].length;d<g;d++)f.event.add(l,M,N[M][d])}re.hasData(o)&&(b=re.access(o),F=f.extend({},b),re.set(l,F))}}function wa(o,l){var d=l.nodeName.toLowerCase();d==="input"&&he.test(o.type)?l.checked=o.checked:(d==="input"||d==="textarea")&&(l.defaultValue=o.defaultValue)}function Wi(o,l,d,g){l=a(l);var M,S,b,F,N,z,ne=0,ae=o.length,J=ae-1,ge=l[0],tt=T(ge);if(tt||ae>1&&typeof ge=="string"&&!E.checkClone&&go.test(ge))return o.each(function(wt){var lt=o.eq(wt);tt&&(l[0]=ge.call(this,wt,lt.html())),Wi(lt,l,d,g)});if(ae&&(M=Rn(l,o[0].ownerDocument,!1,o,g),S=M.firstChild,M.childNodes.length===1&&(M=S),S||g)){for(b=f.map(_t(M,"script"),kr),F=b.length;ne<ae;ne++)N=M,ne!==J&&(N=f.clone(N,!0,!0),F&&f.merge(b,_t(N,"script"))),d.call(o[ne],N,ne);if(F)for(z=b[b.length-1].ownerDocument,f.map(b,_o),ne=0;ne<F;ne++)N=b[ne],Te.test(N.type||"")&&!Z.access(N,"globalEval")&&f.contains(z,N)&&(N.src&&(N.type||"").toLowerCase()!=="module"?f._evalUrl&&!N.noModule&&f._evalUrl(N.src,{nonce:N.nonce||N.getAttribute("nonce")},z):I(N.textContent.replace(Br,""),N,z))}return o}function xo(o,l,d){for(var g,M=l?f.filter(l,o):o,S=0;(g=M[S])!=null;S++)!d&&g.nodeType===1&&f.cleanData(_t(g)),g.parentNode&&(d&&Le(g)&&Kt(_t(g,"script")),g.parentNode.removeChild(g));return o}f.extend({htmlPrefilter:function(o){return o},clone:function(o,l,d){var g,M,S,b,F=o.cloneNode(!0),N=Le(o);if(!E.noCloneChecked&&(o.nodeType===1||o.nodeType===11)&&!f.isXMLDoc(o))for(b=_t(F),S=_t(o),g=0,M=S.length;g<M;g++)wa(S[g],b[g]);if(l)if(d)for(S=S||_t(o),b=b||_t(F),g=0,M=S.length;g<M;g++)Ps(S[g],b[g]);else Ps(o,F);return b=_t(F,"script"),b.length>0&&Kt(b,!N&&_t(o,"script")),F},cleanData:function(o){for(var l,d,g,M=f.event.special,S=0;(d=o[S])!==void 0;S++)if($(d)){if(l=d[Z.expando]){if(l.events)for(g in l.events)M[g]?f.event.remove(d,g):f.removeEvent(d,g,l.handle);d[Z.expando]=void 0}d[re.expando]&&(d[re.expando]=void 0)}}}),f.fn.extend({detach:function(o){return xo(this,o,!0)},remove:function(o){return xo(this,o)},text:function(o){return Fe(this,function(l){return l===void 0?f.text(this):this.empty().each(function(){(this.nodeType===1||this.nodeType===11||this.nodeType===9)&&(this.textContent=l)})},null,o,arguments.length)},append:function(){return Wi(this,arguments,function(o){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var l=Cs(this,o);l.appendChild(o)}})},prepend:function(){return Wi(this,arguments,function(o){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var l=Cs(this,o);l.insertBefore(o,l.firstChild)}})},before:function(){return Wi(this,arguments,function(o){this.parentNode&&this.parentNode.insertBefore(o,this)})},after:function(){return Wi(this,arguments,function(o){this.parentNode&&this.parentNode.insertBefore(o,this.nextSibling)})},empty:function(){for(var o,l=0;(o=this[l])!=null;l++)o.nodeType===1&&(f.cleanData(_t(o,!1)),o.textContent="");return this},clone:function(o,l){return o=o??!1,l=l??o,this.map(function(){return f.clone(this,o,l)})},html:function(o){return Fe(this,function(l){var d=this[0]||{},g=0,M=this.length;if(l===void 0&&d.nodeType===1)return d.innerHTML;if(typeof l=="string"&&!mo.test(l)&&!qe[(Re.exec(l)||["",""])[1].toLowerCase()]){l=f.htmlPrefilter(l);try{for(;g<M;g++)d=this[g]||{},d.nodeType===1&&(f.cleanData(_t(d,!1)),d.innerHTML=l);d=0}catch{}}d&&this.empty().append(l)},null,o,arguments.length)},replaceWith:function(){var o=[];return Wi(this,arguments,function(l){var d=this.parentNode;f.inArray(this,o)<0&&(f.cleanData(_t(this)),d&&d.replaceChild(l,this))},o)}}),f.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(o,l){f.fn[o]=function(d){for(var g,M=[],S=f(d),b=S.length-1,F=0;F<=b;F++)g=F===b?this:this.clone(!0),f(S[F])[l](g),c.apply(M,g.get());return this.pushStack(M)}});var Ls=new RegExp("^("+_e+")(?!px)[a-z%]+$","i"),Ds=/^--/,Hr=function(o){var l=o.ownerDocument.defaultView;return(!l||!l.opener)&&(l=e),l.getComputedStyle(o)},w=function(o,l,d){var g,M,S={};for(M in l)S[M]=o.style[M],o.style[M]=l[M];g=d.call(o);for(M in l)o.style[M]=S[M];return g},X=new RegExp(ze.join("|"),"i");(function(){function o(){if(z){N.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",z.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",je.appendChild(N).appendChild(z);var ne=e.getComputedStyle(z);d=ne.top!=="1%",F=l(ne.marginLeft)===12,z.style.right="60%",S=l(ne.right)===36,g=l(ne.width)===36,z.style.position="absolute",M=l(z.offsetWidth/3)===12,je.removeChild(N),z=null}}function l(ne){return Math.round(parseFloat(ne))}var d,g,M,S,b,F,N=x.createElement("div"),z=x.createElement("div");z.style&&(z.style.backgroundClip="content-box",z.cloneNode(!0).style.backgroundClip="",E.clearCloneStyle=z.style.backgroundClip==="content-box",f.extend(E,{boxSizingReliable:function(){return o(),g},pixelBoxStyles:function(){return o(),S},pixelPosition:function(){return o(),d},reliableMarginLeft:function(){return o(),F},scrollboxSize:function(){return o(),M},reliableTrDimensions:function(){var ne,ae,J,ge;return b==null&&(ne=x.createElement("table"),ae=x.createElement("tr"),J=x.createElement("div"),ne.style.cssText="position:absolute;left:-11111px;border-collapse:separate",ae.style.cssText="box-sizing:content-box;border:1px solid",ae.style.height="1px",J.style.height="9px",J.style.display="block",je.appendChild(ne).appendChild(ae).appendChild(J),ge=e.getComputedStyle(ae),b=parseInt(ge.height,10)+parseInt(ge.borderTopWidth,10)+parseInt(ge.borderBottomWidth,10)===ae.offsetHeight,je.removeChild(ne)),b}}))})();function Q(o,l,d){var g,M,S,b,F=Ds.test(l),N=o.style;return d=d||Hr(o),d&&(b=d.getPropertyValue(l)||d[l],F&&b&&(b=b.replace(de,"$1")||void 0),b===""&&!Le(o)&&(b=f.style(o,l)),!E.pixelBoxStyles()&&Ls.test(b)&&X.test(l)&&(g=N.width,M=N.minWidth,S=N.maxWidth,N.minWidth=N.maxWidth=N.width=b,b=d.width,N.width=g,N.minWidth=M,N.maxWidth=S)),b!==void 0?b+"":b}function ee(o,l){return{get:function(){if(o()){delete this.get;return}return(this.get=l).apply(this,arguments)}}}var q=["Webkit","Moz","ms"],xe=x.createElement("div").style,Se={};function Ne(o){for(var l=o[0].toUpperCase()+o.slice(1),d=q.length;d--;)if(o=q[d]+l,o in xe)return o}function Ue(o){var l=f.cssProps[o]||Se[o];return l||(o in xe?o:Se[o]=Ne(o)||o)}var et=/^(none|table(?!-c[ea]).+)/,Je={position:"absolute",visibility:"hidden",display:"block"},Xe={letterSpacing:"0",fontWeight:"400"};function Et(o,l,d){var g=De.exec(l);return g?Math.max(0,g[2]-(d||0))+(g[3]||"px"):l}function At(o,l,d,g,M,S){var b=l==="width"?1:0,F=0,N=0,z=0;if(d===(g?"border":"content"))return 0;for(;b<4;b+=2)d==="margin"&&(z+=f.css(o,d+ze[b],!0,M)),g?(d==="content"&&(N-=f.css(o,"padding"+ze[b],!0,M)),d!=="margin"&&(N-=f.css(o,"border"+ze[b]+"Width",!0,M))):(N+=f.css(o,"padding"+ze[b],!0,M),d!=="padding"?N+=f.css(o,"border"+ze[b]+"Width",!0,M):F+=f.css(o,"border"+ze[b]+"Width",!0,M));return!g&&S>=0&&(N+=Math.max(0,Math.ceil(o["offset"+l[0].toUpperCase()+l.slice(1)]-S-N-F-.5))||0),N+z}function jt(o,l,d){var g=Hr(o),M=!E.boxSizingReliable()||d,S=M&&f.css(o,"boxSizing",!1,g)==="border-box",b=S,F=Q(o,l,g),N="offset"+l[0].toUpperCase()+l.slice(1);if(Ls.test(F)){if(!d)return F;F="auto"}return(!E.boxSizingReliable()&&S||!E.reliableTrDimensions()&&C(o,"tr")||F==="auto"||!parseFloat(F)&&f.css(o,"display",!1,g)==="inline")&&o.getClientRects().length&&(S=f.css(o,"boxSizing",!1,g)==="border-box",b=N in o,b&&(F=o[N])),F=parseFloat(F)||0,F+At(o,l,d||(S?"border":"content"),b,g,F)+"px"}f.extend({cssHooks:{opacity:{get:function(o,l){if(l){var d=Q(o,"opacity");return d===""?"1":d}}}},cssNumber:{animationIterationCount:!0,aspectRatio:!0,borderImageSlice:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,scale:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeMiterlimit:!0,strokeOpacity:!0},cssProps:{},style:function(o,l,d,g){if(!(!o||o.nodeType===3||o.nodeType===8||!o.style)){var M,S,b,F=A(l),N=Ds.test(l),z=o.style;if(N||(l=Ue(F)),b=f.cssHooks[l]||f.cssHooks[F],d!==void 0){if(S=typeof d,S==="string"&&(M=De.exec(d))&&M[1]&&(d=Ut(o,l,M),S="number"),d==null||d!==d)return;S==="number"&&!N&&(d+=M&&M[3]||(f.cssNumber[F]?"":"px")),!E.clearCloneStyle&&d===""&&l.indexOf("background")===0&&(z[l]="inherit"),(!b||!("set"in b)||(d=b.set(o,d,g))!==void 0)&&(N?z.setProperty(l,d):z[l]=d)}else return b&&"get"in b&&(M=b.get(o,!1,g))!==void 0?M:z[l]}},css:function(o,l,d,g){var M,S,b,F=A(l),N=Ds.test(l);return N||(l=Ue(F)),b=f.cssHooks[l]||f.cssHooks[F],b&&"get"in b&&(M=b.get(o,!0,d)),M===void 0&&(M=Q(o,l,g)),M==="normal"&&l in Xe&&(M=Xe[l]),d===""||d?(S=parseFloat(M),d===!0||isFinite(S)?S||0:M):M}}),f.each(["height","width"],function(o,l){f.cssHooks[l]={get:function(d,g,M){if(g)return et.test(f.css(d,"display"))&&(!d.getClientRects().length||!d.getBoundingClientRect().width)?w(d,Je,function(){return jt(d,l,M)}):jt(d,l,M)},set:function(d,g,M){var S,b=Hr(d),F=!E.scrollboxSize()&&b.position==="absolute",N=F||M,z=N&&f.css(d,"boxSizing",!1,b)==="border-box",ne=M?At(d,l,M,z,b):0;return z&&F&&(ne-=Math.ceil(d["offset"+l[0].toUpperCase()+l.slice(1)]-parseFloat(b[l])-At(d,l,"border",!1,b)-.5)),ne&&(S=De.exec(g))&&(S[3]||"px")!=="px"&&(d.style[l]=g,g=f.css(d,l)),Et(d,g,ne)}}}),f.cssHooks.marginLeft=ee(E.reliableMarginLeft,function(o,l){if(l)return(parseFloat(Q(o,"marginLeft"))||o.getBoundingClientRect().left-w(o,{marginLeft:0},function(){return o.getBoundingClientRect().left}))+"px"}),f.each({margin:"",padding:"",border:"Width"},function(o,l){f.cssHooks[o+l]={expand:function(d){for(var g=0,M={},S=typeof d=="string"?d.split(" "):[d];g<4;g++)M[o+ze[g]+l]=S[g]||S[g-2]||S[0];return M}},o!=="margin"&&(f.cssHooks[o+l].set=Et)}),f.fn.extend({css:function(o,l){return Fe(this,function(d,g,M){var S,b,F={},N=0;if(Array.isArray(g)){for(S=Hr(d),b=g.length;N<b;N++)F[g[N]]=f.css(d,g[N],!1,S);return F}return M!==void 0?f.style(d,g,M):f.css(d,g)},o,l,arguments.length>1)}});function xt(o,l,d,g,M){return new xt.prototype.init(o,l,d,g,M)}f.Tween=xt,xt.prototype={constructor:xt,init:function(o,l,d,g,M,S){this.elem=o,this.prop=d,this.easing=M||f.easing._default,this.options=l,this.start=this.now=this.cur(),this.end=g,this.unit=S||(f.cssNumber[d]?"":"px")},cur:function(){var o=xt.propHooks[this.prop];return o&&o.get?o.get(this):xt.propHooks._default.get(this)},run:function(o){var l,d=xt.propHooks[this.prop];return this.options.duration?this.pos=l=f.easing[this.easing](o,this.options.duration*o,0,1,this.options.duration):this.pos=l=o,this.now=(this.end-this.start)*l+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):xt.propHooks._default.set(this),this}},xt.prototype.init.prototype=xt.prototype,xt.propHooks={_default:{get:function(o){var l;return o.elem.nodeType!==1||o.elem[o.prop]!=null&&o.elem.style[o.prop]==null?o.elem[o.prop]:(l=f.css(o.elem,o.prop,""),!l||l==="auto"?0:l)},set:function(o){f.fx.step[o.prop]?f.fx.step[o.prop](o):o.elem.nodeType===1&&(f.cssHooks[o.prop]||o.elem.style[Ue(o.prop)]!=null)?f.style(o.elem,o.prop,o.now+o.unit):o.elem[o.prop]=o.now}}},xt.propHooks.scrollTop=xt.propHooks.scrollLeft={set:function(o){o.elem.nodeType&&o.elem.parentNode&&(o.elem[o.prop]=o.now)}},f.easing={linear:function(o){return o},swing:function(o){return .5-Math.cos(o*Math.PI)/2},_default:"swing"},f.fx=xt.prototype.init,f.fx.step={};var dt,We,Jt=/^(?:toggle|show|hide)$/,Pt=/queueHooks$/;function _n(){We&&(x.hidden===!1&&e.requestAnimationFrame?e.requestAnimationFrame(_n):e.setTimeout(_n,f.fx.interval),f.fx.tick())}function Ei(){return e.setTimeout(function(){dt=void 0}),dt=Date.now()}function rn(o,l){var d,g=0,M={height:o};for(l=l?1:0;g<4;g+=2-l)d=ze[g],M["margin"+d]=M["padding"+d]=o;return l&&(M.opacity=M.width=o),M}function Xi(o,l,d){for(var g,M=(Xt.tweeners[l]||[]).concat(Xt.tweeners["*"]),S=0,b=M.length;S<b;S++)if(g=M[S].call(d,l,o))return g}function Vt(o,l,d){var g,M,S,b,F,N,z,ne,ae="width"in l||"height"in l,J=this,ge={},tt=o.style,wt=o.nodeType&&nt(o),lt=Z.get(o,"fxshow");d.queue||(b=f._queueHooks(o,"fx"),b.unqueued==null&&(b.unqueued=0,F=b.empty.fire,b.empty.fire=function(){b.unqueued||F()}),b.unqueued++,J.always(function(){J.always(function(){b.unqueued--,f.queue(o,"fx").length||b.empty.fire()})}));for(g in l)if(M=l[g],Jt.test(M)){if(delete l[g],S=S||M==="toggle",M===(wt?"hide":"show"))if(M==="show"&&lt&&lt[g]!==void 0)wt=!0;else continue;ge[g]=lt&&lt[g]||f.style(o,g)}if(N=!f.isEmptyObject(l),!(!N&&f.isEmptyObject(ge))){ae&&o.nodeType===1&&(d.overflow=[tt.overflow,tt.overflowX,tt.overflowY],z=lt&&lt.display,z==null&&(z=Z.get(o,"display")),ne=f.css(o,"display"),ne==="none"&&(z?ne=z:(ie([o],!0),z=o.style.display||z,ne=f.css(o,"display"),ie([o]))),(ne==="inline"||ne==="inline-block"&&z!=null)&&f.css(o,"float")==="none"&&(N||(J.done(function(){tt.display=z}),z==null&&(ne=tt.display,z=ne==="none"?"":ne)),tt.display="inline-block")),d.overflow&&(tt.overflow="hidden",J.always(function(){tt.overflow=d.overflow[0],tt.overflowX=d.overflow[1],tt.overflowY=d.overflow[2]})),N=!1;for(g in ge)N||(lt?"hidden"in lt&&(wt=lt.hidden):lt=Z.access(o,"fxshow",{display:z}),S&&(lt.hidden=!wt),wt&&ie([o],!0),J.done(function(){wt||ie([o]),Z.remove(o,"fxshow");for(g in ge)f.style(o,g,ge[g])})),N=Xi(wt?lt[g]:0,g,J),g in lt||(lt[g]=N.start,wt&&(N.end=N.start,N.start=0))}}function Cn(o,l){var d,g,M,S,b;for(d in o)if(g=A(d),M=l[g],S=o[d],Array.isArray(S)&&(M=S[1],S=o[d]=S[0]),d!==g&&(o[g]=S,delete o[d]),b=f.cssHooks[g],b&&"expand"in b){S=b.expand(S),delete o[g];for(d in S)d in o||(o[d]=S[d],l[d]=M)}else l[g]=M}function Xt(o,l,d){var g,M,S=0,b=Xt.prefilters.length,F=f.Deferred().always(function(){delete N.elem}),N=function(){if(M)return!1;for(var ae=dt||Ei(),J=Math.max(0,z.startTime+z.duration-ae),ge=J/z.duration||0,tt=1-ge,wt=0,lt=z.tweens.length;wt<lt;wt++)z.tweens[wt].run(tt);return F.notifyWith(o,[z,tt,J]),tt<1&&lt?J:(lt||F.notifyWith(o,[z,1,0]),F.resolveWith(o,[z]),!1)},z=F.promise({elem:o,props:f.extend({},l),opts:f.extend(!0,{specialEasing:{},easing:f.easing._default},d),originalProperties:l,originalOptions:d,startTime:dt||Ei(),duration:d.duration,tweens:[],createTween:function(ae,J){var ge=f.Tween(o,z.opts,ae,J,z.opts.specialEasing[ae]||z.opts.easing);return z.tweens.push(ge),ge},stop:function(ae){var J=0,ge=ae?z.tweens.length:0;if(M)return this;for(M=!0;J<ge;J++)z.tweens[J].run(1);return ae?(F.notifyWith(o,[z,1,0]),F.resolveWith(o,[z,ae])):F.rejectWith(o,[z,ae]),this}}),ne=z.props;for(Cn(ne,z.opts.specialEasing);S<b;S++)if(g=Xt.prefilters[S].call(z,o,ne,z.opts),g)return T(g.stop)&&(f._queueHooks(z.elem,z.opts.queue).stop=g.stop.bind(g)),g;return f.map(ne,Xi,z),T(z.opts.start)&&z.opts.start.call(o,z),z.progress(z.opts.progress).done(z.opts.done,z.opts.complete).fail(z.opts.fail).always(z.opts.always),f.fx.timer(f.extend(N,{elem:o,anim:z,queue:z.opts.queue})),z}f.Animation=f.extend(Xt,{tweeners:{"*":[function(o,l){var d=this.createTween(o,l);return Ut(d.elem,o,De.exec(l),d),d}]},tweener:function(o,l){T(o)?(l=o,o=["*"]):o=o.match(He);for(var d,g=0,M=o.length;g<M;g++)d=o[g],Xt.tweeners[d]=Xt.tweeners[d]||[],Xt.tweeners[d].unshift(l)},prefilters:[Vt],prefilter:function(o,l){l?Xt.prefilters.unshift(o):Xt.prefilters.push(o)}}),f.speed=function(o,l,d){var g=o&&typeof o=="object"?f.extend({},o):{complete:d||!d&&l||T(o)&&o,duration:o,easing:d&&l||l&&!T(l)&&l};return f.fx.off?g.duration=0:typeof g.duration!="number"&&(g.duration in f.fx.speeds?g.duration=f.fx.speeds[g.duration]:g.duration=f.fx.speeds._default),(g.queue==null||g.queue===!0)&&(g.queue="fx"),g.old=g.complete,g.complete=function(){T(g.old)&&g.old.call(this),g.queue&&f.dequeue(this,g.queue)},g},f.fn.extend({fadeTo:function(o,l,d,g){return this.filter(nt).css("opacity",0).show().end().animate({opacity:l},o,d,g)},animate:function(o,l,d,g){var M=f.isEmptyObject(o),S=f.speed(l,d,g),b=function(){var F=Xt(this,f.extend({},o),S);(M||Z.get(this,"finish"))&&F.stop(!0)};return b.finish=b,M||S.queue===!1?this.each(b):this.queue(S.queue,b)},stop:function(o,l,d){var g=function(M){var S=M.stop;delete M.stop,S(d)};return typeof o!="string"&&(d=l,l=o,o=void 0),l&&this.queue(o||"fx",[]),this.each(function(){var M=!0,S=o!=null&&o+"queueHooks",b=f.timers,F=Z.get(this);if(S)F[S]&&F[S].stop&&g(F[S]);else for(S in F)F[S]&&F[S].stop&&Pt.test(S)&&g(F[S]);for(S=b.length;S--;)b[S].elem===this&&(o==null||b[S].queue===o)&&(b[S].anim.stop(d),M=!1,b.splice(S,1));(M||!d)&&f.dequeue(this,o)})},finish:function(o){return o!==!1&&(o=o||"fx"),this.each(function(){var l,d=Z.get(this),g=d[o+"queue"],M=d[o+"queueHooks"],S=f.timers,b=g?g.length:0;for(d.finish=!0,f.queue(this,o,[]),M&&M.stop&&M.stop.call(this,!0),l=S.length;l--;)S[l].elem===this&&S[l].queue===o&&(S[l].anim.stop(!0),S.splice(l,1));for(l=0;l<b;l++)g[l]&&g[l].finish&&g[l].finish.call(this);delete d.finish})}}),f.each(["toggle","show","hide"],function(o,l){var d=f.fn[l];f.fn[l]=function(g,M,S){return g==null||typeof g=="boolean"?d.apply(this,arguments):this.animate(rn(l,!0),g,M,S)}}),f.each({slideDown:rn("show"),slideUp:rn("hide"),slideToggle:rn("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(o,l){f.fn[o]=function(d,g,M){return this.animate(l,d,g,M)}}),f.timers=[],f.fx.tick=function(){var o,l=0,d=f.timers;for(dt=Date.now();l<d.length;l++)o=d[l],!o()&&d[l]===o&&d.splice(l--,1);d.length||f.fx.stop(),dt=void 0},f.fx.timer=function(o){f.timers.push(o),f.fx.start()},f.fx.interval=13,f.fx.start=function(){We||(We=!0,_n())},f.fx.stop=function(){We=null},f.fx.speeds={slow:600,fast:200,_default:400},f.fn.delay=function(o,l){return o=f.fx&&f.fx.speeds[o]||o,l=l||"fx",this.queue(l,function(d,g){var M=e.setTimeout(d,o);g.stop=function(){e.clearTimeout(M)}})},function(){var o=x.createElement("input"),l=x.createElement("select"),d=l.appendChild(x.createElement("option"));o.type="checkbox",E.checkOn=o.value!=="",E.optSelected=d.selected,o=x.createElement("input"),o.value="t",o.type="radio",E.radioValue=o.value==="t"}();var sn,$t=f.expr.attrHandle;f.fn.extend({attr:function(o,l){return Fe(this,f.attr,o,l,arguments.length>1)},removeAttr:function(o){return this.each(function(){f.removeAttr(this,o)})}}),f.extend({attr:function(o,l,d){var g,M,S=o.nodeType;if(!(S===3||S===8||S===2)){if(typeof o.getAttribute>"u")return f.prop(o,l,d);if((S!==1||!f.isXMLDoc(o))&&(M=f.attrHooks[l.toLowerCase()]||(f.expr.match.bool.test(l)?sn:void 0)),d!==void 0){if(d===null){f.removeAttr(o,l);return}return M&&"set"in M&&(g=M.set(o,d,l))!==void 0?g:(o.setAttribute(l,d+""),d)}return M&&"get"in M&&(g=M.get(o,l))!==null?g:(g=f.find.attr(o,l),g??void 0)}},attrHooks:{type:{set:function(o,l){if(!E.radioValue&&l==="radio"&&C(o,"input")){var d=o.value;return o.setAttribute("type",l),d&&(o.value=d),l}}}},removeAttr:function(o,l){var d,g=0,M=l&&l.match(He);if(M&&o.nodeType===1)for(;d=M[g++];)o.removeAttribute(d)}}),sn={set:function(o,l,d){return l===!1?f.removeAttr(o,d):o.setAttribute(d,d),d}},f.each(f.expr.match.bool.source.match(/\w+/g),function(o,l){var d=$t[l]||f.find.attr;$t[l]=function(g,M,S){var b,F,N=M.toLowerCase();return S||(F=$t[N],$t[N]=b,b=d(g,M,S)!=null?N:null,$t[N]=F),b}});var Is=/^(?:input|select|textarea|button)$/i,Ti=/^(?:a|area)$/i;f.fn.extend({prop:function(o,l){return Fe(this,f.prop,o,l,arguments.length>1)},removeProp:function(o){return this.each(function(){delete this[f.propFix[o]||o]})}}),f.extend({prop:function(o,l,d){var g,M,S=o.nodeType;if(!(S===3||S===8||S===2))return(S!==1||!f.isXMLDoc(o))&&(l=f.propFix[l]||l,M=f.propHooks[l]),d!==void 0?M&&"set"in M&&(g=M.set(o,d,l))!==void 0?g:o[l]=d:M&&"get"in M&&(g=M.get(o,l))!==null?g:o[l]},propHooks:{tabIndex:{get:function(o){var l=f.find.attr(o,"tabindex");return l?parseInt(l,10):Is.test(o.nodeName)||Ti.test(o.nodeName)&&o.href?0:-1}}},propFix:{for:"htmlFor",class:"className"}}),E.optSelected||(f.propHooks.selected={get:function(o){var l=o.parentNode;return l&&l.parentNode&&l.parentNode.selectedIndex,null},set:function(o){var l=o.parentNode;l&&(l.selectedIndex,l.parentNode&&l.parentNode.selectedIndex)}}),f.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){f.propFix[this.toLowerCase()]=this});function hr(o){var l=o.match(He)||[];return l.join(" ")}function fr(o){return o.getAttribute&&o.getAttribute("class")||""}function Ra(o){return Array.isArray(o)?o:typeof o=="string"?o.match(He)||[]:[]}f.fn.extend({addClass:function(o){var l,d,g,M,S,b;return T(o)?this.each(function(F){f(this).addClass(o.call(this,F,fr(this)))}):(l=Ra(o),l.length?this.each(function(){if(g=fr(this),d=this.nodeType===1&&" "+hr(g)+" ",d){for(S=0;S<l.length;S++)M=l[S],d.indexOf(" "+M+" ")<0&&(d+=M+" ");b=hr(d),g!==b&&this.setAttribute("class",b)}}):this)},removeClass:function(o){var l,d,g,M,S,b;return T(o)?this.each(function(F){f(this).removeClass(o.call(this,F,fr(this)))}):arguments.length?(l=Ra(o),l.length?this.each(function(){if(g=fr(this),d=this.nodeType===1&&" "+hr(g)+" ",d){for(S=0;S<l.length;S++)for(M=l[S];d.indexOf(" "+M+" ")>-1;)d=d.replace(" "+M+" "," ");b=hr(d),g!==b&&this.setAttribute("class",b)}}):this):this.attr("class","")},toggleClass:function(o,l){var d,g,M,S,b=typeof o,F=b==="string"||Array.isArray(o);return T(o)?this.each(function(N){f(this).toggleClass(o.call(this,N,fr(this),l),l)}):typeof l=="boolean"&&F?l?this.addClass(o):this.removeClass(o):(d=Ra(o),this.each(function(){if(F)for(S=f(this),M=0;M<d.length;M++)g=d[M],S.hasClass(g)?S.removeClass(g):S.addClass(g);else(o===void 0||b==="boolean")&&(g=fr(this),g&&Z.set(this,"__className__",g),this.setAttribute&&this.setAttribute("class",g||o===!1?"":Z.get(this,"__className__")||""))}))},hasClass:function(o){var l,d,g=0;for(l=" "+o+" ";d=this[g++];)if(d.nodeType===1&&(" "+hr(fr(d))+" ").indexOf(l)>-1)return!0;return!1}});var md=/\r/g;f.fn.extend({val:function(o){var l,d,g,M=this[0];return arguments.length?(g=T(o),this.each(function(S){var b;this.nodeType===1&&(g?b=o.call(this,S,f(this).val()):b=o,b==null?b="":typeof b=="number"?b+="":Array.isArray(b)&&(b=f.map(b,function(F){return F==null?"":F+""})),l=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],(!l||!("set"in l)||l.set(this,b,"value")===void 0)&&(this.value=b))})):M?(l=f.valHooks[M.type]||f.valHooks[M.nodeName.toLowerCase()],l&&"get"in l&&(d=l.get(M,"value"))!==void 0?d:(d=M.value,typeof d=="string"?d.replace(md,""):d??"")):void 0}}),f.extend({valHooks:{option:{get:function(o){var l=f.find.attr(o,"value");return l??hr(f.text(o))}},select:{get:function(o){var l,d,g,M=o.options,S=o.selectedIndex,b=o.type==="select-one",F=b?null:[],N=b?S+1:M.length;for(S<0?g=N:g=b?S:0;g<N;g++)if(d=M[g],(d.selected||g===S)&&!d.disabled&&(!d.parentNode.disabled||!C(d.parentNode,"optgroup"))){if(l=f(d).val(),b)return l;F.push(l)}return F},set:function(o,l){for(var d,g,M=o.options,S=f.makeArray(l),b=M.length;b--;)g=M[b],(g.selected=f.inArray(f.valHooks.option.get(g),S)>-1)&&(d=!0);return d||(o.selectedIndex=-1),S}}}}),f.each(["radio","checkbox"],function(){f.valHooks[this]={set:function(o,l){if(Array.isArray(l))return o.checked=f.inArray(f(o).val(),l)>-1}},E.checkOn||(f.valHooks[this].get=function(o){return o.getAttribute("value")===null?"on":o.value})});var Ns=e.location,gu={guid:Date.now()},Ca=/\?/;f.parseXML=function(o){var l,d;if(!o||typeof o!="string")return null;try{l=new e.DOMParser().parseFromString(o,"text/xml")}catch{}return d=l&&l.getElementsByTagName("parsererror")[0],(!l||d)&&f.error("Invalid XML: "+(d?f.map(d.childNodes,function(g){return g.textContent}).join(`
`):o)),l};var _u=/^(?:focusinfocus|focusoutblur)$/,xu=function(o){o.stopPropagation()};f.extend(f.event,{trigger:function(o,l,d,g){var M,S,b,F,N,z,ne,ae,J=[d||x],ge=m.call(o,"type")?o.type:o,tt=m.call(o,"namespace")?o.namespace.split("."):[];if(S=ae=b=d=d||x,!(d.nodeType===3||d.nodeType===8)&&!_u.test(ge+f.event.triggered)&&(ge.indexOf(".")>-1&&(tt=ge.split("."),ge=tt.shift(),tt.sort()),N=ge.indexOf(":")<0&&"on"+ge,o=o[f.expando]?o:new f.Event(ge,typeof o=="object"&&o),o.isTrigger=g?2:3,o.namespace=tt.join("."),o.rnamespace=o.namespace?new RegExp("(^|\\.)"+tt.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,o.result=void 0,o.target||(o.target=d),l=l==null?[o]:f.makeArray(l,[o]),ne=f.event.special[ge]||{},!(!g&&ne.trigger&&ne.trigger.apply(d,l)===!1))){if(!g&&!ne.noBubble&&!y(d)){for(F=ne.delegateType||ge,_u.test(F+ge)||(S=S.parentNode);S;S=S.parentNode)J.push(S),b=S;b===(d.ownerDocument||x)&&J.push(b.defaultView||b.parentWindow||e)}for(M=0;(S=J[M++])&&!o.isPropagationStopped();)ae=S,o.type=M>1?F:ne.bindType||ge,z=(Z.get(S,"events")||Object.create(null))[o.type]&&Z.get(S,"handle"),z&&z.apply(S,l),z=N&&S[N],z&&z.apply&&$(S)&&(o.result=z.apply(S,l),o.result===!1&&o.preventDefault());return o.type=ge,!g&&!o.isDefaultPrevented()&&(!ne._default||ne._default.apply(J.pop(),l)===!1)&&$(d)&&N&&T(d[ge])&&!y(d)&&(b=d[N],b&&(d[N]=null),f.event.triggered=ge,o.isPropagationStopped()&&ae.addEventListener(ge,xu),d[ge](),o.isPropagationStopped()&&ae.removeEventListener(ge,xu),f.event.triggered=void 0,b&&(d[N]=b)),o.result}},simulate:function(o,l,d){var g=f.extend(new f.Event,d,{type:o,isSimulated:!0});f.event.trigger(g,null,l)}}),f.fn.extend({trigger:function(o,l){return this.each(function(){f.event.trigger(o,l,this)})},triggerHandler:function(o,l){var d=this[0];if(d)return f.event.trigger(o,l,d,!0)}});var gd=/\[\]$/,vu=/\r?\n/g,_d=/^(?:submit|button|image|reset|file)$/i,xd=/^(?:input|select|textarea|keygen)/i;function Pa(o,l,d,g){var M;if(Array.isArray(l))f.each(l,function(S,b){d||gd.test(o)?g(o,b):Pa(o+"["+(typeof b=="object"&&b!=null?S:"")+"]",b,d,g)});else if(!d&&P(l)==="object")for(M in l)Pa(o+"["+M+"]",l[M],d,g);else g(o,l)}f.param=function(o,l){var d,g=[],M=function(S,b){var F=T(b)?b():b;g[g.length]=encodeURIComponent(S)+"="+encodeURIComponent(F??"")};if(o==null)return"";if(Array.isArray(o)||o.jquery&&!f.isPlainObject(o))f.each(o,function(){M(this.name,this.value)});else for(d in o)Pa(d,o[d],l,M);return g.join("&")},f.fn.extend({serialize:function(){return f.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var o=f.prop(this,"elements");return o?f.makeArray(o):this}).filter(function(){var o=this.type;return this.name&&!f(this).is(":disabled")&&xd.test(this.nodeName)&&!_d.test(o)&&(this.checked||!he.test(o))}).map(function(o,l){var d=f(this).val();return d==null?null:Array.isArray(d)?f.map(d,function(g){return{name:l.name,value:g.replace(vu,`\r
`)}}):{name:l.name,value:d.replace(vu,`\r
`)}}).get()}});var vd=/%20/g,yd=/#.*$/,Md=/([?&])_=[^&]*/,Sd=/^(.*?):[ \t]*([^\r\n]*)$/mg,Ed=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,Td=/^(?:GET|HEAD)$/,bd=/^\/\//,yu={},La={},Mu="*/".concat("*"),Da=x.createElement("a");Da.href=Ns.href;function Su(o){return function(l,d){typeof l!="string"&&(d=l,l="*");var g,M=0,S=l.toLowerCase().match(He)||[];if(T(d))for(;g=S[M++];)g[0]==="+"?(g=g.slice(1)||"*",(o[g]=o[g]||[]).unshift(d)):(o[g]=o[g]||[]).push(d)}}function Eu(o,l,d,g){var M={},S=o===La;function b(F){var N;return M[F]=!0,f.each(o[F]||[],function(z,ne){var ae=ne(l,d,g);if(typeof ae=="string"&&!S&&!M[ae])return l.dataTypes.unshift(ae),b(ae),!1;if(S)return!(N=ae)}),N}return b(l.dataTypes[0])||!M["*"]&&b("*")}function Ia(o,l){var d,g,M=f.ajaxSettings.flatOptions||{};for(d in l)l[d]!==void 0&&((M[d]?o:g||(g={}))[d]=l[d]);return g&&f.extend(!0,o,g),o}function Ad(o,l,d){for(var g,M,S,b,F=o.contents,N=o.dataTypes;N[0]==="*";)N.shift(),g===void 0&&(g=o.mimeType||l.getResponseHeader("Content-Type"));if(g){for(M in F)if(F[M]&&F[M].test(g)){N.unshift(M);break}}if(N[0]in d)S=N[0];else{for(M in d){if(!N[0]||o.converters[M+" "+N[0]]){S=M;break}b||(b=M)}S=S||b}if(S)return S!==N[0]&&N.unshift(S),d[S]}function wd(o,l,d,g){var M,S,b,F,N,z={},ne=o.dataTypes.slice();if(ne[1])for(b in o.converters)z[b.toLowerCase()]=o.converters[b];for(S=ne.shift();S;)if(o.responseFields[S]&&(d[o.responseFields[S]]=l),!N&&g&&o.dataFilter&&(l=o.dataFilter(l,o.dataType)),N=S,S=ne.shift(),S){if(S==="*")S=N;else if(N!=="*"&&N!==S){if(b=z[N+" "+S]||z["* "+S],!b){for(M in z)if(F=M.split(" "),F[1]===S&&(b=z[N+" "+F[0]]||z["* "+F[0]],b)){b===!0?b=z[M]:z[M]!==!0&&(S=F[0],ne.unshift(F[1]));break}}if(b!==!0)if(b&&o.throws)l=b(l);else try{l=b(l)}catch(ae){return{state:"parsererror",error:b?ae:"No conversion from "+N+" to "+S}}}}return{state:"success",data:l}}f.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Ns.href,type:"GET",isLocal:Ed.test(Ns.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":Mu,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":f.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(o,l){return l?Ia(Ia(o,f.ajaxSettings),l):Ia(f.ajaxSettings,o)},ajaxPrefilter:Su(yu),ajaxTransport:Su(La),ajax:function(o,l){typeof o=="object"&&(l=o,o=void 0),l=l||{};var d,g,M,S,b,F,N,z,ne,ae,J=f.ajaxSetup({},l),ge=J.context||J,tt=J.context&&(ge.nodeType||ge.jquery)?f(ge):f.event,wt=f.Deferred(),lt=f.Callbacks("once memory"),hn=J.statusCode||{},Qt={},ri={},si="canceled",Tt={readyState:0,getResponseHeader:function(Ct){var Yt;if(N){if(!S)for(S={};Yt=Sd.exec(M);)S[Yt[1].toLowerCase()+" "]=(S[Yt[1].toLowerCase()+" "]||[]).concat(Yt[2]);Yt=S[Ct.toLowerCase()+" "]}return Yt==null?null:Yt.join(", ")},getAllResponseHeaders:function(){return N?M:null},setRequestHeader:function(Ct,Yt){return N==null&&(Ct=ri[Ct.toLowerCase()]=ri[Ct.toLowerCase()]||Ct,Qt[Ct]=Yt),this},overrideMimeType:function(Ct){return N==null&&(J.mimeType=Ct),this},statusCode:function(Ct){var Yt;if(Ct)if(N)Tt.always(Ct[Tt.status]);else for(Yt in Ct)hn[Yt]=[hn[Yt],Ct[Yt]];return this},abort:function(Ct){var Yt=Ct||si;return d&&d.abort(Yt),dr(0,Yt),this}};if(wt.promise(Tt),J.url=((o||J.url||Ns.href)+"").replace(bd,Ns.protocol+"//"),J.type=l.method||l.type||J.method||J.type,J.dataTypes=(J.dataType||"*").toLowerCase().match(He)||[""],J.crossDomain==null){F=x.createElement("a");try{F.href=J.url,F.href=F.href,J.crossDomain=Da.protocol+"//"+Da.host!=F.protocol+"//"+F.host}catch{J.crossDomain=!0}}if(J.data&&J.processData&&typeof J.data!="string"&&(J.data=f.param(J.data,J.traditional)),Eu(yu,J,l,Tt),N)return Tt;z=f.event&&J.global,z&&f.active++===0&&f.event.trigger("ajaxStart"),J.type=J.type.toUpperCase(),J.hasContent=!Td.test(J.type),g=J.url.replace(yd,""),J.hasContent?J.data&&J.processData&&(J.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&(J.data=J.data.replace(vd,"+")):(ae=J.url.slice(g.length),J.data&&(J.processData||typeof J.data=="string")&&(g+=(Ca.test(g)?"&":"?")+J.data,delete J.data),J.cache===!1&&(g=g.replace(Md,"$1"),ae=(Ca.test(g)?"&":"?")+"_="+gu.guid+++ae),J.url=g+ae),J.ifModified&&(f.lastModified[g]&&Tt.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&Tt.setRequestHeader("If-None-Match",f.etag[g])),(J.data&&J.hasContent&&J.contentType!==!1||l.contentType)&&Tt.setRequestHeader("Content-Type",J.contentType),Tt.setRequestHeader("Accept",J.dataTypes[0]&&J.accepts[J.dataTypes[0]]?J.accepts[J.dataTypes[0]]+(J.dataTypes[0]!=="*"?", "+Mu+"; q=0.01":""):J.accepts["*"]);for(ne in J.headers)Tt.setRequestHeader(ne,J.headers[ne]);if(J.beforeSend&&(J.beforeSend.call(ge,Tt,J)===!1||N))return Tt.abort();if(si="abort",lt.add(J.complete),Tt.done(J.success),Tt.fail(J.error),d=Eu(La,J,l,Tt),!d)dr(-1,"No Transport");else{if(Tt.readyState=1,z&&tt.trigger("ajaxSend",[Tt,J]),N)return Tt;J.async&&J.timeout>0&&(b=e.setTimeout(function(){Tt.abort("timeout")},J.timeout));try{N=!1,d.send(Qt,dr)}catch(Ct){if(N)throw Ct;dr(-1,Ct)}}function dr(Ct,Yt,Fs,Ua){var oi,Os,ai,qi,ji,kn=Yt;N||(N=!0,b&&e.clearTimeout(b),d=void 0,M=Ua||"",Tt.readyState=Ct>0?4:0,oi=Ct>=200&&Ct<300||Ct===304,Fs&&(qi=Ad(J,Tt,Fs)),!oi&&f.inArray("script",J.dataTypes)>-1&&f.inArray("json",J.dataTypes)<0&&(J.converters["text script"]=function(){}),qi=wd(J,qi,Tt,oi),oi?(J.ifModified&&(ji=Tt.getResponseHeader("Last-Modified"),ji&&(f.lastModified[g]=ji),ji=Tt.getResponseHeader("etag"),ji&&(f.etag[g]=ji)),Ct===204||J.type==="HEAD"?kn="nocontent":Ct===304?kn="notmodified":(kn=qi.state,Os=qi.data,ai=qi.error,oi=!ai)):(ai=kn,(Ct||!kn)&&(kn="error",Ct<0&&(Ct=0))),Tt.status=Ct,Tt.statusText=(Yt||kn)+"",oi?wt.resolveWith(ge,[Os,kn,Tt]):wt.rejectWith(ge,[Tt,kn,ai]),Tt.statusCode(hn),hn=void 0,z&&tt.trigger(oi?"ajaxSuccess":"ajaxError",[Tt,J,oi?Os:ai]),lt.fireWith(ge,[Tt,kn]),z&&(tt.trigger("ajaxComplete",[Tt,J]),--f.active||f.event.trigger("ajaxStop")))}return Tt},getJSON:function(o,l,d){return f.get(o,l,d,"json")},getScript:function(o,l){return f.get(o,void 0,l,"script")}}),f.each(["get","post"],function(o,l){f[l]=function(d,g,M,S){return T(g)&&(S=S||M,M=g,g=void 0),f.ajax(f.extend({url:d,type:l,dataType:S,data:g,success:M},f.isPlainObject(d)&&d))}}),f.ajaxPrefilter(function(o){var l;for(l in o.headers)l.toLowerCase()==="content-type"&&(o.contentType=o.headers[l]||"")}),f._evalUrl=function(o,l,d){return f.ajax({url:o,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(g){f.globalEval(g,l,d)}})},f.fn.extend({wrapAll:function(o){var l;return this[0]&&(T(o)&&(o=o.call(this[0])),l=f(o,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&l.insertBefore(this[0]),l.map(function(){for(var d=this;d.firstElementChild;)d=d.firstElementChild;return d}).append(this)),this},wrapInner:function(o){return T(o)?this.each(function(l){f(this).wrapInner(o.call(this,l))}):this.each(function(){var l=f(this),d=l.contents();d.length?d.wrapAll(o):l.append(o)})},wrap:function(o){var l=T(o);return this.each(function(d){f(this).wrapAll(l?o.call(this,d):o)})},unwrap:function(o){return this.parent(o).not("body").each(function(){f(this).replaceWith(this.childNodes)}),this}}),f.expr.pseudos.hidden=function(o){return!f.expr.pseudos.visible(o)},f.expr.pseudos.visible=function(o){return!!(o.offsetWidth||o.offsetHeight||o.getClientRects().length)},f.ajaxSettings.xhr=function(){try{return new e.XMLHttpRequest}catch{}};var Rd={0:200,1223:204},Us=f.ajaxSettings.xhr();E.cors=!!Us&&"withCredentials"in Us,E.ajax=Us=!!Us,f.ajaxTransport(function(o){var l,d;if(E.cors||Us&&!o.crossDomain)return{send:function(g,M){var S,b=o.xhr();if(b.open(o.type,o.url,o.async,o.username,o.password),o.xhrFields)for(S in o.xhrFields)b[S]=o.xhrFields[S];o.mimeType&&b.overrideMimeType&&b.overrideMimeType(o.mimeType),!o.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");for(S in g)b.setRequestHeader(S,g[S]);l=function(F){return function(){l&&(l=d=b.onload=b.onerror=b.onabort=b.ontimeout=b.onreadystatechange=null,F==="abort"?b.abort():F==="error"?typeof b.status!="number"?M(0,"error"):M(b.status,b.statusText):M(Rd[b.status]||b.status,b.statusText,(b.responseType||"text")!=="text"||typeof b.responseText!="string"?{binary:b.response}:{text:b.responseText},b.getAllResponseHeaders()))}},b.onload=l(),d=b.onerror=b.ontimeout=l("error"),b.onabort!==void 0?b.onabort=d:b.onreadystatechange=function(){b.readyState===4&&e.setTimeout(function(){l&&d()})},l=l("abort");try{b.send(o.hasContent&&o.data||null)}catch(F){if(l)throw F}},abort:function(){l&&l()}}}),f.ajaxPrefilter(function(o){o.crossDomain&&(o.contents.script=!1)}),f.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(o){return f.globalEval(o),o}}}),f.ajaxPrefilter("script",function(o){o.cache===void 0&&(o.cache=!1),o.crossDomain&&(o.type="GET")}),f.ajaxTransport("script",function(o){if(o.crossDomain||o.scriptAttrs){var l,d;return{send:function(g,M){l=f("<script>").attr(o.scriptAttrs||{}).prop({charset:o.scriptCharset,src:o.url}).on("load error",d=function(S){l.remove(),d=null,S&&M(S.type==="error"?404:200,S.type)}),x.head.appendChild(l[0])},abort:function(){d&&d()}}}});var Tu=[],Na=/(=)\?(?=&|$)|\?\?/;f.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var o=Tu.pop()||f.expando+"_"+gu.guid++;return this[o]=!0,o}}),f.ajaxPrefilter("json jsonp",function(o,l,d){var g,M,S,b=o.jsonp!==!1&&(Na.test(o.url)?"url":typeof o.data=="string"&&(o.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&Na.test(o.data)&&"data");if(b||o.dataTypes[0]==="jsonp")return g=o.jsonpCallback=T(o.jsonpCallback)?o.jsonpCallback():o.jsonpCallback,b?o[b]=o[b].replace(Na,"$1"+g):o.jsonp!==!1&&(o.url+=(Ca.test(o.url)?"&":"?")+o.jsonp+"="+g),o.converters["script json"]=function(){return S||f.error(g+" was not called"),S[0]},o.dataTypes[0]="json",M=e[g],e[g]=function(){S=arguments},d.always(function(){M===void 0?f(e).removeProp(g):e[g]=M,o[g]&&(o.jsonpCallback=l.jsonpCallback,Tu.push(g)),S&&T(M)&&M(S[0]),S=M=void 0}),"script"}),E.createHTMLDocument=function(){var o=x.implementation.createHTMLDocument("").body;return o.innerHTML="<form></form><form></form>",o.childNodes.length===2}(),f.parseHTML=function(o,l,d){if(typeof o!="string")return[];typeof l=="boolean"&&(d=l,l=!1);var g,M,S;return l||(E.createHTMLDocument?(l=x.implementation.createHTMLDocument(""),g=l.createElement("base"),g.href=x.location.href,l.head.appendChild(g)):l=x),M=ct.exec(o),S=!d&&[],M?[l.createElement(M[1])]:(M=Rn([o],l,S),S&&S.length&&f(S).remove(),f.merge([],M.childNodes))},f.fn.load=function(o,l,d){var g,M,S,b=this,F=o.indexOf(" ");return F>-1&&(g=hr(o.slice(F)),o=o.slice(0,F)),T(l)?(d=l,l=void 0):l&&typeof l=="object"&&(M="POST"),b.length>0&&f.ajax({url:o,type:M||"GET",dataType:"html",data:l}).done(function(N){S=arguments,b.html(g?f("<div>").append(f.parseHTML(N)).find(g):N)}).always(d&&function(N,z){b.each(function(){d.apply(this,S||[N.responseText,z,N])})}),this},f.expr.pseudos.animated=function(o){return f.grep(f.timers,function(l){return o===l.elem}).length},f.offset={setOffset:function(o,l,d){var g,M,S,b,F,N,z,ne=f.css(o,"position"),ae=f(o),J={};ne==="static"&&(o.style.position="relative"),F=ae.offset(),S=f.css(o,"top"),N=f.css(o,"left"),z=(ne==="absolute"||ne==="fixed")&&(S+N).indexOf("auto")>-1,z?(g=ae.position(),b=g.top,M=g.left):(b=parseFloat(S)||0,M=parseFloat(N)||0),T(l)&&(l=l.call(o,d,f.extend({},F))),l.top!=null&&(J.top=l.top-F.top+b),l.left!=null&&(J.left=l.left-F.left+M),"using"in l?l.using.call(o,J):ae.css(J)}},f.fn.extend({offset:function(o){if(arguments.length)return o===void 0?this:this.each(function(M){f.offset.setOffset(this,o,M)});var l,d,g=this[0];if(g)return g.getClientRects().length?(l=g.getBoundingClientRect(),d=g.ownerDocument.defaultView,{top:l.top+d.pageYOffset,left:l.left+d.pageXOffset}):{top:0,left:0}},position:function(){if(this[0]){var o,l,d,g=this[0],M={top:0,left:0};if(f.css(g,"position")==="fixed")l=g.getBoundingClientRect();else{for(l=this.offset(),d=g.ownerDocument,o=g.offsetParent||d.documentElement;o&&(o===d.body||o===d.documentElement)&&f.css(o,"position")==="static";)o=o.parentNode;o&&o!==g&&o.nodeType===1&&(M=f(o).offset(),M.top+=f.css(o,"borderTopWidth",!0),M.left+=f.css(o,"borderLeftWidth",!0))}return{top:l.top-M.top-f.css(g,"marginTop",!0),left:l.left-M.left-f.css(g,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){for(var o=this.offsetParent;o&&f.css(o,"position")==="static";)o=o.offsetParent;return o||je})}}),f.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(o,l){var d=l==="pageYOffset";f.fn[o]=function(g){return Fe(this,function(M,S,b){var F;if(y(M)?F=M:M.nodeType===9&&(F=M.defaultView),b===void 0)return F?F[l]:M[S];F?F.scrollTo(d?F.pageXOffset:b,d?b:F.pageYOffset):M[S]=b},o,g,arguments.length)}}),f.each(["top","left"],function(o,l){f.cssHooks[l]=ee(E.pixelPosition,function(d,g){if(g)return g=Q(d,l),Ls.test(g)?f(d).position()[l]+"px":g})}),f.each({Height:"height",Width:"width"},function(o,l){f.each({padding:"inner"+o,content:l,"":"outer"+o},function(d,g){f.fn[g]=function(M,S){var b=arguments.length&&(d||typeof M!="boolean"),F=d||(M===!0||S===!0?"margin":"border");return Fe(this,function(N,z,ne){var ae;return y(N)?g.indexOf("outer")===0?N["inner"+o]:N.document.documentElement["client"+o]:N.nodeType===9?(ae=N.documentElement,Math.max(N.body["scroll"+o],ae["scroll"+o],N.body["offset"+o],ae["offset"+o],ae["client"+o])):ne===void 0?f.css(N,z,F):f.style(N,z,ne,F)},l,b?M:void 0,b)}})}),f.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(o,l){f.fn[l]=function(d){return this.on(l,d)}}),f.fn.extend({bind:function(o,l,d){return this.on(o,null,l,d)},unbind:function(o,l){return this.off(o,null,l)},delegate:function(o,l,d,g){return this.on(l,o,d,g)},undelegate:function(o,l,d){return arguments.length===1?this.off(o,"**"):this.off(l,o||"**",d)},hover:function(o,l){return this.on("mouseenter",o).on("mouseleave",l||o)}}),f.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(o,l){f.fn[l]=function(d,g){return arguments.length>0?this.on(l,null,d,g):this.trigger(l)}});var Cd=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;f.proxy=function(o,l){var d,g,M;if(typeof l=="string"&&(d=o[l],l=o,o=d),!!T(o))return g=s.call(arguments,2),M=function(){return o.apply(l||this,g.concat(s.call(arguments)))},M.guid=o.guid=o.guid||f.guid++,M},f.holdReady=function(o){o?f.readyWait++:f.ready(!0)},f.isArray=Array.isArray,f.parseJSON=JSON.parse,f.nodeName=C,f.isFunction=T,f.isWindow=y,f.camelCase=A,f.type=P,f.now=Date.now,f.isNumeric=function(o){var l=f.type(o);return(l==="number"||l==="string")&&!isNaN(o-parseFloat(o))},f.trim=function(o){return o==null?"":(o+"").replace(Cd,"$1")};var Pd=e.jQuery,Ld=e.$;return f.noConflict=function(o){return e.$===f&&(e.$=Ld),o&&e.jQuery===f&&(e.jQuery=Pd),f},typeof t>"u"&&(e.jQuery=e.$=f),f})}(aa)),aa.exports}var jy=qy();const $f=Wy(jy),ur=new xm,mi=document.getElementById("game_view"),au=document.getElementById("opening_screen"),ni=document.getElementById("play_button"),Yy=document.getElementById("menu_actions"),co=document.getElementById("help_button"),Zf=document.getElementById("help_panel"),Jf=document.getElementById("help_back"),Ky=document.getElementById("replay"),$y=document.getElementById("main_menu_button"),Zy=document.getElementById("final_score"),Ac=document.getElementById("death_note"),Jy=document.getElementById("version_label"),ln=document.getElementById("record_button"),nf=document.getElementById("speech_transcript"),Sl=document.getElementById("camera_tool"),Qy=document.getElementById("camera_readout"),El=document.getElementById("camera_adjustments"),Tl=document.getElementById("camera_fov_slider"),eM=document.getElementById("camera_fov_value");let gi=!1,Qf=!1;const bl=document.getElementById("game_over"),Al=document.getElementById("current_score"),tM=document.getElementById("console_text"),wc=document.getElementById("music_icon");document.getElementById("autoplayer");const Qs=window.matchMedia("(any-pointer: coarse), (max-width: 760px)");let ga="-999";performance.now();const hi=["red","orange","yellow","green","blue","purple","pink","black","white","gray"],cu=Rl(hi),ed=["red","orange","yellow","pink","white","gray"];au.style.backgroundColor=cu;ni.style.backgroundColor=ed.includes(cu)?"black":"white";ni.style.color=ed.includes(cu)?"white":"black";Jy.style.color=ni.style.backgroundColor;co.style.backgroundColor=ni.style.backgroundColor;co.style.color=ni.style.color;function lu(i){Zf.hidden=!i,Yy.inert=i,co.setAttribute("aria-expanded",String(i)),i?Jf.focus():co.focus()}co.addEventListener("click",()=>lu(!0));Jf.addEventListener("click",()=>lu(!1));document.addEventListener("keydown",i=>{i.key==="Escape"&&!Zf.hidden&&lu(!1)});let Vn=[];for(let i=0;i<hi.length;i++)Vn.push(new Bi({color:hi[i],name:hi[i]}));const lo=new Map([["red",Vn[0]],["orange",Vn[1]],["yellow",Vn[2]],["green",Vn[3]],["blue",Vn[4]],["purple",Vn[5]],["pink",Vn[6]],["black",Vn[7]],["white",Vn[8]],["gray",Vn[9]]]),nM=new Map([["LLL_Wall",-6],["LL_Wall",-4],["L_Wall",-2],["Wall",0],["R_Wall",2],["RR_Wall",4],["RRR_Wall",6]]),iM=new ly,wl=Array.from(nM.keys()),rM=wl.length,Ms=[];let Rc;for(let i=0;i<rM;i++)iM.load("objs/"+wl[i]+".glb",function(e){Rc=e.scene.children[0],Rc.position.set(0,1,-10),Ms.push(Rc)},void 0,function(e){console.log("fail!"),console.error(e),console.log("objs/"+wl[i]+".glb")});console.log("all walls array:");console.log(Ms);const sM=new kf;let td=sM.load("textures/pixel sky.jpg");td.colorSpace=cn;ur.background=td;const mt=new Mn(40,window.innerWidth/window.innerHeight,.01,1e3);mt.position.x=0;mt.position.y=6.6;mt.position.z=23;mt.rotation.x=-16;mt.rotation.x=0;mt.rotation.x=0;const Ir=new Y0;mi.appendChild(Ir.domElement);const Rr=new $0(mt,Ir.domElement);Rr.update();const oM=709/1216,aM=76,cM=.8061111333259299;function lM(i,e){const t=Cr.degToRad(-15.4);mt.position.set(0,9,24.5),mt.rotation.set(t,0,0),Rr.target.set(0,0,24.5-9/Math.tan(-t));const n=Cr.degToRad(aM/2);mt.fov=Cr.radToDeg(2*Math.atan(Math.tan(n)*oM/mt.aspect)),mt.zoom=1,mt.updateProjectionMatrix(),mt.updateMatrixWorld(!0);const r=(1-new V(0,.5,10).project(mt).y)/2,s=-(cM-r)*e;mt.setViewOffset(i,e,0,s,i,e),Ss.scale.y=38/30,Ss.position.z=4}let Cc=!1;function Ta(){const i=Math.max(1,mi.clientWidth),e=Math.max(1,mi.clientHeight);if(mt.aspect=i/e,Qf){Rr.enabled=!1;const t=mt.view;t!=null&&t.enabled&&mt.setViewOffset(i,e,t.offsetX*i/t.fullWidth,t.offsetY*e/t.fullHeight,i,e),mt.updateProjectionMatrix(),Ir.setSize(i,e);return}if(Rr.enabled=!Qs.matches,mt.clearViewOffset(),Qs.matches&&mt.aspect<1)lM(i,e),Cc=!0;else{Cc&&(mt.position.set(0,6.6,23),Rr.target.set(0,0,0),Rr.update(),Ss.scale.y=1,Ss.position.z=0,Cc=!1),mt.fov=40;const t=Qs.matches?16/9:4/3;mt.zoom=Math.min(1,mt.aspect/t)}mt.updateProjectionMatrix(),Ir.setSize(i,e)}const uM=new fo(16,30),hM=new Bi({color:"#B6FE80",side:$n}),Ss=new En(uM,hM);Ss.rotation.x=-1.5708;ur.add(Ss);Ta();window.addEventListener("resize",Ta);Qs.addEventListener("change",Ta);window.ResizeObserver&&new ResizeObserver(Ta).observe(mi);const fM=new bs(1,1,1);let nd=lo.get("red");nd.name="red";let _i=new En(fM,nd);_i.position.set(0,.5,10);ur.add(_i);function Rl(i){if(i.length===0)return;const e=Math.floor(Math.random()*i.length);return i[e]}let an=[];function dM(){let i;i=Rl(Ms).clone(),i.position.set(0,1,-10),i.material=Rl(Vn),ur.add(i),an.push(i),console.log("Spawned wall: "+i.name+" | Wall color: "+i.material.name)}function rf(i){let e;return i.name=="LLL_Wall"?e=-6:i.name=="LL_Wall"?e=-4:i.name=="L_Wall"?e=-2:i.name=="Wall"?e=0:i.name=="R_Wall"?e=2:i.name=="RR_Wall"?e=4:i.name=="RRR_Wall"&&(e=6),e}let In=!1,gn=!1;const ba=new zf;let _a=0,ca=0;const id=3,pM=10,mM=.1,gM=6,uu=1.8,_M=.005,xM=2.2;let xa=id,la=0,eo=0,hu=uu,Cl,va=!0;function rd(i){dM(),la++,hu=Math.min(xM,uu+(la-1)*_M);const e=Math.max(gM,pM-(la-1)*mM);xa=i+e,va=!0}function sd(){xa=id,hu=uu,la=0,Cl=void 0,va=!0}function vM(){if(In){if(gn==!1&&(ca=Math.min(ba.getDelta(),.1),Ms.length>0&&(_a+=ca),_a>=xa&&Ms.length>0&&rd(xa),an.length>0)){va==!0&&(Cl=rf(an[0]),console.log(Cl),va=!1);for(let i=0;i<an.length;i++)an[i].position.z+=hu*ca;!gi&&an[0].position.z>10&&an[0].position.z<11.5&&(_i.position.x!=rf(an[0])||_i.material.name!=an[0].material.name)&&yM(an[0].material.name),an[0].position.z>12&&(console.log("Wall array length is: "),console.log(an.length),ur.remove(an[0]),an.shift(),gi||(eo++,ui&&pd(Nl)),Al.innerHTML=eo)}Al.innerHTML=eo,Ir.render(ur,mt)}}Ir.setAnimationLoop(vM);function yM(i){gn=!0,mi.inert=!0,pu(),Ur(),ui&&pd(Ul),bl.style.backgroundColor=i,Zy.textContent="Final score: "+eo,Ac.hidden=ga==="-999",Ac.textContent=Ac.hidden?"":ga,bl.hidden=!1,$f("#game_over").stop(!0,!0).fadeIn("slow")}function od(){pu(),Ur(),or=null,Nr=!1;for(const i of an)ur.remove(i);an.length=0,_a=0,ca=0,sd(),eo=0,Al.textContent="0",ga="-999",Fn("",""),_i.position.set(0,.5,10),_i.material=lo.get("red"),ln.style.setProperty("--ring-color","red"),gn=!1}function ad(){$f("#game_over").stop(!0,!0).hide(),bl.hidden=!0}Ky.addEventListener("click",()=>{gn&&(od(),ad(),du())});$y.addEventListener("click",()=>{gn&&(In=!1,od(),ad(),Es=!1,au.hidden=!1,mi.inert=!0,ni.disabled=!1,ba.stop(),Sn!=null&&Sn.isPlaying&&Sn.pause(),ni.focus())});function Pl(i){!In||gn||gi||(_i.position.x=Math.max(-6,Math.min(6,_i.position.x+i)))}function MM(i){return!In||gn||!lo.has(i)?!1:(_i.material=lo.get(i),ln.style.setProperty("--ring-color",i),!0)}let or=null;mi.addEventListener("pointerdown",i=>{!In||gn||gi||!i.isPrimary||i.button!==0||i.target.closest("button, #camera_tool")||i.pointerType==="mouse"&&!Qs.matches||(or={id:i.pointerId,x:i.clientX,y:i.clientY})});mi.addEventListener("pointercancel",()=>{or=null});mi.addEventListener("pointerup",i=>{if(!or||or.id!==i.pointerId)return;const e=or;if(or=null,Math.hypot(i.clientX-e.x,i.clientY-e.y)>12)return;const t=Ir.domElement.getBoundingClientRect(),n=i.clientX<t.left+t.width/2?-1:1;Pl(n)});document.addEventListener("keyup",i=>{const e=i.key.toLowerCase();e==="a"||e==="arrowleft"?Pl(-1):(e==="d"||e==="arrowright")&&Pl(1)});const fu=window.SpeechRecognition||window.webkitSpeechRecognition,sf=window.SpeechGrammarList||window.webkitSpeechGrammarList,of=window.SpeechRecognitionPhrase||window.webkitSpeechRecognitionPhrase,af=8,cd=`#JSGF V1.0; grammar colors; public <color> = ${hi.join(" | ")};`;console.log("grammar");console.log(cd);let ua="";hi.forEach((i,e)=>{console.log(i,e),e!=hi.length-1?ua+=`<span style="font-size: 1em;"> ${hi[e]}, </span>`:ua+=`<span style="font-size: 1em;"> ${hi[e]} </span>`,console.log(ua)});tM.innerHTML="Colors:"+ua;const SM=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,EM=4500,Pc=2500,TM=750;let fn=null,Es=!1,Jo=!1,cf=!1,Ll=null;function hs(i){ln.style.setProperty("--ring-color",_i.material.name),ln.classList.toggle("listening",i),ln.setAttribute("aria-pressed",String(i))}function Ts(i){ln.classList.toggle("starting",i),ln.setAttribute("aria-busy",String(i))}function Dl(i){Es=!1,ni.disabled=!1,window.alert(i)}function du(){In=!0,Es=!1,au.hidden=!0,mi.inert=!1,ni.blur(),ba.start(),Fl()}function bM(i){for(let e=0;e<i.length;e++){const t=i[e].transcript.toLowerCase().replace(/[^a-z]+/g," ").trim().replace(/^grey$/,"gray");if(lo.has(t))return t}return null}function Fn(i,e){clearTimeout(Ll),Ll=null,nf.textContent=i,nf.dataset.state=e}function AM(i){return{"no-speech":"No speech detected — browser reported no-speech.",aborted:"Recording cancelled.","audio-capture":"Microphone audio could not be captured.","not-allowed":"Microphone access denied or blocked.","service-not-allowed":"Speech recognition service is not allowed.",network:"Speech recognition network error.","language-not-supported":"Recognition does not support English (US).","bad-grammar":"Speech grammar was rejected.","phrases-not-supported":"Color biasing unsupported — tap again to retry normally."}[i]||"Speech recognition error: "+i}function wM(i,e){if(i.feedback)return;const t=i.failure||(i.noSpeech?"No speech detected — browser reported no-speech.":i.speechDetected||i.undetermined?"Indeterminate — speech could not be recognized.":i.audioStartedAt===null&&i.captureEvidenceAt===null?"No result — microphone capture was not confirmed.":"No result — recognition ended without returning text.");Fn(t,"error")}function RM(i,e){i.resultProcessed||!i.transcript||!In||gn||(i.resultProcessed=!0,e&&MM(e)?(console.log("Player color: "+e),i.feedback={message:'Heard: "'+i.commandTranscript+'" · Color: '+e,state:"success"}):(console.log("Unknown word: "+i.transcript),i.feedback={message:'Heard: "'+i.commandTranscript+'" · Not a supported color',state:"error"}))}function CM(i,e){const t=i.commandTranscript||(i.noSpeech&&!i.speechDetected&&!i.undetermined?"no words said":"Indeterminate");console.log("Voice command: "+t)}function PM(i){const e=s=>s===null?null:Math.round(s-i.requestedAt),t=i.audioStartedAt!==null&&i.audioEndedAt!==null,n=i.audioStartedAt??i.readyAt,r=i.audioEndedAt??i.stopRequestedAt??i.finishedAt;console.log("Speech timing (ms):",{recognitionStartCallMs:e(i.startCalledAt),serviceStartMs:e(i.serviceStartedAt),microphoneStartupMs:e(i.audioStartedAt),microphoneStartupEstimateMs:i.audioStartedAt===null?e(i.readyAt):null,readySource:i.readySource,captureDurationMs:t?Math.max(0,Math.round(i.audioEndedAt-i.audioStartedAt)):null,captureDurationEstimateMs:!t&&n!==null?Math.max(0,Math.round(r-n)):null,speechDetectedMs:e(i.speechStartedAt),resultMs:e(i.resultAt),audioEndMs:e(i.audioEndedAt),stopRequestedMs:e(i.stopRequestedAt),sessionEndMs:e(i.finishedAt),browserError:i.browserError,outcome:i.commandTranscript||i.failure||(i.noSpeech?"no-speech":"no result")})}function Pr(i,{abort:e=!1}={}){if(fn===i){if(fn=null,i.finishedAt=performance.now(),clearTimeout(i.watchdog),clearTimeout(i.listenTimer),clearTimeout(i.audioStartFallback),Ts(!1),hs(!1),i.mode==="record"&&(Aa(!1),CM(i),PM(i),wM(i)),e&&i.recognition)try{i.recognition.abort()}catch(t){console.log("Could not stop speech recognition:",t)}i.mode==="permission"&&Es&&Dl("Microphone access did not start. Check permissions and tap Play to retry.")}}function ya(i,e){clearTimeout(i.watchdog),i.watchdog=setTimeout(()=>{fn===i&&(i.failure=i.ready||i.captureEvidenceAt!==null?"Recognition timed out while processing.":"Microphone did not start in time.",Pr(i,{abort:!0}))},e)}function ld(i){if(!(fn!==i||i.stopping||i.audioEndedAt!==null)){if(i.stopping=!0,i.stopRequestedAt=performance.now(),clearTimeout(i.audioStartFallback),clearTimeout(i.listenTimer),clearTimeout(i.watchdog),Ts(!1),hs(!1),!i.recognition||!i.ready){i.failure="Recording ended before the microphone was ready.",Pr(i,{abort:!0});return}!i.feedback&&i.mode==="record"&&Fn("Processing speech…","processing");try{ya(i,1500),i.recognition.stop()}catch(e){i.failure="Could not finish recording"+(e!=null&&e.name?" ("+e.name+")":"")+".",Pr(i,{abort:!0})}}}function LM(i){if(!(fn!==i||gn))try{const e=new fu;if(i.recognition=e,sf)try{const r=new sf;r.addFromString(cd,1),e.grammars=r}catch(r){console.info("Speech grammar unavailable:",r)}if(i.mode==="record"&&!Jo)if(typeof of=="function"&&"phrases"in e)try{e.phrases=hi.map(r=>new of(r,af)),cf||(cf=!0,console.info("Color contextual biasing configured. Boost:",af))}catch(r){Jo=!0,console.info("Contextual biasing unavailable; using normal recognition:",r)}else Jo=!0,console.info("Contextual biasing unavailable; using normal recognition.");e.continuous=!1,e.lang="en-US",e.interimResults=!1,e.maxAlternatives=i.mode==="record"?3:1;const t=()=>fn===i,n=r=>{if(!t()||i.mode!=="record"||i.stopping||i.audioEndedAt!==null)return;const s=performance.now();r!=="service-start fallback"&&(i.captureEvidenceAt??(i.captureEvidenceAt=s));const a=i.ready&&r==="audiostart"&&i.readySource!=="audiostart";if(i.ready&&!a){i.readySource==="service-start fallback"&&r!=="service-start fallback"&&(i.readySource=r+" (after estimated start)",!i.feedback&&!i.speechEnded&&Fn("Listening…","listening"));return}i.ready=!0,i.readyAt=s,i.readySource=r,clearTimeout(i.audioStartFallback),clearTimeout(i.watchdog),clearTimeout(i.listenTimer),Ts(!1),a&&(hs(!1),ln.offsetWidth),hs(!0),!i.feedback&&!i.speechEnded&&Fn(r==="service-start fallback"?"Listening… (audio start unconfirmed)":"Listening…","listening"),i.listenTimer=setTimeout(()=>ld(i),Pc)};e.onstart=()=>{t()&&(i.mode==="permission"?(du(),ya(i,1500),e.abort()):(i.serviceStartedAt??(i.serviceStartedAt=performance.now()),!i.ready&&i.audioEndedAt===null&&!i.stopping&&(!i.feedback&&!i.speechEnded&&Fn("Starting microphone… waiting for audio","starting"),clearTimeout(i.audioStartFallback),i.audioStartFallback=setTimeout(()=>n("service-start fallback"),TM))))},e.onaudiostart=()=>{!t()||i.mode!=="record"||(i.audioStartedAt??(i.audioStartedAt=performance.now()),n("audiostart"))},e.onsoundstart=()=>{t()&&i.mode==="record"&&n("soundstart")},e.onspeechstart=()=>{t()&&i.mode==="record"&&(i.speechStartedAt??(i.speechStartedAt=performance.now()),i.speechDetected=!0,n("speechstart"),!i.feedback&&!i.stopping&&Fn("Listening… speech detected","listening"))},e.onspeechend=()=>{t()&&i.mode==="record"&&(i.speechEnded=!0,i.captureEvidenceAt??(i.captureEvidenceAt=performance.now()),i.feedback||Fn("Processing speech…","processing"))},e.onnomatch=()=>{t()&&i.mode==="record"&&(i.undetermined=!0,i.feedback||Fn("Indeterminate — speech could not be recognized.","error"))},e.onresult=r=>{if(!t()||i.mode!=="record"||!In||gn)return;const s=r.results[r.results.length-1];if(!(s!=null&&s.length)||!s.isFinal||i.resultProcessed)return;i.resultAt??(i.resultAt=performance.now()),i.captureEvidenceAt??(i.captureEvidenceAt=i.resultAt),i.speechDetected=!0;const a=Array.from(r.results,h=>{var p,m;return(m=(p=h[0])==null?void 0:p.transcript)==null?void 0:m.trim()}).filter(Boolean).join(" ");a&&(i.commandTranscript=a);const c=s[0].transcript.trim();if(c&&(i.transcript=c,ga='🎙️ Your last words were: "'+c+'" ... 🪦'),!a){i.undetermined=!0;return}Fn('Evaluating: "'+a+'"',"evaluating"),RM(i,bM(s)),i.feedback||(i.feedback={message:'Heard: "'+a+'" · No color recognized',state:"error"});const u=s[0].confidence;Number.isFinite(u)&&u>0&&u<=1&&(i.feedback.message+=" · Transcript confidence: "+Math.round(u*100)+"%"),Ll=setTimeout(()=>{Fn(i.feedback.message,i.feedback.state)},250)},e.onaudioend=()=>{if(t()&&i.mode==="record"&&i.audioEndedAt===null){i.audioEndedAt=performance.now(),i.captureEvidenceAt??(i.captureEvidenceAt=i.audioEndedAt),clearTimeout(i.audioStartFallback),clearTimeout(i.listenTimer),Ts(!1),hs(!1),Aa(!1),!i.feedback&&!i.undetermined&&Fn("Processing speech…","processing");const r=i.readyAt===null?Pc:Math.max(0,Pc-(i.audioEndedAt-i.readyAt));ya(i,r+1500)}},e.onend=()=>Pr(i),e.onerror=r=>{t()&&(console.log("Error occurred in recognition:",r.error),i.browserError=r.error,r.error==="phrases-not-supported"&&i.mode==="record"&&(Jo=!0,console.info("Contextual biasing rejected by this recognition service. Next recording will use normal recognition.")),r.error==="no-speech"?i.noSpeech=!0:i.undetermined=!0,i.failure=AM(r.error),Pr(i,{abort:!0}))},i.startCalledAt=performance.now(),e.start()}catch(e){console.log("Could not start speech recognition:",e),i.failure="Could not start speech recognition"+(e!=null&&e.name?" ("+e.name+")":"")+".",Pr(i,{abort:!0})}}function ud(i){if(!fu||fn||gn)return;const e={mode:i,recognition:null,transcript:"",commandTranscript:"",speechDetected:!1,speechEnded:!1,undetermined:!1,noSpeech:!1,ready:!1,stopping:!1,resultProcessed:!1,feedback:null,failure:"",requestedAt:performance.now(),startCalledAt:null,serviceStartedAt:null,audioStartedAt:null,captureEvidenceAt:null,readyAt:null,readySource:null,speechStartedAt:null,resultAt:null,audioEndedAt:null,stopRequestedAt:null,finishedAt:null,browserError:null,audioStartFallback:null};fn=e,ya(e,EM),i==="record"&&(Fn("Starting microphone…","starting"),Ts(!0),Aa(!0)),LM(e)}function hd(){if(!(!In||gn||gi)){if((fn==null?void 0:fn.mode)==="record"){ld(fn);return}fn||ud("record")}}function pu(){fn&&(fn.failure="Recording cancelled.",Pr(fn,{abort:!0})),Ts(!1),hs(!1),Aa(!1)}function Ma(){const i=mt.position,e=mt.rotation,t=r=>Cr.radToDeg(e[r]).toFixed(1),n=mt.getEffectiveFOV().toFixed(1);Qy.textContent=`Position  X ${i.x.toFixed(2)}  Y ${i.y.toFixed(2)}  Z ${i.z.toFixed(2)}
Angle °   X ${t("x")}  Y ${t("y")}  Z ${t("z")}
FOV       ${n}°`,Tl.value=n,eM.textContent=n+"°"}function DM(){for(const i of an)ur.remove(i);an.length=0,_a=0,sd(),Ms.length&&rd(0),ba.start()}function IM(){!In||gn||gi||(pu(),gi=!0,Qf=!0,Rr.enabled=!1,or=null,DM(),Sl.hidden=!1,Sl.classList.add("editing"),El.hidden=!1,Ma())}El.addEventListener("click",i=>{const e=i.target.closest("button");if(!e||!gi)return;if(e.id==="camera_done"){gi=!1,El.hidden=!0,Sl.classList.remove("editing"),Ma(),ln.focus({preventScroll:!0});return}const{cameraKind:t,cameraAxis:n,cameraDelta:r}=e.dataset;if(!["x","y","z"].includes(n))return;const s=Number(r);t==="position"?mt.position[n]+=s:t==="rotation"&&(mt.rotation[n]+=Cr.degToRad(s)),mt.updateMatrixWorld(!0),Ma()});Tl.addEventListener("input",()=>{if(!gi)return;const i=Number(Tl.value);!Number.isFinite(i)||i<10||i>150||(mt.fov=i,mt.zoom=1,mt.updateProjectionMatrix(),Ma())});let Il=null,os=null,Nr=!1;function Ur(){clearTimeout(Il),Il=null,os=null}ln.addEventListener("pointerdown",i=>{var e;!In||gn||!i.isPrimary||i.button!==0||(Ur(),Nr=!1,os={id:i.pointerId,x:i.clientX,y:i.clientY},(e=ln.setPointerCapture)==null||e.call(ln,i.pointerId),Il=setTimeout(()=>{Nr=!0,Ur(),IM()},1500))});ln.addEventListener("pointermove",i=>{!os||os.id!==i.pointerId||Math.hypot(i.clientX-os.x,i.clientY-os.y)>20&&(Nr=!0,Ur())});ln.addEventListener("pointerup",Ur);ln.addEventListener("pointercancel",()=>{Nr=!0,Ur()});ln.addEventListener("contextmenu",i=>i.preventDefault());ln.addEventListener("click",()=>{if(Nr){Nr=!1;return}hd()});document.addEventListener("keydown",i=>{if(i.code==="Space"&&In&&!gn){i.preventDefault(),i.repeat||hd();return}i.target instanceof HTMLButtonElement||(i.key==="ArrowLeft"||i.key==="ArrowRight")&&i.preventDefault()});ni.addEventListener("click",async()=>{var i;if(!(In||Es||fn)){if(!fu){Dl("Speech recognition is not available in this browser. Open Coloral in a browser that supports speech recognition and try again.");return}if(Es=!0,ni.disabled=!0,SM&&((i=navigator.mediaDevices)!=null&&i.getUserMedia)){try{navigator.audioSession&&(navigator.audioSession.type="play-and-record")}catch(e){console.info("Audio session configuration unavailable:",e)}Ol();try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(t=>t.stop()),du()}catch(e){console.log("Microphone permission failed:",e),Dl("Microphone access is required. Allow microphone access in your browser and tap Play to retry.")}}else Ol(),ud("permission")}});let Ui,Sn,Nl,Ul,ui=!0,mu=!1;const Lc=new Jm,fd=.5;function dd(i=.18){if(!Sn||!Ui)return;const e=Sn.gain.gain,t=Ui.context.currentTime,n=ui&&!mu?fd:0;try{if(typeof e.cancelAndHoldAtTime=="function")e.cancelAndHoldAtTime(t);else{const r=e.value;e.cancelScheduledValues(t),e.setValueAtTime(r,t)}e.linearRampToValueAtTime(n,t+i)}catch{Sn.setVolume(n)}}function Aa(i){mu=i,dd(i?.15:.25)}function Fl(){if(!(!In||!Sn||!Sn.buffer||Sn.isPlaying))try{Sn.setVolume(ui&&!mu?fd:0),Sn.play()}catch(i){console.warn("Could not start music:",i)}}function Ol(){try{Ui||(Ui=new tg,mt.add(Ui),Sn=new mc(Ui),Sn.setLoop(!0),Nl=new mc(Ui),Ul=new mc(Ui),Lc.load("audio/You Know Me - Jeremy Black.mp3",i=>{Sn.setBuffer(i),Fl()}),Lc.load("audio/23. OK_Button_Variation.wav",i=>Nl.setBuffer(i)),Lc.load("audio/Reject Sound.wav",i=>Ul.setBuffer(i))),Ui.context.resume().then(Fl).catch(console.warn)}catch(i){console.warn("Game audio unavailable:",i)}}function pd(i){if(!(!ui||!(i!=null&&i.buffer)))try{i.isPlaying&&i.stop(),i.play()}catch(e){console.warn("Could not play sound effect:",e)}}wc.addEventListener("click",()=>{ui=!ui,wc.textContent=ui?"🔊":"🔇",wc.setAttribute("aria-pressed",String(ui)),ui&&Ol(),dd()});
