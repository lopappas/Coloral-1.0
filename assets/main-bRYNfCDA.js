import{c as Kl,N as ci,S as Li,C as yt,F as bc,V as nt,R as Yl,a as mn,w as zr,M as Un,W as Ji,b as Vt,L as Si,H as ua,U as Pi,D as Rn,B as Mn,d as er,t as $l,e as Zl,f as _n,p as Ql,g as Jl,E as eu,h as It,P as $i,A as tu,i as La,j as jn,k as Zr,l as Po,m as br,n as Rr,o as Rc,q as nu,r as Xi,s as Qr,u as iu,v as ru,x as _r,O as au,y as ou,z as su,G as cu,I as lu,J as uu,K as fu,Q as du,T as pu,X as hu,Y as mu,Z as gu,_ as _u,$ as vu,a0 as Eu,a1 as yc,a2 as Cc,a3 as Jr,a4 as Xr,a5 as Kn,a6 as Er,a7 as wc,a8 as Ai,a9 as Su,aa as Tu,ab as xu,ac as Mu,ad as Lc,ae as Au,af as bu,ag as Ru,ah as Pc,ai as bt,aj as yu,ak as Cu,al as wu,am as Di,an as Do,ao as bi,ap as yn,aq as Dc,ar as Ri,as as Xn,at as ea,au as Ic,av as Nc,aw as ta,ax as Io,ay as Lu,az as Pu,aA as Du,aB as Uc,aC as Ti,aD as Iu,aE as Nu,aF as Uu,aG as Oc,aH as Ou,aI as Fc,aJ as Hc,aK as Pa,aL as Da,aM as Ia,aN as Na,aO as Ft,aP as as,aQ as os,aR as ss,aS as cs,aT as ls,aU as us,aV as fs,aW as ds,aX as ps,aY as hs,aZ as ms,a_ as gs,a$ as _s,b0 as vs,b1 as Es,b2 as Ss,b3 as Ts,b4 as xs,b5 as Ms,b6 as As,b7 as bs,b8 as Ua,b9 as Rs,ba as ys,bb as Fu,bc as Cs,bd as ws,be as Ls,bf as Ja,bg as eo,bh as to,bi as no,bj as io,bk as ro,bl as ao,bm as Hu,bn as Ps,bo as Bu,bp as qr,bq as Gu,br as Ds,bs as Is,bt as Ns,bu as oo,bv as so,bw as ku,bx as Bc,by as Vu,bz as hn,bA as fa,bB as Wu,bC as zu,bD as Gc,bE as No,bF as Us,bG as kc,bH as Os,bI as Vc,bJ as yr,bK as tr,bL as Wc,bM as ai,bN as Xu,bO as qu,bP as ju,bQ as Fs,bR as Ku,bS as Yu,bT as $u,bU as Zu,bV as Qu,bW as Ju,bX as ef,bY as tf,bZ as nf,b_ as rf,b$ as af,c0 as of,c1 as sf,c2 as cf,c3 as lf,c4 as uf,c5 as ff,c6 as df,c7 as Zi,c8 as ji,c9 as na,ca as Hs,cb as pf,cc as yi,cd as hf,ce as co,cf as zc,cg as mf,ch as Tr,ci as Xc,cj as Hn,ck as gf,cl as _f,cm as vf,cn as Ef,co as Sf,cp as qc,cq as jc,cr as Tf,cs as xf,ct as Mf,cu as Oa,cv as Af,cw as Kc,cx as bf,cy as Rf,cz as yf,cA as Cf,cB as wf,cC as Lf,cD as Fa,cE as Pf,cF as Df,cG as If,cH as Nf,cI as Yc,cJ as Uf,cK as Bs,cL as Gs,cM as ks,cN as Of,cO as Ff,cP as Hf,cQ as Bf,cR as Gf,cS as kf,cT as Vs,cU as Vf}from"./three.core-BcZj9lTS.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $c(){let e=null,t=!1,n=null,a=null;function c(l,f){n(l,f),a=e.requestAnimationFrame(c)}return{start:function(){t!==!0&&n!==null&&(a=e.requestAnimationFrame(c),t=!0)},stop:function(){e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(l){n=l},setContext:function(l){e=l}}}function Wf(e){const t=new WeakMap;function n(d,g){const E=d.array,A=d.usage,x=E.byteLength,y=e.createBuffer();e.bindBuffer(g,y),e.bufferData(g,E,A),d.onUploadCallback();let L;if(E instanceof Float32Array)L=e.FLOAT;else if(E instanceof Uint16Array)d.isFloat16BufferAttribute?L=e.HALF_FLOAT:L=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)L=e.SHORT;else if(E instanceof Uint32Array)L=e.UNSIGNED_INT;else if(E instanceof Int32Array)L=e.INT;else if(E instanceof Int8Array)L=e.BYTE;else if(E instanceof Uint8Array)L=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)L=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:y,type:L,bytesPerElement:E.BYTES_PER_ELEMENT,version:d.version,size:x}}function a(d,g,E){const A=g.array,x=g.updateRanges;if(e.bindBuffer(E,d),x.length===0)e.bufferSubData(E,0,A);else{x.sort((L,N)=>L.start-N.start);let y=0;for(let L=1;L<x.length;L++){const N=x[y],I=x[L];I.start<=N.start+N.count+1?N.count=Math.max(N.count,I.start+I.count-N.start):(++y,x[y]=I)}x.length=y+1;for(let L=0,N=x.length;L<N;L++){const I=x[L];e.bufferSubData(E,I.start*A.BYTES_PER_ELEMENT,A,I.start,I.count)}g.clearUpdateRanges()}g.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=t.get(d);g&&(e.deleteBuffer(g.buffer),t.delete(d))}function f(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const A=t.get(d);(!A||A.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const E=t.get(d);if(E===void 0)t.set(d,n(d,g));else if(E.version<d.version){if(E.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(E.buffer,d,g),E.version=d.version}}return{get:c,remove:l,update:f}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pd=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,Vd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,th=`uniform float scale;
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
}`,nh=`uniform vec3 diffuse;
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
}`,ih=`#include <common>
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
}`,rh=`uniform vec3 diffuse;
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
}`,ah=`#define LAMBERT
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
}`,oh=`#define LAMBERT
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
}`,sh=`#define MATCAP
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
}`,ch=`#define MATCAP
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
}`,lh=`#define NORMAL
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
}`,uh=`#define NORMAL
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
}`,fh=`#define PHONG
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
}`,dh=`#define PHONG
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
}`,ph=`#define STANDARD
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
}`,hh=`#define STANDARD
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
}`,mh=`#define TOON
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
}`,gh=`#define TOON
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
}`,_h=`uniform float size;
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
}`,vh=`uniform vec3 diffuse;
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
}`,Eh=`#include <common>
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
}`,Sh=`uniform vec3 color;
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
}`,Th=`uniform float rotation;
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
}`,xh=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:zf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:jf,alphatest_fragment:Kf,alphatest_pars_fragment:Yf,aomap_fragment:$f,aomap_pars_fragment:Zf,batching_pars_vertex:Qf,batching_vertex:Jf,begin_vertex:ed,beginnormal_vertex:td,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:rd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:sd,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:ud,color_pars_vertex:fd,color_vertex:dd,common:pd,cube_uv_reflection_fragment:hd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:_d,emissivemap_fragment:vd,emissivemap_pars_fragment:Ed,colorspace_fragment:Sd,colorspace_pars_fragment:Td,envmap_fragment:xd,envmap_common_pars_fragment:Md,envmap_pars_fragment:Ad,envmap_pars_vertex:bd,envmap_physical_pars_fragment:Od,envmap_vertex:Rd,fog_vertex:yd,fog_pars_vertex:Cd,fog_fragment:wd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Dd,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Nd,lights_pars_begin:Ud,lights_toon_fragment:Fd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Bd,lights_phong_pars_fragment:Gd,lights_physical_fragment:kd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Wd,lights_fragment_maps:zd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Yd,map_fragment:$d,map_pars_fragment:Zd,map_particle_fragment:Qd,map_particle_pars_fragment:Jd,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:sp,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:up,normal_vertex:fp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:vp,premultiplied_alpha_fragment:Ep,project_vertex:Sp,dithering_fragment:Tp,dithering_pars_fragment:xp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Rp,shadowmap_vertex:yp,shadowmask_pars_fragment:Cp,skinbase_vertex:wp,skinning_pars_vertex:Lp,skinning_vertex:Pp,skinnormal_vertex:Dp,specularmap_fragment:Ip,specularmap_pars_fragment:Np,tonemapping_fragment:Up,tonemapping_pars_fragment:Op,transmission_fragment:Fp,transmission_pars_fragment:Hp,uv_pars_fragment:Bp,uv_pars_vertex:Gp,uv_vertex:kp,worldpos_vertex:Vp,background_vert:Wp,background_frag:zp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:jp,cube_frag:Kp,depth_vert:Yp,depth_frag:$p,distanceRGBA_vert:Zp,distanceRGBA_frag:Qp,equirect_vert:Jp,equirect_frag:eh,linedashed_vert:th,linedashed_frag:nh,meshbasic_vert:ih,meshbasic_frag:rh,meshlambert_vert:ah,meshlambert_frag:oh,meshmatcap_vert:sh,meshmatcap_frag:ch,meshnormal_vert:lh,meshnormal_frag:uh,meshphong_vert:fh,meshphong_frag:dh,meshphysical_vert:ph,meshphysical_frag:hh,meshtoon_vert:mh,meshtoon_frag:gh,points_vert:_h,points_frag:vh,shadow_vert:Eh,shadow_frag:Sh,sprite_vert:Th,sprite_frag:xh},Te={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Nn={basic:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:hn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:hn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:hn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:hn([Te.points,Te.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:hn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:hn([Te.common,Te.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:hn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:hn([Te.sprite,Te.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:hn([Te.common,Te.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:hn([Te.lights,Te.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Nn.physical={uniforms:hn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Br={r:0,b:0,g:0},mi=new kc,Mh=new Un;function Ah(e,t,n,a,c,l,f){const d=new yt(0);let g=l===!0?0:1,E,A,x=null,y=0,L=null;function N(F){let P=F.isScene===!0?F.background:null;return P&&P.isTexture&&(P=(F.backgroundBlurriness>0?n:t).get(P)),P}function I(F){let P=!1;const ne=N(F);ne===null?m(d,g):ne&&ne.isColor&&(m(ne,1),P=!0);const z=e.xr.getEnvironmentBlendMode();z==="additive"?a.buffers.color.setClear(0,0,0,1,f):z==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(e.autoClear||P)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(F,P){const ne=N(P);ne&&(ne.isCubeTexture||ne.mapping===fa)?(A===void 0&&(A=new yn(new No(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Us(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(z,o,ie){this.matrixWorld.copyPosition(ie.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(A)),mi.copy(P.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,ne.isCubeTexture&&ne.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),A.material.uniforms.envMap.value=ne,A.material.uniforms.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Mh.makeRotationFromEuler(mi)),A.material.toneMapped=Vt.getTransfer(ne.colorSpace)!==Ft,(x!==ne||y!==ne.version||L!==e.toneMapping)&&(A.material.needsUpdate=!0,x=ne,y=ne.version,L=e.toneMapping),A.layers.enableAll(),F.unshift(A,A.geometry,A.material,0,0,null)):ne&&ne.isTexture&&(E===void 0&&(E=new yn(new Io(2,2),new Di({name:"BackgroundMaterial",uniforms:Us(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(E)),E.material.uniforms.t2D.value=ne,E.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,E.material.toneMapped=Vt.getTransfer(ne.colorSpace)!==Ft,ne.matrixAutoUpdate===!0&&ne.updateMatrix(),E.material.uniforms.uvTransform.value.copy(ne.matrix),(x!==ne||y!==ne.version||L!==e.toneMapping)&&(E.material.needsUpdate=!0,x=ne,y=ne.version,L=e.toneMapping),E.layers.enableAll(),F.unshift(E,E.geometry,E.material,0,0,null))}function m(F,P){F.getRGB(Br,Gc(e)),a.buffers.color.setClear(Br.r,Br.g,Br.b,P,f)}function k(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0)}return{getClearColor:function(){return d},setClearColor:function(F,P=1){d.set(F),g=P,m(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(F){g=F,m(d,g)},render:I,addToRenderList:S,dispose:k}}function bh(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},c=y(null);let l=c,f=!1;function d(M,W,de,Q,fe){let _e=!1;const ue=x(Q,de,W);l!==ue&&(l=ue,E(l.object)),_e=L(M,Q,de,fe),_e&&N(M,Q,de,fe),fe!==null&&t.update(fe,e.ELEMENT_ARRAY_BUFFER),(_e||f)&&(f=!1,P(M,W,de,Q),fe!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(fe).buffer))}function g(){return e.createVertexArray()}function E(M){return e.bindVertexArray(M)}function A(M){return e.deleteVertexArray(M)}function x(M,W,de){const Q=de.wireframe===!0;let fe=a[M.id];fe===void 0&&(fe={},a[M.id]=fe);let _e=fe[W.id];_e===void 0&&(_e={},fe[W.id]=_e);let ue=_e[Q];return ue===void 0&&(ue=y(g()),_e[Q]=ue),ue}function y(M){const W=[],de=[],Q=[];for(let fe=0;fe<n;fe++)W[fe]=0,de[fe]=0,Q[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:de,attributeDivisors:Q,object:M,attributes:{},index:null}}function L(M,W,de,Q){const fe=l.attributes,_e=W.attributes;let ue=0;const ge=de.getAttributes();for(const oe in ge)if(ge[oe].location>=0){const Ke=fe[oe];let it=_e[oe];if(it===void 0&&(oe==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),oe==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),Ke===void 0||Ke.attribute!==it||it&&Ke.data!==it.data)return!0;ue++}return l.attributesNum!==ue||l.index!==Q}function N(M,W,de,Q){const fe={},_e=W.attributes;let ue=0;const ge=de.getAttributes();for(const oe in ge)if(ge[oe].location>=0){let Ke=_e[oe];Ke===void 0&&(oe==="instanceMatrix"&&M.instanceMatrix&&(Ke=M.instanceMatrix),oe==="instanceColor"&&M.instanceColor&&(Ke=M.instanceColor));const it={};it.attribute=Ke,Ke&&Ke.data&&(it.data=Ke.data),fe[oe]=it,ue++}l.attributes=fe,l.attributesNum=ue,l.index=Q}function I(){const M=l.newAttributes;for(let W=0,de=M.length;W<de;W++)M[W]=0}function S(M){m(M,0)}function m(M,W){const de=l.newAttributes,Q=l.enabledAttributes,fe=l.attributeDivisors;de[M]=1,Q[M]===0&&(e.enableVertexAttribArray(M),Q[M]=1),fe[M]!==W&&(e.vertexAttribDivisor(M,W),fe[M]=W)}function k(){const M=l.newAttributes,W=l.enabledAttributes;for(let de=0,Q=W.length;de<Q;de++)W[de]!==M[de]&&(e.disableVertexAttribArray(de),W[de]=0)}function F(M,W,de,Q,fe,_e,ue){ue===!0?e.vertexAttribIPointer(M,W,de,fe,_e):e.vertexAttribPointer(M,W,de,Q,fe,_e)}function P(M,W,de,Q){I();const fe=Q.attributes,_e=de.getAttributes(),ue=W.defaultAttributeValues;for(const ge in _e){const oe=_e[ge];if(oe.location>=0){let Ue=fe[ge];if(Ue===void 0&&(ge==="instanceMatrix"&&M.instanceMatrix&&(Ue=M.instanceMatrix),ge==="instanceColor"&&M.instanceColor&&(Ue=M.instanceColor)),Ue!==void 0){const Ke=Ue.normalized,it=Ue.itemSize,xt=t.get(Ue);if(xt===void 0)continue;const Nt=xt.buffer,ce=xt.type,Ee=xt.bytesPerElement,Ne=ce===e.INT||ce===e.UNSIGNED_INT||Ue.gpuType===Uc;if(Ue.isInterleavedBufferAttribute){const Me=Ue.data,qe=Me.stride,Et=Ue.offset;if(Me.isInstancedInterleavedBuffer){for(let He=0;He<oe.locationSize;He++)m(oe.location+He,Me.meshPerAttribute);M.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<oe.locationSize;He++)S(oe.location+He);e.bindBuffer(e.ARRAY_BUFFER,Nt);for(let He=0;He<oe.locationSize;He++)F(oe.location+He,it/oe.locationSize,ce,Ke,qe*Ee,(Et+it/oe.locationSize*He)*Ee,Ne)}else{if(Ue.isInstancedBufferAttribute){for(let Me=0;Me<oe.locationSize;Me++)m(oe.location+Me,Ue.meshPerAttribute);M.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Me=0;Me<oe.locationSize;Me++)S(oe.location+Me);e.bindBuffer(e.ARRAY_BUFFER,Nt);for(let Me=0;Me<oe.locationSize;Me++)F(oe.location+Me,it/oe.locationSize,ce,Ke,it*Ee,it/oe.locationSize*Me*Ee,Ne)}}else if(ue!==void 0){const Ke=ue[ge];if(Ke!==void 0)switch(Ke.length){case 2:e.vertexAttrib2fv(oe.location,Ke);break;case 3:e.vertexAttrib3fv(oe.location,Ke);break;case 4:e.vertexAttrib4fv(oe.location,Ke);break;default:e.vertexAttrib1fv(oe.location,Ke)}}}}k()}function ne(){ie();for(const M in a){const W=a[M];for(const de in W){const Q=W[de];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete W[de]}delete a[M]}}function z(M){if(a[M.id]===void 0)return;const W=a[M.id];for(const de in W){const Q=W[de];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete W[de]}delete a[M.id]}function o(M){for(const W in a){const de=a[W];if(de[M.id]===void 0)continue;const Q=de[M.id];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete de[M.id]}}function ie(){b(),f=!0,l!==c&&(l=c,E(l.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:ie,resetDefaultState:b,dispose:ne,releaseStatesOfGeometry:z,releaseStatesOfProgram:o,initAttributes:I,enableAttribute:S,disableUnusedAttributes:k}}function Rh(e,t,n){let a;function c(E){a=E}function l(E,A){e.drawArrays(a,E,A),n.update(A,a,1)}function f(E,A,x){x!==0&&(e.drawArraysInstanced(a,E,A,x),n.update(A,a,x))}function d(E,A,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,E,0,A,0,x);let L=0;for(let N=0;N<x;N++)L+=A[N];n.update(L,a,1)}function g(E,A,x,y){if(x===0)return;const L=t.get("WEBGL_multi_draw");if(L===null)for(let N=0;N<E.length;N++)f(E[N],A[N],y[N]);else{L.multiDrawArraysInstancedWEBGL(a,E,0,A,0,y,0,x);let N=0;for(let I=0;I<x;I++)N+=A[I]*y[I];n.update(N,a,1)}}this.setMode=c,this.render=l,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function yh(e,t,n,a){let c;function l(){if(c!==void 0)return c;if(t.has("EXT_texture_filter_anisotropic")===!0){const o=t.get("EXT_texture_filter_anisotropic");c=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function f(o){return!(o!==jn&&a.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(o){const ie=o===ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(o!==Pi&&a.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&o!==Ti&&!ie)}function g(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=n.precision!==void 0?n.precision:"highp";const A=g(E);A!==E&&(console.warn("THREE.WebGLRenderer:",E,"not supported, using",A,"instead."),E=A);const x=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),L=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_TEXTURE_SIZE),S=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),k=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),P=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),ne=N>0,z=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:g,textureFormatReadable:f,textureTypeReadable:d,precision:E,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:L,maxVertexTextures:N,maxTextureSize:I,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:k,maxVaryings:F,maxFragmentUniforms:P,vertexTextures:ne,maxSamples:z}}function Ch(e){const t=this;let n=null,a=0,c=!1,l=!1;const f=new Pc,d=new bt,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const L=x.length!==0||y||a!==0||c;return c=y,a=x.length,L},this.beginShadows=function(){l=!0,A(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,y){n=A(x,y,0)},this.setState=function(x,y,L){const N=x.clippingPlanes,I=x.clipIntersection,S=x.clipShadows,m=e.get(x);if(!c||N===null||N.length===0||l&&!S)l?A(null):E();else{const k=l?0:a,F=k*4;let P=m.clippingState||null;g.value=P,P=A(N,y,F,L);for(let ne=0;ne!==F;++ne)P[ne]=n[ne];m.clippingState=P,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=k}};function E(){g.value!==n&&(g.value=n,g.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function A(x,y,L,N){const I=x!==null?x.length:0;let S=null;if(I!==0){if(S=g.value,N!==!0||S===null){const m=L+I*4,k=y.matrixWorldInverse;d.getNormalMatrix(k),(S===null||S.length<m)&&(S=new Float32Array(m));for(let F=0,P=L;F!==I;++F,P+=4)f.copy(x[F]).applyMatrix4(k,d),f.normal.toArray(S,P),S[P+3]=f.constant}g.value=S,g.needsUpdate=!0}return t.numPlanes=I,t.numIntersection=0,S}}function wh(e){let t=new WeakMap;function n(f,d){return d===oo?f.mapping=yr:d===so&&(f.mapping=tr),f}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===oo||d===so)if(t.has(f)){const g=t.get(f).texture;return n(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const E=new ku(g.height);return E.fromEquirectangularTexture(e,f),t.set(f,E),f.addEventListener("dispose",c),n(E.texture,f.mapping)}else return null}}return f}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function l(){t=new WeakMap}return{get:a,dispose:l}}const Ki=4,Ws=[.125,.215,.35,.446,.526,.582],Ei=20,Ha=new Wc,zs=new yt;let Ba=null,Ga=0,ka=0,Va=!1;const vi=(1+Math.sqrt(5))/2,Wi=1/vi,Xs=[new nt(-vi,Wi,0),new nt(vi,Wi,0),new nt(-Wi,0,vi),new nt(Wi,0,vi),new nt(0,vi,-Wi),new nt(0,vi,Wi),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],Lh=new nt;class qs{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,a=.1,c=100,l={}){const{size:f=256,position:d=Lh}=l;Ba=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(t,a,c,g,d),n>0&&this._blur(g,0,0,n),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ys(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ks(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Ga,ka),this._renderer.xr.enabled=Va,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===yr||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:ua,format:jn,colorSpace:_n,depthBuffer:!1},c=js(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=js(t,n,a);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ph(l)),this._blurMaterial=Dh(l,t,n)}return c}_compileMaterial(t){const n=new yn(this._lodPlanes[0],t);this._renderer.compile(n,Ha)}_sceneToCubeUV(t,n,a,c,l){const g=new $i(90,1,n,a),E=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],x=this._renderer,y=x.autoClear,L=x.toneMapping;x.getClearColor(zs),x.toneMapping=ci,x.autoClear=!1;const N=new ai({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),I=new yn(new No,N);let S=!1;const m=t.background;m?m.isColor&&(N.color.copy(m),t.background=null,S=!0):(N.color.copy(zs),S=!0);for(let k=0;k<6;k++){const F=k%3;F===0?(g.up.set(0,E[k],0),g.position.set(l.x,l.y,l.z),g.lookAt(l.x+A[k],l.y,l.z)):F===1?(g.up.set(0,0,E[k]),g.position.set(l.x,l.y,l.z),g.lookAt(l.x,l.y+A[k],l.z)):(g.up.set(0,E[k],0),g.position.set(l.x,l.y,l.z),g.lookAt(l.x,l.y,l.z+A[k]));const P=this._cubeSize;Gr(c,F*P,k>2?P:0,P,P),x.setRenderTarget(c),S&&x.render(I,g),x.render(t,g)}I.geometry.dispose(),I.material.dispose(),x.toneMapping=L,x.autoClear=y,t.background=m}_textureToCubeUV(t,n){const a=this._renderer,c=t.mapping===yr||t.mapping===tr;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ys()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ks());const l=c?this._cubemapMaterial:this._equirectMaterial,f=new yn(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=t;const g=this._cubeSize;Gr(n,0,0,3*g,2*g),a.setRenderTarget(n),a.render(f,Ha)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const c=this._lodPlanes.length;for(let l=1;l<c;l++){const f=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Xs[(c-l-1)%Xs.length];this._blur(t,l-1,l,f,d)}n.autoClear=a}_blur(t,n,a,c,l){const f=this._pingPongRenderTarget;this._halfBlur(t,f,n,a,c,"latitudinal",l),this._halfBlur(f,t,a,a,c,"longitudinal",l)}_halfBlur(t,n,a,c,l,f,d){const g=this._renderer,E=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,x=new yn(this._lodPlanes[c],E),y=E.uniforms,L=this._sizeLods[a]-1,N=isFinite(l)?Math.PI/(2*L):2*Math.PI/(2*Ei-1),I=l/N,S=isFinite(l)?1+Math.floor(A*I):Ei;S>Ei&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ei}`);const m=[];let k=0;for(let o=0;o<Ei;++o){const ie=o/I,b=Math.exp(-ie*ie/2);m.push(b),o===0?k+=b:o<S&&(k+=2*b)}for(let o=0;o<m.length;o++)m[o]=m[o]/k;y.envMap.value=t.texture,y.samples.value=S,y.weights.value=m,y.latitudinal.value=f==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:F}=this;y.dTheta.value=N,y.mipInt.value=F-a;const P=this._sizeLods[c],ne=3*P*(c>F-Ki?c-F+Ki:0),z=4*(this._cubeSize-P);Gr(n,ne,z,3*P,2*P),g.setRenderTarget(n),g.render(x,Ha)}}function Ph(e){const t=[],n=[],a=[];let c=e;const l=e-Ki+1+Ws.length;for(let f=0;f<l;f++){const d=Math.pow(2,c);n.push(d);let g=1/d;f>e-Ki?g=Ws[f-e+Ki-1]:f===0&&(g=0),a.push(g);const E=1/(d-2),A=-E,x=1+E,y=[A,A,x,A,x,x,A,A,x,x,A,x],L=6,N=6,I=3,S=2,m=1,k=new Float32Array(I*N*L),F=new Float32Array(S*N*L),P=new Float32Array(m*N*L);for(let z=0;z<L;z++){const o=z%3*2/3-1,ie=z>2?0:-1,b=[o,ie,0,o+2/3,ie,0,o+2/3,ie+1,0,o,ie,0,o+2/3,ie+1,0,o,ie+1,0];k.set(b,I*N*z),F.set(y,S*N*z);const M=[z,z,z,z,z,z];P.set(M,m*N*z)}const ne=new Do;ne.setAttribute("position",new bi(k,I)),ne.setAttribute("uv",new bi(F,S)),ne.setAttribute("faceIndex",new bi(P,m)),t.push(ne),c>Ki&&c--}return{lodPlanes:t,sizeLods:n,sigmas:a}}function js(e,t,n){const a=new Ji(e,t,n);return a.texture.mapping=fa,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Gr(e,t,n,a,c){e.viewport.set(t,n,a,c),e.scissor.set(t,n,a,c)}function Dh(e,t,n){const a=new Float32Array(Ei),c=new nt(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ks(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ys(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function Ih(e){let t=new WeakMap,n=null;function a(d){if(d&&d.isTexture){const g=d.mapping,E=g===oo||g===so,A=g===yr||g===tr;if(E||A){let x=t.get(d);const y=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return n===null&&(n=new qs(e)),x=E?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{const L=d.image;return E&&L&&L.height>0||A&&L&&c(L)?(n===null&&(n=new qs(e)),x=E?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",l),x.texture):null}}}return d}function c(d){let g=0;const E=6;for(let A=0;A<E;A++)d[A]!==void 0&&g++;return g===E}function l(d){const g=d.target;g.removeEventListener("dispose",l);const E=t.get(g);E!==void 0&&(t.delete(g),E.dispose())}function f(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:f}}function Nh(e){const t={};function n(a){if(t[a]!==void 0)return t[a];let c;switch(a){case"WEBGL_depth_texture":c=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=e.getExtension(a)}return t[a]=c,c}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const c=n(a);return c===null&&zr("THREE.WebGLRenderer: "+a+" extension not supported."),c}}}function Uh(e,t,n,a){const c={},l=new WeakMap;function f(x){const y=x.target;y.index!==null&&t.remove(y.index);for(const N in y.attributes)t.remove(y.attributes[N]);y.removeEventListener("dispose",f),delete c[y.id];const L=l.get(y);L&&(t.remove(L),l.delete(y)),a.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function d(x,y){return c[y.id]===!0||(y.addEventListener("dispose",f),c[y.id]=!0,n.memory.geometries++),y}function g(x){const y=x.attributes;for(const L in y)t.update(y[L],e.ARRAY_BUFFER)}function E(x){const y=[],L=x.index,N=x.attributes.position;let I=0;if(L!==null){const k=L.array;I=L.version;for(let F=0,P=k.length;F<P;F+=3){const ne=k[F+0],z=k[F+1],o=k[F+2];y.push(ne,z,z,o,o,ne)}}else if(N!==void 0){const k=N.array;I=N.version;for(let F=0,P=k.length/3-1;F<P;F+=3){const ne=F+0,z=F+1,o=F+2;y.push(ne,z,z,o,o,ne)}}else return;const S=new(ju(y)?Xu:qu)(y,1);S.version=I;const m=l.get(x);m&&t.remove(m),l.set(x,S)}function A(x){const y=l.get(x);if(y){const L=x.index;L!==null&&y.version<L.version&&E(x)}else E(x);return l.get(x)}return{get:d,update:g,getWireframeAttribute:A}}function Oh(e,t,n){let a;function c(y){a=y}let l,f;function d(y){l=y.type,f=y.bytesPerElement}function g(y,L){e.drawElements(a,L,l,y*f),n.update(L,a,1)}function E(y,L,N){N!==0&&(e.drawElementsInstanced(a,L,l,y*f,N),n.update(L,a,N))}function A(y,L,N){if(N===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,L,0,l,y,0,N);let S=0;for(let m=0;m<N;m++)S+=L[m];n.update(S,a,1)}function x(y,L,N,I){if(N===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<y.length;m++)E(y[m]/f,L[m],I[m]);else{S.multiDrawElementsInstancedWEBGL(a,L,0,l,y,0,I,0,N);let m=0;for(let k=0;k<N;k++)m+=L[k]*I[k];n.update(m,a,1)}}this.setMode=c,this.setIndex=d,this.render=g,this.renderInstances=E,this.renderMultiDraw=A,this.renderMultiDrawInstances=x}function Fh(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(l,f,d){switch(n.calls++,f){case e.TRIANGLES:n.triangles+=d*(l/3);break;case e.LINES:n.lines+=d*(l/2);break;case e.LINE_STRIP:n.lines+=d*(l-1);break;case e.LINE_LOOP:n.lines+=d*l;break;case e.POINTS:n.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function c(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:c,update:a}}function Hh(e,t,n){const a=new WeakMap,c=new mn;function l(f,d,g){const E=f.morphTargetInfluences,A=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=A!==void 0?A.length:0;let y=a.get(d);if(y===void 0||y.count!==x){let b=function(){o.dispose(),a.delete(d),d.removeEventListener("dispose",b)};y!==void 0&&y.texture.dispose();const L=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,I=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],m=d.morphAttributes.normal||[],k=d.morphAttributes.color||[];let F=0;L===!0&&(F=1),N===!0&&(F=2),I===!0&&(F=3);let P=d.attributes.position.count*F,ne=1;P>t.maxTextureSize&&(ne=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const z=new Float32Array(P*ne*4*x),o=new Bc(z,P,ne,x);o.type=Ti,o.needsUpdate=!0;const ie=F*4;for(let M=0;M<x;M++){const W=S[M],de=m[M],Q=k[M],fe=P*ne*4*M;for(let _e=0;_e<W.count;_e++){const ue=_e*ie;L===!0&&(c.fromBufferAttribute(W,_e),z[fe+ue+0]=c.x,z[fe+ue+1]=c.y,z[fe+ue+2]=c.z,z[fe+ue+3]=0),N===!0&&(c.fromBufferAttribute(de,_e),z[fe+ue+4]=c.x,z[fe+ue+5]=c.y,z[fe+ue+6]=c.z,z[fe+ue+7]=0),I===!0&&(c.fromBufferAttribute(Q,_e),z[fe+ue+8]=c.x,z[fe+ue+9]=c.y,z[fe+ue+10]=c.z,z[fe+ue+11]=Q.itemSize===4?c.w:1)}}y={count:x,texture:o,size:new It(P,ne)},a.set(d,y),d.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)g.getUniforms().setValue(e,"morphTexture",f.morphTexture,n);else{let L=0;for(let I=0;I<E.length;I++)L+=E[I];const N=d.morphTargetsRelative?1:1-L;g.getUniforms().setValue(e,"morphTargetBaseInfluence",N),g.getUniforms().setValue(e,"morphTargetInfluences",E)}g.getUniforms().setValue(e,"morphTargetsTexture",y.texture,n),g.getUniforms().setValue(e,"morphTargetsTextureSize",y.size)}return{update:l}}function Bh(e,t,n,a){let c=new WeakMap;function l(g){const E=a.render.frame,A=g.geometry,x=t.get(g,A);if(c.get(x)!==E&&(t.update(x),c.set(x,E)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),c.get(g)!==E&&(n.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&n.update(g.instanceColor,e.ARRAY_BUFFER),c.set(g,E))),g.isSkinnedMesh){const y=g.skeleton;c.get(y)!==E&&(y.update(),c.set(y,E))}return x}function f(){c=new WeakMap}function d(g){const E=g.target;E.removeEventListener("dispose",d),n.remove(E.instanceMatrix),E.instanceColor!==null&&n.remove(E.instanceColor)}return{update:l,dispose:f}}const Zc=new ta,$s=new Rc(1,1),Qc=new Bc,Jc=new af,el=new rf,Zs=[],Qs=[],Js=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function or(e,t,n){const a=e[0];if(a<=0||a>0)return e;const c=t*n;let l=Zs[c];if(l===void 0&&(l=new Float32Array(c),Zs[c]=l),t!==0){a.toArray(l,0);for(let f=1,d=0;f!==t;++f)d+=n,e[f].toArray(l,d)}return l}function Zt(e,t){if(e.length!==t.length)return!1;for(let n=0,a=e.length;n<a;n++)if(e[n]!==t[n])return!1;return!0}function Qt(e,t){for(let n=0,a=t.length;n<a;n++)e[n]=t[n]}function da(e,t){let n=Qs[t];n===void 0&&(n=new Int32Array(t),Qs[t]=n);for(let a=0;a!==t;++a)n[a]=e.allocateTextureUnit();return n}function Gh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function kh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zt(n,t))return;e.uniform2fv(this.addr,t),Qt(n,t)}}function Vh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Zt(n,t))return;e.uniform3fv(this.addr,t),Qt(n,t)}}function Wh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zt(n,t))return;e.uniform4fv(this.addr,t),Qt(n,t)}}function zh(e,t){const n=this.cache,a=t.elements;if(a===void 0){if(Zt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qt(n,t)}else{if(Zt(n,a))return;tc.set(a),e.uniformMatrix2fv(this.addr,!1,tc),Qt(n,a)}}function Xh(e,t){const n=this.cache,a=t.elements;if(a===void 0){if(Zt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qt(n,t)}else{if(Zt(n,a))return;ec.set(a),e.uniformMatrix3fv(this.addr,!1,ec),Qt(n,a)}}function qh(e,t){const n=this.cache,a=t.elements;if(a===void 0){if(Zt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qt(n,t)}else{if(Zt(n,a))return;Js.set(a),e.uniformMatrix4fv(this.addr,!1,Js),Qt(n,a)}}function jh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Kh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zt(n,t))return;e.uniform2iv(this.addr,t),Qt(n,t)}}function Yh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zt(n,t))return;e.uniform3iv(this.addr,t),Qt(n,t)}}function $h(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zt(n,t))return;e.uniform4iv(this.addr,t),Qt(n,t)}}function Zh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zt(n,t))return;e.uniform2uiv(this.addr,t),Qt(n,t)}}function Jh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zt(n,t))return;e.uniform3uiv(this.addr,t),Qt(n,t)}}function em(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zt(n,t))return;e.uniform4uiv(this.addr,t),Qt(n,t)}}function tm(e,t,n){const a=this.cache,c=n.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c);let l;this.type===e.SAMPLER_2D_SHADOW?($s.compareFunction=Lc,l=$s):l=Zc,n.setTexture2D(t||l,c)}function nm(e,t,n){const a=this.cache,c=n.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),n.setTexture3D(t||Jc,c)}function im(e,t,n){const a=this.cache,c=n.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),n.setTextureCube(t||el,c)}function rm(e,t,n){const a=this.cache,c=n.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),n.setTexture2DArray(t||Qc,c)}function am(e){switch(e){case 5126:return Gh;case 35664:return kh;case 35665:return Vh;case 35666:return Wh;case 35674:return zh;case 35675:return Xh;case 35676:return qh;case 5124:case 35670:return jh;case 35667:case 35671:return Kh;case 35668:case 35672:return Yh;case 35669:case 35673:return $h;case 5125:return Zh;case 36294:return Qh;case 36295:return Jh;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return rm}}function om(e,t){e.uniform1fv(this.addr,t)}function sm(e,t){const n=or(t,this.size,2);e.uniform2fv(this.addr,n)}function cm(e,t){const n=or(t,this.size,3);e.uniform3fv(this.addr,n)}function lm(e,t){const n=or(t,this.size,4);e.uniform4fv(this.addr,n)}function um(e,t){const n=or(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fm(e,t){const n=or(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dm(e,t){const n=or(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pm(e,t){e.uniform1iv(this.addr,t)}function hm(e,t){e.uniform2iv(this.addr,t)}function mm(e,t){e.uniform3iv(this.addr,t)}function gm(e,t){e.uniform4iv(this.addr,t)}function _m(e,t){e.uniform1uiv(this.addr,t)}function vm(e,t){e.uniform2uiv(this.addr,t)}function Em(e,t){e.uniform3uiv(this.addr,t)}function Sm(e,t){e.uniform4uiv(this.addr,t)}function Tm(e,t,n){const a=this.cache,c=t.length,l=da(n,c);Zt(a,l)||(e.uniform1iv(this.addr,l),Qt(a,l));for(let f=0;f!==c;++f)n.setTexture2D(t[f]||Zc,l[f])}function xm(e,t,n){const a=this.cache,c=t.length,l=da(n,c);Zt(a,l)||(e.uniform1iv(this.addr,l),Qt(a,l));for(let f=0;f!==c;++f)n.setTexture3D(t[f]||Jc,l[f])}function Mm(e,t,n){const a=this.cache,c=t.length,l=da(n,c);Zt(a,l)||(e.uniform1iv(this.addr,l),Qt(a,l));for(let f=0;f!==c;++f)n.setTextureCube(t[f]||el,l[f])}function Am(e,t,n){const a=this.cache,c=t.length,l=da(n,c);Zt(a,l)||(e.uniform1iv(this.addr,l),Qt(a,l));for(let f=0;f!==c;++f)n.setTexture2DArray(t[f]||Qc,l[f])}function bm(e){switch(e){case 5126:return om;case 35664:return sm;case 35665:return cm;case 35666:return lm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return hm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return Em;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Am}}class Rm{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=am(n.type)}}class ym{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=bm(n.type)}}class Cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const c=this.seq;for(let l=0,f=c.length;l!==f;++l){const d=c[l];d.setValue(t,n[d.id],a)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function nc(e,t){e.seq.push(t),e.map[t.id]=t}function wm(e,t,n){const a=e.name,c=a.length;for(Wa.lastIndex=0;;){const l=Wa.exec(a),f=Wa.lastIndex;let d=l[1];const g=l[2]==="]",E=l[3];if(g&&(d=d|0),E===void 0||E==="["&&f+2===c){nc(n,E===void 0?new Rm(d,e,t):new ym(d,e,t));break}else{let x=n.map[d];x===void 0&&(x=new Cm(d),nc(n,x)),n=x}}}class jr{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const l=t.getActiveUniform(n,c),f=t.getUniformLocation(n,l.name);wm(l,f,this)}}setValue(t,n,a,c){const l=this.map[n];l!==void 0&&l.setValue(t,a,c)}setOptional(t,n,a){const c=n[a];c!==void 0&&this.setValue(t,a,c)}static upload(t,n,a,c){for(let l=0,f=n.length;l!==f;++l){const d=n[l],g=a[d.id];g.needsUpdate!==!1&&d.setValue(t,g.value,c)}}static seqWithValue(t,n){const a=[];for(let c=0,l=t.length;c!==l;++c){const f=t[c];f.id in n&&a.push(f)}return a}}function ic(e,t,n){const a=e.createShader(t);return e.shaderSource(a,n),e.compileShader(a),a}const Lm=37297;let Pm=0;function Dm(e,t){const n=e.split(`
`),a=[],c=Math.max(t-6,0),l=Math.min(t+6,n.length);for(let f=c;f<l;f++){const d=f+1;a.push(`${d===t?">":" "} ${d}: ${n[f]}`)}return a.join(`
`)}const rc=new bt;function Im(e){Vt._getMatrix(rc,Vt.workingColorSpace,e);const t=`mat3( ${rc.elements.map(n=>n.toFixed(4))} )`;switch(Vt.getTransfer(e)){case Vc:return[t,"LinearTransferOETF"];case Ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ac(e,t,n){const a=e.getShaderParameter(t,e.COMPILE_STATUS),c=e.getShaderInfoLog(t).trim();if(a&&c==="")return"";const l=/ERROR: 0:(\d+)/.exec(c);if(l){const f=parseInt(l[1]);return n.toUpperCase()+`

`+c+`

`+Dm(e.getShaderSource(t),f)}else return c}function Nm(e,t){const n=Im(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Um(e,t){let n;switch(t){case nf:n="Linear";break;case tf:n="Reinhard";break;case ef:n="Cineon";break;case Ju:n="ACESFilmic";break;case Qu:n="AgX";break;case Zu:n="Neutral";break;case $u:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const kr=new nt;function Om(){Vt.getLuminanceCoefficients(kr);const e=kr.x.toFixed(4),t=kr.y.toFixed(4),n=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Hm(e){const t=[];for(const n in e){const a=e[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function Bm(e,t){const n={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let c=0;c<a;c++){const l=e.getActiveAttrib(t,c),f=l.name;let d=1;l.type===e.FLOAT_MAT2&&(d=2),l.type===e.FLOAT_MAT3&&(d=3),l.type===e.FLOAT_MAT4&&(d=4),n[f]={type:l.type,location:e.getAttribLocation(t,f),locationSize:d}}return n}function Sr(e){return e!==""}function oc(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(e){return e.replace(Gm,Vm)}const km=new Map;function Vm(e,t){let n=at[t];if(n===void 0){const a=km.get(t);if(a!==void 0)n=at[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return lo(n)}const Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(e){return e.replace(Wm,zm)}function zm(e,t,n,a){let c="";for(let l=parseInt(t);l<parseInt(n);l++)c+=a.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return c}function lc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xm(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function qm(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case yr:case tr:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jm(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function Km(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case lf:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case sf:t="ENVMAP_BLENDING_ADD";break}return t}function Ym(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:a,maxMip:n}}function $m(e,t,n,a){const c=e.getContext(),l=n.defines;let f=n.vertexShader,d=n.fragmentShader;const g=Xm(n),E=qm(n),A=jm(n),x=Km(n),y=Ym(n),L=Fm(n),N=Hm(l),I=c.createProgram();let S,m,k=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,N].filter(Sr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,N].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(S=[lc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,N,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+A:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+g:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[lc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,N,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+E:"",n.envMap?"#define "+A:"",n.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+g:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ci?"#define TONE_MAPPING":"",n.toneMapping!==ci?at.tonemapping_pars_fragment:"",n.toneMapping!==ci?Um("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Nm("linearToOutputTexel",n.outputColorSpace),Om(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Sr).join(`
`)),f=lo(f),f=oc(f,n),f=sc(f,n),d=lo(d),d=oc(d,n),d=sc(d,n),f=cc(f),d=cc(d),n.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,S=[L,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===Fs?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const F=k+S+f,P=k+m+d,ne=ic(c,c.VERTEX_SHADER,F),z=ic(c,c.FRAGMENT_SHADER,P);c.attachShader(I,ne),c.attachShader(I,z),n.index0AttributeName!==void 0?c.bindAttribLocation(I,0,n.index0AttributeName):n.morphTargets===!0&&c.bindAttribLocation(I,0,"position"),c.linkProgram(I);function o(W){if(e.debug.checkShaderErrors){const de=c.getProgramInfoLog(I).trim(),Q=c.getShaderInfoLog(ne).trim(),fe=c.getShaderInfoLog(z).trim();let _e=!0,ue=!0;if(c.getProgramParameter(I,c.LINK_STATUS)===!1)if(_e=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,I,ne,z);else{const ge=ac(c,ne,"vertex"),oe=ac(c,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(I,c.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+de+`
`+ge+`
`+oe)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(Q===""||fe==="")&&(ue=!1);ue&&(W.diagnostics={runnable:_e,programLog:de,vertexShader:{log:Q,prefix:S},fragmentShader:{log:fe,prefix:m}})}c.deleteShader(ne),c.deleteShader(z),ie=new jr(c,I),b=Bm(c,I)}let ie;this.getUniforms=function(){return ie===void 0&&o(this),ie};let b;this.getAttributes=function(){return b===void 0&&o(this),b};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=c.getProgramParameter(I,Lm)),M},this.destroy=function(){a.releaseStatesOfProgram(this),c.deleteProgram(I),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pm++,this.cacheKey=t,this.usedTimes=1,this.program=I,this.vertexShader=ne,this.fragmentShader=z,this}let Zm=0;class Qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,c=this._getShaderStage(n),l=this._getShaderStage(a),f=this._getShaderCacheForMaterial(t);return f.has(c)===!1&&(f.add(c),c.usedTimes++),f.has(l)===!1&&(f.add(l),l.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new Jm(t),n.set(t,a)),a}}class Jm{constructor(t){this.id=Zm++,this.code=t,this.usedTimes=0}}function eg(e,t,n,a,c,l,f){const d=new Ku,g=new Qm,E=new Set,A=[],x=c.logarithmicDepthBuffer,y=c.vertexTextures;let L=c.precision;const N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function I(b){return E.add(b),b===0?"uv":`uv${b}`}function S(b,M,W,de,Q){const fe=de.fog,_e=Q.geometry,ue=b.isMeshStandardMaterial?de.environment:null,ge=(b.isMeshStandardMaterial?n:t).get(b.envMap||ue),oe=ge&&ge.mapping===fa?ge.image.height:null,Ue=N[b.type];b.precision!==null&&(L=c.getMaxPrecision(b.precision),L!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",L,"instead."));const Ke=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,it=Ke!==void 0?Ke.length:0;let xt=0;_e.morphAttributes.position!==void 0&&(xt=1),_e.morphAttributes.normal!==void 0&&(xt=2),_e.morphAttributes.color!==void 0&&(xt=3);let Nt,ce,Ee,Ne;if(Ue){const Rt=Nn[Ue];Nt=Rt.vertexShader,ce=Rt.fragmentShader}else Nt=b.vertexShader,ce=b.fragmentShader,g.update(b),Ee=g.getVertexShaderID(b),Ne=g.getFragmentShaderID(b);const Me=e.getRenderTarget(),qe=e.state.buffers.depth.getReversed(),Et=Q.isInstancedMesh===!0,He=Q.isBatchedMesh===!0,Bt=!!b.map,Ct=!!b.matcap,ot=!!ge,U=!!b.aoMap,ln=!!b.lightMap,ut=!!b.bumpMap,st=!!b.normalMap,Ie=!!b.displacementMap,Dt=!!b.emissiveMap,Ge=!!b.metalnessMap,C=!!b.roughnessMap,v=b.anisotropy>0,q=b.clearcoat>0,se=b.dispersion>0,j=b.iridescence>0,te=b.sheen>0,Fe=b.transmission>0,Ae=v&&!!b.anisotropyMap,je=q&&!!b.clearcoatMap,Ye=q&&!!b.clearcoatNormalMap,he=q&&!!b.clearcoatRoughnessMap,Le=j&&!!b.iridescenceMap,Be=j&&!!b.iridescenceThicknessMap,ze=te&&!!b.sheenColorMap,we=te&&!!b.sheenRoughnessMap,gt=!!b.specularMap,et=!!b.specularColorMap,wt=!!b.specularIntensityMap,B=Fe&&!!b.transmissionMap,be=Fe&&!!b.thicknessMap,ee=!!b.gradientMap,le=!!b.alphaMap,Re=b.alphaTest>0,xe=!!b.alphaHash,We=!!b.extensions;let ft=ci;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ft=e.toneMapping);const Wt={shaderID:Ue,shaderType:b.type,shaderName:b.name,vertexShader:Nt,fragmentShader:ce,defines:b.defines,customVertexShaderID:Ee,customFragmentShaderID:Ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:L,batching:He,batchingColor:He&&Q._colorsTexture!==null,instancing:Et,instancingColor:Et&&Q.instanceColor!==null,instancingMorph:Et&&Q.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:_n,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:Ct,envMap:ot,envMapMode:ot&&ge.mapping,envMapCubeUVHeight:oe,aoMap:U,lightMap:ln,bumpMap:ut,normalMap:st,displacementMap:y&&Ie,emissiveMap:Dt,normalMapObjectSpace:st&&b.normalMapType===zu,normalMapTangentSpace:st&&b.normalMapType===Wu,metalnessMap:Ge,roughnessMap:C,anisotropy:v,anisotropyMap:Ae,clearcoat:q,clearcoatMap:je,clearcoatNormalMap:Ye,clearcoatRoughnessMap:he,dispersion:se,iridescence:j,iridescenceMap:Le,iridescenceThicknessMap:Be,sheen:te,sheenColorMap:ze,sheenRoughnessMap:we,specularMap:gt,specularColorMap:et,specularIntensityMap:wt,transmission:Fe,transmissionMap:B,thicknessMap:be,gradientMap:ee,opaque:b.transparent===!1&&b.blending===qr&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Re,alphaHash:xe,combine:b.combine,mapUv:Bt&&I(b.map.channel),aoMapUv:U&&I(b.aoMap.channel),lightMapUv:ln&&I(b.lightMap.channel),bumpMapUv:ut&&I(b.bumpMap.channel),normalMapUv:st&&I(b.normalMap.channel),displacementMapUv:Ie&&I(b.displacementMap.channel),emissiveMapUv:Dt&&I(b.emissiveMap.channel),metalnessMapUv:Ge&&I(b.metalnessMap.channel),roughnessMapUv:C&&I(b.roughnessMap.channel),anisotropyMapUv:Ae&&I(b.anisotropyMap.channel),clearcoatMapUv:je&&I(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&I(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&I(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&I(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&I(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&I(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&I(b.sheenRoughnessMap.channel),specularMapUv:gt&&I(b.specularMap.channel),specularColorMapUv:et&&I(b.specularColorMap.channel),specularIntensityMapUv:wt&&I(b.specularIntensityMap.channel),transmissionMapUv:B&&I(b.transmissionMap.channel),thicknessMapUv:be&&I(b.thicknessMap.channel),alphaMapUv:le&&I(b.alphaMap.channel),vertexTangents:!!_e.attributes.tangent&&(st||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!_e.attributes.uv&&(Bt||le),fog:!!fe,useFog:b.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:qe,skinning:Q.isSkinnedMesh===!0,morphTargets:_e.morphAttributes.position!==void 0,morphNormals:_e.morphAttributes.normal!==void 0,morphColors:_e.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&W.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&Vt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rn,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||He)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Wt.vertexUv1s=E.has(1),Wt.vertexUv2s=E.has(2),Wt.vertexUv3s=E.has(3),E.clear(),Wt}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const W in b.defines)M.push(W),M.push(b.defines[W]);return b.isRawShaderMaterial===!1&&(k(M,b),F(M,b),M.push(e.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function k(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function F(b,M){d.disableAll(),M.supportsVertexTextures&&d.enable(0),M.instancing&&d.enable(1),M.instancingColor&&d.enable(2),M.instancingMorph&&d.enable(3),M.matcap&&d.enable(4),M.envMap&&d.enable(5),M.normalMapObjectSpace&&d.enable(6),M.normalMapTangentSpace&&d.enable(7),M.clearcoat&&d.enable(8),M.iridescence&&d.enable(9),M.alphaTest&&d.enable(10),M.vertexColors&&d.enable(11),M.vertexAlphas&&d.enable(12),M.vertexUv1s&&d.enable(13),M.vertexUv2s&&d.enable(14),M.vertexUv3s&&d.enable(15),M.vertexTangents&&d.enable(16),M.anisotropy&&d.enable(17),M.alphaHash&&d.enable(18),M.batching&&d.enable(19),M.dispersion&&d.enable(20),M.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),M.fog&&d.enable(0),M.useFog&&d.enable(1),M.flatShading&&d.enable(2),M.logarithmicDepthBuffer&&d.enable(3),M.reverseDepthBuffer&&d.enable(4),M.skinning&&d.enable(5),M.morphTargets&&d.enable(6),M.morphNormals&&d.enable(7),M.morphColors&&d.enable(8),M.premultipliedAlpha&&d.enable(9),M.shadowMapEnabled&&d.enable(10),M.doubleSided&&d.enable(11),M.flipSided&&d.enable(12),M.useDepthPacking&&d.enable(13),M.dithering&&d.enable(14),M.transmission&&d.enable(15),M.sheen&&d.enable(16),M.opaque&&d.enable(17),M.pointsUvs&&d.enable(18),M.decodeVideoTexture&&d.enable(19),M.decodeVideoTextureEmissive&&d.enable(20),M.alphaToCoverage&&d.enable(21),b.push(d.mask)}function P(b){const M=N[b.type];let W;if(M){const de=Nn[M];W=Vu.clone(de.uniforms)}else W=b.uniforms;return W}function ne(b,M){let W;for(let de=0,Q=A.length;de<Q;de++){const fe=A[de];if(fe.cacheKey===M){W=fe,++W.usedTimes;break}}return W===void 0&&(W=new $m(e,M,b,l),A.push(W)),W}function z(b){if(--b.usedTimes===0){const M=A.indexOf(b);A[M]=A[A.length-1],A.pop(),b.destroy()}}function o(b){g.remove(b)}function ie(){g.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:P,acquireProgram:ne,releaseProgram:z,releaseShaderCache:o,programs:A,dispose:ie}}function tg(){let e=new WeakMap;function t(f){return e.has(f)}function n(f){let d=e.get(f);return d===void 0&&(d={},e.set(f,d)),d}function a(f){e.delete(f)}function c(f,d,g){e.get(f)[d]=g}function l(){e=new WeakMap}return{has:t,get:n,remove:a,update:c,dispose:l}}function ng(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function uc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function fc(){const e=[];let t=0;const n=[],a=[],c=[];function l(){t=0,n.length=0,a.length=0,c.length=0}function f(x,y,L,N,I,S){let m=e[t];return m===void 0?(m={id:x.id,object:x,geometry:y,material:L,groupOrder:N,renderOrder:x.renderOrder,z:I,group:S},e[t]=m):(m.id=x.id,m.object=x,m.geometry=y,m.material=L,m.groupOrder=N,m.renderOrder=x.renderOrder,m.z=I,m.group=S),t++,m}function d(x,y,L,N,I,S){const m=f(x,y,L,N,I,S);L.transmission>0?a.push(m):L.transparent===!0?c.push(m):n.push(m)}function g(x,y,L,N,I,S){const m=f(x,y,L,N,I,S);L.transmission>0?a.unshift(m):L.transparent===!0?c.unshift(m):n.unshift(m)}function E(x,y){n.length>1&&n.sort(x||ng),a.length>1&&a.sort(y||uc),c.length>1&&c.sort(y||uc)}function A(){for(let x=t,y=e.length;x<y;x++){const L=e[x];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:n,transmissive:a,transparent:c,init:l,push:d,unshift:g,finish:A,sort:E}}function ig(){let e=new WeakMap;function t(a,c){const l=e.get(a);let f;return l===void 0?(f=new fc,e.set(a,[f])):c>=l.length?(f=new fc,l.push(f)):f=l[c],f}function n(){e=new WeakMap}return{get:t,dispose:n}}function rg(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new nt,color:new yt};break;case"SpotLight":n={position:new nt,direction:new nt,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new nt,color:new yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new nt,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":n={color:new yt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return e[t.id]=n,n}}}function ag(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let og=0;function sg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function cg(e){const t=new rg,n=ag(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)a.probe.push(new nt);const c=new nt,l=new Un,f=new Un;function d(E){let A=0,x=0,y=0;for(let b=0;b<9;b++)a.probe[b].set(0,0,0);let L=0,N=0,I=0,S=0,m=0,k=0,F=0,P=0,ne=0,z=0,o=0;E.sort(sg);for(let b=0,M=E.length;b<M;b++){const W=E[b],de=W.color,Q=W.intensity,fe=W.distance,_e=W.shadow&&W.shadow.map?W.shadow.map.texture:null;if(W.isAmbientLight)A+=de.r*Q,x+=de.g*Q,y+=de.b*Q;else if(W.isLightProbe){for(let ue=0;ue<9;ue++)a.probe[ue].addScaledVector(W.sh.coefficients[ue],Q);o++}else if(W.isDirectionalLight){const ue=t.get(W);if(ue.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const ge=W.shadow,oe=n.get(W);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,a.directionalShadow[L]=oe,a.directionalShadowMap[L]=_e,a.directionalShadowMatrix[L]=W.shadow.matrix,k++}a.directional[L]=ue,L++}else if(W.isSpotLight){const ue=t.get(W);ue.position.setFromMatrixPosition(W.matrixWorld),ue.color.copy(de).multiplyScalar(Q),ue.distance=fe,ue.coneCos=Math.cos(W.angle),ue.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ue.decay=W.decay,a.spot[I]=ue;const ge=W.shadow;if(W.map&&(a.spotLightMap[ne]=W.map,ne++,ge.updateMatrices(W),W.castShadow&&z++),a.spotLightMatrix[I]=ge.matrix,W.castShadow){const oe=n.get(W);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,a.spotShadow[I]=oe,a.spotShadowMap[I]=_e,P++}I++}else if(W.isRectAreaLight){const ue=t.get(W);ue.color.copy(de).multiplyScalar(Q),ue.halfWidth.set(W.width*.5,0,0),ue.halfHeight.set(0,W.height*.5,0),a.rectArea[S]=ue,S++}else if(W.isPointLight){const ue=t.get(W);if(ue.color.copy(W.color).multiplyScalar(W.intensity),ue.distance=W.distance,ue.decay=W.decay,W.castShadow){const ge=W.shadow,oe=n.get(W);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,oe.shadowCameraNear=ge.camera.near,oe.shadowCameraFar=ge.camera.far,a.pointShadow[N]=oe,a.pointShadowMap[N]=_e,a.pointShadowMatrix[N]=W.shadow.matrix,F++}a.point[N]=ue,N++}else if(W.isHemisphereLight){const ue=t.get(W);ue.skyColor.copy(W.color).multiplyScalar(Q),ue.groundColor.copy(W.groundColor).multiplyScalar(Q),a.hemi[m]=ue,m++}}S>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Te.LTC_FLOAT_1,a.rectAreaLTC2=Te.LTC_FLOAT_2):(a.rectAreaLTC1=Te.LTC_HALF_1,a.rectAreaLTC2=Te.LTC_HALF_2)),a.ambient[0]=A,a.ambient[1]=x,a.ambient[2]=y;const ie=a.hash;(ie.directionalLength!==L||ie.pointLength!==N||ie.spotLength!==I||ie.rectAreaLength!==S||ie.hemiLength!==m||ie.numDirectionalShadows!==k||ie.numPointShadows!==F||ie.numSpotShadows!==P||ie.numSpotMaps!==ne||ie.numLightProbes!==o)&&(a.directional.length=L,a.spot.length=I,a.rectArea.length=S,a.point.length=N,a.hemi.length=m,a.directionalShadow.length=k,a.directionalShadowMap.length=k,a.pointShadow.length=F,a.pointShadowMap.length=F,a.spotShadow.length=P,a.spotShadowMap.length=P,a.directionalShadowMatrix.length=k,a.pointShadowMatrix.length=F,a.spotLightMatrix.length=P+ne-z,a.spotLightMap.length=ne,a.numSpotLightShadowsWithMaps=z,a.numLightProbes=o,ie.directionalLength=L,ie.pointLength=N,ie.spotLength=I,ie.rectAreaLength=S,ie.hemiLength=m,ie.numDirectionalShadows=k,ie.numPointShadows=F,ie.numSpotShadows=P,ie.numSpotMaps=ne,ie.numLightProbes=o,a.version=og++)}function g(E,A){let x=0,y=0,L=0,N=0,I=0;const S=A.matrixWorldInverse;for(let m=0,k=E.length;m<k;m++){const F=E[m];if(F.isDirectionalLight){const P=a.directional[x];P.direction.setFromMatrixPosition(F.matrixWorld),c.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(S),x++}else if(F.isSpotLight){const P=a.spot[L];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),P.direction.setFromMatrixPosition(F.matrixWorld),c.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(S),L++}else if(F.isRectAreaLight){const P=a.rectArea[N];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),f.identity(),l.copy(F.matrixWorld),l.premultiply(S),f.extractRotation(l),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),N++}else if(F.isPointLight){const P=a.point[y];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),y++}else if(F.isHemisphereLight){const P=a.hemi[I];P.direction.setFromMatrixPosition(F.matrixWorld),P.direction.transformDirection(S),I++}}}return{setup:d,setupView:g,state:a}}function dc(e){const t=new cg(e),n=[],a=[];function c(A){E.camera=A,n.length=0,a.length=0}function l(A){n.push(A)}function f(A){a.push(A)}function d(){t.setup(n)}function g(A){t.setupView(n,A)}const E={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:c,state:E,setupLights:d,setupLightsView:g,pushLight:l,pushShadow:f}}function lg(e){let t=new WeakMap;function n(c,l=0){const f=t.get(c);let d;return f===void 0?(d=new dc(e),t.set(c,[d])):l>=f.length?(d=new dc(e),f.push(d)):d=f[l],d}function a(){t=new WeakMap}return{get:n,dispose:a}}const ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function dg(e,t,n){let a=new bc;const c=new It,l=new It,f=new mn,d=new yu({depthPacking:Cu}),g=new wu,E={},A=n.maxTextureSize,x={[er]:Mn,[Mn]:er,[Rn]:Rn},y=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),L=y.clone();L.defines.HORIZONTAL_PASS=1;const N=new Do;N.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const I=new yn(N,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let m=this.type;this.render=function(z,o,ie){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;const b=e.getRenderTarget(),M=e.getActiveCubeFace(),W=e.getActiveMipmapLevel(),de=e.state;de.setBlending(Ri),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);const Q=m!==Xn&&this.type===Xn,fe=m===Xn&&this.type!==Xn;for(let _e=0,ue=z.length;_e<ue;_e++){const ge=z[_e],oe=ge.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;c.copy(oe.mapSize);const Ue=oe.getFrameExtents();if(c.multiply(Ue),l.copy(oe.mapSize),(c.x>A||c.y>A)&&(c.x>A&&(l.x=Math.floor(A/Ue.x),c.x=l.x*Ue.x,oe.mapSize.x=l.x),c.y>A&&(l.y=Math.floor(A/Ue.y),c.y=l.y*Ue.y,oe.mapSize.y=l.y)),oe.map===null||Q===!0||fe===!0){const it=this.type!==Xn?{minFilter:Ai,magFilter:Ai}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Ji(c.x,c.y,it),oe.map.texture.name=ge.name+".shadowMap",oe.camera.updateProjectionMatrix()}e.setRenderTarget(oe.map),e.clear();const Ke=oe.getViewportCount();for(let it=0;it<Ke;it++){const xt=oe.getViewport(it);f.set(l.x*xt.x,l.y*xt.y,l.x*xt.z,l.y*xt.w),de.viewport(f),oe.updateMatrices(ge,it),a=oe.getFrustum(),P(o,ie,oe.camera,ge,this.type)}oe.isPointLightShadow!==!0&&this.type===Xn&&k(oe,ie),oe.needsUpdate=!1}m=this.type,S.needsUpdate=!1,e.setRenderTarget(b,M,W)};function k(z,o){const ie=t.update(I);y.defines.VSM_SAMPLES!==z.blurSamples&&(y.defines.VSM_SAMPLES=z.blurSamples,L.defines.VSM_SAMPLES=z.blurSamples,y.needsUpdate=!0,L.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Ji(c.x,c.y)),y.uniforms.shadow_pass.value=z.map.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,e.setRenderTarget(z.mapPass),e.clear(),e.renderBufferDirect(o,null,ie,y,I,null),L.uniforms.shadow_pass.value=z.mapPass.texture,L.uniforms.resolution.value=z.mapSize,L.uniforms.radius.value=z.radius,e.setRenderTarget(z.map),e.clear(),e.renderBufferDirect(o,null,ie,L,I,null)}function F(z,o,ie,b){let M=null;const W=ie.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(W!==void 0)M=W;else if(M=ie.isPointLight===!0?g:d,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const de=M.uuid,Q=o.uuid;let fe=E[de];fe===void 0&&(fe={},E[de]=fe);let _e=fe[Q];_e===void 0&&(_e=M.clone(),fe[Q]=_e,o.addEventListener("dispose",ne)),M=_e}if(M.visible=o.visible,M.wireframe=o.wireframe,b===Xn?M.side=o.shadowSide!==null?o.shadowSide:o.side:M.side=o.shadowSide!==null?o.shadowSide:x[o.side],M.alphaMap=o.alphaMap,M.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,M.map=o.map,M.clipShadows=o.clipShadows,M.clippingPlanes=o.clippingPlanes,M.clipIntersection=o.clipIntersection,M.displacementMap=o.displacementMap,M.displacementScale=o.displacementScale,M.displacementBias=o.displacementBias,M.wireframeLinewidth=o.wireframeLinewidth,M.linewidth=o.linewidth,ie.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const de=e.properties.get(M);de.light=ie}return M}function P(z,o,ie,b,M){if(z.visible===!1)return;if(z.layers.test(o.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&M===Xn)&&(!z.frustumCulled||a.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,z.matrixWorld);const Q=t.update(z),fe=z.material;if(Array.isArray(fe)){const _e=Q.groups;for(let ue=0,ge=_e.length;ue<ge;ue++){const oe=_e[ue],Ue=fe[oe.materialIndex];if(Ue&&Ue.visible){const Ke=F(z,Ue,b,M);z.onBeforeShadow(e,z,o,ie,Q,Ke,oe),e.renderBufferDirect(ie,null,Q,Ke,z,oe),z.onAfterShadow(e,z,o,ie,Q,Ke,oe)}}}else if(fe.visible){const _e=F(z,fe,b,M);z.onBeforeShadow(e,z,o,ie,Q,_e,null),e.renderBufferDirect(ie,null,Q,_e,z,null),z.onAfterShadow(e,z,o,ie,Q,_e,null)}}const de=z.children;for(let Q=0,fe=de.length;Q<fe;Q++)P(de[Q],o,ie,b,M)}function ne(z){z.target.removeEventListener("dispose",ne);for(const ie in E){const b=E[ie],M=z.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const pg={[ao]:ro,[io]:eo,[no]:Ja,[Qr]:to,[ro]:ao,[eo]:io,[Ja]:no,[to]:Qr};function hg(e,t){function n(){let B=!1;const be=new mn;let ee=null;const le=new mn(0,0,0,0);return{setMask:function(Re){ee!==Re&&!B&&(e.colorMask(Re,Re,Re,Re),ee=Re)},setLocked:function(Re){B=Re},setClear:function(Re,xe,We,ft,Wt){Wt===!0&&(Re*=ft,xe*=ft,We*=ft),be.set(Re,xe,We,ft),le.equals(be)===!1&&(e.clearColor(Re,xe,We,ft),le.copy(be))},reset:function(){B=!1,ee=null,le.set(-1,0,0,0)}}}function a(){let B=!1,be=!1,ee=null,le=null,Re=null;return{setReversed:function(xe){if(be!==xe){const We=t.get("EXT_clip_control");xe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),be=xe;const ft=Re;Re=null,this.setClear(ft)}},getReversed:function(){return be},setTest:function(xe){xe?Me(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!B&&(e.depthMask(xe),ee=xe)},setFunc:function(xe){if(be&&(xe=pg[xe]),le!==xe){switch(xe){case ao:e.depthFunc(e.NEVER);break;case ro:e.depthFunc(e.ALWAYS);break;case io:e.depthFunc(e.LESS);break;case Qr:e.depthFunc(e.LEQUAL);break;case no:e.depthFunc(e.EQUAL);break;case to:e.depthFunc(e.GEQUAL);break;case eo:e.depthFunc(e.GREATER);break;case Ja:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=xe}},setLocked:function(xe){B=xe},setClear:function(xe){Re!==xe&&(be&&(xe=1-xe),e.clearDepth(xe),Re=xe)},reset:function(){B=!1,ee=null,le=null,Re=null,be=!1}}}function c(){let B=!1,be=null,ee=null,le=null,Re=null,xe=null,We=null,ft=null,Wt=null;return{setTest:function(Rt){B||(Rt?Me(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(Rt){be!==Rt&&!B&&(e.stencilMask(Rt),be=Rt)},setFunc:function(Rt,un,vn){(ee!==Rt||le!==un||Re!==vn)&&(e.stencilFunc(Rt,un,vn),ee=Rt,le=un,Re=vn)},setOp:function(Rt,un,vn){(xe!==Rt||We!==un||ft!==vn)&&(e.stencilOp(Rt,un,vn),xe=Rt,We=un,ft=vn)},setLocked:function(Rt){B=Rt},setClear:function(Rt){Wt!==Rt&&(e.clearStencil(Rt),Wt=Rt)},reset:function(){B=!1,be=null,ee=null,le=null,Re=null,xe=null,We=null,ft=null,Wt=null}}}const l=new n,f=new a,d=new c,g=new WeakMap,E=new WeakMap;let A={},x={},y=new WeakMap,L=[],N=null,I=!1,S=null,m=null,k=null,F=null,P=null,ne=null,z=null,o=new yt(0,0,0),ie=0,b=!1,M=null,W=null,de=null,Q=null,fe=null;const _e=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,ge=0;const oe=e.getParameter(e.VERSION);oe.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ue=ge>=1):oe.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ue=ge>=2);let Ue=null,Ke={};const it=e.getParameter(e.SCISSOR_BOX),xt=e.getParameter(e.VIEWPORT),Nt=new mn().fromArray(it),ce=new mn().fromArray(xt);function Ee(B,be,ee,le){const Re=new Uint8Array(4),xe=e.createTexture();e.bindTexture(B,xe),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let We=0;We<ee;We++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(be,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(be+We,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return xe}const Ne={};Ne[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),l.setClear(0,0,0,1),f.setClear(1),d.setClear(0),Me(e.DEPTH_TEST),f.setFunc(Qr),ut(!1),st(Ps),Me(e.CULL_FACE),U(Ri);function Me(B){A[B]!==!0&&(e.enable(B),A[B]=!0)}function qe(B){A[B]!==!1&&(e.disable(B),A[B]=!1)}function Et(B,be){return x[B]!==be?(e.bindFramebuffer(B,be),x[B]=be,B===e.DRAW_FRAMEBUFFER&&(x[e.FRAMEBUFFER]=be),B===e.FRAMEBUFFER&&(x[e.DRAW_FRAMEBUFFER]=be),!0):!1}function He(B,be){let ee=L,le=!1;if(B){ee=y.get(be),ee===void 0&&(ee=[],y.set(be,ee));const Re=B.textures;if(ee.length!==Re.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let xe=0,We=Re.length;xe<We;xe++)ee[xe]=e.COLOR_ATTACHMENT0+xe;ee.length=Re.length,le=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,le=!0);le&&e.drawBuffers(ee)}function Bt(B){return N!==B?(e.useProgram(B),N=B,!0):!1}const Ct={[_r]:e.FUNC_ADD,[ru]:e.FUNC_SUBTRACT,[iu]:e.FUNC_REVERSE_SUBTRACT};Ct[uf]=e.MIN,Ct[ff]=e.MAX;const ot={[Eu]:e.ZERO,[vu]:e.ONE,[_u]:e.SRC_COLOR,[gu]:e.SRC_ALPHA,[mu]:e.SRC_ALPHA_SATURATE,[hu]:e.DST_COLOR,[pu]:e.DST_ALPHA,[du]:e.ONE_MINUS_SRC_COLOR,[fu]:e.ONE_MINUS_SRC_ALPHA,[uu]:e.ONE_MINUS_DST_COLOR,[lu]:e.ONE_MINUS_DST_ALPHA,[cu]:e.CONSTANT_COLOR,[su]:e.ONE_MINUS_CONSTANT_COLOR,[ou]:e.CONSTANT_ALPHA,[au]:e.ONE_MINUS_CONSTANT_ALPHA};function U(B,be,ee,le,Re,xe,We,ft,Wt,Rt){if(B===Ri){I===!0&&(qe(e.BLEND),I=!1);return}if(I===!1&&(Me(e.BLEND),I=!0),B!==Gu){if(B!==S||Rt!==b){if((m!==_r||P!==_r)&&(e.blendEquation(e.FUNC_ADD),m=_r,P=_r),Rt)switch(B){case qr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ns:e.blendFunc(e.ONE,e.ONE);break;case Is:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ds:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case qr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ns:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Is:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ds:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}k=null,F=null,ne=null,z=null,o.set(0,0,0),ie=0,S=B,b=Rt}return}Re=Re||be,xe=xe||ee,We=We||le,(be!==m||Re!==P)&&(e.blendEquationSeparate(Ct[be],Ct[Re]),m=be,P=Re),(ee!==k||le!==F||xe!==ne||We!==z)&&(e.blendFuncSeparate(ot[ee],ot[le],ot[xe],ot[We]),k=ee,F=le,ne=xe,z=We),(ft.equals(o)===!1||Wt!==ie)&&(e.blendColor(ft.r,ft.g,ft.b,Wt),o.copy(ft),ie=Wt),S=B,b=!1}function ln(B,be){B.side===Rn?qe(e.CULL_FACE):Me(e.CULL_FACE);let ee=B.side===Mn;be&&(ee=!ee),ut(ee),B.blending===qr&&B.transparent===!1?U(Ri):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),f.setFunc(B.depthFunc),f.setTest(B.depthTest),f.setMask(B.depthWrite),l.setMask(B.colorWrite);const le=B.stencilWrite;d.setTest(le),le&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Dt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ut(B){M!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),M=B)}function st(B){B!==Hu?(Me(e.CULL_FACE),B!==W&&(B===Ps?e.cullFace(e.BACK):B===Bu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),W=B}function Ie(B){B!==de&&(ue&&e.lineWidth(B),de=B)}function Dt(B,be,ee){B?(Me(e.POLYGON_OFFSET_FILL),(Q!==be||fe!==ee)&&(e.polygonOffset(be,ee),Q=be,fe=ee)):qe(e.POLYGON_OFFSET_FILL)}function Ge(B){B?Me(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function C(B){B===void 0&&(B=e.TEXTURE0+_e-1),Ue!==B&&(e.activeTexture(B),Ue=B)}function v(B,be,ee){ee===void 0&&(Ue===null?ee=e.TEXTURE0+_e-1:ee=Ue);let le=Ke[ee];le===void 0&&(le={type:void 0,texture:void 0},Ke[ee]=le),(le.type!==B||le.texture!==be)&&(Ue!==ee&&(e.activeTexture(ee),Ue=ee),e.bindTexture(B,be||Ne[B]),le.type=B,le.texture=be)}function q(){const B=Ke[Ue];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function se(){try{e.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{e.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{e.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{e.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{e.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{e.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{e.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(B){Nt.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),Nt.copy(B))}function we(B){ce.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),ce.copy(B))}function gt(B,be){let ee=E.get(be);ee===void 0&&(ee=new WeakMap,E.set(be,ee));let le=ee.get(B);le===void 0&&(le=e.getUniformBlockIndex(be,B.name),ee.set(B,le))}function et(B,be){const le=E.get(be).get(B);g.get(be)!==le&&(e.uniformBlockBinding(be,le,B.__bindingPointIndex),g.set(be,le))}function wt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),A={},Ue=null,Ke={},x={},y=new WeakMap,L=[],N=null,I=!1,S=null,m=null,k=null,F=null,P=null,ne=null,z=null,o=new yt(0,0,0),ie=0,b=!1,M=null,W=null,de=null,Q=null,fe=null,Nt.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),l.reset(),f.reset(),d.reset()}return{buffers:{color:l,depth:f,stencil:d},enable:Me,disable:qe,bindFramebuffer:Et,drawBuffers:He,useProgram:Bt,setBlending:U,setMaterial:ln,setFlipSided:ut,setCullFace:st,setLineWidth:Ie,setPolygonOffset:Dt,setScissorTest:Ge,activeTexture:C,bindTexture:v,unbindTexture:q,compressedTexImage2D:se,compressedTexImage3D:j,texImage2D:Le,texImage3D:Be,updateUBOMapping:gt,uniformBlockBinding:et,texStorage2D:Ye,texStorage3D:he,texSubImage2D:te,texSubImage3D:Fe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:ze,viewport:we,reset:wt}}function mg(e,t,n,a,c,l,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new It,A=new WeakMap;let x;const y=new WeakMap;let L=!1;try{L=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(C,v){return L?new OffscreenCanvas(C,v):of("canvas")}function I(C,v,q){let se=1;const j=Ge(C);if((j.width>q||j.height>q)&&(se=q/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(se*j.width),Fe=Math.floor(se*j.height);x===void 0&&(x=N(te,Fe));const Ae=v?N(te,Fe):x;return Ae.width=te,Ae.height=Fe,Ae.getContext("2d").drawImage(C,0,0,te,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+te+"x"+Fe+")."),Ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function S(C){return C.generateMipmaps}function m(C){e.generateMipmap(C)}function k(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function F(C,v,q,se,j=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=v;if(v===e.RED&&(q===e.FLOAT&&(te=e.R32F),q===e.HALF_FLOAT&&(te=e.R16F),q===e.UNSIGNED_BYTE&&(te=e.R8)),v===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.R8UI),q===e.UNSIGNED_SHORT&&(te=e.R16UI),q===e.UNSIGNED_INT&&(te=e.R32UI),q===e.BYTE&&(te=e.R8I),q===e.SHORT&&(te=e.R16I),q===e.INT&&(te=e.R32I)),v===e.RG&&(q===e.FLOAT&&(te=e.RG32F),q===e.HALF_FLOAT&&(te=e.RG16F),q===e.UNSIGNED_BYTE&&(te=e.RG8)),v===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RG8UI),q===e.UNSIGNED_SHORT&&(te=e.RG16UI),q===e.UNSIGNED_INT&&(te=e.RG32UI),q===e.BYTE&&(te=e.RG8I),q===e.SHORT&&(te=e.RG16I),q===e.INT&&(te=e.RG32I)),v===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RGB8UI),q===e.UNSIGNED_SHORT&&(te=e.RGB16UI),q===e.UNSIGNED_INT&&(te=e.RGB32UI),q===e.BYTE&&(te=e.RGB8I),q===e.SHORT&&(te=e.RGB16I),q===e.INT&&(te=e.RGB32I)),v===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(te=e.RGBA16UI),q===e.UNSIGNED_INT&&(te=e.RGBA32UI),q===e.BYTE&&(te=e.RGBA8I),q===e.SHORT&&(te=e.RGBA16I),q===e.INT&&(te=e.RGBA32I)),v===e.RGB&&q===e.UNSIGNED_INT_5_9_9_9_REV&&(te=e.RGB9_E5),v===e.RGBA){const Fe=j?Vc:Vt.getTransfer(se);q===e.FLOAT&&(te=e.RGBA32F),q===e.HALF_FLOAT&&(te=e.RGBA16F),q===e.UNSIGNED_BYTE&&(te=Fe===Ft?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT_4_4_4_4&&(te=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(te=e.RGB5_A1)}return(te===e.R16F||te===e.R32F||te===e.RG16F||te===e.RG32F||te===e.RGBA16F||te===e.RGBA32F)&&t.get("EXT_color_buffer_float"),te}function P(C,v){let q;return C?v===null||v===Rr||v===br?q=e.DEPTH24_STENCIL8:v===Ti?q=e.DEPTH32F_STENCIL8:v===ea&&(q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Rr||v===br?q=e.DEPTH_COMPONENT24:v===Ti?q=e.DEPTH_COMPONENT32F:v===ea&&(q=e.DEPTH_COMPONENT16),q}function ne(C,v){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ai&&C.minFilter!==Kn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function z(C){const v=C.target;v.removeEventListener("dispose",z),ie(v),v.isVideoTexture&&A.delete(v)}function o(C){const v=C.target;v.removeEventListener("dispose",o),M(v)}function ie(C){const v=a.get(C);if(v.__webglInit===void 0)return;const q=C.source,se=y.get(q);if(se){const j=se[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(C),Object.keys(se).length===0&&y.delete(q)}a.remove(C)}function b(C){const v=a.get(C);e.deleteTexture(v.__webglTexture);const q=C.source,se=y.get(q);delete se[v.__cacheKey],f.memory.textures--}function M(C){const v=a.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),a.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let j=0;j<v.__webglFramebuffer[se].length;j++)e.deleteFramebuffer(v.__webglFramebuffer[se][j]);else e.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)e.deleteFramebuffer(v.__webglFramebuffer[se]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const q=C.textures;for(let se=0,j=q.length;se<j;se++){const te=a.get(q[se]);te.__webglTexture&&(e.deleteTexture(te.__webglTexture),f.memory.textures--),a.remove(q[se])}a.remove(C)}let W=0;function de(){W=0}function Q(){const C=W;return C>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+c.maxTextures),W+=1,C}function fe(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function _e(C,v){const q=a.get(C);if(C.isVideoTexture&&Ie(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){const se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(q,C,v);return}}n.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+v)}function ue(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){ce(q,C,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+v)}function ge(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){ce(q,C,v);return}n.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+v)}function oe(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){Ee(q,C,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+v)}const Ue={[Jr]:e.REPEAT,[Cc]:e.CLAMP_TO_EDGE,[yc]:e.MIRRORED_REPEAT},Ke={[Ai]:e.NEAREST,[wc]:e.NEAREST_MIPMAP_NEAREST,[Er]:e.NEAREST_MIPMAP_LINEAR,[Kn]:e.LINEAR,[Xr]:e.LINEAR_MIPMAP_NEAREST,[Si]:e.LINEAR_MIPMAP_LINEAR},it={[Ru]:e.NEVER,[bu]:e.ALWAYS,[Au]:e.LESS,[Lc]:e.LEQUAL,[Mu]:e.EQUAL,[xu]:e.GEQUAL,[Tu]:e.GREATER,[Su]:e.NOTEQUAL};function xt(C,v){if(v.type===Ti&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Kn||v.magFilter===Xr||v.magFilter===Er||v.magFilter===Si||v.minFilter===Kn||v.minFilter===Xr||v.minFilter===Er||v.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,Ue[v.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ue[v.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ue[v.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ke[v.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ke[v.minFilter]),v.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ai||v.minFilter!==Er&&v.minFilter!==Si||v.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||a.get(v).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,c.getMaxAnisotropy())),a.get(v).__currentAnisotropy=v.anisotropy}}}function Nt(C,v){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",z));const se=v.source;let j=y.get(se);j===void 0&&(j={},y.set(se,j));const te=fe(v);if(te!==C.__cacheKey){j[te]===void 0&&(j[te]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,q=!0),j[te].usedTimes++;const Fe=j[C.__cacheKey];Fe!==void 0&&(j[C.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(v)),C.__cacheKey=te,C.__webglTexture=j[te].texture}return q}function ce(C,v,q){let se=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=e.TEXTURE_3D);const j=Nt(C,v),te=v.source;n.bindTexture(se,C.__webglTexture,e.TEXTURE0+q);const Fe=a.get(te);if(te.version!==Fe.__version||j===!0){n.activeTexture(e.TEXTURE0+q);const Ae=Vt.getPrimaries(Vt.workingColorSpace),je=v.colorSpace===Xi?null:Vt.getPrimaries(v.colorSpace),Ye=v.colorSpace===Xi||Ae===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let he=I(v.image,!1,c.maxTextureSize);he=Dt(v,he);const Le=l.convert(v.format,v.colorSpace),Be=l.convert(v.type);let ze=F(v.internalFormat,Le,Be,v.colorSpace,v.isVideoTexture);xt(se,v);let we;const gt=v.mipmaps,et=v.isVideoTexture!==!0,wt=Fe.__version===void 0||j===!0,B=te.dataReady,be=ne(v,he);if(v.isDepthTexture)ze=P(v.format===Zr,v.type),wt&&(et?n.texStorage2D(e.TEXTURE_2D,1,ze,he.width,he.height):n.texImage2D(e.TEXTURE_2D,0,ze,he.width,he.height,0,Le,Be,null));else if(v.isDataTexture)if(gt.length>0){et&&wt&&n.texStorage2D(e.TEXTURE_2D,be,ze,gt[0].width,gt[0].height);for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],et?B&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,Be,we.data):n.texImage2D(e.TEXTURE_2D,ee,ze,we.width,we.height,0,Le,Be,we.data);v.generateMipmaps=!1}else et?(wt&&n.texStorage2D(e.TEXTURE_2D,be,ze,he.width,he.height),B&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,he.width,he.height,Le,Be,he.data)):n.texImage2D(e.TEXTURE_2D,0,ze,he.width,he.height,0,Le,Be,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&wt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,be,ze,gt[0].width,gt[0].height,he.depth);for(let ee=0,le=gt.length;ee<le;ee++)if(we=gt[ee],v.format!==jn)if(Le!==null)if(et){if(B)if(v.layerUpdates.size>0){const Re=Os(we.width,we.height,v.format,v.type);for(const xe of v.layerUpdates){const We=we.data.subarray(xe*Re/we.data.BYTES_PER_ELEMENT,(xe+1)*Re/we.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,xe,we.width,we.height,1,Le,We)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,he.depth,Le,we.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,ze,we.width,we.height,he.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?B&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,he.depth,Le,Be,we.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ee,ze,we.width,we.height,he.depth,0,Le,Be,we.data)}else{et&&wt&&n.texStorage2D(e.TEXTURE_2D,be,ze,gt[0].width,gt[0].height);for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],v.format!==jn?Le!==null?et?B&&n.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,we.data):n.compressedTexImage2D(e.TEXTURE_2D,ee,ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?B&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,Be,we.data):n.texImage2D(e.TEXTURE_2D,ee,ze,we.width,we.height,0,Le,Be,we.data)}else if(v.isDataArrayTexture)if(et){if(wt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,be,ze,he.width,he.height,he.depth),B)if(v.layerUpdates.size>0){const ee=Os(he.width,he.height,v.format,v.type);for(const le of v.layerUpdates){const Re=he.data.subarray(le*ee/he.data.BYTES_PER_ELEMENT,(le+1)*ee/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,le,he.width,he.height,1,Le,Be,Re)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,Be,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,Le,Be,he.data);else if(v.isData3DTexture)et?(wt&&n.texStorage3D(e.TEXTURE_3D,be,ze,he.width,he.height,he.depth),B&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,Be,he.data)):n.texImage3D(e.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,Le,Be,he.data);else if(v.isFramebufferTexture){if(wt)if(et)n.texStorage2D(e.TEXTURE_2D,be,ze,he.width,he.height);else{let ee=he.width,le=he.height;for(let Re=0;Re<be;Re++)n.texImage2D(e.TEXTURE_2D,Re,ze,ee,le,0,Le,Be,null),ee>>=1,le>>=1}}else if(gt.length>0){if(et&&wt){const ee=Ge(gt[0]);n.texStorage2D(e.TEXTURE_2D,be,ze,ee.width,ee.height)}for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],et?B&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,Le,Be,we):n.texImage2D(e.TEXTURE_2D,ee,ze,Le,Be,we);v.generateMipmaps=!1}else if(et){if(wt){const ee=Ge(he);n.texStorage2D(e.TEXTURE_2D,be,ze,ee.width,ee.height)}B&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Le,Be,he)}else n.texImage2D(e.TEXTURE_2D,0,ze,Le,Be,he);S(v)&&m(se),Fe.__version=te.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ee(C,v,q){if(v.image.length!==6)return;const se=Nt(C,v),j=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+q);const te=a.get(j);if(j.version!==te.__version||se===!0){n.activeTexture(e.TEXTURE0+q);const Fe=Vt.getPrimaries(Vt.workingColorSpace),Ae=v.colorSpace===Xi?null:Vt.getPrimaries(v.colorSpace),je=v.colorSpace===Xi||Fe===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,he=v.image[0]&&v.image[0].isDataTexture,Le=[];for(let le=0;le<6;le++)!Ye&&!he?Le[le]=I(v.image[le],!0,c.maxCubemapSize):Le[le]=he?v.image[le].image:v.image[le],Le[le]=Dt(v,Le[le]);const Be=Le[0],ze=l.convert(v.format,v.colorSpace),we=l.convert(v.type),gt=F(v.internalFormat,ze,we,v.colorSpace),et=v.isVideoTexture!==!0,wt=te.__version===void 0||se===!0,B=j.dataReady;let be=ne(v,Be);xt(e.TEXTURE_CUBE_MAP,v);let ee;if(Ye){et&&wt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,be,gt,Be.width,Be.height);for(let le=0;le<6;le++){ee=Le[le].mipmaps;for(let Re=0;Re<ee.length;Re++){const xe=ee[Re];v.format!==jn?ze!==null?et?B&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,xe.width,xe.height,ze,xe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,gt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,xe.width,xe.height,ze,we,xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,gt,xe.width,xe.height,0,ze,we,xe.data)}}}else{if(ee=v.mipmaps,et&&wt){ee.length>0&&be++;const le=Ge(Le[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,be,gt,le.width,le.height)}for(let le=0;le<6;le++)if(he){et?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Le[le].width,Le[le].height,ze,we,Le[le].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,Le[le].width,Le[le].height,0,ze,we,Le[le].data);for(let Re=0;Re<ee.length;Re++){const We=ee[Re].image[le].image;et?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,We.width,We.height,ze,we,We.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,gt,We.width,We.height,0,ze,we,We.data)}}else{et?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ze,we,Le[le]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,ze,we,Le[le]);for(let Re=0;Re<ee.length;Re++){const xe=ee[Re];et?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,ze,we,xe.image[le]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,gt,ze,we,xe.image[le])}}}S(v)&&m(e.TEXTURE_CUBE_MAP),te.__version=j.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ne(C,v,q,se,j,te){const Fe=l.convert(q.format,q.colorSpace),Ae=l.convert(q.type),je=F(q.internalFormat,Fe,Ae,q.colorSpace),Ye=a.get(v),he=a.get(q);if(he.__renderTarget=v,!Ye.__hasExternalTextures){const Le=Math.max(1,v.width>>te),Be=Math.max(1,v.height>>te);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,te,je,Le,Be,v.depth,0,Fe,Ae,null):n.texImage2D(j,te,je,Le,Be,0,Fe,Ae,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,j,he.__webglTexture,0,ut(v)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,se,j,he.__webglTexture,te),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(C,v,q){if(e.bindRenderbuffer(e.RENDERBUFFER,C),v.depthBuffer){const se=v.depthTexture,j=se&&se.isDepthTexture?se.type:null,te=P(v.stencilBuffer,j),Fe=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=ut(v);st(v)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae,te,v.width,v.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,te,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,te,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Fe,e.RENDERBUFFER,C)}else{const se=v.textures;for(let j=0;j<se.length;j++){const te=se[j],Fe=l.convert(te.format,te.colorSpace),Ae=l.convert(te.type),je=F(te.internalFormat,Fe,Ae,te.colorSpace),Ye=ut(v);q&&st(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ye,je,v.width,v.height):st(v)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ye,je,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,je,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qe(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=a.get(v.depthTexture);se.__renderTarget=v,(!se.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),_e(v.depthTexture,0);const j=se.__webglTexture,te=ut(v);if(v.depthTexture.format===Po)st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(v.depthTexture.format===Zr)st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Et(C){const v=a.get(C),q=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=se}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const se=C.texture.mipmaps;se&&se.length>0?qe(v.__webglFramebuffer[0],C):qe(v.__webglFramebuffer,C)}else if(q){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=e.createRenderbuffer(),Me(v.__webglDepthbuffer[se],C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,te)}}else{const se=C.texture.mipmaps;if(se&&se.length>0?n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Me(v.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,te)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function He(C,v,q){const se=a.get(C);v!==void 0&&Ne(se.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&Et(C)}function Bt(C){const v=C.texture,q=a.get(C),se=a.get(v);C.addEventListener("dispose",o);const j=C.textures,te=C.isWebGLCubeRenderTarget===!0,Fe=j.length>1;if(Fe||(se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture()),se.__version=v.version,f.memory.textures++),te){q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer[Ae]=[];for(let je=0;je<v.mipmaps.length;je++)q.__webglFramebuffer[Ae][je]=e.createFramebuffer()}else q.__webglFramebuffer[Ae]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)q.__webglFramebuffer[Ae]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Fe)for(let Ae=0,je=j.length;Ae<je;Ae++){const Ye=a.get(j[Ae]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=e.createTexture(),f.memory.textures++)}if(C.samples>0&&st(C)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<j.length;Ae++){const je=j[Ae];q.__webglColorRenderbuffer[Ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[Ae]);const Ye=l.convert(je.format,je.colorSpace),he=l.convert(je.type),Le=F(je.internalFormat,Ye,he,je.colorSpace,C.isXRRenderTarget===!0),Be=ut(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Be,Le,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.RENDERBUFFER,q.__webglColorRenderbuffer[Ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(q.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),xt(e.TEXTURE_CUBE_MAP,v);for(let Ae=0;Ae<6;Ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let je=0;je<v.mipmaps.length;je++)Ne(q.__webglFramebuffer[Ae][je],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je);else Ne(q.__webglFramebuffer[Ae],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);S(v)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Fe){for(let Ae=0,je=j.length;Ae<je;Ae++){const Ye=j[Ae],he=a.get(Ye);n.bindTexture(e.TEXTURE_2D,he.__webglTexture),xt(e.TEXTURE_2D,Ye),Ne(q.__webglFramebuffer,C,Ye,e.COLOR_ATTACHMENT0+Ae,e.TEXTURE_2D,0),S(Ye)&&m(e.TEXTURE_2D)}n.unbindTexture()}else{let Ae=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Ae,se.__webglTexture),xt(Ae,v),v.mipmaps&&v.mipmaps.length>0)for(let je=0;je<v.mipmaps.length;je++)Ne(q.__webglFramebuffer[je],C,v,e.COLOR_ATTACHMENT0,Ae,je);else Ne(q.__webglFramebuffer,C,v,e.COLOR_ATTACHMENT0,Ae,0);S(v)&&m(Ae),n.unbindTexture()}C.depthBuffer&&Et(C)}function Ct(C){const v=C.textures;for(let q=0,se=v.length;q<se;q++){const j=v[q];if(S(j)){const te=k(C),Fe=a.get(j).__webglTexture;n.bindTexture(te,Fe),m(te),n.unbindTexture()}}}const ot=[],U=[];function ln(C){if(C.samples>0){if(st(C)===!1){const v=C.textures,q=C.width,se=C.height;let j=e.COLOR_BUFFER_BIT;const te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Fe=a.get(C),Ae=v.length>1;if(Ae)for(let Ye=0;Ye<v.length;Ye++)n.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const je=C.texture.mipmaps;je&&je.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ye=0;Ye<v.length;Ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),Ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ye]);const he=a.get(v[Ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}e.blitFramebuffer(0,0,q,se,0,0,q,se,j,e.NEAREST),g===!0&&(ot.length=0,U.length=0,ot.push(e.COLOR_ATTACHMENT0+Ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ot.push(te),U.push(te),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,U)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ae)for(let Ye=0;Ye<v.length;Ye++){n.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ye]);const he=a.get(v[Ye]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&g){const v=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ut(C){return Math.min(c.maxSamples,C.samples)}function st(C){const v=a.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(C){const v=f.render.frame;A.get(C)!==v&&(A.set(C,v),C.update())}function Dt(C,v){const q=C.colorSpace,se=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==_n&&q!==Xi&&(Vt.getTransfer(q)===Ft?(se!==jn||j!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),v}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(E.width=C.naturalWidth||C.width,E.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(E.width=C.displayWidth,E.height=C.displayHeight):(E.width=C.width,E.height=C.height),E}this.allocateTextureUnit=Q,this.resetTextureUnits=de,this.setTexture2D=_e,this.setTexture2DArray=ue,this.setTexture3D=ge,this.setTextureCube=oe,this.rebindTextures=He,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=st}function gg(e,t){function n(a,c=Xi){let l;const f=Vt.getTransfer(c);if(a===Pi)return e.UNSIGNED_BYTE;if(a===Ic)return e.UNSIGNED_SHORT_4_4_4_4;if(a===Nc)return e.UNSIGNED_SHORT_5_5_5_1;if(a===Lu)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===Pu)return e.BYTE;if(a===Du)return e.SHORT;if(a===ea)return e.UNSIGNED_SHORT;if(a===Uc)return e.INT;if(a===Rr)return e.UNSIGNED_INT;if(a===Ti)return e.FLOAT;if(a===ua)return e.HALF_FLOAT;if(a===Iu)return e.ALPHA;if(a===Nu)return e.RGB;if(a===jn)return e.RGBA;if(a===Po)return e.DEPTH_COMPONENT;if(a===Zr)return e.DEPTH_STENCIL;if(a===Uu)return e.RED;if(a===Oc)return e.RED_INTEGER;if(a===Ou)return e.RG;if(a===Fc)return e.RG_INTEGER;if(a===Hc)return e.RGBA_INTEGER;if(a===Pa||a===Da||a===Ia||a===Na)if(f===Ft)if(l=t.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(a===Pa)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Da)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Ia)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Na)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=t.get("WEBGL_compressed_texture_s3tc"),l!==null){if(a===Pa)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Da)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Ia)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Na)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===as||a===os||a===ss||a===cs)if(l=t.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(a===as)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===os)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===ss)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===cs)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===ls||a===us||a===fs)if(l=t.get("WEBGL_compressed_texture_etc"),l!==null){if(a===ls||a===us)return f===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(a===fs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===ds||a===ps||a===hs||a===ms||a===gs||a===_s||a===vs||a===Es||a===Ss||a===Ts||a===xs||a===Ms||a===As||a===bs)if(l=t.get("WEBGL_compressed_texture_astc"),l!==null){if(a===ds)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ps)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===hs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===ms)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===gs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===_s)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===vs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Es)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Ss)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Ts)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===xs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ms)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===As)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===bs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Ua||a===Rs||a===ys)if(l=t.get("EXT_texture_compression_bptc"),l!==null){if(a===Ua)return f===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Rs)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===ys)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Fu||a===Cs||a===ws||a===Ls)if(l=t.get("EXT_texture_compression_rgtc"),l!==null){if(a===Ua)return l.COMPRESSED_RED_RGTC1_EXT;if(a===Cs)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===ws)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Ls)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===br?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:n}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class Eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,a){if(this.texture===null){const c=new ta,l=t.properties.get(c);l.__webglTexture=n.texture,(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=c}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new Di({vertexShader:_g,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yn(new Io(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends eu{constructor(t,n){super();const a=this;let c=null,l=1,f=null,d="local-floor",g=1,E=null,A=null,x=null,y=null,L=null,N=null;const I=new Eg,S=n.getContextAttributes();let m=null,k=null;const F=[],P=[],ne=new It;let z=null;const o=new $i;o.viewport=new mn;const ie=new $i;ie.viewport=new mn;const b=[o,ie],M=new tu;let W=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new La,F[ce]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new La,F[ce]=Ee),Ee.getGripSpace()},this.getHand=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new La,F[ce]=Ee),Ee.getHandSpace()};function Q(ce){const Ee=P.indexOf(ce.inputSource);if(Ee===-1)return;const Ne=F[Ee];Ne!==void 0&&(Ne.update(ce.inputSource,ce.frame,E||f),Ne.dispatchEvent({type:ce.type,data:ce.inputSource}))}function fe(){c.removeEventListener("select",Q),c.removeEventListener("selectstart",Q),c.removeEventListener("selectend",Q),c.removeEventListener("squeeze",Q),c.removeEventListener("squeezestart",Q),c.removeEventListener("squeezeend",Q),c.removeEventListener("end",fe),c.removeEventListener("inputsourceschange",_e);for(let ce=0;ce<F.length;ce++){const Ee=P[ce];Ee!==null&&(P[ce]=null,F[ce].disconnect(Ee))}W=null,de=null,I.reset(),t.setRenderTarget(m),L=null,y=null,x=null,c=null,k=null,Nt.stop(),a.isPresenting=!1,t.setPixelRatio(z),t.setSize(ne.width,ne.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){l=ce,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){d=ce,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||f},this.setReferenceSpace=function(ce){E=ce},this.getBaseLayer=function(){return y!==null?y:L},this.getBinding=function(){return x},this.getFrame=function(){return N},this.getSession=function(){return c},this.setSession=async function(ce){if(c=ce,c!==null){if(m=t.getRenderTarget(),c.addEventListener("select",Q),c.addEventListener("selectstart",Q),c.addEventListener("selectend",Q),c.addEventListener("squeeze",Q),c.addEventListener("squeezestart",Q),c.addEventListener("squeezeend",Q),c.addEventListener("end",fe),c.addEventListener("inputsourceschange",_e),S.xrCompatible!==!0&&await n.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(ne),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Me=null,qe=null;S.depth&&(qe=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ne=S.stencil?Zr:Po,Me=S.stencil?br:Rr);const Et={colorFormat:n.RGBA8,depthFormat:qe,scaleFactor:l};x=new XRWebGLBinding(c,n),y=x.createProjectionLayer(Et),c.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),k=new Ji(y.textureWidth,y.textureHeight,{format:jn,type:Pi,depthTexture:new Rc(y.textureWidth,y.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};L=new XRWebGLLayer(c,n,Ne),c.updateRenderState({baseLayer:L}),t.setPixelRatio(1),t.setSize(L.framebufferWidth,L.framebufferHeight,!1),k=new Ji(L.framebufferWidth,L.framebufferHeight,{format:jn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(g),E=null,f=await c.requestReferenceSpace(d),Nt.setContext(c),Nt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function _e(ce){for(let Ee=0;Ee<ce.removed.length;Ee++){const Ne=ce.removed[Ee],Me=P.indexOf(Ne);Me>=0&&(P[Me]=null,F[Me].disconnect(Ne))}for(let Ee=0;Ee<ce.added.length;Ee++){const Ne=ce.added[Ee];let Me=P.indexOf(Ne);if(Me===-1){for(let Et=0;Et<F.length;Et++)if(Et>=P.length){P.push(Ne),Me=Et;break}else if(P[Et]===null){P[Et]=Ne,Me=Et;break}if(Me===-1)break}const qe=F[Me];qe&&qe.connect(Ne)}}const ue=new nt,ge=new nt;function oe(ce,Ee,Ne){ue.setFromMatrixPosition(Ee.matrixWorld),ge.setFromMatrixPosition(Ne.matrixWorld);const Me=ue.distanceTo(ge),qe=Ee.projectionMatrix.elements,Et=Ne.projectionMatrix.elements,He=qe[14]/(qe[10]-1),Bt=qe[14]/(qe[10]+1),Ct=(qe[9]+1)/qe[5],ot=(qe[9]-1)/qe[5],U=(qe[8]-1)/qe[0],ln=(Et[8]+1)/Et[0],ut=He*U,st=He*ln,Ie=Me/(-U+ln),Dt=Ie*-U;if(Ee.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Dt),ce.translateZ(Ie),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),qe[10]===-1)ce.projectionMatrix.copy(Ee.projectionMatrix),ce.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const Ge=He+Ie,C=Bt+Ie,v=ut-Dt,q=st+(Me-Dt),se=Ct*Bt/C*Ge,j=ot*Bt/C*Ge;ce.projectionMatrix.makePerspective(v,q,se,j,Ge,C),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Ue(ce,Ee){Ee===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Ee.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(c===null)return;let Ee=ce.near,Ne=ce.far;I.texture!==null&&(I.depthNear>0&&(Ee=I.depthNear),I.depthFar>0&&(Ne=I.depthFar)),M.near=ie.near=o.near=Ee,M.far=ie.far=o.far=Ne,(W!==M.near||de!==M.far)&&(c.updateRenderState({depthNear:M.near,depthFar:M.far}),W=M.near,de=M.far),o.layers.mask=ce.layers.mask|2,ie.layers.mask=ce.layers.mask|4,M.layers.mask=o.layers.mask|ie.layers.mask;const Me=ce.parent,qe=M.cameras;Ue(M,Me);for(let Et=0;Et<qe.length;Et++)Ue(qe[Et],Me);qe.length===2?oe(M,o,ie):M.projectionMatrix.copy(o.projectionMatrix),Ke(ce,M,Me)};function Ke(ce,Ee,Ne){Ne===null?ce.matrix.copy(Ee.matrixWorld):(ce.matrix.copy(Ne.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Ee.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Ee.projectionMatrix),ce.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=nu*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(y===null&&L===null))return g},this.setFoveation=function(ce){g=ce,y!==null&&(y.fixedFoveation=ce),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=ce)},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(M)};let it=null;function xt(ce,Ee){if(A=Ee.getViewerPose(E||f),N=Ee,A!==null){const Ne=A.views;L!==null&&(t.setRenderTargetFramebuffer(k,L.framebuffer),t.setRenderTarget(k));let Me=!1;Ne.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let He=0;He<Ne.length;He++){const Bt=Ne[He];let Ct=null;if(L!==null)Ct=L.getViewport(Bt);else{const U=x.getViewSubImage(y,Bt);Ct=U.viewport,He===0&&(t.setRenderTargetTextures(k,U.colorTexture,U.depthStencilTexture),t.setRenderTarget(k))}let ot=b[He];ot===void 0&&(ot=new $i,ot.layers.enable(He),ot.viewport=new mn,b[He]=ot),ot.matrix.fromArray(Bt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Bt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),He===0&&(M.matrix.copy(ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(ot)}const qe=c.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&x){const He=x.getDepthInformation(Ne[0]);He&&He.isValid&&He.texture&&I.init(t,He,c.renderState)}}for(let Ne=0;Ne<F.length;Ne++){const Me=P[Ne],qe=F[Ne];Me!==null&&qe!==void 0&&qe.update(Me,Ee,E||f)}it&&it(ce,Ee),Ee.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:Ee}),N=null}const Nt=new $c;Nt.setAnimationLoop(xt),this.setAnimationLoop=function(ce){it=ce},this.dispose=function(){}}}const gi=new kc,Tg=new Un;function xg(e,t){function n(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function a(S,m){m.color.getRGB(S.fogColor.value,Gc(e)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function c(S,m,k,F,P){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(S,m):m.isMeshToonMaterial?(l(S,m),x(S,m)):m.isMeshPhongMaterial?(l(S,m),A(S,m)):m.isMeshStandardMaterial?(l(S,m),y(S,m),m.isMeshPhysicalMaterial&&L(S,m,P)):m.isMeshMatcapMaterial?(l(S,m),N(S,m)):m.isMeshDepthMaterial?l(S,m):m.isMeshDistanceMaterial?(l(S,m),I(S,m)):m.isMeshNormalMaterial?l(S,m):m.isLineBasicMaterial?(f(S,m),m.isLineDashedMaterial&&d(S,m)):m.isPointsMaterial?g(S,m,k,F):m.isSpriteMaterial?E(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,n(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===Mn&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,n(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===Mn&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,n(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,n(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const k=t.get(m),F=k.envMap,P=k.envMapRotation;F&&(S.envMap.value=F,gi.copy(P),gi.x*=-1,gi.y*=-1,gi.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),S.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(gi)),S.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,S.aoMapTransform))}function f(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform))}function d(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function g(S,m,k,F){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*k,S.scale.value=F*.5,m.map&&(S.map.value=m.map,n(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function E(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function A(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function x(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function y(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function L(S,m,k){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=k.texture,S.transmissionSamplerSize.value.set(k.width,k.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,S.specularIntensityMapTransform))}function N(S,m){m.matcap&&(S.matcap.value=m.matcap)}function I(S,m){const k=t.get(m).light;S.referencePosition.value.setFromMatrixPosition(k.matrixWorld),S.nearDistance.value=k.shadow.camera.near,S.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:c}}function Mg(e,t,n,a){let c={},l={},f=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function g(k,F){const P=F.program;a.uniformBlockBinding(k,P)}function E(k,F){let P=c[k.id];P===void 0&&(N(k),P=A(k),c[k.id]=P,k.addEventListener("dispose",S));const ne=F.program;a.updateUBOMapping(k,ne);const z=t.render.frame;l[k.id]!==z&&(y(k),l[k.id]=z)}function A(k){const F=x();k.__bindingPointIndex=F;const P=e.createBuffer(),ne=k.__size,z=k.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,ne,z),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,F,P),P}function x(){for(let k=0;k<d;k++)if(f.indexOf(k)===-1)return f.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(k){const F=c[k.id],P=k.uniforms,ne=k.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let z=0,o=P.length;z<o;z++){const ie=Array.isArray(P[z])?P[z]:[P[z]];for(let b=0,M=ie.length;b<M;b++){const W=ie[b];if(L(W,z,b,ne)===!0){const de=W.__offset,Q=Array.isArray(W.value)?W.value:[W.value];let fe=0;for(let _e=0;_e<Q.length;_e++){const ue=Q[_e],ge=I(ue);typeof ue=="number"||typeof ue=="boolean"?(W.__data[0]=ue,e.bufferSubData(e.UNIFORM_BUFFER,de+fe,W.__data)):ue.isMatrix3?(W.__data[0]=ue.elements[0],W.__data[1]=ue.elements[1],W.__data[2]=ue.elements[2],W.__data[3]=0,W.__data[4]=ue.elements[3],W.__data[5]=ue.elements[4],W.__data[6]=ue.elements[5],W.__data[7]=0,W.__data[8]=ue.elements[6],W.__data[9]=ue.elements[7],W.__data[10]=ue.elements[8],W.__data[11]=0):(ue.toArray(W.__data,fe),fe+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,de,W.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function L(k,F,P,ne){const z=k.value,o=F+"_"+P;if(ne[o]===void 0)return typeof z=="number"||typeof z=="boolean"?ne[o]=z:ne[o]=z.clone(),!0;{const ie=ne[o];if(typeof z=="number"||typeof z=="boolean"){if(ie!==z)return ne[o]=z,!0}else if(ie.equals(z)===!1)return ie.copy(z),!0}return!1}function N(k){const F=k.uniforms;let P=0;const ne=16;for(let o=0,ie=F.length;o<ie;o++){const b=Array.isArray(F[o])?F[o]:[F[o]];for(let M=0,W=b.length;M<W;M++){const de=b[M],Q=Array.isArray(de.value)?de.value:[de.value];for(let fe=0,_e=Q.length;fe<_e;fe++){const ue=Q[fe],ge=I(ue),oe=P%ne,Ue=oe%ge.boundary,Ke=oe+Ue;P+=Ue,Ke!==0&&ne-Ke<ge.storage&&(P+=ne-Ke),de.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=P,P+=ge.storage}}}const z=P%ne;return z>0&&(P+=ne-z),k.__size=P,k.__cache={},this}function I(k){const F={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(F.boundary=4,F.storage=4):k.isVector2?(F.boundary=8,F.storage=8):k.isVector3||k.isColor?(F.boundary=16,F.storage=12):k.isVector4?(F.boundary=16,F.storage=16):k.isMatrix3?(F.boundary=48,F.storage=48):k.isMatrix4?(F.boundary=64,F.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),F}function S(k){const F=k.target;F.removeEventListener("dispose",S);const P=f.indexOf(F.__bindingPointIndex);f.splice(P,1),e.deleteBuffer(c[F.id]),delete c[F.id],delete l[F.id]}function m(){for(const k in c)e.deleteBuffer(c[k]);f=[],c={},l={}}return{bind:g,update:E,dispose:m}}class Ag{constructor(t={}){const{canvas:n=Kl(),context:a=null,depth:c=!0,stencil:l=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:E=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let L;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");L=a.getContextAttributes().alpha}else L=f;const N=new Uint32Array(4),I=new Int32Array(4);let S=null,m=null;const k=[],F=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let ne=!1;this._outputColorSpace=Li;let z=0,o=0,ie=null,b=-1,M=null;const W=new mn,de=new mn;let Q=null;const fe=new yt(0);let _e=0,ue=n.width,ge=n.height,oe=1,Ue=null,Ke=null;const it=new mn(0,0,ue,ge),xt=new mn(0,0,ue,ge);let Nt=!1;const ce=new bc;let Ee=!1,Ne=!1;const Me=new Un,qe=new Un,Et=new nt,He=new mn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function ot(){return ie===null?oe:1}let U=a;function ln(T,G){return n.getContext(T,G)}try{const T={alpha:!0,depth:c,stencil:l,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:E,powerPreference:A,failIfMajorPerformanceCaveat:x};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Yl}`),n.addEventListener("webglcontextlost",le,!1),n.addEventListener("webglcontextrestored",Re,!1),n.addEventListener("webglcontextcreationerror",xe,!1),U===null){const G="webgl2";if(U=ln(G,T),U===null)throw ln(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,st,Ie,Dt,Ge,C,v,q,se,j,te,Fe,Ae,je,Ye,he,Le,Be,ze,we,gt,et,wt,B;function be(){ut=new Nh(U),ut.init(),et=new gg(U,ut),st=new yh(U,ut,t,et),Ie=new hg(U,ut),st.reverseDepthBuffer&&y&&Ie.buffers.depth.setReversed(!0),Dt=new Fh(U),Ge=new tg,C=new mg(U,ut,Ie,Ge,st,et,Dt),v=new wh(P),q=new Ih(P),se=new Wf(U),wt=new bh(U,se),j=new Uh(U,se,Dt,wt),te=new Bh(U,j,se,Dt),ze=new Hh(U,st,C),he=new Ch(Ge),Fe=new eg(P,v,q,ut,st,wt,he),Ae=new xg(P,Ge),je=new ig,Ye=new lg(ut),Be=new Ah(P,v,q,Ie,te,L,g),Le=new dg(P,te,st),B=new Mg(U,Dt,st,Ie),we=new Rh(U,ut,Dt),gt=new Oh(U,ut,Dt),Dt.programs=Fe.programs,P.capabilities=st,P.extensions=ut,P.properties=Ge,P.renderLists=je,P.shadowMap=Le,P.state=Ie,P.info=Dt}be();const ee=new Sg(P,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ue,ge,!1))},this.getSize=function(T){return T.set(ue,ge)},this.setSize=function(T,G,Y=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,ge=G,n.width=Math.floor(T*oe),n.height=Math.floor(G*oe),Y===!0&&(n.style.width=T+"px",n.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(ue*oe,ge*oe).floor()},this.setDrawingBufferSize=function(T,G,Y){ue=T,ge=G,oe=Y,n.width=Math.floor(T*Y),n.height=Math.floor(G*Y),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,G,Y,$){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,G,Y,$),Ie.viewport(W.copy(it).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,G,Y,$){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,G,Y,$),Ie.scissor(de.copy(xt).multiplyScalar(oe).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){Ie.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,Y=!0){let $=0;if(T){let V=!1;if(ie!==null){const me=ie.texture.format;V=me===Hc||me===Fc||me===Oc}if(V){const me=ie.texture.type,Se=me===Pi||me===Rr||me===ea||me===br||me===Ic||me===Nc,Pe=Be.getClearColor(),De=Be.getClearAlpha(),Qe=Pe.r,$e=Pe.g,Ve=Pe.b;Se?(N[0]=Qe,N[1]=$e,N[2]=Ve,N[3]=De,U.clearBufferuiv(U.COLOR,0,N)):(I[0]=Qe,I[1]=$e,I[2]=Ve,I[3]=De,U.clearBufferiv(U.COLOR,0,I))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),Y&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",le,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),Be.dispose(),je.dispose(),Ye.dispose(),Ge.dispose(),v.dispose(),q.dispose(),te.dispose(),wt.dispose(),B.dispose(),Fe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Bn),ee.removeEventListener("sessionend",Gn),An.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ne=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),ne=!1;const T=Dt.autoReset,G=Le.enabled,Y=Le.autoUpdate,$=Le.needsUpdate,V=Le.type;be(),Dt.autoReset=T,Le.enabled=G,Le.autoUpdate=Y,Le.needsUpdate=$,Le.type=V}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){const G=T.target;G.removeEventListener("dispose",We),ft(G)}function ft(T){Wt(T),Ge.remove(T)}function Wt(T){const G=Ge.get(T).programs;G!==void 0&&(G.forEach(function(Y){Fe.releaseProgram(Y)}),T.isShaderMaterial&&Fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Y,$,V,me){G===null&&(G=Bt);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Pe=ma(T,G,Y,$,V);Ie.setMaterial($,Se);let De=Y.index,Qe=1;if($.wireframe===!0){if(De=j.getWireframeAttribute(Y),De===void 0)return;Qe=2}const $e=Y.drawRange,Ve=Y.attributes.position;let _t=$e.start*Qe,St=($e.start+$e.count)*Qe;me!==null&&(_t=Math.max(_t,me.start*Qe),St=Math.min(St,(me.start+me.count)*Qe)),De!==null?(_t=Math.max(_t,0),St=Math.min(St,De.count)):Ve!=null&&(_t=Math.max(_t,0),St=Math.min(St,Ve.count));const Gt=St-_t;if(Gt<0||Gt===1/0)return;wt.setup(V,$,Pe,Y,De);let dt,ct=we;if(De!==null&&(dt=se.get(De),ct=gt,ct.setIndex(dt)),V.isMesh)$.wireframe===!0?(Ie.setLineWidth($.wireframeLinewidth*ot()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(V.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),Ie.setLineWidth(ke*ot()),V.isLineSegments?ct.setMode(U.LINES):V.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else V.isPoints?ct.setMode(U.POINTS):V.isSprite&&ct.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ke=V._multiDrawStarts,qt=V._multiDrawCounts,At=V._multiDrawCount,sn=De?se.get(De).bytesPerElement:1,kn=Ge.get($).currentProgram.getUniforms();for(let Jt=0;Jt<At;Jt++)kn.setValue(U,"_gl_DrawID",Jt),ct.render(ke[Jt]/sn,qt[Jt])}else if(V.isInstancedMesh)ct.renderInstances(_t,Gt,V.count);else if(Y.isInstancedBufferGeometry){const ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,qt=Math.min(Y.instanceCount,ke);ct.renderInstances(_t,Gt,qt)}else ct.render(_t,Gt)};function Rt(T,G,Y){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Bi(T,G,Y),T.side=er,T.needsUpdate=!0,Bi(T,G,Y),T.side=Rn):Bi(T,G,Y)}this.compile=function(T,G,Y=null){Y===null&&(Y=T),m=Ye.get(Y),m.init(G),F.push(m),Y.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const $=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const me=V.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const Pe=me[Se];Rt(Pe,Y,V),$.add(Pe)}else Rt(me,Y,V),$.add(me)}),m=F.pop(),$},this.compileAsync=function(T,G,Y=null){const $=this.compile(T,G,Y);return new Promise(V=>{function me(){if($.forEach(function(Se){Ge.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(T);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let un=null;function vn(T){un&&un(T)}function Bn(){An.stop()}function Gn(){An.start()}const An=new $c;An.setAnimationLoop(vn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){un=T,ee.setAnimationLoop(T),T===null?An.stop():An.start()},ee.addEventListener("sessionstart",Bn),ee.addEventListener("sessionend",Gn),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ne===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(G),G=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,G,ie),m=Ye.get(T,F.length),m.init(G),F.push(m),qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ce.setFromProjectionMatrix(qe),Ne=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ne),S=je.get(T,k.length),S.init(),k.push(S),ee.enabled===!0&&ee.isPresenting===!0){const me=P.xr.getDepthSensingMesh();me!==null&&$n(me,G,-1/0,P.sortObjects)}$n(T,G,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort(Ue,Ke),Ct=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ct&&Be.addToRenderList(S,T),this.info.render.frame++,Ee===!0&&he.beginShadows();const Y=m.state.shadowsArray;Le.render(Y,T,G),Ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=S.opaque,V=S.transmissive;if(m.setupLights(),G.isArrayCamera){const me=G.cameras;if(V.length>0)for(let Se=0,Pe=me.length;Se<Pe;Se++){const De=me[Se];Dr($,V,T,De)}Ct&&Be.render(T);for(let Se=0,Pe=me.length;Se<Pe;Se++){const De=me[Se];Pr(S,T,De,De.viewport)}}else V.length>0&&Dr($,V,T,G),Ct&&Be.render(T),Pr(S,T,G);ie!==null&&o===0&&(C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie)),T.isScene===!0&&T.onAfterRender(P,T,G),wt.resetDefaultState(),b=-1,M=null,F.pop(),F.length>0?(m=F[F.length-1],Ee===!0&&he.setGlobalState(P.clippingPlanes,m.state.camera)):m=null,k.pop(),k.length>0?S=k[k.length-1]:S=null};function $n(T,G,Y,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ce.intersectsSprite(T)){$&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);const Se=te.update(T),Pe=T.material;Pe.visible&&S.push(T,Se,Pe,Y,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ce.intersectsObject(T))){const Se=te.update(T),Pe=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Pe)){const De=Se.groups;for(let Qe=0,$e=De.length;Qe<$e;Qe++){const Ve=De[Qe],_t=Pe[Ve.materialIndex];_t&&_t.visible&&S.push(T,Se,_t,Y,He.z,Ve)}}else Pe.visible&&S.push(T,Se,Pe,Y,He.z,null)}}const me=T.children;for(let Se=0,Pe=me.length;Se<Pe;Se++)$n(me[Se],G,Y,$)}function Pr(T,G,Y,$){const V=T.opaque,me=T.transmissive,Se=T.transparent;m.setupLightsView(Y),Ee===!0&&he.setGlobalState(P.clippingPlanes,Y),$&&Ie.viewport(W.copy($)),V.length>0&&Hi(V,G,Y),me.length>0&&Hi(me,G,Y),Se.length>0&&Hi(Se,G,Y),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Dr(T,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Ji(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?ua:Pi,minFilter:Si,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const me=m.state.transmissionRenderTarget[$.id],Se=$.viewport||W;me.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);const Pe=P.getRenderTarget();P.setRenderTarget(me),P.getClearColor(fe),_e=P.getClearAlpha(),_e<1&&P.setClearColor(16777215,.5),P.clear(),Ct&&Be.render(Y);const De=P.toneMapping;P.toneMapping=ci;const Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Ee===!0&&he.setGlobalState(P.clippingPlanes,$),Hi(T,Y,$),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ve=0,_t=G.length;Ve<_t;Ve++){const St=G[Ve],Gt=St.object,dt=St.geometry,ct=St.material,ke=St.group;if(ct.side===Rn&&Gt.layers.test($.layers)){const qt=ct.side;ct.side=Mn,ct.needsUpdate=!0,sr(Gt,Y,$,dt,ct,ke),ct.side=qt,ct.needsUpdate=!0,$e=!0}}$e===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}P.setRenderTarget(Pe),P.setClearColor(fe,_e),Qe!==void 0&&($.viewport=Qe),P.toneMapping=De}function Hi(T,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,me=T.length;V<me;V++){const Se=T[V],Pe=Se.object,De=Se.geometry,Qe=Se.group;let $e=Se.material;$e.allowOverride===!0&&$!==null&&($e=$),Pe.layers.test(Y.layers)&&sr(Pe,G,Y,De,$e,Qe)}}function sr(T,G,Y,$,V,me){T.onBeforeRender(P,G,Y,$,V,me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(P,G,Y,$,T,me),V.transparent===!0&&V.side===Rn&&V.forceSinglePass===!1?(V.side=Mn,V.needsUpdate=!0,P.renderBufferDirect(Y,G,$,V,T,me),V.side=er,V.needsUpdate=!0,P.renderBufferDirect(Y,G,$,V,T,me),V.side=Rn):P.renderBufferDirect(Y,G,$,V,T,me),T.onAfterRender(P,G,Y,$,V,me)}function Bi(T,G,Y){G.isScene!==!0&&(G=Bt);const $=Ge.get(T),V=m.state.lights,me=m.state.shadowsArray,Se=V.state.version,Pe=Fe.getParameters(T,V.state,me,G,Y),De=Fe.getProgramCacheKey(Pe);let Qe=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?q:v).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",We),Qe=new Map,$.programs=Qe);let $e=Qe.get(De);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Se)return cr(T,Pe),$e}else Pe.uniforms=Fe.getUniforms(T),T.onBeforeCompile(Pe,P),$e=Fe.acquireProgram(Pe,De),Qe.set(De,$e),$.uniforms=Pe.uniforms;const Ve=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=he.uniform),cr(T,Pe),$.needsLights=Nr(T),$.lightsStateVersion=Se,$.needsLights&&(Ve.ambientLightColor.value=V.state.ambient,Ve.lightProbe.value=V.state.probe,Ve.directionalLights.value=V.state.directional,Ve.directionalLightShadows.value=V.state.directionalShadow,Ve.spotLights.value=V.state.spot,Ve.spotLightShadows.value=V.state.spotShadow,Ve.rectAreaLights.value=V.state.rectArea,Ve.ltc_1.value=V.state.rectAreaLTC1,Ve.ltc_2.value=V.state.rectAreaLTC2,Ve.pointLights.value=V.state.point,Ve.pointLightShadows.value=V.state.pointShadow,Ve.hemisphereLights.value=V.state.hemi,Ve.directionalShadowMap.value=V.state.directionalShadowMap,Ve.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ve.spotShadowMap.value=V.state.spotShadowMap,Ve.spotLightMatrix.value=V.state.spotLightMatrix,Ve.spotLightMap.value=V.state.spotLightMap,Ve.pointShadowMap.value=V.state.pointShadowMap,Ve.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function Ir(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=jr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function cr(T,G){const Y=Ge.get(T);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function ma(T,G,Y,$,V){G.isScene!==!0&&(G=Bt),C.resetTextureUnits();const me=G.fog,Se=$.isMeshStandardMaterial?G.environment:null,Pe=ie===null?P.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:_n,De=($.isMeshStandardMaterial?q:v).get($.envMap||Se),Qe=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color;let Gt=ci;$.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Gt=P.toneMapping);const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=dt!==void 0?dt.length:0,ke=Ge.get($),qt=m.state.lights;if(Ee===!0&&(Ne===!0||T!==M)){const en=T===M&&$.id===b;he.setState($,T,en)}let At=!1;$.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==qt.state.version||ke.outputColorSpace!==Pe||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==De||$.fog===!0&&ke.fog!==me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==he.numPlanes||ke.numIntersection!==he.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==$e||ke.morphTargets!==Ve||ke.morphNormals!==_t||ke.morphColors!==St||ke.toneMapping!==Gt||ke.morphTargetsCount!==ct)&&(At=!0):(At=!0,ke.__version=$.version);let sn=ke.currentProgram;At===!0&&(sn=Bi($,G,V));let kn=!1,Jt=!1,Qn=!1;const Ut=sn.getUniforms(),fn=ke.uniforms;if(Ie.useProgram(sn.program)&&(kn=!0,Jt=!0,Qn=!0),$.id!==b&&(b=$.id,Jt=!0),kn||M!==T){Ie.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),$l(Me),Zl(Me),Ut.setValue(U,"projectionMatrix",Me)):Ut.setValue(U,"projectionMatrix",T.projectionMatrix),Ut.setValue(U,"viewMatrix",T.matrixWorldInverse);const zt=Ut.map.cameraPosition;zt!==void 0&&zt.setValue(U,Et.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Jt=!0,Qn=!0)}if(V.isSkinnedMesh){Ut.setOptional(U,V,"bindMatrix"),Ut.setOptional(U,V,"bindMatrixInverse");const en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ut.setValue(U,"boneTexture",en.boneTexture,C))}V.isBatchedMesh&&(Ut.setOptional(U,V,"batchingTexture"),Ut.setValue(U,"batchingTexture",V._matricesTexture,C),Ut.setOptional(U,V,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",V._indirectTexture,C),Ut.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",V._colorsTexture,C));const Ht=Y.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&ze.update(V,Y,sn),(Jt||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,Ut.setValue(U,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(fn.envMap.value=De,fn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(fn.envMapIntensity.value=G.environmentIntensity),Jt&&(Ut.setValue(U,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&Zn(fn,Qn),me&&$.fog===!0&&Ae.refreshFogUniforms(fn,me),Ae.refreshMaterialUniforms(fn,$,oe,ge,m.state.transmissionRenderTarget[T.id]),jr.upload(U,Ir(ke),fn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(jr.upload(U,Ir(ke),fn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ut.setValue(U,"center",V.center),Ut.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ut.setValue(U,"normalMatrix",V.normalMatrix),Ut.setValue(U,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const en=$.uniformsGroups;for(let zt=0,fr=en.length;zt<fr;zt++){const Vn=en[zt];B.update(Vn,sn),B.bind(Vn,sn)}}return sn}function Zn(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Nr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return o},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(T,G,Y){const $=Ge.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=G,Ge.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const Y=Ge.get(T);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const lr=U.createFramebuffer();this.setRenderTarget=function(T,G=0,Y=0){ie=T,z=G,o=Y;let $=!0,V=null,me=!1,Se=!1;if(T){const De=Ge.get(T);if(De.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(De.__hasExternalTextures)C.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&Ge.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Se=!0);const $e=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[G])?V=$e[G][Y]:V=$e[G],me=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[Y]:V=$e,W.copy(T.viewport),de.copy(T.scissor),Q=T.scissorTest}else W.copy(it).multiplyScalar(oe).floor(),de.copy(xt).multiplyScalar(oe).floor(),Q=Nt;if(Y!==0&&(V=lr),Ie.bindFramebuffer(U.FRAMEBUFFER,V)&&$&&Ie.drawBuffers(T,V),Ie.viewport(W),Ie.scissor(de),Ie.setScissorTest(Q),me){const De=Ge.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,Y)}else if(Se){const De=Ge.get(T.texture),Qe=G;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,Y,Qe)}else if(T!==null&&Y!==0){const De=Ge.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,G,Y,$,V,me,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){Ie.bindFramebuffer(U.FRAMEBUFFER,Pe);try{const De=T.texture,Qe=De.format,$e=De.type;if(!st.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&Y>=0&&Y<=T.height-V&&U.readPixels(G,Y,$,V,et.convert(Qe),et.convert($e),me)}finally{const De=ie!==null?Ge.get(ie).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,G,Y,$,V,me,Se){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe)if(G>=0&&G<=T.width-$&&Y>=0&&Y<=T.height-V){Ie.bindFramebuffer(U.FRAMEBUFFER,Pe);const De=T.texture,Qe=De.format,$e=De.type;if(!st.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(G,Y,$,V,et.convert(Qe),et.convert($e),0);const _t=ie!==null?Ge.get(ie).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,_t);const St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ql(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(Ve),U.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,Y=0){const $=Math.pow(2,-Y),V=Math.floor(T.image.width*$),me=Math.floor(T.image.height*$),Se=G!==null?G.x:0,Pe=G!==null?G.y:0;C.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Se,Pe,V,me),Ie.unbindTexture()};const ur=U.createFramebuffer(),Gi=U.createFramebuffer();this.copyTextureToTexture=function(T,G,Y=null,$=null,V=0,me=null){me===null&&(V!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=V,V=0):me=0);let Se,Pe,De,Qe,$e,Ve,_t,St,Gt;const dt=T.isCompressedTexture?T.mipmaps[me]:T.image;if(Y!==null)Se=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,Qe=Y.min.x,$e=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const Ht=Math.pow(2,-V);Se=Math.floor(dt.width*Ht),Pe=Math.floor(dt.height*Ht),T.isDataArrayTexture?De=dt.depth:T.isData3DTexture?De=Math.floor(dt.depth*Ht):De=1,Qe=0,$e=0,Ve=0}$!==null?(_t=$.x,St=$.y,Gt=$.z):(_t=0,St=0,Gt=0);const ct=et.convert(G.format),ke=et.convert(G.type);let qt;G.isData3DTexture?(C.setTexture3D(G,0),qt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),qt=U.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),qt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const At=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=U.getParameter(U.UNPACK_SKIP_PIXELS),Jt=U.getParameter(U.UNPACK_SKIP_ROWS),Qn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,dt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const Ut=T.isDataArrayTexture||T.isData3DTexture,fn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const Ht=Ge.get(T),en=Ge.get(G),zt=Ge.get(Ht.__renderTarget),fr=Ge.get(en.__renderTarget);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,zt.__webglFramebuffer),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,fr.__webglFramebuffer);for(let Vn=0;Vn<De;Vn++)Ut&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,V,Ve+Vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(G).__webglTexture,me,Gt+Vn)),U.blitFramebuffer(Qe,$e,Se,Pe,_t,St,Se,Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ge.has(T)){const Ht=Ge.get(T),en=Ge.get(G);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,ur),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gi);for(let zt=0;zt<De;zt++)Ut?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,V,Ve+zt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,V),fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,me,Gt+zt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,me),V!==0?U.blitFramebuffer(Qe,$e,Se,Pe,_t,St,Se,Pe,U.COLOR_BUFFER_BIT,U.NEAREST):fn?U.copyTexSubImage3D(qt,me,_t,St,Gt+zt,Qe,$e,Se,Pe):U.copyTexSubImage2D(qt,me,_t,St,Qe,$e,Se,Pe);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(qt,me,_t,St,Gt,Se,Pe,De,ct,ke,dt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(qt,me,_t,St,Gt,Se,Pe,De,ct,dt.data):U.texSubImage3D(qt,me,_t,St,Gt,Se,Pe,De,ct,ke,dt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,_t,St,Se,Pe,ct,ke,dt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,_t,St,dt.width,dt.height,ct,dt.data):U.texSubImage2D(U.TEXTURE_2D,me,_t,St,Se,Pe,ct,ke,dt);U.pixelStorei(U.UNPACK_ROW_LENGTH,At),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qn),me===0&&G.generateMipmaps&&U.generateMipmap(qt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Y=null,$=null,V=0){return zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,Y,$,V)},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){z=0,o=0,ie=null,Ie.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Vt._getUnpackColorSpace()}}const pc={type:"change"},Oo={type:"start"},tl={type:"end"},Vr=new pf,hc=new Pc,bg=Math.cos(70*yi.DEG2RAD),Kt=new nt,pn=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},za=1e-6;class Rg extends df{constructor(t,n=null){super(t,n),this.state=Pt.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new na,this._lastTargetPosition=new nt,this._quat=new na().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new nt,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new nt,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cg.bind(this),this._onPointerDown=yg.bind(this),this._onPointerUp=wg.bind(this),this._onContextMenu=Og.bind(this),this._onMouseWheel=Dg.bind(this),this._onKeyDown=Ig.bind(this),this._onTouchStart=Ng.bind(this),this._onTouchMove=Ug.bind(this),this._onMouseDown=Lg.bind(this),this._onMouseMove=Pg.bind(this),this._interceptControlDown=Fg.bind(this),this._interceptControlUp=Hg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pc),this.update(),this.state=Pt.NONE}update(t=null){const n=this.object.position;Kt.copy(n).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(a)&&isFinite(c)&&(a<-Math.PI?a+=pn:a>Math.PI&&(a-=pn),c<-Math.PI?c+=pn:c>Math.PI&&(c-=pn),a<=c?this._spherical.theta=Math.max(a,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+c)/2?Math.max(a,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=f!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const d=Kt.length();f=this._clampDistance(d*this._scale);const g=d-f;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),l=!!g}else if(this.object.isOrthographicCamera){const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=g!==this.object.zoom;const E=new nt(this._mouse.x,this._mouse.y,0);E.unproject(this.object),this.object.position.sub(E).add(d),this.object.updateMatrixWorld(),f=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Vr.origin.copy(this.object.position),Vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vr.direction))<bg?this.object.lookAt(this.target):(hc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vr.intersectPlane(hc,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>za||8*(1-this._lastQuaternion.dot(this.object.quaternion))>za||this._lastTargetPosition.distanceToSquared(this.target)>za?(this.dispatchEvent(pc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){Kt.setFromMatrixColumn(n,0),Kt.multiplyScalar(-t),this._panOffset.add(Kt)}_panUp(t,n){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(n,1):(Kt.setFromMatrixColumn(n,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(t),this._panOffset.add(Kt)}_pan(t,n){const a=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;Kt.copy(c).sub(this.target);let l=Kt.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*l/a.clientHeight,this.object.matrix),this._panUp(2*n*l/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),c=t-a.left,l=n-a.top,f=a.width,d=a.height;this._mouse.x=c/f*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/n.clientHeight),this._rotateUp(pn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),c=.5*(t.pageY+n.y);this._rotateStart.set(a,c)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),c=.5*(t.pageY+n.y);this._panStart.set(a,c)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,c=t.pageY-n.y,l=Math.sqrt(a*a+c*c);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),c=.5*(t.pageX+a.x),l=.5*(t.pageY+a.y);this._rotateEnd.set(c,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/n.clientHeight),this._rotateUp(pn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),c=.5*(t.pageY+n.y);this._panEnd.set(a,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,c=t.pageY-n.y,l=Math.sqrt(a*a+c*c);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+n.x)*.5,d=(t.pageY+n.y)*.5;this._updateZoomParameters(f,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new It,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,a={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function yg(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Cg(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function wg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tl),this.state=Pt.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Lg(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Pt.DOLLY;break;case Zi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Pt.ROTATE}break;case Zi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Oo)}function Pg(e){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Dg(e){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(e.preventDefault(),this.dispatchEvent(Oo),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(tl))}function Ig(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ng(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Pt.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Pt.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Oo)}function Ug(e){switch(this._trackPointer(e),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Pt.NONE}}function Og(e){this.enabled!==!1&&e.preventDefault()}function Fg(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hg(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mc(e,t){if(t===hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===co||t===zc){let n=e.getIndex();if(n===null){const f=[],d=e.getAttribute("position");if(d!==void 0){for(let g=0;g<d.count;g++)f.push(g);e.setIndex(f),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const a=n.count-2,c=[];if(t===co)for(let f=1;f<=a;f++)c.push(n.getX(0)),c.push(n.getX(f)),c.push(n.getX(f+1));else for(let f=0;f<a;f++)f%2===0?(c.push(n.getX(f)),c.push(n.getX(f+1)),c.push(n.getX(f+2))):(c.push(n.getX(f+2)),c.push(n.getX(f+1)),c.push(n.getX(f)));c.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const l=e.clone();return l.setIndex(c),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}class Bg extends mf{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new zg(n)}),this.register(function(n){return new Xg(n)}),this.register(function(n){return new e_(n)}),this.register(function(n){return new t_(n)}),this.register(function(n){return new n_(n)}),this.register(function(n){return new jg(n)}),this.register(function(n){return new Kg(n)}),this.register(function(n){return new Yg(n)}),this.register(function(n){return new $g(n)}),this.register(function(n){return new Wg(n)}),this.register(function(n){return new Zg(n)}),this.register(function(n){return new qg(n)}),this.register(function(n){return new Jg(n)}),this.register(function(n){return new Qg(n)}),this.register(function(n){return new kg(n)}),this.register(function(n){return new i_(n)}),this.register(function(n){return new r_(n)})}load(t,n,a,c){const l=this;let f;if(this.resourcePath!=="")f=this.resourcePath;else if(this.path!==""){const E=Tr.extractUrlBase(t);f=Tr.resolveURL(E,this.path)}else f=Tr.extractUrlBase(t);this.manager.itemStart(t);const d=function(E){c?c(E):console.error(E),l.manager.itemError(t),l.manager.itemEnd(t)},g=new Xc(this.manager);g.setPath(this.path),g.setResponseType("arraybuffer"),g.setRequestHeader(this.requestHeader),g.setWithCredentials(this.withCredentials),g.load(t,function(E){try{l.parse(E,f,function(A){n(A),l.manager.itemEnd(t)},d)}catch(A){d(A)}},a,d)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,n,a,c){let l;const f={},d={},g=new TextDecoder;if(typeof t=="string")l=JSON.parse(t);else if(t instanceof ArrayBuffer)if(g.decode(new Uint8Array(t,0,4))===nl){try{f[mt.KHR_BINARY_GLTF]=new a_(t)}catch(x){c&&c(x);return}l=JSON.parse(f[mt.KHR_BINARY_GLTF].content)}else l=JSON.parse(g.decode(t));else l=t;if(l.asset===void 0||l.asset.version[0]<2){c&&c(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const E=new v_(l,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});E.fileLoader.setRequestHeader(this.requestHeader);for(let A=0;A<this.pluginCallbacks.length;A++){const x=this.pluginCallbacks[A](E);x.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),d[x.name]=x,f[x.name]=!0}if(l.extensionsUsed)for(let A=0;A<l.extensionsUsed.length;++A){const x=l.extensionsUsed[A],y=l.extensionsRequired||[];switch(x){case mt.KHR_MATERIALS_UNLIT:f[x]=new Vg;break;case mt.KHR_DRACO_MESH_COMPRESSION:f[x]=new o_(l,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:f[x]=new s_;break;case mt.KHR_MESH_QUANTIZATION:f[x]=new c_;break;default:y.indexOf(x)>=0&&d[x]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+x+'".')}}E.setExtensions(f),E.setPlugins(d),E.parse(a,c)}parseAsync(t,n){const a=this;return new Promise(function(c,l){a.parse(t,n,c,l)})}}function Gg(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}const mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kg{constructor(t){this.parser=t,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,n=this.parser.json.nodes||[];for(let a=0,c=n.length;a<c;a++){const l=n[a];l.extensions&&l.extensions[this.name]&&l.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,l.extensions[this.name].light)}}_loadLight(t){const n=this.parser,a="light:"+t;let c=n.cache.get(a);if(c)return c;const l=n.json,g=((l.extensions&&l.extensions[this.name]||{}).lights||[])[t];let E;const A=new yt(16777215);g.color!==void 0&&A.setRGB(g.color[0],g.color[1],g.color[2],_n);const x=g.range!==void 0?g.range:0;switch(g.type){case"directional":E=new vf(A),E.target.position.set(0,0,-1),E.add(E.target);break;case"point":E=new _f(A),E.distance=x;break;case"spot":E=new gf(A),E.distance=x,g.spot=g.spot||{},g.spot.innerConeAngle=g.spot.innerConeAngle!==void 0?g.spot.innerConeAngle:0,g.spot.outerConeAngle=g.spot.outerConeAngle!==void 0?g.spot.outerConeAngle:Math.PI/4,E.angle=g.spot.outerConeAngle,E.penumbra=1-g.spot.innerConeAngle/g.spot.outerConeAngle,E.target.position.set(0,0,-1),E.add(E.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+g.type)}return E.position.set(0,0,0),qn(E,g),g.intensity!==void 0&&(E.intensity=g.intensity),E.name=n.createUniqueName(g.name||"light_"+t),c=Promise.resolve(E),n.cache.add(a,c),c}getDependency(t,n){if(t==="light")return this._loadLight(n)}createNodeAttachment(t){const n=this,a=this.parser,l=a.json.nodes[t],d=(l.extensions&&l.extensions[this.name]||{}).light;return d===void 0?null:this._loadLight(d).then(function(g){return a._getNodeRef(n.cache,d,g)})}}class Vg{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ai}extendParams(t,n,a){const c=[];t.color=new yt(1,1,1),t.opacity=1;const l=n.pbrMetallicRoughness;if(l){if(Array.isArray(l.baseColorFactor)){const f=l.baseColorFactor;t.color.setRGB(f[0],f[1],f[2],_n),t.opacity=f[3]}l.baseColorTexture!==void 0&&c.push(a.assignTexture(t,"map",l.baseColorTexture,Li))}return Promise.all(c)}}class Wg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){const c=this.parser.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name].emissiveStrength;return l!==void 0&&(n.emissiveIntensity=l),Promise.resolve()}}class zg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];if(f.clearcoatFactor!==void 0&&(n.clearcoat=f.clearcoatFactor),f.clearcoatTexture!==void 0&&l.push(a.assignTexture(n,"clearcoatMap",f.clearcoatTexture)),f.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=f.clearcoatRoughnessFactor),f.clearcoatRoughnessTexture!==void 0&&l.push(a.assignTexture(n,"clearcoatRoughnessMap",f.clearcoatRoughnessTexture)),f.clearcoatNormalTexture!==void 0&&(l.push(a.assignTexture(n,"clearcoatNormalMap",f.clearcoatNormalTexture)),f.clearcoatNormalTexture.scale!==void 0)){const d=f.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new It(d,d)}return Promise.all(l)}}class Xg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const c=this.parser.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name];return n.dispersion=l.dispersion!==void 0?l.dispersion:0,Promise.resolve()}}class qg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.iridescenceFactor!==void 0&&(n.iridescence=f.iridescenceFactor),f.iridescenceTexture!==void 0&&l.push(a.assignTexture(n,"iridescenceMap",f.iridescenceTexture)),f.iridescenceIor!==void 0&&(n.iridescenceIOR=f.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),f.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=f.iridescenceThicknessMinimum),f.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=f.iridescenceThicknessMaximum),f.iridescenceThicknessTexture!==void 0&&l.push(a.assignTexture(n,"iridescenceThicknessMap",f.iridescenceThicknessTexture)),Promise.all(l)}}class jg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[];n.sheenColor=new yt(0,0,0),n.sheenRoughness=0,n.sheen=1;const f=c.extensions[this.name];if(f.sheenColorFactor!==void 0){const d=f.sheenColorFactor;n.sheenColor.setRGB(d[0],d[1],d[2],_n)}return f.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=f.sheenRoughnessFactor),f.sheenColorTexture!==void 0&&l.push(a.assignTexture(n,"sheenColorMap",f.sheenColorTexture,Li)),f.sheenRoughnessTexture!==void 0&&l.push(a.assignTexture(n,"sheenRoughnessMap",f.sheenRoughnessTexture)),Promise.all(l)}}class Kg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.transmissionFactor!==void 0&&(n.transmission=f.transmissionFactor),f.transmissionTexture!==void 0&&l.push(a.assignTexture(n,"transmissionMap",f.transmissionTexture)),Promise.all(l)}}class Yg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];n.thickness=f.thicknessFactor!==void 0?f.thicknessFactor:0,f.thicknessTexture!==void 0&&l.push(a.assignTexture(n,"thicknessMap",f.thicknessTexture)),n.attenuationDistance=f.attenuationDistance||1/0;const d=f.attenuationColor||[1,1,1];return n.attenuationColor=new yt().setRGB(d[0],d[1],d[2],_n),Promise.all(l)}}class $g{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const c=this.parser.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name];return n.ior=l.ior!==void 0?l.ior:1.5,Promise.resolve()}}class Zg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];n.specularIntensity=f.specularFactor!==void 0?f.specularFactor:1,f.specularTexture!==void 0&&l.push(a.assignTexture(n,"specularIntensityMap",f.specularTexture));const d=f.specularColorFactor||[1,1,1];return n.specularColor=new yt().setRGB(d[0],d[1],d[2],_n),f.specularColorTexture!==void 0&&l.push(a.assignTexture(n,"specularColorMap",f.specularColorTexture,Li)),Promise.all(l)}}class Qg{constructor(t){this.parser=t,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return n.bumpScale=f.bumpFactor!==void 0?f.bumpFactor:1,f.bumpTexture!==void 0&&l.push(a.assignTexture(n,"bumpMap",f.bumpTexture)),Promise.all(l)}}class Jg{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const a=this.parser.json.materials[t];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(t,n){const a=this.parser,c=a.json.materials[t];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.anisotropyStrength!==void 0&&(n.anisotropy=f.anisotropyStrength),f.anisotropyRotation!==void 0&&(n.anisotropyRotation=f.anisotropyRotation),f.anisotropyTexture!==void 0&&l.push(a.assignTexture(n,"anisotropyMap",f.anisotropyTexture)),Promise.all(l)}}class e_{constructor(t){this.parser=t,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(t){const n=this.parser,a=n.json,c=a.textures[t];if(!c.extensions||!c.extensions[this.name])return null;const l=c.extensions[this.name],f=n.options.ktx2Loader;if(!f){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(t,l.source,f)}}class t_{constructor(t){this.parser=t,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(t){const n=this.name,a=this.parser,c=a.json,l=c.textures[t];if(!l.extensions||!l.extensions[n])return null;const f=l.extensions[n],d=c.images[f.source];let g=a.textureLoader;if(d.uri){const E=a.options.manager.getHandler(d.uri);E!==null&&(g=E)}return a.loadTextureImage(t,f.source,g)}}class n_{constructor(t){this.parser=t,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(t){const n=this.name,a=this.parser,c=a.json,l=c.textures[t];if(!l.extensions||!l.extensions[n])return null;const f=l.extensions[n],d=c.images[f.source];let g=a.textureLoader;if(d.uri){const E=a.options.manager.getHandler(d.uri);E!==null&&(g=E)}return a.loadTextureImage(t,f.source,g)}}class i_{constructor(t){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const n=this.parser.json,a=n.bufferViews[t];if(a.extensions&&a.extensions[this.name]){const c=a.extensions[this.name],l=this.parser.getDependency("buffer",c.buffer),f=this.parser.options.meshoptDecoder;if(!f||!f.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return l.then(function(d){const g=c.byteOffset||0,E=c.byteLength||0,A=c.count,x=c.byteStride,y=new Uint8Array(d,g,E);return f.decodeGltfBufferAsync?f.decodeGltfBufferAsync(A,x,y,c.mode,c.filter).then(function(L){return L.buffer}):f.ready.then(function(){const L=new ArrayBuffer(A*x);return f.decodeGltfBuffer(new Uint8Array(L),A,x,y,c.mode,c.filter),L})})}else return null}}class r_{constructor(t){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const n=this.parser.json,a=n.nodes[t];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const c=n.meshes[a.mesh];for(const E of c.primitives)if(E.mode!==xn.TRIANGLES&&E.mode!==xn.TRIANGLE_STRIP&&E.mode!==xn.TRIANGLE_FAN&&E.mode!==void 0)return null;const f=a.extensions[this.name].attributes,d=[],g={};for(const E in f)d.push(this.parser.getDependency("accessor",f[E]).then(A=>(g[E]=A,g[E])));return d.length<1?null:(d.push(this.parser.createNodeMesh(t)),Promise.all(d).then(E=>{const A=E.pop(),x=A.isGroup?A.children:[A],y=E[0].count,L=[];for(const N of x){const I=new Un,S=new nt,m=new na,k=new nt(1,1,1),F=new Ef(N.geometry,N.material,y);for(let P=0;P<y;P++)g.TRANSLATION&&S.fromBufferAttribute(g.TRANSLATION,P),g.ROTATION&&m.fromBufferAttribute(g.ROTATION,P),g.SCALE&&k.fromBufferAttribute(g.SCALE,P),F.setMatrixAt(P,I.compose(S,m,k));for(const P in g)if(P==="_COLOR_0"){const ne=g[P];F.instanceColor=new Sf(ne.array,ne.itemSize,ne.normalized)}else P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"&&N.geometry.setAttribute(P,g[P]);qc.prototype.copy.call(F,N),this.parser.assignFinalMaterial(F),L.push(F)}return A.isGroup?(A.clear(),A.add(...L),A):L[0]}))}}const nl="glTF",vr=12,gc={JSON:1313821514,BIN:5130562};class a_{constructor(t){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(t,0,vr),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==nl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const c=this.header.length-vr,l=new DataView(t,vr);let f=0;for(;f<c;){const d=l.getUint32(f,!0);f+=4;const g=l.getUint32(f,!0);if(f+=4,g===gc.JSON){const E=new Uint8Array(t,vr+f,d);this.content=a.decode(E)}else if(g===gc.BIN){const E=vr+f;this.body=t.slice(E,E+d)}f+=d}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class o_{constructor(t,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){const a=this.json,c=this.dracoLoader,l=t.extensions[this.name].bufferView,f=t.extensions[this.name].attributes,d={},g={},E={};for(const A in f){const x=uo[A]||A.toLowerCase();d[x]=f[A]}for(const A in t.attributes){const x=uo[A]||A.toLowerCase();if(f[A]!==void 0){const y=a.accessors[t.attributes[A]],L=Qi[y.componentType];E[x]=L.name,g[x]=y.normalized===!0}}return n.getDependency("bufferView",l).then(function(A){return new Promise(function(x,y){c.decodeDracoFile(A,function(L){for(const N in L.attributes){const I=L.attributes[N],S=g[N];S!==void 0&&(I.normalized=S)}x(L)},d,E,_n,y)})})}}class s_{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){return(n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0||(t=t.clone(),n.texCoord!==void 0&&(t.channel=n.texCoord),n.offset!==void 0&&t.offset.fromArray(n.offset),n.rotation!==void 0&&(t.rotation=n.rotation),n.scale!==void 0&&t.repeat.fromArray(n.scale),t.needsUpdate=!0),t}}class c_{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class il extends Of{constructor(t,n,a,c){super(t,n,a,c)}copySampleValue_(t){const n=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c*3+c;for(let f=0;f!==c;f++)n[f]=a[l+f];return n}interpolate_(t,n,a,c){const l=this.resultBuffer,f=this.sampleValues,d=this.valueSize,g=d*2,E=d*3,A=c-n,x=(a-n)/A,y=x*x,L=y*x,N=t*E,I=N-E,S=-2*L+3*y,m=L-y,k=1-S,F=m-y+x;for(let P=0;P!==d;P++){const ne=f[I+P+d],z=f[I+P+g]*A,o=f[N+P+d],ie=f[N+P]*A;l[P]=k*ne+F*z+S*o+m*ie}return l}}const l_=new na;class u_ extends il{interpolate_(t,n,a,c){const l=super.interpolate_(t,n,a,c);return l_.fromArray(l).normalize().toArray(l),l}}const xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Qi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_c={9728:Ai,9729:Kn,9984:wc,9985:Xr,9986:Er,9987:Si},vc={33071:Cc,33648:yc,10497:Jr},Xa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},f_={CUBICSPLINE:void 0,LINEAR:Yc,STEP:Nf},qa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d_(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Kc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:er})),e.DefaultMaterial}function _i(e,t,n){for(const a in n.extensions)e[a]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[a]=n.extensions[a])}function qn(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function p_(e,t,n){let a=!1,c=!1,l=!1;for(let E=0,A=t.length;E<A;E++){const x=t[E];if(x.POSITION!==void 0&&(a=!0),x.NORMAL!==void 0&&(c=!0),x.COLOR_0!==void 0&&(l=!0),a&&c&&l)break}if(!a&&!c&&!l)return Promise.resolve(e);const f=[],d=[],g=[];for(let E=0,A=t.length;E<A;E++){const x=t[E];if(a){const y=x.POSITION!==void 0?n.getDependency("accessor",x.POSITION):e.attributes.position;f.push(y)}if(c){const y=x.NORMAL!==void 0?n.getDependency("accessor",x.NORMAL):e.attributes.normal;d.push(y)}if(l){const y=x.COLOR_0!==void 0?n.getDependency("accessor",x.COLOR_0):e.attributes.color;g.push(y)}}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(g)]).then(function(E){const A=E[0],x=E[1],y=E[2];return a&&(e.morphAttributes.position=A),c&&(e.morphAttributes.normal=x),l&&(e.morphAttributes.color=y),e.morphTargetsRelative=!0,e})}function h_(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,a=t.weights.length;n<a;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){const n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let a=0,c=n.length;a<c;a++)e.morphTargetDictionary[n[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m_(e){let t;const n=e.extensions&&e.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(n?t="draco:"+n.bufferView+":"+n.indices+":"+ja(n.attributes):t=e.indices+":"+ja(e.attributes)+":"+e.mode,e.targets!==void 0)for(let a=0,c=e.targets.length;a<c;a++)t+=":"+ja(e.targets[a]);return t}function ja(e){let t="";const n=Object.keys(e).sort();for(let a=0,c=n.length;a<c;a++)t+=n[a]+":"+e[n[a]]+";";return t}function fo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g_(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const __=new Un;class v_{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Gg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,c=-1,l=!1,f=-1;if(typeof navigator<"u"){const d=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(d)===!0;const g=d.match(/Version\/(\d+)/);c=a&&g?parseInt(g[1],10):-1,l=d.indexOf("Firefox")>-1,f=l?d.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&c<17||l&&f<98?this.textureLoader=new jc(this.options.manager):this.textureLoader=new Tf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){const a=this,c=this.json,l=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(f){return f._markDefs&&f._markDefs()}),Promise.all(this._invokeAll(function(f){return f.beforeRoot&&f.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(f){const d={scene:f[0][c.scene||0],scenes:f[0],animations:f[1],cameras:f[2],asset:c.asset,parser:a,userData:{}};return _i(l,d,c),qn(d,c),Promise.all(a._invokeAll(function(g){return g.afterRoot&&g.afterRoot(d)})).then(function(){for(const g of d.scenes)g.updateMatrixWorld();t(d)})}).catch(n)}_markDefs(){const t=this.json.nodes||[],n=this.json.skins||[],a=this.json.meshes||[];for(let c=0,l=n.length;c<l;c++){const f=n[c].joints;for(let d=0,g=f.length;d<g;d++)t[f[d]].isBone=!0}for(let c=0,l=t.length;c<l;c++){const f=t[c];f.mesh!==void 0&&(this._addNodeRef(this.meshCache,f.mesh),f.skin!==void 0&&(a[f.mesh].isSkinnedMesh=!0)),f.camera!==void 0&&this._addNodeRef(this.cameraCache,f.camera)}}_addNodeRef(t,n){n!==void 0&&(t.refs[n]===void 0&&(t.refs[n]=t.uses[n]=0),t.refs[n]++)}_getNodeRef(t,n,a){if(t.refs[n]<=1)return a;const c=a.clone(),l=(f,d)=>{const g=this.associations.get(f);g!=null&&this.associations.set(d,g);for(const[E,A]of f.children.entries())l(A,d.children[E])};return l(a,c),c.name+="_instance_"+t.uses[n]++,c}_invokeOne(t){const n=Object.values(this.plugins);n.push(this);for(let a=0;a<n.length;a++){const c=t(n[a]);if(c)return c}return null}_invokeAll(t){const n=Object.values(this.plugins);n.unshift(this);const a=[];for(let c=0;c<n.length;c++){const l=t(n[c]);l&&a.push(l)}return a}getDependency(t,n){const a=t+":"+n;let c=this.cache.get(a);if(!c){switch(t){case"scene":c=this.loadScene(n);break;case"node":c=this._invokeOne(function(l){return l.loadNode&&l.loadNode(n)});break;case"mesh":c=this._invokeOne(function(l){return l.loadMesh&&l.loadMesh(n)});break;case"accessor":c=this.loadAccessor(n);break;case"bufferView":c=this._invokeOne(function(l){return l.loadBufferView&&l.loadBufferView(n)});break;case"buffer":c=this.loadBuffer(n);break;case"material":c=this._invokeOne(function(l){return l.loadMaterial&&l.loadMaterial(n)});break;case"texture":c=this._invokeOne(function(l){return l.loadTexture&&l.loadTexture(n)});break;case"skin":c=this.loadSkin(n);break;case"animation":c=this._invokeOne(function(l){return l.loadAnimation&&l.loadAnimation(n)});break;case"camera":c=this.loadCamera(n);break;default:if(c=this._invokeOne(function(l){return l!=this&&l.getDependency&&l.getDependency(t,n)}),!c)throw new Error("Unknown type: "+t);break}this.cache.add(a,c)}return c}getDependencies(t){let n=this.cache.get(t);if(!n){const a=this,c=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(c.map(function(l,f){return a.getDependency(t,f)})),this.cache.add(t,n)}return n}loadBuffer(t){const n=this.json.buffers[t],a=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);const c=this.options;return new Promise(function(l,f){a.load(Tr.resolveURL(n.uri,c.path),l,void 0,function(){f(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){const n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(a){const c=n.byteLength||0,l=n.byteOffset||0;return a.slice(l,l+c)})}loadAccessor(t){const n=this,a=this.json,c=this.json.accessors[t];if(c.bufferView===void 0&&c.sparse===void 0){const f=Xa[c.type],d=Qi[c.componentType],g=c.normalized===!0,E=new d(c.count*f);return Promise.resolve(new bi(E,f,g))}const l=[];return c.bufferView!==void 0?l.push(this.getDependency("bufferView",c.bufferView)):l.push(null),c.sparse!==void 0&&(l.push(this.getDependency("bufferView",c.sparse.indices.bufferView)),l.push(this.getDependency("bufferView",c.sparse.values.bufferView))),Promise.all(l).then(function(f){const d=f[0],g=Xa[c.type],E=Qi[c.componentType],A=E.BYTES_PER_ELEMENT,x=A*g,y=c.byteOffset||0,L=c.bufferView!==void 0?a.bufferViews[c.bufferView].byteStride:void 0,N=c.normalized===!0;let I,S;if(L&&L!==x){const m=Math.floor(y/L),k="InterleavedBuffer:"+c.bufferView+":"+c.componentType+":"+m+":"+c.count;let F=n.cache.get(k);F||(I=new E(d,m*L,c.count*L/A),F=new xf(I,L/A),n.cache.add(k,F)),S=new Uf(F,g,y%L/A,N)}else d===null?I=new E(c.count*g):I=new E(d,y,c.count*g),S=new bi(I,g,N);if(c.sparse!==void 0){const m=Xa.SCALAR,k=Qi[c.sparse.indices.componentType],F=c.sparse.indices.byteOffset||0,P=c.sparse.values.byteOffset||0,ne=new k(f[1],F,c.sparse.count*m),z=new E(f[2],P,c.sparse.count*g);d!==null&&(S=new bi(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let o=0,ie=ne.length;o<ie;o++){const b=ne[o];if(S.setX(b,z[o*g]),g>=2&&S.setY(b,z[o*g+1]),g>=3&&S.setZ(b,z[o*g+2]),g>=4&&S.setW(b,z[o*g+3]),g>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=N}return S})}loadTexture(t){const n=this.json,a=this.options,l=n.textures[t].source,f=n.images[l];let d=this.textureLoader;if(f.uri){const g=a.manager.getHandler(f.uri);g!==null&&(d=g)}return this.loadTextureImage(t,l,d)}loadTextureImage(t,n,a){const c=this,l=this.json,f=l.textures[t],d=l.images[n],g=(d.uri||d.bufferView)+":"+f.sampler;if(this.textureCache[g])return this.textureCache[g];const E=this.loadImageSource(n,a).then(function(A){A.flipY=!1,A.name=f.name||d.name||"",A.name===""&&typeof d.uri=="string"&&d.uri.startsWith("data:image/")===!1&&(A.name=d.uri);const y=(l.samplers||{})[f.sampler]||{};return A.magFilter=_c[y.magFilter]||Kn,A.minFilter=_c[y.minFilter]||Si,A.wrapS=vc[y.wrapS]||Jr,A.wrapT=vc[y.wrapT]||Jr,A.generateMipmaps=!A.isCompressedTexture&&A.minFilter!==Ai&&A.minFilter!==Kn,c.associations.set(A,{textures:t}),A}).catch(function(){return null});return this.textureCache[g]=E,E}loadImageSource(t,n){const a=this,c=this.json,l=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(x=>x.clone());const f=c.images[t],d=self.URL||self.webkitURL;let g=f.uri||"",E=!1;if(f.bufferView!==void 0)g=a.getDependency("bufferView",f.bufferView).then(function(x){E=!0;const y=new Blob([x],{type:f.mimeType});return g=d.createObjectURL(y),g});else if(f.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const A=Promise.resolve(g).then(function(x){return new Promise(function(y,L){let N=y;n.isImageBitmapLoader===!0&&(N=function(I){const S=new ta(I);S.needsUpdate=!0,y(S)}),n.load(Tr.resolveURL(x,l.path),N,void 0,L)})}).then(function(x){return E===!0&&d.revokeObjectURL(g),qn(x,f),x.userData.mimeType=f.mimeType||g_(f.uri),x}).catch(function(x){throw console.error("THREE.GLTFLoader: Couldn't load texture",g),x});return this.sourceCache[t]=A,A}assignTexture(t,n,a,c){const l=this;return this.getDependency("texture",a.index).then(function(f){if(!f)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(f=f.clone(),f.channel=a.texCoord),l.extensions[mt.KHR_TEXTURE_TRANSFORM]){const d=a.extensions!==void 0?a.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(d){const g=l.associations.get(f);f=l.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(f,d),l.associations.set(f,g)}}return c!==void 0&&(f.colorSpace=c),t[n]=f,f})}assignFinalMaterial(t){const n=t.geometry;let a=t.material;const c=n.attributes.tangent===void 0,l=n.attributes.color!==void 0,f=n.attributes.normal===void 0;if(t.isPoints){const d="PointsMaterial:"+a.uuid;let g=this.cache.get(d);g||(g=new Mf,Oa.prototype.copy.call(g,a),g.color.copy(a.color),g.map=a.map,g.sizeAttenuation=!1,this.cache.add(d,g)),a=g}else if(t.isLine){const d="LineBasicMaterial:"+a.uuid;let g=this.cache.get(d);g||(g=new Af,Oa.prototype.copy.call(g,a),g.color.copy(a.color),g.map=a.map,this.cache.add(d,g)),a=g}if(c||l||f){let d="ClonedMaterial:"+a.uuid+":";c&&(d+="derivative-tangents:"),l&&(d+="vertex-colors:"),f&&(d+="flat-shading:");let g=this.cache.get(d);g||(g=a.clone(),l&&(g.vertexColors=!0),f&&(g.flatShading=!0),c&&(g.normalScale&&(g.normalScale.y*=-1),g.clearcoatNormalScale&&(g.clearcoatNormalScale.y*=-1)),this.cache.add(d,g),this.associations.set(g,this.associations.get(a))),a=g}t.material=a}getMaterialType(){return Kc}loadMaterial(t){const n=this,a=this.json,c=this.extensions,l=a.materials[t];let f;const d={},g=l.extensions||{},E=[];if(g[mt.KHR_MATERIALS_UNLIT]){const x=c[mt.KHR_MATERIALS_UNLIT];f=x.getMaterialType(),E.push(x.extendParams(d,l,n))}else{const x=l.pbrMetallicRoughness||{};if(d.color=new yt(1,1,1),d.opacity=1,Array.isArray(x.baseColorFactor)){const y=x.baseColorFactor;d.color.setRGB(y[0],y[1],y[2],_n),d.opacity=y[3]}x.baseColorTexture!==void 0&&E.push(n.assignTexture(d,"map",x.baseColorTexture,Li)),d.metalness=x.metallicFactor!==void 0?x.metallicFactor:1,d.roughness=x.roughnessFactor!==void 0?x.roughnessFactor:1,x.metallicRoughnessTexture!==void 0&&(E.push(n.assignTexture(d,"metalnessMap",x.metallicRoughnessTexture)),E.push(n.assignTexture(d,"roughnessMap",x.metallicRoughnessTexture))),f=this._invokeOne(function(y){return y.getMaterialType&&y.getMaterialType(t)}),E.push(Promise.all(this._invokeAll(function(y){return y.extendMaterialParams&&y.extendMaterialParams(t,d)})))}l.doubleSided===!0&&(d.side=Rn);const A=l.alphaMode||qa.OPAQUE;if(A===qa.BLEND?(d.transparent=!0,d.depthWrite=!1):(d.transparent=!1,A===qa.MASK&&(d.alphaTest=l.alphaCutoff!==void 0?l.alphaCutoff:.5)),l.normalTexture!==void 0&&f!==ai&&(E.push(n.assignTexture(d,"normalMap",l.normalTexture)),d.normalScale=new It(1,1),l.normalTexture.scale!==void 0)){const x=l.normalTexture.scale;d.normalScale.set(x,x)}if(l.occlusionTexture!==void 0&&f!==ai&&(E.push(n.assignTexture(d,"aoMap",l.occlusionTexture)),l.occlusionTexture.strength!==void 0&&(d.aoMapIntensity=l.occlusionTexture.strength)),l.emissiveFactor!==void 0&&f!==ai){const x=l.emissiveFactor;d.emissive=new yt().setRGB(x[0],x[1],x[2],_n)}return l.emissiveTexture!==void 0&&f!==ai&&E.push(n.assignTexture(d,"emissiveMap",l.emissiveTexture,Li)),Promise.all(E).then(function(){const x=new f(d);return l.name&&(x.name=l.name),qn(x,l),n.associations.set(x,{materials:t}),l.extensions&&_i(c,x,l),x})}createUniqueName(t){const n=bf.sanitizeNodeName(t||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(t){const n=this,a=this.extensions,c=this.primitiveCache;function l(d){return a[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(d,n).then(function(g){return Ec(g,d,n)})}const f=[];for(let d=0,g=t.length;d<g;d++){const E=t[d],A=m_(E),x=c[A];if(x)f.push(x.promise);else{let y;E.extensions&&E.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?y=l(E):y=Ec(new Do,E,n),c[A]={primitive:E,promise:y},f.push(y)}}return Promise.all(f)}loadMesh(t){const n=this,a=this.json,c=this.extensions,l=a.meshes[t],f=l.primitives,d=[];for(let g=0,E=f.length;g<E;g++){const A=f[g].material===void 0?d_(this.cache):this.getDependency("material",f[g].material);d.push(A)}return d.push(n.loadGeometries(f)),Promise.all(d).then(function(g){const E=g.slice(0,g.length-1),A=g[g.length-1],x=[];for(let L=0,N=A.length;L<N;L++){const I=A[L],S=f[L];let m;const k=E[L];if(S.mode===xn.TRIANGLES||S.mode===xn.TRIANGLE_STRIP||S.mode===xn.TRIANGLE_FAN||S.mode===void 0)m=l.isSkinnedMesh===!0?new Rf(I,k):new yn(I,k),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),S.mode===xn.TRIANGLE_STRIP?m.geometry=mc(m.geometry,zc):S.mode===xn.TRIANGLE_FAN&&(m.geometry=mc(m.geometry,co));else if(S.mode===xn.LINES)m=new yf(I,k);else if(S.mode===xn.LINE_STRIP)m=new Cf(I,k);else if(S.mode===xn.LINE_LOOP)m=new wf(I,k);else if(S.mode===xn.POINTS)m=new Lf(I,k);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(m.geometry.morphAttributes).length>0&&h_(m,l),m.name=n.createUniqueName(l.name||"mesh_"+t),qn(m,l),S.extensions&&_i(c,m,S),n.assignFinalMaterial(m),x.push(m)}for(let L=0,N=x.length;L<N;L++)n.associations.set(x[L],{meshes:t,primitives:L});if(x.length===1)return l.extensions&&_i(c,x[0],l),x[0];const y=new Fa;l.extensions&&_i(c,y,l),n.associations.set(y,{meshes:t});for(let L=0,N=x.length;L<N;L++)y.add(x[L]);return y})}loadCamera(t){let n;const a=this.json.cameras[t],c=a[a.type];if(!c){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?n=new $i(yi.radToDeg(c.yfov),c.aspectRatio||1,c.znear||1,c.zfar||2e6):a.type==="orthographic"&&(n=new Wc(-c.xmag,c.xmag,c.ymag,-c.ymag,c.znear,c.zfar)),a.name&&(n.name=this.createUniqueName(a.name)),qn(n,a),Promise.resolve(n)}loadSkin(t){const n=this.json.skins[t],a=[];for(let c=0,l=n.joints.length;c<l;c++)a.push(this._loadNodeShallow(n.joints[c]));return n.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",n.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(c){const l=c.pop(),f=c,d=[],g=[];for(let E=0,A=f.length;E<A;E++){const x=f[E];if(x){d.push(x);const y=new Un;l!==null&&y.fromArray(l.array,E*16),g.push(y)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[E])}return new Pf(d,g)})}loadAnimation(t){const n=this.json,a=this,c=n.animations[t],l=c.name?c.name:"animation_"+t,f=[],d=[],g=[],E=[],A=[];for(let x=0,y=c.channels.length;x<y;x++){const L=c.channels[x],N=c.samplers[L.sampler],I=L.target,S=I.node,m=c.parameters!==void 0?c.parameters[N.input]:N.input,k=c.parameters!==void 0?c.parameters[N.output]:N.output;I.node!==void 0&&(f.push(this.getDependency("node",S)),d.push(this.getDependency("accessor",m)),g.push(this.getDependency("accessor",k)),E.push(N),A.push(I))}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(g),Promise.all(E),Promise.all(A)]).then(function(x){const y=x[0],L=x[1],N=x[2],I=x[3],S=x[4],m=[];for(let k=0,F=y.length;k<F;k++){const P=y[k],ne=L[k],z=N[k],o=I[k],ie=S[k];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const b=a._createAnimationTracks(P,ne,z,o,ie);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new Df(l,void 0,m)})}createNodeMesh(t){const n=this.json,a=this,c=n.nodes[t];return c.mesh===void 0?null:a.getDependency("mesh",c.mesh).then(function(l){const f=a._getNodeRef(a.meshCache,c.mesh,l);return c.weights!==void 0&&f.traverse(function(d){if(d.isMesh)for(let g=0,E=c.weights.length;g<E;g++)d.morphTargetInfluences[g]=c.weights[g]}),f})}loadNode(t){const n=this.json,a=this,c=n.nodes[t],l=a._loadNodeShallow(t),f=[],d=c.children||[];for(let E=0,A=d.length;E<A;E++)f.push(a.getDependency("node",d[E]));const g=c.skin===void 0?Promise.resolve(null):a.getDependency("skin",c.skin);return Promise.all([l,Promise.all(f),g]).then(function(E){const A=E[0],x=E[1],y=E[2];y!==null&&A.traverse(function(L){L.isSkinnedMesh&&L.bind(y,__)});for(let L=0,N=x.length;L<N;L++)A.add(x[L]);return A})}_loadNodeShallow(t){const n=this.json,a=this.extensions,c=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const l=n.nodes[t],f=l.name?c.createUniqueName(l.name):"",d=[],g=c._invokeOne(function(E){return E.createNodeMesh&&E.createNodeMesh(t)});return g&&d.push(g),l.camera!==void 0&&d.push(c.getDependency("camera",l.camera).then(function(E){return c._getNodeRef(c.cameraCache,l.camera,E)})),c._invokeAll(function(E){return E.createNodeAttachment&&E.createNodeAttachment(t)}).forEach(function(E){d.push(E)}),this.nodeCache[t]=Promise.all(d).then(function(E){let A;if(l.isBone===!0?A=new If:E.length>1?A=new Fa:E.length===1?A=E[0]:A=new qc,A!==E[0])for(let x=0,y=E.length;x<y;x++)A.add(E[x]);if(l.name&&(A.userData.name=l.name,A.name=f),qn(A,l),l.extensions&&_i(a,A,l),l.matrix!==void 0){const x=new Un;x.fromArray(l.matrix),A.applyMatrix4(x)}else l.translation!==void 0&&A.position.fromArray(l.translation),l.rotation!==void 0&&A.quaternion.fromArray(l.rotation),l.scale!==void 0&&A.scale.fromArray(l.scale);return c.associations.has(A)||c.associations.set(A,{}),c.associations.get(A).nodes=t,A}),this.nodeCache[t]}loadScene(t){const n=this.extensions,a=this.json.scenes[t],c=this,l=new Fa;a.name&&(l.name=c.createUniqueName(a.name)),qn(l,a),a.extensions&&_i(n,l,a);const f=a.nodes||[],d=[];for(let g=0,E=f.length;g<E;g++)d.push(c.getDependency("node",f[g]));return Promise.all(d).then(function(g){for(let A=0,x=g.length;A<x;A++)l.add(g[A]);const E=A=>{const x=new Map;for(const[y,L]of c.associations)(y instanceof Oa||y instanceof ta)&&x.set(y,L);return A.traverse(y=>{const L=c.associations.get(y);L!=null&&x.set(y,L)}),x};return c.associations=E(l),l})}_createAnimationTracks(t,n,a,c,l){const f=[],d=t.name?t.name:t.uuid,g=[];ni[l.path]===ni.weights?t.traverse(function(y){y.morphTargetInfluences&&g.push(y.name?y.name:y.uuid)}):g.push(d);let E;switch(ni[l.path]){case ni.weights:E=Gs;break;case ni.rotation:E=ks;break;case ni.translation:case ni.scale:E=Bs;break;default:switch(a.itemSize){case 1:E=Gs;break;case 2:case 3:default:E=Bs;break}break}const A=c.interpolation!==void 0?f_[c.interpolation]:Yc,x=this._getArrayFromAccessor(a);for(let y=0,L=g.length;y<L;y++){const N=new E(g[y]+"."+ni[l.path],n.array,x,A);c.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(N),f.push(N)}return f}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){const a=fo(n.constructor),c=new Float32Array(n.length);for(let l=0,f=n.length;l<f;l++)c[l]=n[l]*a;n=c}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(a){const c=this instanceof ks?u_:il;return new c(this.times,this.values,this.getValueSize()/3,a)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function E_(e,t,n){const a=t.attributes,c=new Ff;if(a.POSITION!==void 0){const d=n.json.accessors[a.POSITION],g=d.min,E=d.max;if(g!==void 0&&E!==void 0){if(c.set(new nt(g[0],g[1],g[2]),new nt(E[0],E[1],E[2])),d.normalized){const A=fo(Qi[d.componentType]);c.min.multiplyScalar(A),c.max.multiplyScalar(A)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const l=t.targets;if(l!==void 0){const d=new nt,g=new nt;for(let E=0,A=l.length;E<A;E++){const x=l[E];if(x.POSITION!==void 0){const y=n.json.accessors[x.POSITION],L=y.min,N=y.max;if(L!==void 0&&N!==void 0){if(g.setX(Math.max(Math.abs(L[0]),Math.abs(N[0]))),g.setY(Math.max(Math.abs(L[1]),Math.abs(N[1]))),g.setZ(Math.max(Math.abs(L[2]),Math.abs(N[2]))),y.normalized){const I=fo(Qi[y.componentType]);g.multiplyScalar(I)}d.max(g)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}c.expandByVector(d)}e.boundingBox=c;const f=new Hf;c.getCenter(f.center),f.radius=c.min.distanceTo(c.max)/2,e.boundingSphere=f}function Ec(e,t,n){const a=t.attributes,c=[];function l(f,d){return n.getDependency("accessor",f).then(function(g){e.setAttribute(d,g)})}for(const f in a){const d=uo[f]||f.toLowerCase();d in e.attributes||c.push(l(a[f],d))}if(t.indices!==void 0&&!e.index){const f=n.getDependency("accessor",t.indices).then(function(d){e.setIndex(d)});c.push(f)}return Vt.workingColorSpace!==_n&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),qn(e,t),E_(e,t,n),Promise.all(c).then(function(){return t.targets!==void 0?p_(e,t.targets,n):e})}function S_(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Kr={exports:{}};/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */var T_=Kr.exports,Sc;function x_(){return Sc||(Sc=1,function(e){(function(t,n){e.exports=t.document?n(t,!0):function(a){if(!a.document)throw new Error("jQuery requires a window with a document");return n(a)}})(typeof window<"u"?window:T_,function(t,n){var a=[],c=Object.getPrototypeOf,l=a.slice,f=a.flat?function(i){return a.flat.call(i)}:function(i){return a.concat.apply([],i)},d=a.push,g=a.indexOf,E={},A=E.toString,x=E.hasOwnProperty,y=x.toString,L=y.call(Object),N={},I=function(r){return typeof r=="function"&&typeof r.nodeType!="number"&&typeof r.item!="function"},S=function(r){return r!=null&&r===r.window},m=t.document,k={type:!0,src:!0,nonce:!0,noModule:!0};function F(i,r,s){s=s||m;var u,p,h=s.createElement("script");if(h.text=i,r)for(u in k)p=r[u]||r.getAttribute&&r.getAttribute(u),p&&h.setAttribute(u,p);s.head.appendChild(h).parentNode.removeChild(h)}function P(i){return i==null?i+"":typeof i=="object"||typeof i=="function"?E[A.call(i)]||"object":typeof i}var ne="3.7.1",z=/HTML$/i,o=function(i,r){return new o.fn.init(i,r)};o.fn=o.prototype={jquery:ne,constructor:o,length:0,toArray:function(){return l.call(this)},get:function(i){return i==null?l.call(this):i<0?this[i+this.length]:this[i]},pushStack:function(i){var r=o.merge(this.constructor(),i);return r.prevObject=this,r},each:function(i){return o.each(this,i)},map:function(i){return this.pushStack(o.map(this,function(r,s){return i.call(r,s,r)}))},slice:function(){return this.pushStack(l.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(o.grep(this,function(i,r){return(r+1)%2}))},odd:function(){return this.pushStack(o.grep(this,function(i,r){return r%2}))},eq:function(i){var r=this.length,s=+i+(i<0?r:0);return this.pushStack(s>=0&&s<r?[this[s]]:[])},end:function(){return this.prevObject||this.constructor()},push:d,sort:a.sort,splice:a.splice},o.extend=o.fn.extend=function(){var i,r,s,u,p,h,_=arguments[0]||{},D=1,w=arguments.length,H=!1;for(typeof _=="boolean"&&(H=_,_=arguments[D]||{},D++),typeof _!="object"&&!I(_)&&(_={}),D===w&&(_=this,D--);D<w;D++)if((i=arguments[D])!=null)for(r in i)u=i[r],!(r==="__proto__"||_===u)&&(H&&u&&(o.isPlainObject(u)||(p=Array.isArray(u)))?(s=_[r],p&&!Array.isArray(s)?h=[]:!p&&!o.isPlainObject(s)?h={}:h=s,p=!1,_[r]=o.extend(H,h,u)):u!==void 0&&(_[r]=u));return _},o.extend({expando:"jQuery"+(ne+Math.random()).replace(/\D/g,""),isReady:!0,error:function(i){throw new Error(i)},noop:function(){},isPlainObject:function(i){var r,s;return!i||A.call(i)!=="[object Object]"?!1:(r=c(i),r?(s=x.call(r,"constructor")&&r.constructor,typeof s=="function"&&y.call(s)===L):!0)},isEmptyObject:function(i){var r;for(r in i)return!1;return!0},globalEval:function(i,r,s){F(i,{nonce:r&&r.nonce},s)},each:function(i,r){var s,u=0;if(ie(i))for(s=i.length;u<s&&r.call(i[u],u,i[u])!==!1;u++);else for(u in i)if(r.call(i[u],u,i[u])===!1)break;return i},text:function(i){var r,s="",u=0,p=i.nodeType;if(!p)for(;r=i[u++];)s+=o.text(r);return p===1||p===11?i.textContent:p===9?i.documentElement.textContent:p===3||p===4?i.nodeValue:s},makeArray:function(i,r){var s=r||[];return i!=null&&(ie(Object(i))?o.merge(s,typeof i=="string"?[i]:i):d.call(s,i)),s},inArray:function(i,r,s){return r==null?-1:g.call(r,i,s)},isXMLDoc:function(i){var r=i&&i.namespaceURI,s=i&&(i.ownerDocument||i).documentElement;return!z.test(r||s&&s.nodeName||"HTML")},merge:function(i,r){for(var s=+r.length,u=0,p=i.length;u<s;u++)i[p++]=r[u];return i.length=p,i},grep:function(i,r,s){for(var u,p=[],h=0,_=i.length,D=!s;h<_;h++)u=!r(i[h],h),u!==D&&p.push(i[h]);return p},map:function(i,r,s){var u,p,h=0,_=[];if(ie(i))for(u=i.length;h<u;h++)p=r(i[h],h,s),p!=null&&_.push(p);else for(h in i)p=r(i[h],h,s),p!=null&&_.push(p);return f(_)},guid:1,support:N}),typeof Symbol=="function"&&(o.fn[Symbol.iterator]=a[Symbol.iterator]),o.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(i,r){E["[object "+r+"]"]=r.toLowerCase()});function ie(i){var r=!!i&&"length"in i&&i.length,s=P(i);return I(i)||S(i)?!1:s==="array"||r===0||typeof r=="number"&&r>0&&r-1 in i}function b(i,r){return i.nodeName&&i.nodeName.toLowerCase()===r.toLowerCase()}var M=a.pop,W=a.sort,de=a.splice,Q="[\\x20\\t\\r\\n\\f]",fe=new RegExp("^"+Q+"+|((?:^|[^\\\\])(?:\\\\.)*)"+Q+"+$","g");o.contains=function(i,r){var s=r&&r.parentNode;return i===s||!!(s&&s.nodeType===1&&(i.contains?i.contains(s):i.compareDocumentPosition&&i.compareDocumentPosition(s)&16))};var _e=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;function ue(i,r){return r?i==="\0"?"�":i.slice(0,-1)+"\\"+i.charCodeAt(i.length-1).toString(16)+" ":"\\"+i}o.escapeSelector=function(i){return(i+"").replace(_e,ue)};var ge=m,oe=d;(function(){var i,r,s,u,p,h=oe,_,D,w,H,J,ae=o.expando,K=0,pe=0,Je=Ur(),Tt=Ur(),rt=Ur(),tn=Ur(),jt=function(R,O){return R===O&&(p=!0),0},wn="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",Ln="(?:\\\\[\\da-fA-F]{1,6}"+Q+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",vt="\\["+Q+"*("+Ln+")(?:"+Q+"*([*^$|!~]?=)"+Q+`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(`+Ln+"))|)"+Q+"*\\]",pi=":("+Ln+`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|`+vt+")*)|.*)\\)|)",Mt=new RegExp(Q+"+","g"),kt=new RegExp("^"+Q+"*,"+Q+"*"),hr=new RegExp("^"+Q+"*([>+~]|"+Q+")"+Q+"*"),Ma=new RegExp(Q+"|>"),Pn=new RegExp(pi),mr=new RegExp("^"+Ln+"$"),Dn={ID:new RegExp("^#("+Ln+")"),CLASS:new RegExp("^\\.("+Ln+")"),TAG:new RegExp("^("+Ln+"|[*])"),ATTR:new RegExp("^"+vt),PSEUDO:new RegExp("^"+pi),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+Q+"*(even|odd|(([+-]|)(\\d*)n|)"+Q+"*(?:([+-]|)"+Q+"*(\\d+)|))"+Q+"*\\)|)","i"),bool:new RegExp("^(?:"+wn+")$","i"),needsContext:new RegExp("^"+Q+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+Q+"*((?:-\\d)?\\d*)"+Q+"*\\)|)(?=[^-]|$)","i")},Jn=/^(?:input|select|textarea|button)$/i,ei=/^h\d$/i,En=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Aa=/[+~]/,Wn=new RegExp("\\\\[\\da-fA-F]{1,6}"+Q+"?|\\\\([^\\r\\n\\f])","g"),zn=function(R,O){var X="0x"+R.slice(1)-65536;return O||(X<0?String.fromCharCode(X+65536):String.fromCharCode(X>>10|55296,X&1023|56320))},kl=function(){ti()},Vl=Fr(function(R){return R.disabled===!0&&b(R,"fieldset")},{dir:"parentNode",next:"legend"});function Wl(){try{return _.activeElement}catch{}}try{h.apply(a=l.call(ge.childNodes),ge.childNodes),a[ge.childNodes.length].nodeType}catch{h={apply:function(O,X){oe.apply(O,l.call(X))},call:function(O){oe.apply(O,l.call(arguments,1))}}}function Lt(R,O,X,Z){var re,ve,ye,Oe,Ce,pt,Ze,tt=O&&O.ownerDocument,ht=O?O.nodeType:9;if(X=X||[],typeof R!="string"||!R||ht!==1&&ht!==9&&ht!==11)return X;if(!Z&&(ti(O),O=O||_,w)){if(ht!==11&&(Ce=En.exec(R)))if(re=Ce[1]){if(ht===9)if(ye=O.getElementById(re)){if(ye.id===re)return h.call(X,ye),X}else return X;else if(tt&&(ye=tt.getElementById(re))&&Lt.contains(O,ye)&&ye.id===re)return h.call(X,ye),X}else{if(Ce[2])return h.apply(X,O.getElementsByTagName(R)),X;if((re=Ce[3])&&O.getElementsByClassName)return h.apply(X,O.getElementsByClassName(re)),X}if(!tn[R+" "]&&(!H||!H.test(R))){if(Ze=R,tt=O,ht===1&&(Ma.test(R)||hr.test(R))){for(tt=Aa.test(R)&&ba(O.parentNode)||O,(tt!=O||!N.scope)&&((Oe=O.getAttribute("id"))?Oe=o.escapeSelector(Oe):O.setAttribute("id",Oe=ae)),pt=gr(R),ve=pt.length;ve--;)pt[ve]=(Oe?"#"+Oe:":scope")+" "+Or(pt[ve]);Ze=pt.join(",")}try{return h.apply(X,tt.querySelectorAll(Ze)),X}catch{tn(R,!0)}finally{Oe===ae&&O.removeAttribute("id")}}}return rs(R.replace(fe,"$1"),O,X,Z)}function Ur(){var R=[];function O(X,Z){return R.push(X+" ")>r.cacheLength&&delete O[R.shift()],O[X+" "]=Z}return O}function bn(R){return R[ae]=!0,R}function ki(R){var O=_.createElement("fieldset");try{return!!R(O)}catch{return!1}finally{O.parentNode&&O.parentNode.removeChild(O),O=null}}function zl(R){return function(O){return b(O,"input")&&O.type===R}}function Xl(R){return function(O){return(b(O,"input")||b(O,"button"))&&O.type===R}}function ns(R){return function(O){return"form"in O?O.parentNode&&O.disabled===!1?"label"in O?"label"in O.parentNode?O.parentNode.disabled===R:O.disabled===R:O.isDisabled===R||O.isDisabled!==!R&&Vl(O)===R:O.disabled===R:"label"in O?O.disabled===R:!1}}function hi(R){return bn(function(O){return O=+O,bn(function(X,Z){for(var re,ve=R([],X.length,O),ye=ve.length;ye--;)X[re=ve[ye]]&&(X[re]=!(Z[re]=X[re]))})})}function ba(R){return R&&typeof R.getElementsByTagName<"u"&&R}function ti(R){var O,X=R?R.ownerDocument||R:ge;return X==_||X.nodeType!==9||!X.documentElement||(_=X,D=_.documentElement,w=!o.isXMLDoc(_),J=D.matches||D.webkitMatchesSelector||D.msMatchesSelector,D.msMatchesSelector&&ge!=_&&(O=_.defaultView)&&O.top!==O&&O.addEventListener("unload",kl),N.getById=ki(function(Z){return D.appendChild(Z).id=o.expando,!_.getElementsByName||!_.getElementsByName(o.expando).length}),N.disconnectedMatch=ki(function(Z){return J.call(Z,"*")}),N.scope=ki(function(){return _.querySelectorAll(":scope")}),N.cssHas=ki(function(){try{return _.querySelector(":has(*,:jqfake)"),!1}catch{return!0}}),N.getById?(r.filter.ID=function(Z){var re=Z.replace(Wn,zn);return function(ve){return ve.getAttribute("id")===re}},r.find.ID=function(Z,re){if(typeof re.getElementById<"u"&&w){var ve=re.getElementById(Z);return ve?[ve]:[]}}):(r.filter.ID=function(Z){var re=Z.replace(Wn,zn);return function(ve){var ye=typeof ve.getAttributeNode<"u"&&ve.getAttributeNode("id");return ye&&ye.value===re}},r.find.ID=function(Z,re){if(typeof re.getElementById<"u"&&w){var ve,ye,Oe,Ce=re.getElementById(Z);if(Ce){if(ve=Ce.getAttributeNode("id"),ve&&ve.value===Z)return[Ce];for(Oe=re.getElementsByName(Z),ye=0;Ce=Oe[ye++];)if(ve=Ce.getAttributeNode("id"),ve&&ve.value===Z)return[Ce]}return[]}}),r.find.TAG=function(Z,re){return typeof re.getElementsByTagName<"u"?re.getElementsByTagName(Z):re.querySelectorAll(Z)},r.find.CLASS=function(Z,re){if(typeof re.getElementsByClassName<"u"&&w)return re.getElementsByClassName(Z)},H=[],ki(function(Z){var re;D.appendChild(Z).innerHTML="<a id='"+ae+"' href='' disabled='disabled'></a><select id='"+ae+"-\r\\' disabled='disabled'><option selected=''></option></select>",Z.querySelectorAll("[selected]").length||H.push("\\["+Q+"*(?:value|"+wn+")"),Z.querySelectorAll("[id~="+ae+"-]").length||H.push("~="),Z.querySelectorAll("a#"+ae+"+*").length||H.push(".#.+[+~]"),Z.querySelectorAll(":checked").length||H.push(":checked"),re=_.createElement("input"),re.setAttribute("type","hidden"),Z.appendChild(re).setAttribute("name","D"),D.appendChild(Z).disabled=!0,Z.querySelectorAll(":disabled").length!==2&&H.push(":enabled",":disabled"),re=_.createElement("input"),re.setAttribute("name",""),Z.appendChild(re),Z.querySelectorAll("[name='']").length||H.push("\\["+Q+"*name"+Q+"*="+Q+`*(?:''|"")`)}),N.cssHas||H.push(":has"),H=H.length&&new RegExp(H.join("|")),jt=function(Z,re){if(Z===re)return p=!0,0;var ve=!Z.compareDocumentPosition-!re.compareDocumentPosition;return ve||(ve=(Z.ownerDocument||Z)==(re.ownerDocument||re)?Z.compareDocumentPosition(re):1,ve&1||!N.sortDetached&&re.compareDocumentPosition(Z)===ve?Z===_||Z.ownerDocument==ge&&Lt.contains(ge,Z)?-1:re===_||re.ownerDocument==ge&&Lt.contains(ge,re)?1:u?g.call(u,Z)-g.call(u,re):0:ve&4?-1:1)}),_}Lt.matches=function(R,O){return Lt(R,null,null,O)},Lt.matchesSelector=function(R,O){if(ti(R),w&&!tn[O+" "]&&(!H||!H.test(O)))try{var X=J.call(R,O);if(X||N.disconnectedMatch||R.document&&R.document.nodeType!==11)return X}catch{tn(O,!0)}return Lt(O,_,null,[R]).length>0},Lt.contains=function(R,O){return(R.ownerDocument||R)!=_&&ti(R),o.contains(R,O)},Lt.attr=function(R,O){(R.ownerDocument||R)!=_&&ti(R);var X=r.attrHandle[O.toLowerCase()],Z=X&&x.call(r.attrHandle,O.toLowerCase())?X(R,O,!w):void 0;return Z!==void 0?Z:R.getAttribute(O)},Lt.error=function(R){throw new Error("Syntax error, unrecognized expression: "+R)},o.uniqueSort=function(R){var O,X=[],Z=0,re=0;if(p=!N.sortStable,u=!N.sortStable&&l.call(R,0),W.call(R,jt),p){for(;O=R[re++];)O===R[re]&&(Z=X.push(re));for(;Z--;)de.call(R,X[Z],1)}return u=null,R},o.fn.uniqueSort=function(){return this.pushStack(o.uniqueSort(l.apply(this)))},r=o.expr={cacheLength:50,createPseudo:bn,match:Dn,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(R){return R[1]=R[1].replace(Wn,zn),R[3]=(R[3]||R[4]||R[5]||"").replace(Wn,zn),R[2]==="~="&&(R[3]=" "+R[3]+" "),R.slice(0,4)},CHILD:function(R){return R[1]=R[1].toLowerCase(),R[1].slice(0,3)==="nth"?(R[3]||Lt.error(R[0]),R[4]=+(R[4]?R[5]+(R[6]||1):2*(R[3]==="even"||R[3]==="odd")),R[5]=+(R[7]+R[8]||R[3]==="odd")):R[3]&&Lt.error(R[0]),R},PSEUDO:function(R){var O,X=!R[6]&&R[2];return Dn.CHILD.test(R[0])?null:(R[3]?R[2]=R[4]||R[5]||"":X&&Pn.test(X)&&(O=gr(X,!0))&&(O=X.indexOf(")",X.length-O)-X.length)&&(R[0]=R[0].slice(0,O),R[2]=X.slice(0,O)),R.slice(0,3))}},filter:{TAG:function(R){var O=R.replace(Wn,zn).toLowerCase();return R==="*"?function(){return!0}:function(X){return b(X,O)}},CLASS:function(R){var O=Je[R+" "];return O||(O=new RegExp("(^|"+Q+")"+R+"("+Q+"|$)"))&&Je(R,function(X){return O.test(typeof X.className=="string"&&X.className||typeof X.getAttribute<"u"&&X.getAttribute("class")||"")})},ATTR:function(R,O,X){return function(Z){var re=Lt.attr(Z,R);return re==null?O==="!=":O?(re+="",O==="="?re===X:O==="!="?re!==X:O==="^="?X&&re.indexOf(X)===0:O==="*="?X&&re.indexOf(X)>-1:O==="$="?X&&re.slice(-X.length)===X:O==="~="?(" "+re.replace(Mt," ")+" ").indexOf(X)>-1:O==="|="?re===X||re.slice(0,X.length+1)===X+"-":!1):!0}},CHILD:function(R,O,X,Z,re){var ve=R.slice(0,3)!=="nth",ye=R.slice(-4)!=="last",Oe=O==="of-type";return Z===1&&re===0?function(Ce){return!!Ce.parentNode}:function(Ce,pt,Ze){var tt,ht,Xe,Ot,dn,an=ve!==ye?"nextSibling":"previousSibling",Sn=Ce.parentNode,In=Oe&&Ce.nodeName.toLowerCase(),Vi=!Ze&&!Oe,cn=!1;if(Sn){if(ve){for(;an;){for(Xe=Ce;Xe=Xe[an];)if(Oe?b(Xe,In):Xe.nodeType===1)return!1;dn=an=R==="only"&&!dn&&"nextSibling"}return!0}if(dn=[ye?Sn.firstChild:Sn.lastChild],ye&&Vi){for(ht=Sn[ae]||(Sn[ae]={}),tt=ht[R]||[],Ot=tt[0]===K&&tt[1],cn=Ot&&tt[2],Xe=Ot&&Sn.childNodes[Ot];Xe=++Ot&&Xe&&Xe[an]||(cn=Ot=0)||dn.pop();)if(Xe.nodeType===1&&++cn&&Xe===Ce){ht[R]=[K,Ot,cn];break}}else if(Vi&&(ht=Ce[ae]||(Ce[ae]={}),tt=ht[R]||[],Ot=tt[0]===K&&tt[1],cn=Ot),cn===!1)for(;(Xe=++Ot&&Xe&&Xe[an]||(cn=Ot=0)||dn.pop())&&!((Oe?b(Xe,In):Xe.nodeType===1)&&++cn&&(Vi&&(ht=Xe[ae]||(Xe[ae]={}),ht[R]=[K,cn]),Xe===Ce)););return cn-=re,cn===Z||cn%Z===0&&cn/Z>=0}}},PSEUDO:function(R,O){var X,Z=r.pseudos[R]||r.setFilters[R.toLowerCase()]||Lt.error("unsupported pseudo: "+R);return Z[ae]?Z(O):Z.length>1?(X=[R,R,"",O],r.setFilters.hasOwnProperty(R.toLowerCase())?bn(function(re,ve){for(var ye,Oe=Z(re,O),Ce=Oe.length;Ce--;)ye=g.call(re,Oe[Ce]),re[ye]=!(ve[ye]=Oe[Ce])}):function(re){return Z(re,0,X)}):Z}},pseudos:{not:bn(function(R){var O=[],X=[],Z=wa(R.replace(fe,"$1"));return Z[ae]?bn(function(re,ve,ye,Oe){for(var Ce,pt=Z(re,null,Oe,[]),Ze=re.length;Ze--;)(Ce=pt[Ze])&&(re[Ze]=!(ve[Ze]=Ce))}):function(re,ve,ye){return O[0]=re,Z(O,null,ye,X),O[0]=null,!X.pop()}}),has:bn(function(R){return function(O){return Lt(R,O).length>0}}),contains:bn(function(R){return R=R.replace(Wn,zn),function(O){return(O.textContent||o.text(O)).indexOf(R)>-1}}),lang:bn(function(R){return mr.test(R||"")||Lt.error("unsupported lang: "+R),R=R.replace(Wn,zn).toLowerCase(),function(O){var X;do if(X=w?O.lang:O.getAttribute("xml:lang")||O.getAttribute("lang"))return X=X.toLowerCase(),X===R||X.indexOf(R+"-")===0;while((O=O.parentNode)&&O.nodeType===1);return!1}}),target:function(R){var O=t.location&&t.location.hash;return O&&O.slice(1)===R.id},root:function(R){return R===D},focus:function(R){return R===Wl()&&_.hasFocus()&&!!(R.type||R.href||~R.tabIndex)},enabled:ns(!1),disabled:ns(!0),checked:function(R){return b(R,"input")&&!!R.checked||b(R,"option")&&!!R.selected},selected:function(R){return R.parentNode&&R.parentNode.selectedIndex,R.selected===!0},empty:function(R){for(R=R.firstChild;R;R=R.nextSibling)if(R.nodeType<6)return!1;return!0},parent:function(R){return!r.pseudos.empty(R)},header:function(R){return ei.test(R.nodeName)},input:function(R){return Jn.test(R.nodeName)},button:function(R){return b(R,"input")&&R.type==="button"||b(R,"button")},text:function(R){var O;return b(R,"input")&&R.type==="text"&&((O=R.getAttribute("type"))==null||O.toLowerCase()==="text")},first:hi(function(){return[0]}),last:hi(function(R,O){return[O-1]}),eq:hi(function(R,O,X){return[X<0?X+O:X]}),even:hi(function(R,O){for(var X=0;X<O;X+=2)R.push(X);return R}),odd:hi(function(R,O){for(var X=1;X<O;X+=2)R.push(X);return R}),lt:hi(function(R,O,X){var Z;for(X<0?Z=X+O:X>O?Z=O:Z=X;--Z>=0;)R.push(Z);return R}),gt:hi(function(R,O,X){for(var Z=X<0?X+O:X;++Z<O;)R.push(Z);return R})}},r.pseudos.nth=r.pseudos.eq;for(i in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})r.pseudos[i]=zl(i);for(i in{submit:!0,reset:!0})r.pseudos[i]=Xl(i);function is(){}is.prototype=r.filters=r.pseudos,r.setFilters=new is;function gr(R,O){var X,Z,re,ve,ye,Oe,Ce,pt=Tt[R+" "];if(pt)return O?0:pt.slice(0);for(ye=R,Oe=[],Ce=r.preFilter;ye;){(!X||(Z=kt.exec(ye)))&&(Z&&(ye=ye.slice(Z[0].length)||ye),Oe.push(re=[])),X=!1,(Z=hr.exec(ye))&&(X=Z.shift(),re.push({value:X,type:Z[0].replace(fe," ")}),ye=ye.slice(X.length));for(ve in r.filter)(Z=Dn[ve].exec(ye))&&(!Ce[ve]||(Z=Ce[ve](Z)))&&(X=Z.shift(),re.push({value:X,type:ve,matches:Z}),ye=ye.slice(X.length));if(!X)break}return O?ye.length:ye?Lt.error(R):Tt(R,Oe).slice(0)}function Or(R){for(var O=0,X=R.length,Z="";O<X;O++)Z+=R[O].value;return Z}function Fr(R,O,X){var Z=O.dir,re=O.next,ve=re||Z,ye=X&&ve==="parentNode",Oe=pe++;return O.first?function(Ce,pt,Ze){for(;Ce=Ce[Z];)if(Ce.nodeType===1||ye)return R(Ce,pt,Ze);return!1}:function(Ce,pt,Ze){var tt,ht,Xe=[K,Oe];if(Ze){for(;Ce=Ce[Z];)if((Ce.nodeType===1||ye)&&R(Ce,pt,Ze))return!0}else for(;Ce=Ce[Z];)if(Ce.nodeType===1||ye)if(ht=Ce[ae]||(Ce[ae]={}),re&&b(Ce,re))Ce=Ce[Z]||Ce;else{if((tt=ht[ve])&&tt[0]===K&&tt[1]===Oe)return Xe[2]=tt[2];if(ht[ve]=Xe,Xe[2]=R(Ce,pt,Ze))return!0}return!1}}function Ra(R){return R.length>1?function(O,X,Z){for(var re=R.length;re--;)if(!R[re](O,X,Z))return!1;return!0}:R[0]}function ql(R,O,X){for(var Z=0,re=O.length;Z<re;Z++)Lt(R,O[Z],X);return X}function Hr(R,O,X,Z,re){for(var ve,ye=[],Oe=0,Ce=R.length,pt=O!=null;Oe<Ce;Oe++)(ve=R[Oe])&&(!X||X(ve,Z,re))&&(ye.push(ve),pt&&O.push(Oe));return ye}function ya(R,O,X,Z,re,ve){return Z&&!Z[ae]&&(Z=ya(Z)),re&&!re[ae]&&(re=ya(re,ve)),bn(function(ye,Oe,Ce,pt){var Ze,tt,ht,Xe,Ot=[],dn=[],an=Oe.length,Sn=ye||ql(O||"*",Ce.nodeType?[Ce]:Ce,[]),In=R&&(ye||!O)?Hr(Sn,Ot,R,Ce,pt):Sn;if(X?(Xe=re||(ye?R:an||Z)?[]:Oe,X(In,Xe,Ce,pt)):Xe=In,Z)for(Ze=Hr(Xe,dn),Z(Ze,[],Ce,pt),tt=Ze.length;tt--;)(ht=Ze[tt])&&(Xe[dn[tt]]=!(In[dn[tt]]=ht));if(ye){if(re||R){if(re){for(Ze=[],tt=Xe.length;tt--;)(ht=Xe[tt])&&Ze.push(In[tt]=ht);re(null,Xe=[],Ze,pt)}for(tt=Xe.length;tt--;)(ht=Xe[tt])&&(Ze=re?g.call(ye,ht):Ot[tt])>-1&&(ye[Ze]=!(Oe[Ze]=ht))}}else Xe=Hr(Xe===Oe?Xe.splice(an,Xe.length):Xe),re?re(null,Oe,Xe,pt):h.apply(Oe,Xe)})}function Ca(R){for(var O,X,Z,re=R.length,ve=r.relative[R[0].type],ye=ve||r.relative[" "],Oe=ve?1:0,Ce=Fr(function(tt){return tt===O},ye,!0),pt=Fr(function(tt){return g.call(O,tt)>-1},ye,!0),Ze=[function(tt,ht,Xe){var Ot=!ve&&(Xe||ht!=s)||((O=ht).nodeType?Ce(tt,ht,Xe):pt(tt,ht,Xe));return O=null,Ot}];Oe<re;Oe++)if(X=r.relative[R[Oe].type])Ze=[Fr(Ra(Ze),X)];else{if(X=r.filter[R[Oe].type].apply(null,R[Oe].matches),X[ae]){for(Z=++Oe;Z<re&&!r.relative[R[Z].type];Z++);return ya(Oe>1&&Ra(Ze),Oe>1&&Or(R.slice(0,Oe-1).concat({value:R[Oe-2].type===" "?"*":""})).replace(fe,"$1"),X,Oe<Z&&Ca(R.slice(Oe,Z)),Z<re&&Ca(R=R.slice(Z)),Z<re&&Or(R))}Ze.push(X)}return Ra(Ze)}function jl(R,O){var X=O.length>0,Z=R.length>0,re=function(ve,ye,Oe,Ce,pt){var Ze,tt,ht,Xe=0,Ot="0",dn=ve&&[],an=[],Sn=s,In=ve||Z&&r.find.TAG("*",pt),Vi=K+=Sn==null?1:Math.random()||.1,cn=In.length;for(pt&&(s=ye==_||ye||pt);Ot!==cn&&(Ze=In[Ot])!=null;Ot++){if(Z&&Ze){for(tt=0,!ye&&Ze.ownerDocument!=_&&(ti(Ze),Oe=!w);ht=R[tt++];)if(ht(Ze,ye||_,Oe)){h.call(Ce,Ze);break}pt&&(K=Vi)}X&&((Ze=!ht&&Ze)&&Xe--,ve&&dn.push(Ze))}if(Xe+=Ot,X&&Ot!==Xe){for(tt=0;ht=O[tt++];)ht(dn,an,ye,Oe);if(ve){if(Xe>0)for(;Ot--;)dn[Ot]||an[Ot]||(an[Ot]=M.call(Ce));an=Hr(an)}h.apply(Ce,an),pt&&!ve&&an.length>0&&Xe+O.length>1&&o.uniqueSort(Ce)}return pt&&(K=Vi,s=Sn),dn};return X?bn(re):re}function wa(R,O){var X,Z=[],re=[],ve=rt[R+" "];if(!ve){for(O||(O=gr(R)),X=O.length;X--;)ve=Ca(O[X]),ve[ae]?Z.push(ve):re.push(ve);ve=rt(R,jl(re,Z)),ve.selector=R}return ve}function rs(R,O,X,Z){var re,ve,ye,Oe,Ce,pt=typeof R=="function"&&R,Ze=!Z&&gr(R=pt.selector||R);if(X=X||[],Ze.length===1){if(ve=Ze[0]=Ze[0].slice(0),ve.length>2&&(ye=ve[0]).type==="ID"&&O.nodeType===9&&w&&r.relative[ve[1].type]){if(O=(r.find.ID(ye.matches[0].replace(Wn,zn),O)||[])[0],O)pt&&(O=O.parentNode);else return X;R=R.slice(ve.shift().value.length)}for(re=Dn.needsContext.test(R)?0:ve.length;re--&&(ye=ve[re],!r.relative[Oe=ye.type]);)if((Ce=r.find[Oe])&&(Z=Ce(ye.matches[0].replace(Wn,zn),Aa.test(ve[0].type)&&ba(O.parentNode)||O))){if(ve.splice(re,1),R=Z.length&&Or(ve),!R)return h.apply(X,Z),X;break}}return(pt||wa(R,Ze))(Z,O,!w,X,!O||Aa.test(R)&&ba(O.parentNode)||O),X}N.sortStable=ae.split("").sort(jt).join("")===ae,ti(),N.sortDetached=ki(function(R){return R.compareDocumentPosition(_.createElement("fieldset"))&1}),o.find=Lt,o.expr[":"]=o.expr.pseudos,o.unique=o.uniqueSort,Lt.compile=wa,Lt.select=rs,Lt.setDocument=ti,Lt.tokenize=gr,Lt.escape=o.escapeSelector,Lt.getText=o.text,Lt.isXML=o.isXMLDoc,Lt.selectors=o.expr,Lt.support=o.support,Lt.uniqueSort=o.uniqueSort})();var Ue=function(i,r,s){for(var u=[],p=s!==void 0;(i=i[r])&&i.nodeType!==9;)if(i.nodeType===1){if(p&&o(i).is(s))break;u.push(i)}return u},Ke=function(i,r){for(var s=[];i;i=i.nextSibling)i.nodeType===1&&i!==r&&s.push(i);return s},it=o.expr.match.needsContext,xt=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function Nt(i,r,s){return I(r)?o.grep(i,function(u,p){return!!r.call(u,p,u)!==s}):r.nodeType?o.grep(i,function(u){return u===r!==s}):typeof r!="string"?o.grep(i,function(u){return g.call(r,u)>-1!==s}):o.filter(r,i,s)}o.filter=function(i,r,s){var u=r[0];return s&&(i=":not("+i+")"),r.length===1&&u.nodeType===1?o.find.matchesSelector(u,i)?[u]:[]:o.find.matches(i,o.grep(r,function(p){return p.nodeType===1}))},o.fn.extend({find:function(i){var r,s,u=this.length,p=this;if(typeof i!="string")return this.pushStack(o(i).filter(function(){for(r=0;r<u;r++)if(o.contains(p[r],this))return!0}));for(s=this.pushStack([]),r=0;r<u;r++)o.find(i,p[r],s);return u>1?o.uniqueSort(s):s},filter:function(i){return this.pushStack(Nt(this,i||[],!1))},not:function(i){return this.pushStack(Nt(this,i||[],!0))},is:function(i){return!!Nt(this,typeof i=="string"&&it.test(i)?o(i):i||[],!1).length}});var ce,Ee=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,Ne=o.fn.init=function(i,r,s){var u,p;if(!i)return this;if(s=s||ce,typeof i=="string")if(i[0]==="<"&&i[i.length-1]===">"&&i.length>=3?u=[null,i,null]:u=Ee.exec(i),u&&(u[1]||!r))if(u[1]){if(r=r instanceof o?r[0]:r,o.merge(this,o.parseHTML(u[1],r&&r.nodeType?r.ownerDocument||r:m,!0)),xt.test(u[1])&&o.isPlainObject(r))for(u in r)I(this[u])?this[u](r[u]):this.attr(u,r[u]);return this}else return p=m.getElementById(u[2]),p&&(this[0]=p,this.length=1),this;else return!r||r.jquery?(r||s).find(i):this.constructor(r).find(i);else{if(i.nodeType)return this[0]=i,this.length=1,this;if(I(i))return s.ready!==void 0?s.ready(i):i(o)}return o.makeArray(i,this)};Ne.prototype=o.fn,ce=o(m);var Me=/^(?:parents|prev(?:Until|All))/,qe={children:!0,contents:!0,next:!0,prev:!0};o.fn.extend({has:function(i){var r=o(i,this),s=r.length;return this.filter(function(){for(var u=0;u<s;u++)if(o.contains(this,r[u]))return!0})},closest:function(i,r){var s,u=0,p=this.length,h=[],_=typeof i!="string"&&o(i);if(!it.test(i)){for(;u<p;u++)for(s=this[u];s&&s!==r;s=s.parentNode)if(s.nodeType<11&&(_?_.index(s)>-1:s.nodeType===1&&o.find.matchesSelector(s,i))){h.push(s);break}}return this.pushStack(h.length>1?o.uniqueSort(h):h)},index:function(i){return i?typeof i=="string"?g.call(o(i),this[0]):g.call(this,i.jquery?i[0]:i):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(i,r){return this.pushStack(o.uniqueSort(o.merge(this.get(),o(i,r))))},addBack:function(i){return this.add(i==null?this.prevObject:this.prevObject.filter(i))}});function Et(i,r){for(;(i=i[r])&&i.nodeType!==1;);return i}o.each({parent:function(i){var r=i.parentNode;return r&&r.nodeType!==11?r:null},parents:function(i){return Ue(i,"parentNode")},parentsUntil:function(i,r,s){return Ue(i,"parentNode",s)},next:function(i){return Et(i,"nextSibling")},prev:function(i){return Et(i,"previousSibling")},nextAll:function(i){return Ue(i,"nextSibling")},prevAll:function(i){return Ue(i,"previousSibling")},nextUntil:function(i,r,s){return Ue(i,"nextSibling",s)},prevUntil:function(i,r,s){return Ue(i,"previousSibling",s)},siblings:function(i){return Ke((i.parentNode||{}).firstChild,i)},children:function(i){return Ke(i.firstChild)},contents:function(i){return i.contentDocument!=null&&c(i.contentDocument)?i.contentDocument:(b(i,"template")&&(i=i.content||i),o.merge([],i.childNodes))}},function(i,r){o.fn[i]=function(s,u){var p=o.map(this,r,s);return i.slice(-5)!=="Until"&&(u=s),u&&typeof u=="string"&&(p=o.filter(u,p)),this.length>1&&(qe[i]||o.uniqueSort(p),Me.test(i)&&p.reverse()),this.pushStack(p)}});var He=/[^\x20\t\r\n\f]+/g;function Bt(i){var r={};return o.each(i.match(He)||[],function(s,u){r[u]=!0}),r}o.Callbacks=function(i){i=typeof i=="string"?Bt(i):o.extend({},i);var r,s,u,p,h=[],_=[],D=-1,w=function(){for(p=p||i.once,u=r=!0;_.length;D=-1)for(s=_.shift();++D<h.length;)h[D].apply(s[0],s[1])===!1&&i.stopOnFalse&&(D=h.length,s=!1);i.memory||(s=!1),r=!1,p&&(s?h=[]:h="")},H={add:function(){return h&&(s&&!r&&(D=h.length-1,_.push(s)),function J(ae){o.each(ae,function(K,pe){I(pe)?(!i.unique||!H.has(pe))&&h.push(pe):pe&&pe.length&&P(pe)!=="string"&&J(pe)})}(arguments),s&&!r&&w()),this},remove:function(){return o.each(arguments,function(J,ae){for(var K;(K=o.inArray(ae,h,K))>-1;)h.splice(K,1),K<=D&&D--}),this},has:function(J){return J?o.inArray(J,h)>-1:h.length>0},empty:function(){return h&&(h=[]),this},disable:function(){return p=_=[],h=s="",this},disabled:function(){return!h},lock:function(){return p=_=[],!s&&!r&&(h=s=""),this},locked:function(){return!!p},fireWith:function(J,ae){return p||(ae=ae||[],ae=[J,ae.slice?ae.slice():ae],_.push(ae),r||w()),this},fire:function(){return H.fireWith(this,arguments),this},fired:function(){return!!u}};return H};function Ct(i){return i}function ot(i){throw i}function U(i,r,s,u){var p;try{i&&I(p=i.promise)?p.call(i).done(r).fail(s):i&&I(p=i.then)?p.call(i,r,s):r.apply(void 0,[i].slice(u))}catch(h){s.apply(void 0,[h])}}o.extend({Deferred:function(i){var r=[["notify","progress",o.Callbacks("memory"),o.Callbacks("memory"),2],["resolve","done",o.Callbacks("once memory"),o.Callbacks("once memory"),0,"resolved"],["reject","fail",o.Callbacks("once memory"),o.Callbacks("once memory"),1,"rejected"]],s="pending",u={state:function(){return s},always:function(){return p.done(arguments).fail(arguments),this},catch:function(h){return u.then(null,h)},pipe:function(){var h=arguments;return o.Deferred(function(_){o.each(r,function(D,w){var H=I(h[w[4]])&&h[w[4]];p[w[1]](function(){var J=H&&H.apply(this,arguments);J&&I(J.promise)?J.promise().progress(_.notify).done(_.resolve).fail(_.reject):_[w[0]+"With"](this,H?[J]:arguments)})}),h=null}).promise()},then:function(h,_,D){var w=0;function H(J,ae,K,pe){return function(){var Je=this,Tt=arguments,rt=function(){var jt,wn;if(!(J<w)){if(jt=K.apply(Je,Tt),jt===ae.promise())throw new TypeError("Thenable self-resolution");wn=jt&&(typeof jt=="object"||typeof jt=="function")&&jt.then,I(wn)?pe?wn.call(jt,H(w,ae,Ct,pe),H(w,ae,ot,pe)):(w++,wn.call(jt,H(w,ae,Ct,pe),H(w,ae,ot,pe),H(w,ae,Ct,ae.notifyWith))):(K!==Ct&&(Je=void 0,Tt=[jt]),(pe||ae.resolveWith)(Je,Tt))}},tn=pe?rt:function(){try{rt()}catch(jt){o.Deferred.exceptionHook&&o.Deferred.exceptionHook(jt,tn.error),J+1>=w&&(K!==ot&&(Je=void 0,Tt=[jt]),ae.rejectWith(Je,Tt))}};J?tn():(o.Deferred.getErrorHook?tn.error=o.Deferred.getErrorHook():o.Deferred.getStackHook&&(tn.error=o.Deferred.getStackHook()),t.setTimeout(tn))}}return o.Deferred(function(J){r[0][3].add(H(0,J,I(D)?D:Ct,J.notifyWith)),r[1][3].add(H(0,J,I(h)?h:Ct)),r[2][3].add(H(0,J,I(_)?_:ot))}).promise()},promise:function(h){return h!=null?o.extend(h,u):u}},p={};return o.each(r,function(h,_){var D=_[2],w=_[5];u[_[1]]=D.add,w&&D.add(function(){s=w},r[3-h][2].disable,r[3-h][3].disable,r[0][2].lock,r[0][3].lock),D.add(_[3].fire),p[_[0]]=function(){return p[_[0]+"With"](this===p?void 0:this,arguments),this},p[_[0]+"With"]=D.fireWith}),u.promise(p),i&&i.call(p,p),p},when:function(i){var r=arguments.length,s=r,u=Array(s),p=l.call(arguments),h=o.Deferred(),_=function(D){return function(w){u[D]=this,p[D]=arguments.length>1?l.call(arguments):w,--r||h.resolveWith(u,p)}};if(r<=1&&(U(i,h.done(_(s)).resolve,h.reject,!r),h.state()==="pending"||I(p[s]&&p[s].then)))return h.then();for(;s--;)U(p[s],_(s),h.reject);return h.promise()}});var ln=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;o.Deferred.exceptionHook=function(i,r){t.console&&t.console.warn&&i&&ln.test(i.name)&&t.console.warn("jQuery.Deferred exception: "+i.message,i.stack,r)},o.readyException=function(i){t.setTimeout(function(){throw i})};var ut=o.Deferred();o.fn.ready=function(i){return ut.then(i).catch(function(r){o.readyException(r)}),this},o.extend({isReady:!1,readyWait:1,ready:function(i){(i===!0?--o.readyWait:o.isReady)||(o.isReady=!0,!(i!==!0&&--o.readyWait>0)&&ut.resolveWith(m,[o]))}}),o.ready.then=ut.then;function st(){m.removeEventListener("DOMContentLoaded",st),t.removeEventListener("load",st),o.ready()}m.readyState==="complete"||m.readyState!=="loading"&&!m.documentElement.doScroll?t.setTimeout(o.ready):(m.addEventListener("DOMContentLoaded",st),t.addEventListener("load",st));var Ie=function(i,r,s,u,p,h,_){var D=0,w=i.length,H=s==null;if(P(s)==="object"){p=!0;for(D in s)Ie(i,r,D,s[D],!0,h,_)}else if(u!==void 0&&(p=!0,I(u)||(_=!0),H&&(_?(r.call(i,u),r=null):(H=r,r=function(J,ae,K){return H.call(o(J),K)})),r))for(;D<w;D++)r(i[D],s,_?u:u.call(i[D],D,r(i[D],s)));return p?i:H?r.call(i):w?r(i[0],s):h},Dt=/^-ms-/,Ge=/-([a-z])/g;function C(i,r){return r.toUpperCase()}function v(i){return i.replace(Dt,"ms-").replace(Ge,C)}var q=function(i){return i.nodeType===1||i.nodeType===9||!+i.nodeType};function se(){this.expando=o.expando+se.uid++}se.uid=1,se.prototype={cache:function(i){var r=i[this.expando];return r||(r={},q(i)&&(i.nodeType?i[this.expando]=r:Object.defineProperty(i,this.expando,{value:r,configurable:!0}))),r},set:function(i,r,s){var u,p=this.cache(i);if(typeof r=="string")p[v(r)]=s;else for(u in r)p[v(u)]=r[u];return p},get:function(i,r){return r===void 0?this.cache(i):i[this.expando]&&i[this.expando][v(r)]},access:function(i,r,s){return r===void 0||r&&typeof r=="string"&&s===void 0?this.get(i,r):(this.set(i,r,s),s!==void 0?s:r)},remove:function(i,r){var s,u=i[this.expando];if(u!==void 0){if(r!==void 0)for(Array.isArray(r)?r=r.map(v):(r=v(r),r=r in u?[r]:r.match(He)||[]),s=r.length;s--;)delete u[r[s]];(r===void 0||o.isEmptyObject(u))&&(i.nodeType?i[this.expando]=void 0:delete i[this.expando])}},hasData:function(i){var r=i[this.expando];return r!==void 0&&!o.isEmptyObject(r)}};var j=new se,te=new se,Fe=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Ae=/[A-Z]/g;function je(i){return i==="true"?!0:i==="false"?!1:i==="null"?null:i===+i+""?+i:Fe.test(i)?JSON.parse(i):i}function Ye(i,r,s){var u;if(s===void 0&&i.nodeType===1)if(u="data-"+r.replace(Ae,"-$&").toLowerCase(),s=i.getAttribute(u),typeof s=="string"){try{s=je(s)}catch{}te.set(i,r,s)}else s=void 0;return s}o.extend({hasData:function(i){return te.hasData(i)||j.hasData(i)},data:function(i,r,s){return te.access(i,r,s)},removeData:function(i,r){te.remove(i,r)},_data:function(i,r,s){return j.access(i,r,s)},_removeData:function(i,r){j.remove(i,r)}}),o.fn.extend({data:function(i,r){var s,u,p,h=this[0],_=h&&h.attributes;if(i===void 0){if(this.length&&(p=te.get(h),h.nodeType===1&&!j.get(h,"hasDataAttrs"))){for(s=_.length;s--;)_[s]&&(u=_[s].name,u.indexOf("data-")===0&&(u=v(u.slice(5)),Ye(h,u,p[u])));j.set(h,"hasDataAttrs",!0)}return p}return typeof i=="object"?this.each(function(){te.set(this,i)}):Ie(this,function(D){var w;if(h&&D===void 0)return w=te.get(h,i),w!==void 0||(w=Ye(h,i),w!==void 0)?w:void 0;this.each(function(){te.set(this,i,D)})},null,r,arguments.length>1,null,!0)},removeData:function(i){return this.each(function(){te.remove(this,i)})}}),o.extend({queue:function(i,r,s){var u;if(i)return r=(r||"fx")+"queue",u=j.get(i,r),s&&(!u||Array.isArray(s)?u=j.access(i,r,o.makeArray(s)):u.push(s)),u||[]},dequeue:function(i,r){r=r||"fx";var s=o.queue(i,r),u=s.length,p=s.shift(),h=o._queueHooks(i,r),_=function(){o.dequeue(i,r)};p==="inprogress"&&(p=s.shift(),u--),p&&(r==="fx"&&s.unshift("inprogress"),delete h.stop,p.call(i,_,h)),!u&&h&&h.empty.fire()},_queueHooks:function(i,r){var s=r+"queueHooks";return j.get(i,s)||j.access(i,s,{empty:o.Callbacks("once memory").add(function(){j.remove(i,[r+"queue",s])})})}}),o.fn.extend({queue:function(i,r){var s=2;return typeof i!="string"&&(r=i,i="fx",s--),arguments.length<s?o.queue(this[0],i):r===void 0?this:this.each(function(){var u=o.queue(this,i,r);o._queueHooks(this,i),i==="fx"&&u[0]!=="inprogress"&&o.dequeue(this,i)})},dequeue:function(i){return this.each(function(){o.dequeue(this,i)})},clearQueue:function(i){return this.queue(i||"fx",[])},promise:function(i,r){var s,u=1,p=o.Deferred(),h=this,_=this.length,D=function(){--u||p.resolveWith(h,[h])};for(typeof i!="string"&&(r=i,i=void 0),i=i||"fx";_--;)s=j.get(h[_],i+"queueHooks"),s&&s.empty&&(u++,s.empty.add(D));return D(),p.promise(r)}});var he=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Le=new RegExp("^(?:([+-])=|)("+he+")([a-z%]*)$","i"),Be=["Top","Right","Bottom","Left"],ze=m.documentElement,we=function(i){return o.contains(i.ownerDocument,i)},gt={composed:!0};ze.getRootNode&&(we=function(i){return o.contains(i.ownerDocument,i)||i.getRootNode(gt)===i.ownerDocument});var et=function(i,r){return i=r||i,i.style.display==="none"||i.style.display===""&&we(i)&&o.css(i,"display")==="none"};function wt(i,r,s,u){var p,h,_=20,D=u?function(){return u.cur()}:function(){return o.css(i,r,"")},w=D(),H=s&&s[3]||(o.cssNumber[r]?"":"px"),J=i.nodeType&&(o.cssNumber[r]||H!=="px"&&+w)&&Le.exec(o.css(i,r));if(J&&J[3]!==H){for(w=w/2,H=H||J[3],J=+w||1;_--;)o.style(i,r,J+H),(1-h)*(1-(h=D()/w||.5))<=0&&(_=0),J=J/h;J=J*2,o.style(i,r,J+H),s=s||[]}return s&&(J=+J||+w||0,p=s[1]?J+(s[1]+1)*s[2]:+s[2],u&&(u.unit=H,u.start=J,u.end=p)),p}var B={};function be(i){var r,s=i.ownerDocument,u=i.nodeName,p=B[u];return p||(r=s.body.appendChild(s.createElement(u)),p=o.css(r,"display"),r.parentNode.removeChild(r),p==="none"&&(p="block"),B[u]=p,p)}function ee(i,r){for(var s,u,p=[],h=0,_=i.length;h<_;h++)u=i[h],u.style&&(s=u.style.display,r?(s==="none"&&(p[h]=j.get(u,"display")||null,p[h]||(u.style.display="")),u.style.display===""&&et(u)&&(p[h]=be(u))):s!=="none"&&(p[h]="none",j.set(u,"display",s)));for(h=0;h<_;h++)p[h]!=null&&(i[h].style.display=p[h]);return i}o.fn.extend({show:function(){return ee(this,!0)},hide:function(){return ee(this)},toggle:function(i){return typeof i=="boolean"?i?this.show():this.hide():this.each(function(){et(this)?o(this).show():o(this).hide()})}});var le=/^(?:checkbox|radio)$/i,Re=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,xe=/^$|^module$|\/(?:java|ecma)script/i;(function(){var i=m.createDocumentFragment(),r=i.appendChild(m.createElement("div")),s=m.createElement("input");s.setAttribute("type","radio"),s.setAttribute("checked","checked"),s.setAttribute("name","t"),r.appendChild(s),N.checkClone=r.cloneNode(!0).cloneNode(!0).lastChild.checked,r.innerHTML="<textarea>x</textarea>",N.noCloneChecked=!!r.cloneNode(!0).lastChild.defaultValue,r.innerHTML="<option></option>",N.option=!!r.lastChild})();var We={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};We.tbody=We.tfoot=We.colgroup=We.caption=We.thead,We.th=We.td,N.option||(We.optgroup=We.option=[1,"<select multiple='multiple'>","</select>"]);function ft(i,r){var s;return typeof i.getElementsByTagName<"u"?s=i.getElementsByTagName(r||"*"):typeof i.querySelectorAll<"u"?s=i.querySelectorAll(r||"*"):s=[],r===void 0||r&&b(i,r)?o.merge([i],s):s}function Wt(i,r){for(var s=0,u=i.length;s<u;s++)j.set(i[s],"globalEval",!r||j.get(r[s],"globalEval"))}var Rt=/<|&#?\w+;/;function un(i,r,s,u,p){for(var h,_,D,w,H,J,ae=r.createDocumentFragment(),K=[],pe=0,Je=i.length;pe<Je;pe++)if(h=i[pe],h||h===0)if(P(h)==="object")o.merge(K,h.nodeType?[h]:h);else if(!Rt.test(h))K.push(r.createTextNode(h));else{for(_=_||ae.appendChild(r.createElement("div")),D=(Re.exec(h)||["",""])[1].toLowerCase(),w=We[D]||We._default,_.innerHTML=w[1]+o.htmlPrefilter(h)+w[2],J=w[0];J--;)_=_.lastChild;o.merge(K,_.childNodes),_=ae.firstChild,_.textContent=""}for(ae.textContent="",pe=0;h=K[pe++];){if(u&&o.inArray(h,u)>-1){p&&p.push(h);continue}if(H=we(h),_=ft(ae.appendChild(h),"script"),H&&Wt(_),s)for(J=0;h=_[J++];)xe.test(h.type||"")&&s.push(h)}return ae}var vn=/^([^.]*)(?:\.(.+)|)/;function Bn(){return!0}function Gn(){return!1}function An(i,r,s,u,p,h){var _,D;if(typeof r=="object"){typeof s!="string"&&(u=u||s,s=void 0);for(D in r)An(i,D,s,u,r[D],h);return i}if(u==null&&p==null?(p=s,u=s=void 0):p==null&&(typeof s=="string"?(p=u,u=void 0):(p=u,u=s,s=void 0)),p===!1)p=Gn;else if(!p)return i;return h===1&&(_=p,p=function(w){return o().off(w),_.apply(this,arguments)},p.guid=_.guid||(_.guid=o.guid++)),i.each(function(){o.event.add(this,r,p,u,s)})}o.event={global:{},add:function(i,r,s,u,p){var h,_,D,w,H,J,ae,K,pe,Je,Tt,rt=j.get(i);if(q(i))for(s.handler&&(h=s,s=h.handler,p=h.selector),p&&o.find.matchesSelector(ze,p),s.guid||(s.guid=o.guid++),(w=rt.events)||(w=rt.events=Object.create(null)),(_=rt.handle)||(_=rt.handle=function(tn){return typeof o<"u"&&o.event.triggered!==tn.type?o.event.dispatch.apply(i,arguments):void 0}),r=(r||"").match(He)||[""],H=r.length;H--;)D=vn.exec(r[H])||[],pe=Tt=D[1],Je=(D[2]||"").split(".").sort(),pe&&(ae=o.event.special[pe]||{},pe=(p?ae.delegateType:ae.bindType)||pe,ae=o.event.special[pe]||{},J=o.extend({type:pe,origType:Tt,data:u,handler:s,guid:s.guid,selector:p,needsContext:p&&o.expr.match.needsContext.test(p),namespace:Je.join(".")},h),(K=w[pe])||(K=w[pe]=[],K.delegateCount=0,(!ae.setup||ae.setup.call(i,u,Je,_)===!1)&&i.addEventListener&&i.addEventListener(pe,_)),ae.add&&(ae.add.call(i,J),J.handler.guid||(J.handler.guid=s.guid)),p?K.splice(K.delegateCount++,0,J):K.push(J),o.event.global[pe]=!0)},remove:function(i,r,s,u,p){var h,_,D,w,H,J,ae,K,pe,Je,Tt,rt=j.hasData(i)&&j.get(i);if(!(!rt||!(w=rt.events))){for(r=(r||"").match(He)||[""],H=r.length;H--;){if(D=vn.exec(r[H])||[],pe=Tt=D[1],Je=(D[2]||"").split(".").sort(),!pe){for(pe in w)o.event.remove(i,pe+r[H],s,u,!0);continue}for(ae=o.event.special[pe]||{},pe=(u?ae.delegateType:ae.bindType)||pe,K=w[pe]||[],D=D[2]&&new RegExp("(^|\\.)"+Je.join("\\.(?:.*\\.|)")+"(\\.|$)"),_=h=K.length;h--;)J=K[h],(p||Tt===J.origType)&&(!s||s.guid===J.guid)&&(!D||D.test(J.namespace))&&(!u||u===J.selector||u==="**"&&J.selector)&&(K.splice(h,1),J.selector&&K.delegateCount--,ae.remove&&ae.remove.call(i,J));_&&!K.length&&((!ae.teardown||ae.teardown.call(i,Je,rt.handle)===!1)&&o.removeEvent(i,pe,rt.handle),delete w[pe])}o.isEmptyObject(w)&&j.remove(i,"handle events")}},dispatch:function(i){var r,s,u,p,h,_,D=new Array(arguments.length),w=o.event.fix(i),H=(j.get(this,"events")||Object.create(null))[w.type]||[],J=o.event.special[w.type]||{};for(D[0]=w,r=1;r<arguments.length;r++)D[r]=arguments[r];if(w.delegateTarget=this,!(J.preDispatch&&J.preDispatch.call(this,w)===!1)){for(_=o.event.handlers.call(this,w,H),r=0;(p=_[r++])&&!w.isPropagationStopped();)for(w.currentTarget=p.elem,s=0;(h=p.handlers[s++])&&!w.isImmediatePropagationStopped();)(!w.rnamespace||h.namespace===!1||w.rnamespace.test(h.namespace))&&(w.handleObj=h,w.data=h.data,u=((o.event.special[h.origType]||{}).handle||h.handler).apply(p.elem,D),u!==void 0&&(w.result=u)===!1&&(w.preventDefault(),w.stopPropagation()));return J.postDispatch&&J.postDispatch.call(this,w),w.result}},handlers:function(i,r){var s,u,p,h,_,D=[],w=r.delegateCount,H=i.target;if(w&&H.nodeType&&!(i.type==="click"&&i.button>=1)){for(;H!==this;H=H.parentNode||this)if(H.nodeType===1&&!(i.type==="click"&&H.disabled===!0)){for(h=[],_={},s=0;s<w;s++)u=r[s],p=u.selector+" ",_[p]===void 0&&(_[p]=u.needsContext?o(p,this).index(H)>-1:o.find(p,this,null,[H]).length),_[p]&&h.push(u);h.length&&D.push({elem:H,handlers:h})}}return H=this,w<r.length&&D.push({elem:H,handlers:r.slice(w)}),D},addProp:function(i,r){Object.defineProperty(o.Event.prototype,i,{enumerable:!0,configurable:!0,get:I(r)?function(){if(this.originalEvent)return r(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[i]},set:function(s){Object.defineProperty(this,i,{enumerable:!0,configurable:!0,writable:!0,value:s})}})},fix:function(i){return i[o.expando]?i:new o.Event(i)},special:{load:{noBubble:!0},click:{setup:function(i){var r=this||i;return le.test(r.type)&&r.click&&b(r,"input")&&$n(r,"click",!0),!1},trigger:function(i){var r=this||i;return le.test(r.type)&&r.click&&b(r,"input")&&$n(r,"click"),!0},_default:function(i){var r=i.target;return le.test(r.type)&&r.click&&b(r,"input")&&j.get(r,"click")||b(r,"a")}},beforeunload:{postDispatch:function(i){i.result!==void 0&&i.originalEvent&&(i.originalEvent.returnValue=i.result)}}}};function $n(i,r,s){if(!s){j.get(i,r)===void 0&&o.event.add(i,r,Bn);return}j.set(i,r,!1),o.event.add(i,r,{namespace:!1,handler:function(u){var p,h=j.get(this,r);if(u.isTrigger&1&&this[r]){if(h)(o.event.special[r]||{}).delegateType&&u.stopPropagation();else if(h=l.call(arguments),j.set(this,r,h),this[r](),p=j.get(this,r),j.set(this,r,!1),h!==p)return u.stopImmediatePropagation(),u.preventDefault(),p}else h&&(j.set(this,r,o.event.trigger(h[0],h.slice(1),this)),u.stopPropagation(),u.isImmediatePropagationStopped=Bn)}})}o.removeEvent=function(i,r,s){i.removeEventListener&&i.removeEventListener(r,s)},o.Event=function(i,r){if(!(this instanceof o.Event))return new o.Event(i,r);i&&i.type?(this.originalEvent=i,this.type=i.type,this.isDefaultPrevented=i.defaultPrevented||i.defaultPrevented===void 0&&i.returnValue===!1?Bn:Gn,this.target=i.target&&i.target.nodeType===3?i.target.parentNode:i.target,this.currentTarget=i.currentTarget,this.relatedTarget=i.relatedTarget):this.type=i,r&&o.extend(this,r),this.timeStamp=i&&i.timeStamp||Date.now(),this[o.expando]=!0},o.Event.prototype={constructor:o.Event,isDefaultPrevented:Gn,isPropagationStopped:Gn,isImmediatePropagationStopped:Gn,isSimulated:!1,preventDefault:function(){var i=this.originalEvent;this.isDefaultPrevented=Bn,i&&!this.isSimulated&&i.preventDefault()},stopPropagation:function(){var i=this.originalEvent;this.isPropagationStopped=Bn,i&&!this.isSimulated&&i.stopPropagation()},stopImmediatePropagation:function(){var i=this.originalEvent;this.isImmediatePropagationStopped=Bn,i&&!this.isSimulated&&i.stopImmediatePropagation(),this.stopPropagation()}},o.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,char:!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},o.event.addProp),o.each({focus:"focusin",blur:"focusout"},function(i,r){function s(u){if(m.documentMode){var p=j.get(this,"handle"),h=o.event.fix(u);h.type=u.type==="focusin"?"focus":"blur",h.isSimulated=!0,p(u),h.target===h.currentTarget&&p(h)}else o.event.simulate(r,u.target,o.event.fix(u))}o.event.special[i]={setup:function(){var u;if($n(this,i,!0),m.documentMode)u=j.get(this,r),u||this.addEventListener(r,s),j.set(this,r,(u||0)+1);else return!1},trigger:function(){return $n(this,i),!0},teardown:function(){var u;if(m.documentMode)u=j.get(this,r)-1,u?j.set(this,r,u):(this.removeEventListener(r,s),j.remove(this,r));else return!1},_default:function(u){return j.get(u.target,i)},delegateType:r},o.event.special[r]={setup:function(){var u=this.ownerDocument||this.document||this,p=m.documentMode?this:u,h=j.get(p,r);h||(m.documentMode?this.addEventListener(r,s):u.addEventListener(i,s,!0)),j.set(p,r,(h||0)+1)},teardown:function(){var u=this.ownerDocument||this.document||this,p=m.documentMode?this:u,h=j.get(p,r)-1;h?j.set(p,r,h):(m.documentMode?this.removeEventListener(r,s):u.removeEventListener(i,s,!0),j.remove(p,r))}}}),o.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(i,r){o.event.special[i]={delegateType:r,bindType:r,handle:function(s){var u,p=this,h=s.relatedTarget,_=s.handleObj;return(!h||h!==p&&!o.contains(p,h))&&(s.type=_.origType,u=_.handler.apply(this,arguments),s.type=r),u}}}),o.fn.extend({on:function(i,r,s,u){return An(this,i,r,s,u)},one:function(i,r,s,u){return An(this,i,r,s,u,1)},off:function(i,r,s){var u,p;if(i&&i.preventDefault&&i.handleObj)return u=i.handleObj,o(i.delegateTarget).off(u.namespace?u.origType+"."+u.namespace:u.origType,u.selector,u.handler),this;if(typeof i=="object"){for(p in i)this.off(p,r,i[p]);return this}return(r===!1||typeof r=="function")&&(s=r,r=void 0),s===!1&&(s=Gn),this.each(function(){o.event.remove(this,i,s,r)})}});var Pr=/<script|<style|<link/i,Dr=/checked\s*(?:[^=]|=\s*.checked.)/i,Hi=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function sr(i,r){return b(i,"table")&&b(r.nodeType!==11?r:r.firstChild,"tr")&&o(i).children("tbody")[0]||i}function Bi(i){return i.type=(i.getAttribute("type")!==null)+"/"+i.type,i}function Ir(i){return(i.type||"").slice(0,5)==="true/"?i.type=i.type.slice(5):i.removeAttribute("type"),i}function cr(i,r){var s,u,p,h,_,D,w;if(r.nodeType===1){if(j.hasData(i)&&(h=j.get(i),w=h.events,w)){j.remove(r,"handle events");for(p in w)for(s=0,u=w[p].length;s<u;s++)o.event.add(r,p,w[p][s])}te.hasData(i)&&(_=te.access(i),D=o.extend({},_),te.set(r,D))}}function ma(i,r){var s=r.nodeName.toLowerCase();s==="input"&&le.test(i.type)?r.checked=i.checked:(s==="input"||s==="textarea")&&(r.defaultValue=i.defaultValue)}function Zn(i,r,s,u){r=f(r);var p,h,_,D,w,H,J=0,ae=i.length,K=ae-1,pe=r[0],Je=I(pe);if(Je||ae>1&&typeof pe=="string"&&!N.checkClone&&Dr.test(pe))return i.each(function(Tt){var rt=i.eq(Tt);Je&&(r[0]=pe.call(this,Tt,rt.html())),Zn(rt,r,s,u)});if(ae&&(p=un(r,i[0].ownerDocument,!1,i,u),h=p.firstChild,p.childNodes.length===1&&(p=h),h||u)){for(_=o.map(ft(p,"script"),Bi),D=_.length;J<ae;J++)w=p,J!==K&&(w=o.clone(w,!0,!0),D&&o.merge(_,ft(w,"script"))),s.call(i[J],w,J);if(D)for(H=_[_.length-1].ownerDocument,o.map(_,Ir),J=0;J<D;J++)w=_[J],xe.test(w.type||"")&&!j.access(w,"globalEval")&&o.contains(H,w)&&(w.src&&(w.type||"").toLowerCase()!=="module"?o._evalUrl&&!w.noModule&&o._evalUrl(w.src,{nonce:w.nonce||w.getAttribute("nonce")},H):F(w.textContent.replace(Hi,""),w,H))}return i}function Nr(i,r,s){for(var u,p=r?o.filter(r,i):i,h=0;(u=p[h])!=null;h++)!s&&u.nodeType===1&&o.cleanData(ft(u)),u.parentNode&&(s&&we(u)&&Wt(ft(u,"script")),u.parentNode.removeChild(u));return i}o.extend({htmlPrefilter:function(i){return i},clone:function(i,r,s){var u,p,h,_,D=i.cloneNode(!0),w=we(i);if(!N.noCloneChecked&&(i.nodeType===1||i.nodeType===11)&&!o.isXMLDoc(i))for(_=ft(D),h=ft(i),u=0,p=h.length;u<p;u++)ma(h[u],_[u]);if(r)if(s)for(h=h||ft(i),_=_||ft(D),u=0,p=h.length;u<p;u++)cr(h[u],_[u]);else cr(i,D);return _=ft(D,"script"),_.length>0&&Wt(_,!w&&ft(i,"script")),D},cleanData:function(i){for(var r,s,u,p=o.event.special,h=0;(s=i[h])!==void 0;h++)if(q(s)){if(r=s[j.expando]){if(r.events)for(u in r.events)p[u]?o.event.remove(s,u):o.removeEvent(s,u,r.handle);s[j.expando]=void 0}s[te.expando]&&(s[te.expando]=void 0)}}}),o.fn.extend({detach:function(i){return Nr(this,i,!0)},remove:function(i){return Nr(this,i)},text:function(i){return Ie(this,function(r){return r===void 0?o.text(this):this.empty().each(function(){(this.nodeType===1||this.nodeType===11||this.nodeType===9)&&(this.textContent=r)})},null,i,arguments.length)},append:function(){return Zn(this,arguments,function(i){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=sr(this,i);r.appendChild(i)}})},prepend:function(){return Zn(this,arguments,function(i){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=sr(this,i);r.insertBefore(i,r.firstChild)}})},before:function(){return Zn(this,arguments,function(i){this.parentNode&&this.parentNode.insertBefore(i,this)})},after:function(){return Zn(this,arguments,function(i){this.parentNode&&this.parentNode.insertBefore(i,this.nextSibling)})},empty:function(){for(var i,r=0;(i=this[r])!=null;r++)i.nodeType===1&&(o.cleanData(ft(i,!1)),i.textContent="");return this},clone:function(i,r){return i=i??!1,r=r??i,this.map(function(){return o.clone(this,i,r)})},html:function(i){return Ie(this,function(r){var s=this[0]||{},u=0,p=this.length;if(r===void 0&&s.nodeType===1)return s.innerHTML;if(typeof r=="string"&&!Pr.test(r)&&!We[(Re.exec(r)||["",""])[1].toLowerCase()]){r=o.htmlPrefilter(r);try{for(;u<p;u++)s=this[u]||{},s.nodeType===1&&(o.cleanData(ft(s,!1)),s.innerHTML=r);s=0}catch{}}s&&this.empty().append(r)},null,i,arguments.length)},replaceWith:function(){var i=[];return Zn(this,arguments,function(r){var s=this.parentNode;o.inArray(this,i)<0&&(o.cleanData(ft(this)),s&&s.replaceChild(r,this))},i)}}),o.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(i,r){o.fn[i]=function(s){for(var u,p=[],h=o(s),_=h.length-1,D=0;D<=_;D++)u=D===_?this:this.clone(!0),o(h[D])[r](u),d.apply(p,u.get());return this.pushStack(p)}});var lr=new RegExp("^("+he+")(?!px)[a-z%]+$","i"),ur=/^--/,Gi=function(i){var r=i.ownerDocument.defaultView;return(!r||!r.opener)&&(r=t),r.getComputedStyle(i)},T=function(i,r,s){var u,p,h={};for(p in r)h[p]=i.style[p],i.style[p]=r[p];u=s.call(i);for(p in r)i.style[p]=h[p];return u},G=new RegExp(Be.join("|"),"i");(function(){function i(){if(H){w.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",H.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",ze.appendChild(w).appendChild(H);var J=t.getComputedStyle(H);s=J.top!=="1%",D=r(J.marginLeft)===12,H.style.right="60%",h=r(J.right)===36,u=r(J.width)===36,H.style.position="absolute",p=r(H.offsetWidth/3)===12,ze.removeChild(w),H=null}}function r(J){return Math.round(parseFloat(J))}var s,u,p,h,_,D,w=m.createElement("div"),H=m.createElement("div");H.style&&(H.style.backgroundClip="content-box",H.cloneNode(!0).style.backgroundClip="",N.clearCloneStyle=H.style.backgroundClip==="content-box",o.extend(N,{boxSizingReliable:function(){return i(),u},pixelBoxStyles:function(){return i(),h},pixelPosition:function(){return i(),s},reliableMarginLeft:function(){return i(),D},scrollboxSize:function(){return i(),p},reliableTrDimensions:function(){var J,ae,K,pe;return _==null&&(J=m.createElement("table"),ae=m.createElement("tr"),K=m.createElement("div"),J.style.cssText="position:absolute;left:-11111px;border-collapse:separate",ae.style.cssText="box-sizing:content-box;border:1px solid",ae.style.height="1px",K.style.height="9px",K.style.display="block",ze.appendChild(J).appendChild(ae).appendChild(K),pe=t.getComputedStyle(ae),_=parseInt(pe.height,10)+parseInt(pe.borderTopWidth,10)+parseInt(pe.borderBottomWidth,10)===ae.offsetHeight,ze.removeChild(J)),_}}))})();function Y(i,r,s){var u,p,h,_,D=ur.test(r),w=i.style;return s=s||Gi(i),s&&(_=s.getPropertyValue(r)||s[r],D&&_&&(_=_.replace(fe,"$1")||void 0),_===""&&!we(i)&&(_=o.style(i,r)),!N.pixelBoxStyles()&&lr.test(_)&&G.test(r)&&(u=w.width,p=w.minWidth,h=w.maxWidth,w.minWidth=w.maxWidth=w.width=_,_=s.width,w.width=u,w.minWidth=p,w.maxWidth=h)),_!==void 0?_+"":_}function $(i,r){return{get:function(){if(i()){delete this.get;return}return(this.get=r).apply(this,arguments)}}}var V=["Webkit","Moz","ms"],me=m.createElement("div").style,Se={};function Pe(i){for(var r=i[0].toUpperCase()+i.slice(1),s=V.length;s--;)if(i=V[s]+r,i in me)return i}function De(i){var r=o.cssProps[i]||Se[i];return r||(i in me?i:Se[i]=Pe(i)||i)}var Qe=/^(none|table(?!-c[ea]).+)/,$e={position:"absolute",visibility:"hidden",display:"block"},Ve={letterSpacing:"0",fontWeight:"400"};function _t(i,r,s){var u=Le.exec(r);return u?Math.max(0,u[2]-(s||0))+(u[3]||"px"):r}function St(i,r,s,u,p,h){var _=r==="width"?1:0,D=0,w=0,H=0;if(s===(u?"border":"content"))return 0;for(;_<4;_+=2)s==="margin"&&(H+=o.css(i,s+Be[_],!0,p)),u?(s==="content"&&(w-=o.css(i,"padding"+Be[_],!0,p)),s!=="margin"&&(w-=o.css(i,"border"+Be[_]+"Width",!0,p))):(w+=o.css(i,"padding"+Be[_],!0,p),s!=="padding"?w+=o.css(i,"border"+Be[_]+"Width",!0,p):D+=o.css(i,"border"+Be[_]+"Width",!0,p));return!u&&h>=0&&(w+=Math.max(0,Math.ceil(i["offset"+r[0].toUpperCase()+r.slice(1)]-h-w-D-.5))||0),w+H}function Gt(i,r,s){var u=Gi(i),p=!N.boxSizingReliable()||s,h=p&&o.css(i,"boxSizing",!1,u)==="border-box",_=h,D=Y(i,r,u),w="offset"+r[0].toUpperCase()+r.slice(1);if(lr.test(D)){if(!s)return D;D="auto"}return(!N.boxSizingReliable()&&h||!N.reliableTrDimensions()&&b(i,"tr")||D==="auto"||!parseFloat(D)&&o.css(i,"display",!1,u)==="inline")&&i.getClientRects().length&&(h=o.css(i,"boxSizing",!1,u)==="border-box",_=w in i,_&&(D=i[w])),D=parseFloat(D)||0,D+St(i,r,s||(h?"border":"content"),_,u,D)+"px"}o.extend({cssHooks:{opacity:{get:function(i,r){if(r){var s=Y(i,"opacity");return s===""?"1":s}}}},cssNumber:{animationIterationCount:!0,aspectRatio:!0,borderImageSlice:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,scale:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeMiterlimit:!0,strokeOpacity:!0},cssProps:{},style:function(i,r,s,u){if(!(!i||i.nodeType===3||i.nodeType===8||!i.style)){var p,h,_,D=v(r),w=ur.test(r),H=i.style;if(w||(r=De(D)),_=o.cssHooks[r]||o.cssHooks[D],s!==void 0){if(h=typeof s,h==="string"&&(p=Le.exec(s))&&p[1]&&(s=wt(i,r,p),h="number"),s==null||s!==s)return;h==="number"&&!w&&(s+=p&&p[3]||(o.cssNumber[D]?"":"px")),!N.clearCloneStyle&&s===""&&r.indexOf("background")===0&&(H[r]="inherit"),(!_||!("set"in _)||(s=_.set(i,s,u))!==void 0)&&(w?H.setProperty(r,s):H[r]=s)}else return _&&"get"in _&&(p=_.get(i,!1,u))!==void 0?p:H[r]}},css:function(i,r,s,u){var p,h,_,D=v(r),w=ur.test(r);return w||(r=De(D)),_=o.cssHooks[r]||o.cssHooks[D],_&&"get"in _&&(p=_.get(i,!0,s)),p===void 0&&(p=Y(i,r,u)),p==="normal"&&r in Ve&&(p=Ve[r]),s===""||s?(h=parseFloat(p),s===!0||isFinite(h)?h||0:p):p}}),o.each(["height","width"],function(i,r){o.cssHooks[r]={get:function(s,u,p){if(u)return Qe.test(o.css(s,"display"))&&(!s.getClientRects().length||!s.getBoundingClientRect().width)?T(s,$e,function(){return Gt(s,r,p)}):Gt(s,r,p)},set:function(s,u,p){var h,_=Gi(s),D=!N.scrollboxSize()&&_.position==="absolute",w=D||p,H=w&&o.css(s,"boxSizing",!1,_)==="border-box",J=p?St(s,r,p,H,_):0;return H&&D&&(J-=Math.ceil(s["offset"+r[0].toUpperCase()+r.slice(1)]-parseFloat(_[r])-St(s,r,"border",!1,_)-.5)),J&&(h=Le.exec(u))&&(h[3]||"px")!=="px"&&(s.style[r]=u,u=o.css(s,r)),_t(s,u,J)}}}),o.cssHooks.marginLeft=$(N.reliableMarginLeft,function(i,r){if(r)return(parseFloat(Y(i,"marginLeft"))||i.getBoundingClientRect().left-T(i,{marginLeft:0},function(){return i.getBoundingClientRect().left}))+"px"}),o.each({margin:"",padding:"",border:"Width"},function(i,r){o.cssHooks[i+r]={expand:function(s){for(var u=0,p={},h=typeof s=="string"?s.split(" "):[s];u<4;u++)p[i+Be[u]+r]=h[u]||h[u-2]||h[0];return p}},i!=="margin"&&(o.cssHooks[i+r].set=_t)}),o.fn.extend({css:function(i,r){return Ie(this,function(s,u,p){var h,_,D={},w=0;if(Array.isArray(u)){for(h=Gi(s),_=u.length;w<_;w++)D[u[w]]=o.css(s,u[w],!1,h);return D}return p!==void 0?o.style(s,u,p):o.css(s,u)},i,r,arguments.length>1)}});function dt(i,r,s,u,p){return new dt.prototype.init(i,r,s,u,p)}o.Tween=dt,dt.prototype={constructor:dt,init:function(i,r,s,u,p,h){this.elem=i,this.prop=s,this.easing=p||o.easing._default,this.options=r,this.start=this.now=this.cur(),this.end=u,this.unit=h||(o.cssNumber[s]?"":"px")},cur:function(){var i=dt.propHooks[this.prop];return i&&i.get?i.get(this):dt.propHooks._default.get(this)},run:function(i){var r,s=dt.propHooks[this.prop];return this.options.duration?this.pos=r=o.easing[this.easing](i,this.options.duration*i,0,1,this.options.duration):this.pos=r=i,this.now=(this.end-this.start)*r+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),s&&s.set?s.set(this):dt.propHooks._default.set(this),this}},dt.prototype.init.prototype=dt.prototype,dt.propHooks={_default:{get:function(i){var r;return i.elem.nodeType!==1||i.elem[i.prop]!=null&&i.elem.style[i.prop]==null?i.elem[i.prop]:(r=o.css(i.elem,i.prop,""),!r||r==="auto"?0:r)},set:function(i){o.fx.step[i.prop]?o.fx.step[i.prop](i):i.elem.nodeType===1&&(o.cssHooks[i.prop]||i.elem.style[De(i.prop)]!=null)?o.style(i.elem,i.prop,i.now+i.unit):i.elem[i.prop]=i.now}}},dt.propHooks.scrollTop=dt.propHooks.scrollLeft={set:function(i){i.elem.nodeType&&i.elem.parentNode&&(i.elem[i.prop]=i.now)}},o.easing={linear:function(i){return i},swing:function(i){return .5-Math.cos(i*Math.PI)/2},_default:"swing"},o.fx=dt.prototype.init,o.fx.step={};var ct,ke,qt=/^(?:toggle|show|hide)$/,At=/queueHooks$/;function sn(){ke&&(m.hidden===!1&&t.requestAnimationFrame?t.requestAnimationFrame(sn):t.setTimeout(sn,o.fx.interval),o.fx.tick())}function kn(){return t.setTimeout(function(){ct=void 0}),ct=Date.now()}function Jt(i,r){var s,u=0,p={height:i};for(r=r?1:0;u<4;u+=2-r)s=Be[u],p["margin"+s]=p["padding"+s]=i;return r&&(p.opacity=p.width=i),p}function Qn(i,r,s){for(var u,p=(Ht.tweeners[r]||[]).concat(Ht.tweeners["*"]),h=0,_=p.length;h<_;h++)if(u=p[h].call(s,r,i))return u}function Ut(i,r,s){var u,p,h,_,D,w,H,J,ae="width"in r||"height"in r,K=this,pe={},Je=i.style,Tt=i.nodeType&&et(i),rt=j.get(i,"fxshow");s.queue||(_=o._queueHooks(i,"fx"),_.unqueued==null&&(_.unqueued=0,D=_.empty.fire,_.empty.fire=function(){_.unqueued||D()}),_.unqueued++,K.always(function(){K.always(function(){_.unqueued--,o.queue(i,"fx").length||_.empty.fire()})}));for(u in r)if(p=r[u],qt.test(p)){if(delete r[u],h=h||p==="toggle",p===(Tt?"hide":"show"))if(p==="show"&&rt&&rt[u]!==void 0)Tt=!0;else continue;pe[u]=rt&&rt[u]||o.style(i,u)}if(w=!o.isEmptyObject(r),!(!w&&o.isEmptyObject(pe))){ae&&i.nodeType===1&&(s.overflow=[Je.overflow,Je.overflowX,Je.overflowY],H=rt&&rt.display,H==null&&(H=j.get(i,"display")),J=o.css(i,"display"),J==="none"&&(H?J=H:(ee([i],!0),H=i.style.display||H,J=o.css(i,"display"),ee([i]))),(J==="inline"||J==="inline-block"&&H!=null)&&o.css(i,"float")==="none"&&(w||(K.done(function(){Je.display=H}),H==null&&(J=Je.display,H=J==="none"?"":J)),Je.display="inline-block")),s.overflow&&(Je.overflow="hidden",K.always(function(){Je.overflow=s.overflow[0],Je.overflowX=s.overflow[1],Je.overflowY=s.overflow[2]})),w=!1;for(u in pe)w||(rt?"hidden"in rt&&(Tt=rt.hidden):rt=j.access(i,"fxshow",{display:H}),h&&(rt.hidden=!Tt),Tt&&ee([i],!0),K.done(function(){Tt||ee([i]),j.remove(i,"fxshow");for(u in pe)o.style(i,u,pe[u])})),w=Qn(Tt?rt[u]:0,u,K),u in rt||(rt[u]=w.start,Tt&&(w.end=w.start,w.start=0))}}function fn(i,r){var s,u,p,h,_;for(s in i)if(u=v(s),p=r[u],h=i[s],Array.isArray(h)&&(p=h[1],h=i[s]=h[0]),s!==u&&(i[u]=h,delete i[s]),_=o.cssHooks[u],_&&"expand"in _){h=_.expand(h),delete i[u];for(s in h)s in i||(i[s]=h[s],r[s]=p)}else r[u]=p}function Ht(i,r,s){var u,p,h=0,_=Ht.prefilters.length,D=o.Deferred().always(function(){delete w.elem}),w=function(){if(p)return!1;for(var ae=ct||kn(),K=Math.max(0,H.startTime+H.duration-ae),pe=K/H.duration||0,Je=1-pe,Tt=0,rt=H.tweens.length;Tt<rt;Tt++)H.tweens[Tt].run(Je);return D.notifyWith(i,[H,Je,K]),Je<1&&rt?K:(rt||D.notifyWith(i,[H,1,0]),D.resolveWith(i,[H]),!1)},H=D.promise({elem:i,props:o.extend({},r),opts:o.extend(!0,{specialEasing:{},easing:o.easing._default},s),originalProperties:r,originalOptions:s,startTime:ct||kn(),duration:s.duration,tweens:[],createTween:function(ae,K){var pe=o.Tween(i,H.opts,ae,K,H.opts.specialEasing[ae]||H.opts.easing);return H.tweens.push(pe),pe},stop:function(ae){var K=0,pe=ae?H.tweens.length:0;if(p)return this;for(p=!0;K<pe;K++)H.tweens[K].run(1);return ae?(D.notifyWith(i,[H,1,0]),D.resolveWith(i,[H,ae])):D.rejectWith(i,[H,ae]),this}}),J=H.props;for(fn(J,H.opts.specialEasing);h<_;h++)if(u=Ht.prefilters[h].call(H,i,J,H.opts),u)return I(u.stop)&&(o._queueHooks(H.elem,H.opts.queue).stop=u.stop.bind(u)),u;return o.map(J,Qn,H),I(H.opts.start)&&H.opts.start.call(i,H),H.progress(H.opts.progress).done(H.opts.done,H.opts.complete).fail(H.opts.fail).always(H.opts.always),o.fx.timer(o.extend(w,{elem:i,anim:H,queue:H.opts.queue})),H}o.Animation=o.extend(Ht,{tweeners:{"*":[function(i,r){var s=this.createTween(i,r);return wt(s.elem,i,Le.exec(r),s),s}]},tweener:function(i,r){I(i)?(r=i,i=["*"]):i=i.match(He);for(var s,u=0,p=i.length;u<p;u++)s=i[u],Ht.tweeners[s]=Ht.tweeners[s]||[],Ht.tweeners[s].unshift(r)},prefilters:[Ut],prefilter:function(i,r){r?Ht.prefilters.unshift(i):Ht.prefilters.push(i)}}),o.speed=function(i,r,s){var u=i&&typeof i=="object"?o.extend({},i):{complete:s||!s&&r||I(i)&&i,duration:i,easing:s&&r||r&&!I(r)&&r};return o.fx.off?u.duration=0:typeof u.duration!="number"&&(u.duration in o.fx.speeds?u.duration=o.fx.speeds[u.duration]:u.duration=o.fx.speeds._default),(u.queue==null||u.queue===!0)&&(u.queue="fx"),u.old=u.complete,u.complete=function(){I(u.old)&&u.old.call(this),u.queue&&o.dequeue(this,u.queue)},u},o.fn.extend({fadeTo:function(i,r,s,u){return this.filter(et).css("opacity",0).show().end().animate({opacity:r},i,s,u)},animate:function(i,r,s,u){var p=o.isEmptyObject(i),h=o.speed(r,s,u),_=function(){var D=Ht(this,o.extend({},i),h);(p||j.get(this,"finish"))&&D.stop(!0)};return _.finish=_,p||h.queue===!1?this.each(_):this.queue(h.queue,_)},stop:function(i,r,s){var u=function(p){var h=p.stop;delete p.stop,h(s)};return typeof i!="string"&&(s=r,r=i,i=void 0),r&&this.queue(i||"fx",[]),this.each(function(){var p=!0,h=i!=null&&i+"queueHooks",_=o.timers,D=j.get(this);if(h)D[h]&&D[h].stop&&u(D[h]);else for(h in D)D[h]&&D[h].stop&&At.test(h)&&u(D[h]);for(h=_.length;h--;)_[h].elem===this&&(i==null||_[h].queue===i)&&(_[h].anim.stop(s),p=!1,_.splice(h,1));(p||!s)&&o.dequeue(this,i)})},finish:function(i){return i!==!1&&(i=i||"fx"),this.each(function(){var r,s=j.get(this),u=s[i+"queue"],p=s[i+"queueHooks"],h=o.timers,_=u?u.length:0;for(s.finish=!0,o.queue(this,i,[]),p&&p.stop&&p.stop.call(this,!0),r=h.length;r--;)h[r].elem===this&&h[r].queue===i&&(h[r].anim.stop(!0),h.splice(r,1));for(r=0;r<_;r++)u[r]&&u[r].finish&&u[r].finish.call(this);delete s.finish})}}),o.each(["toggle","show","hide"],function(i,r){var s=o.fn[r];o.fn[r]=function(u,p,h){return u==null||typeof u=="boolean"?s.apply(this,arguments):this.animate(Jt(r,!0),u,p,h)}}),o.each({slideDown:Jt("show"),slideUp:Jt("hide"),slideToggle:Jt("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(i,r){o.fn[i]=function(s,u,p){return this.animate(r,s,u,p)}}),o.timers=[],o.fx.tick=function(){var i,r=0,s=o.timers;for(ct=Date.now();r<s.length;r++)i=s[r],!i()&&s[r]===i&&s.splice(r--,1);s.length||o.fx.stop(),ct=void 0},o.fx.timer=function(i){o.timers.push(i),o.fx.start()},o.fx.interval=13,o.fx.start=function(){ke||(ke=!0,sn())},o.fx.stop=function(){ke=null},o.fx.speeds={slow:600,fast:200,_default:400},o.fn.delay=function(i,r){return i=o.fx&&o.fx.speeds[i]||i,r=r||"fx",this.queue(r,function(s,u){var p=t.setTimeout(s,i);u.stop=function(){t.clearTimeout(p)}})},function(){var i=m.createElement("input"),r=m.createElement("select"),s=r.appendChild(m.createElement("option"));i.type="checkbox",N.checkOn=i.value!=="",N.optSelected=s.selected,i=m.createElement("input"),i.value="t",i.type="radio",N.radioValue=i.value==="t"}();var en,zt=o.expr.attrHandle;o.fn.extend({attr:function(i,r){return Ie(this,o.attr,i,r,arguments.length>1)},removeAttr:function(i){return this.each(function(){o.removeAttr(this,i)})}}),o.extend({attr:function(i,r,s){var u,p,h=i.nodeType;if(!(h===3||h===8||h===2)){if(typeof i.getAttribute>"u")return o.prop(i,r,s);if((h!==1||!o.isXMLDoc(i))&&(p=o.attrHooks[r.toLowerCase()]||(o.expr.match.bool.test(r)?en:void 0)),s!==void 0){if(s===null){o.removeAttr(i,r);return}return p&&"set"in p&&(u=p.set(i,s,r))!==void 0?u:(i.setAttribute(r,s+""),s)}return p&&"get"in p&&(u=p.get(i,r))!==null?u:(u=o.find.attr(i,r),u??void 0)}},attrHooks:{type:{set:function(i,r){if(!N.radioValue&&r==="radio"&&b(i,"input")){var s=i.value;return i.setAttribute("type",r),s&&(i.value=s),r}}}},removeAttr:function(i,r){var s,u=0,p=r&&r.match(He);if(p&&i.nodeType===1)for(;s=p[u++];)i.removeAttribute(s)}}),en={set:function(i,r,s){return r===!1?o.removeAttr(i,s):i.setAttribute(s,s),s}},o.each(o.expr.match.bool.source.match(/\w+/g),function(i,r){var s=zt[r]||o.find.attr;zt[r]=function(u,p,h){var _,D,w=p.toLowerCase();return h||(D=zt[w],zt[w]=_,_=s(u,p,h)!=null?w:null,zt[w]=D),_}});var fr=/^(?:input|select|textarea|button)$/i,Vn=/^(?:a|area)$/i;o.fn.extend({prop:function(i,r){return Ie(this,o.prop,i,r,arguments.length>1)},removeProp:function(i){return this.each(function(){delete this[o.propFix[i]||i]})}}),o.extend({prop:function(i,r,s){var u,p,h=i.nodeType;if(!(h===3||h===8||h===2))return(h!==1||!o.isXMLDoc(i))&&(r=o.propFix[r]||r,p=o.propHooks[r]),s!==void 0?p&&"set"in p&&(u=p.set(i,s,r))!==void 0?u:i[r]=s:p&&"get"in p&&(u=p.get(i,r))!==null?u:i[r]},propHooks:{tabIndex:{get:function(i){var r=o.find.attr(i,"tabindex");return r?parseInt(r,10):fr.test(i.nodeName)||Vn.test(i.nodeName)&&i.href?0:-1}}},propFix:{for:"htmlFor",class:"className"}}),N.optSelected||(o.propHooks.selected={get:function(i){var r=i.parentNode;return r&&r.parentNode&&r.parentNode.selectedIndex,null},set:function(i){var r=i.parentNode;r&&(r.selectedIndex,r.parentNode&&r.parentNode.selectedIndex)}}),o.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){o.propFix[this.toLowerCase()]=this});function fi(i){var r=i.match(He)||[];return r.join(" ")}function di(i){return i.getAttribute&&i.getAttribute("class")||""}function ga(i){return Array.isArray(i)?i:typeof i=="string"?i.match(He)||[]:[]}o.fn.extend({addClass:function(i){var r,s,u,p,h,_;return I(i)?this.each(function(D){o(this).addClass(i.call(this,D,di(this)))}):(r=ga(i),r.length?this.each(function(){if(u=di(this),s=this.nodeType===1&&" "+fi(u)+" ",s){for(h=0;h<r.length;h++)p=r[h],s.indexOf(" "+p+" ")<0&&(s+=p+" ");_=fi(s),u!==_&&this.setAttribute("class",_)}}):this)},removeClass:function(i){var r,s,u,p,h,_;return I(i)?this.each(function(D){o(this).removeClass(i.call(this,D,di(this)))}):arguments.length?(r=ga(i),r.length?this.each(function(){if(u=di(this),s=this.nodeType===1&&" "+fi(u)+" ",s){for(h=0;h<r.length;h++)for(p=r[h];s.indexOf(" "+p+" ")>-1;)s=s.replace(" "+p+" "," ");_=fi(s),u!==_&&this.setAttribute("class",_)}}):this):this.attr("class","")},toggleClass:function(i,r){var s,u,p,h,_=typeof i,D=_==="string"||Array.isArray(i);return I(i)?this.each(function(w){o(this).toggleClass(i.call(this,w,di(this),r),r)}):typeof r=="boolean"&&D?r?this.addClass(i):this.removeClass(i):(s=ga(i),this.each(function(){if(D)for(h=o(this),p=0;p<s.length;p++)u=s[p],h.hasClass(u)?h.removeClass(u):h.addClass(u);else(i===void 0||_==="boolean")&&(u=di(this),u&&j.set(this,"__className__",u),this.setAttribute&&this.setAttribute("class",u||i===!1?"":j.get(this,"__className__")||""))}))},hasClass:function(i){var r,s,u=0;for(r=" "+i+" ";s=this[u++];)if(s.nodeType===1&&(" "+fi(di(s))+" ").indexOf(r)>-1)return!0;return!1}});var Al=/\r/g;o.fn.extend({val:function(i){var r,s,u,p=this[0];return arguments.length?(u=I(i),this.each(function(h){var _;this.nodeType===1&&(u?_=i.call(this,h,o(this).val()):_=i,_==null?_="":typeof _=="number"?_+="":Array.isArray(_)&&(_=o.map(_,function(D){return D==null?"":D+""})),r=o.valHooks[this.type]||o.valHooks[this.nodeName.toLowerCase()],(!r||!("set"in r)||r.set(this,_,"value")===void 0)&&(this.value=_))})):p?(r=o.valHooks[p.type]||o.valHooks[p.nodeName.toLowerCase()],r&&"get"in r&&(s=r.get(p,"value"))!==void 0?s:(s=p.value,typeof s=="string"?s.replace(Al,""):s??"")):void 0}}),o.extend({valHooks:{option:{get:function(i){var r=o.find.attr(i,"value");return r??fi(o.text(i))}},select:{get:function(i){var r,s,u,p=i.options,h=i.selectedIndex,_=i.type==="select-one",D=_?null:[],w=_?h+1:p.length;for(h<0?u=w:u=_?h:0;u<w;u++)if(s=p[u],(s.selected||u===h)&&!s.disabled&&(!s.parentNode.disabled||!b(s.parentNode,"optgroup"))){if(r=o(s).val(),_)return r;D.push(r)}return D},set:function(i,r){for(var s,u,p=i.options,h=o.makeArray(r),_=p.length;_--;)u=p[_],(u.selected=o.inArray(o.valHooks.option.get(u),h)>-1)&&(s=!0);return s||(i.selectedIndex=-1),h}}}}),o.each(["radio","checkbox"],function(){o.valHooks[this]={set:function(i,r){if(Array.isArray(r))return i.checked=o.inArray(o(i).val(),r)>-1}},N.checkOn||(o.valHooks[this].get=function(i){return i.getAttribute("value")===null?"on":i.value})});var dr=t.location,jo={guid:Date.now()},_a=/\?/;o.parseXML=function(i){var r,s;if(!i||typeof i!="string")return null;try{r=new t.DOMParser().parseFromString(i,"text/xml")}catch{}return s=r&&r.getElementsByTagName("parsererror")[0],(!r||s)&&o.error("Invalid XML: "+(s?o.map(s.childNodes,function(u){return u.textContent}).join(`
`):i)),r};var Ko=/^(?:focusinfocus|focusoutblur)$/,Yo=function(i){i.stopPropagation()};o.extend(o.event,{trigger:function(i,r,s,u){var p,h,_,D,w,H,J,ae,K=[s||m],pe=x.call(i,"type")?i.type:i,Je=x.call(i,"namespace")?i.namespace.split("."):[];if(h=ae=_=s=s||m,!(s.nodeType===3||s.nodeType===8)&&!Ko.test(pe+o.event.triggered)&&(pe.indexOf(".")>-1&&(Je=pe.split("."),pe=Je.shift(),Je.sort()),w=pe.indexOf(":")<0&&"on"+pe,i=i[o.expando]?i:new o.Event(pe,typeof i=="object"&&i),i.isTrigger=u?2:3,i.namespace=Je.join("."),i.rnamespace=i.namespace?new RegExp("(^|\\.)"+Je.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,i.result=void 0,i.target||(i.target=s),r=r==null?[i]:o.makeArray(r,[i]),J=o.event.special[pe]||{},!(!u&&J.trigger&&J.trigger.apply(s,r)===!1))){if(!u&&!J.noBubble&&!S(s)){for(D=J.delegateType||pe,Ko.test(D+pe)||(h=h.parentNode);h;h=h.parentNode)K.push(h),_=h;_===(s.ownerDocument||m)&&K.push(_.defaultView||_.parentWindow||t)}for(p=0;(h=K[p++])&&!i.isPropagationStopped();)ae=h,i.type=p>1?D:J.bindType||pe,H=(j.get(h,"events")||Object.create(null))[i.type]&&j.get(h,"handle"),H&&H.apply(h,r),H=w&&h[w],H&&H.apply&&q(h)&&(i.result=H.apply(h,r),i.result===!1&&i.preventDefault());return i.type=pe,!u&&!i.isDefaultPrevented()&&(!J._default||J._default.apply(K.pop(),r)===!1)&&q(s)&&w&&I(s[pe])&&!S(s)&&(_=s[w],_&&(s[w]=null),o.event.triggered=pe,i.isPropagationStopped()&&ae.addEventListener(pe,Yo),s[pe](),i.isPropagationStopped()&&ae.removeEventListener(pe,Yo),o.event.triggered=void 0,_&&(s[w]=_)),i.result}},simulate:function(i,r,s){var u=o.extend(new o.Event,s,{type:i,isSimulated:!0});o.event.trigger(u,null,r)}}),o.fn.extend({trigger:function(i,r){return this.each(function(){o.event.trigger(i,r,this)})},triggerHandler:function(i,r){var s=this[0];if(s)return o.event.trigger(i,r,s,!0)}});var bl=/\[\]$/,$o=/\r?\n/g,Rl=/^(?:submit|button|image|reset|file)$/i,yl=/^(?:input|select|textarea|keygen)/i;function va(i,r,s,u){var p;if(Array.isArray(r))o.each(r,function(h,_){s||bl.test(i)?u(i,_):va(i+"["+(typeof _=="object"&&_!=null?h:"")+"]",_,s,u)});else if(!s&&P(r)==="object")for(p in r)va(i+"["+p+"]",r[p],s,u);else u(i,r)}o.param=function(i,r){var s,u=[],p=function(h,_){var D=I(_)?_():_;u[u.length]=encodeURIComponent(h)+"="+encodeURIComponent(D??"")};if(i==null)return"";if(Array.isArray(i)||i.jquery&&!o.isPlainObject(i))o.each(i,function(){p(this.name,this.value)});else for(s in i)va(s,i[s],r,p);return u.join("&")},o.fn.extend({serialize:function(){return o.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var i=o.prop(this,"elements");return i?o.makeArray(i):this}).filter(function(){var i=this.type;return this.name&&!o(this).is(":disabled")&&yl.test(this.nodeName)&&!Rl.test(i)&&(this.checked||!le.test(i))}).map(function(i,r){var s=o(this).val();return s==null?null:Array.isArray(s)?o.map(s,function(u){return{name:r.name,value:u.replace($o,`\r
`)}}):{name:r.name,value:s.replace($o,`\r
`)}}).get()}});var Cl=/%20/g,wl=/#.*$/,Ll=/([?&])_=[^&]*/,Pl=/^(.*?):[ \t]*([^\r\n]*)$/mg,Dl=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,Il=/^(?:GET|HEAD)$/,Nl=/^\/\//,Zo={},Ea={},Qo="*/".concat("*"),Sa=m.createElement("a");Sa.href=dr.href;function Jo(i){return function(r,s){typeof r!="string"&&(s=r,r="*");var u,p=0,h=r.toLowerCase().match(He)||[];if(I(s))for(;u=h[p++];)u[0]==="+"?(u=u.slice(1)||"*",(i[u]=i[u]||[]).unshift(s)):(i[u]=i[u]||[]).push(s)}}function es(i,r,s,u){var p={},h=i===Ea;function _(D){var w;return p[D]=!0,o.each(i[D]||[],function(H,J){var ae=J(r,s,u);if(typeof ae=="string"&&!h&&!p[ae])return r.dataTypes.unshift(ae),_(ae),!1;if(h)return!(w=ae)}),w}return _(r.dataTypes[0])||!p["*"]&&_("*")}function Ta(i,r){var s,u,p=o.ajaxSettings.flatOptions||{};for(s in r)r[s]!==void 0&&((p[s]?i:u||(u={}))[s]=r[s]);return u&&o.extend(!0,i,u),i}function Ul(i,r,s){for(var u,p,h,_,D=i.contents,w=i.dataTypes;w[0]==="*";)w.shift(),u===void 0&&(u=i.mimeType||r.getResponseHeader("Content-Type"));if(u){for(p in D)if(D[p]&&D[p].test(u)){w.unshift(p);break}}if(w[0]in s)h=w[0];else{for(p in s){if(!w[0]||i.converters[p+" "+w[0]]){h=p;break}_||(_=p)}h=h||_}if(h)return h!==w[0]&&w.unshift(h),s[h]}function Ol(i,r,s,u){var p,h,_,D,w,H={},J=i.dataTypes.slice();if(J[1])for(_ in i.converters)H[_.toLowerCase()]=i.converters[_];for(h=J.shift();h;)if(i.responseFields[h]&&(s[i.responseFields[h]]=r),!w&&u&&i.dataFilter&&(r=i.dataFilter(r,i.dataType)),w=h,h=J.shift(),h){if(h==="*")h=w;else if(w!=="*"&&w!==h){if(_=H[w+" "+h]||H["* "+h],!_){for(p in H)if(D=p.split(" "),D[1]===h&&(_=H[w+" "+D[0]]||H["* "+D[0]],_)){_===!0?_=H[p]:H[p]!==!0&&(h=D[0],J.unshift(D[1]));break}}if(_!==!0)if(_&&i.throws)r=_(r);else try{r=_(r)}catch(ae){return{state:"parsererror",error:_?ae:"No conversion from "+w+" to "+h}}}}return{state:"success",data:r}}o.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:dr.href,type:"GET",isLocal:Dl.test(dr.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":Qo,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":o.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(i,r){return r?Ta(Ta(i,o.ajaxSettings),r):Ta(o.ajaxSettings,i)},ajaxPrefilter:Jo(Zo),ajaxTransport:Jo(Ea),ajax:function(i,r){typeof i=="object"&&(r=i,i=void 0),r=r||{};var s,u,p,h,_,D,w,H,J,ae,K=o.ajaxSetup({},r),pe=K.context||K,Je=K.context&&(pe.nodeType||pe.jquery)?o(pe):o.event,Tt=o.Deferred(),rt=o.Callbacks("once memory"),tn=K.statusCode||{},jt={},wn={},Ln="canceled",vt={readyState:0,getResponseHeader:function(Mt){var kt;if(w){if(!h)for(h={};kt=Pl.exec(p);)h[kt[1].toLowerCase()+" "]=(h[kt[1].toLowerCase()+" "]||[]).concat(kt[2]);kt=h[Mt.toLowerCase()+" "]}return kt==null?null:kt.join(", ")},getAllResponseHeaders:function(){return w?p:null},setRequestHeader:function(Mt,kt){return w==null&&(Mt=wn[Mt.toLowerCase()]=wn[Mt.toLowerCase()]||Mt,jt[Mt]=kt),this},overrideMimeType:function(Mt){return w==null&&(K.mimeType=Mt),this},statusCode:function(Mt){var kt;if(Mt)if(w)vt.always(Mt[vt.status]);else for(kt in Mt)tn[kt]=[tn[kt],Mt[kt]];return this},abort:function(Mt){var kt=Mt||Ln;return s&&s.abort(kt),pi(0,kt),this}};if(Tt.promise(vt),K.url=((i||K.url||dr.href)+"").replace(Nl,dr.protocol+"//"),K.type=r.method||r.type||K.method||K.type,K.dataTypes=(K.dataType||"*").toLowerCase().match(He)||[""],K.crossDomain==null){D=m.createElement("a");try{D.href=K.url,D.href=D.href,K.crossDomain=Sa.protocol+"//"+Sa.host!=D.protocol+"//"+D.host}catch{K.crossDomain=!0}}if(K.data&&K.processData&&typeof K.data!="string"&&(K.data=o.param(K.data,K.traditional)),es(Zo,K,r,vt),w)return vt;H=o.event&&K.global,H&&o.active++===0&&o.event.trigger("ajaxStart"),K.type=K.type.toUpperCase(),K.hasContent=!Il.test(K.type),u=K.url.replace(wl,""),K.hasContent?K.data&&K.processData&&(K.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&(K.data=K.data.replace(Cl,"+")):(ae=K.url.slice(u.length),K.data&&(K.processData||typeof K.data=="string")&&(u+=(_a.test(u)?"&":"?")+K.data,delete K.data),K.cache===!1&&(u=u.replace(Ll,"$1"),ae=(_a.test(u)?"&":"?")+"_="+jo.guid+++ae),K.url=u+ae),K.ifModified&&(o.lastModified[u]&&vt.setRequestHeader("If-Modified-Since",o.lastModified[u]),o.etag[u]&&vt.setRequestHeader("If-None-Match",o.etag[u])),(K.data&&K.hasContent&&K.contentType!==!1||r.contentType)&&vt.setRequestHeader("Content-Type",K.contentType),vt.setRequestHeader("Accept",K.dataTypes[0]&&K.accepts[K.dataTypes[0]]?K.accepts[K.dataTypes[0]]+(K.dataTypes[0]!=="*"?", "+Qo+"; q=0.01":""):K.accepts["*"]);for(J in K.headers)vt.setRequestHeader(J,K.headers[J]);if(K.beforeSend&&(K.beforeSend.call(pe,vt,K)===!1||w))return vt.abort();if(Ln="abort",rt.add(K.complete),vt.done(K.success),vt.fail(K.error),s=es(Ea,K,r,vt),!s)pi(-1,"No Transport");else{if(vt.readyState=1,H&&Je.trigger("ajaxSend",[vt,K]),w)return vt;K.async&&K.timeout>0&&(_=t.setTimeout(function(){vt.abort("timeout")},K.timeout));try{w=!1,s.send(jt,pi)}catch(Mt){if(w)throw Mt;pi(-1,Mt)}}function pi(Mt,kt,hr,Ma){var Pn,mr,Dn,Jn,ei,En=kt;w||(w=!0,_&&t.clearTimeout(_),s=void 0,p=Ma||"",vt.readyState=Mt>0?4:0,Pn=Mt>=200&&Mt<300||Mt===304,hr&&(Jn=Ul(K,vt,hr)),!Pn&&o.inArray("script",K.dataTypes)>-1&&o.inArray("json",K.dataTypes)<0&&(K.converters["text script"]=function(){}),Jn=Ol(K,Jn,vt,Pn),Pn?(K.ifModified&&(ei=vt.getResponseHeader("Last-Modified"),ei&&(o.lastModified[u]=ei),ei=vt.getResponseHeader("etag"),ei&&(o.etag[u]=ei)),Mt===204||K.type==="HEAD"?En="nocontent":Mt===304?En="notmodified":(En=Jn.state,mr=Jn.data,Dn=Jn.error,Pn=!Dn)):(Dn=En,(Mt||!En)&&(En="error",Mt<0&&(Mt=0))),vt.status=Mt,vt.statusText=(kt||En)+"",Pn?Tt.resolveWith(pe,[mr,En,vt]):Tt.rejectWith(pe,[vt,En,Dn]),vt.statusCode(tn),tn=void 0,H&&Je.trigger(Pn?"ajaxSuccess":"ajaxError",[vt,K,Pn?mr:Dn]),rt.fireWith(pe,[vt,En]),H&&(Je.trigger("ajaxComplete",[vt,K]),--o.active||o.event.trigger("ajaxStop")))}return vt},getJSON:function(i,r,s){return o.get(i,r,s,"json")},getScript:function(i,r){return o.get(i,void 0,r,"script")}}),o.each(["get","post"],function(i,r){o[r]=function(s,u,p,h){return I(u)&&(h=h||p,p=u,u=void 0),o.ajax(o.extend({url:s,type:r,dataType:h,data:u,success:p},o.isPlainObject(s)&&s))}}),o.ajaxPrefilter(function(i){var r;for(r in i.headers)r.toLowerCase()==="content-type"&&(i.contentType=i.headers[r]||"")}),o._evalUrl=function(i,r,s){return o.ajax({url:i,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(u){o.globalEval(u,r,s)}})},o.fn.extend({wrapAll:function(i){var r;return this[0]&&(I(i)&&(i=i.call(this[0])),r=o(i,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&r.insertBefore(this[0]),r.map(function(){for(var s=this;s.firstElementChild;)s=s.firstElementChild;return s}).append(this)),this},wrapInner:function(i){return I(i)?this.each(function(r){o(this).wrapInner(i.call(this,r))}):this.each(function(){var r=o(this),s=r.contents();s.length?s.wrapAll(i):r.append(i)})},wrap:function(i){var r=I(i);return this.each(function(s){o(this).wrapAll(r?i.call(this,s):i)})},unwrap:function(i){return this.parent(i).not("body").each(function(){o(this).replaceWith(this.childNodes)}),this}}),o.expr.pseudos.hidden=function(i){return!o.expr.pseudos.visible(i)},o.expr.pseudos.visible=function(i){return!!(i.offsetWidth||i.offsetHeight||i.getClientRects().length)},o.ajaxSettings.xhr=function(){try{return new t.XMLHttpRequest}catch{}};var Fl={0:200,1223:204},pr=o.ajaxSettings.xhr();N.cors=!!pr&&"withCredentials"in pr,N.ajax=pr=!!pr,o.ajaxTransport(function(i){var r,s;if(N.cors||pr&&!i.crossDomain)return{send:function(u,p){var h,_=i.xhr();if(_.open(i.type,i.url,i.async,i.username,i.password),i.xhrFields)for(h in i.xhrFields)_[h]=i.xhrFields[h];i.mimeType&&_.overrideMimeType&&_.overrideMimeType(i.mimeType),!i.crossDomain&&!u["X-Requested-With"]&&(u["X-Requested-With"]="XMLHttpRequest");for(h in u)_.setRequestHeader(h,u[h]);r=function(D){return function(){r&&(r=s=_.onload=_.onerror=_.onabort=_.ontimeout=_.onreadystatechange=null,D==="abort"?_.abort():D==="error"?typeof _.status!="number"?p(0,"error"):p(_.status,_.statusText):p(Fl[_.status]||_.status,_.statusText,(_.responseType||"text")!=="text"||typeof _.responseText!="string"?{binary:_.response}:{text:_.responseText},_.getAllResponseHeaders()))}},_.onload=r(),s=_.onerror=_.ontimeout=r("error"),_.onabort!==void 0?_.onabort=s:_.onreadystatechange=function(){_.readyState===4&&t.setTimeout(function(){r&&s()})},r=r("abort");try{_.send(i.hasContent&&i.data||null)}catch(D){if(r)throw D}},abort:function(){r&&r()}}}),o.ajaxPrefilter(function(i){i.crossDomain&&(i.contents.script=!1)}),o.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(i){return o.globalEval(i),i}}}),o.ajaxPrefilter("script",function(i){i.cache===void 0&&(i.cache=!1),i.crossDomain&&(i.type="GET")}),o.ajaxTransport("script",function(i){if(i.crossDomain||i.scriptAttrs){var r,s;return{send:function(u,p){r=o("<script>").attr(i.scriptAttrs||{}).prop({charset:i.scriptCharset,src:i.url}).on("load error",s=function(h){r.remove(),s=null,h&&p(h.type==="error"?404:200,h.type)}),m.head.appendChild(r[0])},abort:function(){s&&s()}}}});var ts=[],xa=/(=)\?(?=&|$)|\?\?/;o.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var i=ts.pop()||o.expando+"_"+jo.guid++;return this[i]=!0,i}}),o.ajaxPrefilter("json jsonp",function(i,r,s){var u,p,h,_=i.jsonp!==!1&&(xa.test(i.url)?"url":typeof i.data=="string"&&(i.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&xa.test(i.data)&&"data");if(_||i.dataTypes[0]==="jsonp")return u=i.jsonpCallback=I(i.jsonpCallback)?i.jsonpCallback():i.jsonpCallback,_?i[_]=i[_].replace(xa,"$1"+u):i.jsonp!==!1&&(i.url+=(_a.test(i.url)?"&":"?")+i.jsonp+"="+u),i.converters["script json"]=function(){return h||o.error(u+" was not called"),h[0]},i.dataTypes[0]="json",p=t[u],t[u]=function(){h=arguments},s.always(function(){p===void 0?o(t).removeProp(u):t[u]=p,i[u]&&(i.jsonpCallback=r.jsonpCallback,ts.push(u)),h&&I(p)&&p(h[0]),h=p=void 0}),"script"}),N.createHTMLDocument=function(){var i=m.implementation.createHTMLDocument("").body;return i.innerHTML="<form></form><form></form>",i.childNodes.length===2}(),o.parseHTML=function(i,r,s){if(typeof i!="string")return[];typeof r=="boolean"&&(s=r,r=!1);var u,p,h;return r||(N.createHTMLDocument?(r=m.implementation.createHTMLDocument(""),u=r.createElement("base"),u.href=m.location.href,r.head.appendChild(u)):r=m),p=xt.exec(i),h=!s&&[],p?[r.createElement(p[1])]:(p=un([i],r,h),h&&h.length&&o(h).remove(),o.merge([],p.childNodes))},o.fn.load=function(i,r,s){var u,p,h,_=this,D=i.indexOf(" ");return D>-1&&(u=fi(i.slice(D)),i=i.slice(0,D)),I(r)?(s=r,r=void 0):r&&typeof r=="object"&&(p="POST"),_.length>0&&o.ajax({url:i,type:p||"GET",dataType:"html",data:r}).done(function(w){h=arguments,_.html(u?o("<div>").append(o.parseHTML(w)).find(u):w)}).always(s&&function(w,H){_.each(function(){s.apply(this,h||[w.responseText,H,w])})}),this},o.expr.pseudos.animated=function(i){return o.grep(o.timers,function(r){return i===r.elem}).length},o.offset={setOffset:function(i,r,s){var u,p,h,_,D,w,H,J=o.css(i,"position"),ae=o(i),K={};J==="static"&&(i.style.position="relative"),D=ae.offset(),h=o.css(i,"top"),w=o.css(i,"left"),H=(J==="absolute"||J==="fixed")&&(h+w).indexOf("auto")>-1,H?(u=ae.position(),_=u.top,p=u.left):(_=parseFloat(h)||0,p=parseFloat(w)||0),I(r)&&(r=r.call(i,s,o.extend({},D))),r.top!=null&&(K.top=r.top-D.top+_),r.left!=null&&(K.left=r.left-D.left+p),"using"in r?r.using.call(i,K):ae.css(K)}},o.fn.extend({offset:function(i){if(arguments.length)return i===void 0?this:this.each(function(p){o.offset.setOffset(this,i,p)});var r,s,u=this[0];if(u)return u.getClientRects().length?(r=u.getBoundingClientRect(),s=u.ownerDocument.defaultView,{top:r.top+s.pageYOffset,left:r.left+s.pageXOffset}):{top:0,left:0}},position:function(){if(this[0]){var i,r,s,u=this[0],p={top:0,left:0};if(o.css(u,"position")==="fixed")r=u.getBoundingClientRect();else{for(r=this.offset(),s=u.ownerDocument,i=u.offsetParent||s.documentElement;i&&(i===s.body||i===s.documentElement)&&o.css(i,"position")==="static";)i=i.parentNode;i&&i!==u&&i.nodeType===1&&(p=o(i).offset(),p.top+=o.css(i,"borderTopWidth",!0),p.left+=o.css(i,"borderLeftWidth",!0))}return{top:r.top-p.top-o.css(u,"marginTop",!0),left:r.left-p.left-o.css(u,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){for(var i=this.offsetParent;i&&o.css(i,"position")==="static";)i=i.offsetParent;return i||ze})}}),o.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(i,r){var s=r==="pageYOffset";o.fn[i]=function(u){return Ie(this,function(p,h,_){var D;if(S(p)?D=p:p.nodeType===9&&(D=p.defaultView),_===void 0)return D?D[r]:p[h];D?D.scrollTo(s?D.pageXOffset:_,s?_:D.pageYOffset):p[h]=_},i,u,arguments.length)}}),o.each(["top","left"],function(i,r){o.cssHooks[r]=$(N.pixelPosition,function(s,u){if(u)return u=Y(s,r),lr.test(u)?o(s).position()[r]+"px":u})}),o.each({Height:"height",Width:"width"},function(i,r){o.each({padding:"inner"+i,content:r,"":"outer"+i},function(s,u){o.fn[u]=function(p,h){var _=arguments.length&&(s||typeof p!="boolean"),D=s||(p===!0||h===!0?"margin":"border");return Ie(this,function(w,H,J){var ae;return S(w)?u.indexOf("outer")===0?w["inner"+i]:w.document.documentElement["client"+i]:w.nodeType===9?(ae=w.documentElement,Math.max(w.body["scroll"+i],ae["scroll"+i],w.body["offset"+i],ae["offset"+i],ae["client"+i])):J===void 0?o.css(w,H,D):o.style(w,H,J,D)},r,_?p:void 0,_)}})}),o.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(i,r){o.fn[r]=function(s){return this.on(r,s)}}),o.fn.extend({bind:function(i,r,s){return this.on(i,null,r,s)},unbind:function(i,r){return this.off(i,null,r)},delegate:function(i,r,s,u){return this.on(r,i,s,u)},undelegate:function(i,r,s){return arguments.length===1?this.off(i,"**"):this.off(r,i||"**",s)},hover:function(i,r){return this.on("mouseenter",i).on("mouseleave",r||i)}}),o.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(i,r){o.fn[r]=function(s,u){return arguments.length>0?this.on(r,null,s,u):this.trigger(r)}});var Hl=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;o.proxy=function(i,r){var s,u,p;if(typeof r=="string"&&(s=i[r],r=i,i=s),!!I(i))return u=l.call(arguments,2),p=function(){return i.apply(r||this,u.concat(l.call(arguments)))},p.guid=i.guid=i.guid||o.guid++,p},o.holdReady=function(i){i?o.readyWait++:o.ready(!0)},o.isArray=Array.isArray,o.parseJSON=JSON.parse,o.nodeName=b,o.isFunction=I,o.isWindow=S,o.camelCase=v,o.type=P,o.now=Date.now,o.isNumeric=function(i){var r=o.type(i);return(r==="number"||r==="string")&&!isNaN(i-parseFloat(i))},o.trim=function(i){return i==null?"":(i+"").replace(Hl,"$1")};var Bl=t.jQuery,Gl=t.$;return o.noConflict=function(i){return t.$===o&&(t.$=Gl),i&&t.jQuery===o&&(t.jQuery=Bl),o},typeof n>"u"&&(t.jQuery=t.$=o),o})}(Kr)),Kr.exports}var M_=x_();const rl=S_(M_),ui=new Bf,On=document.getElementById("game_view"),Fo=document.getElementById("opening_screen"),Yt=document.getElementById("play_button"),A_=document.getElementById("menu_actions"),Cr=document.getElementById("help_button"),al=document.getElementById("help_panel"),ol=document.getElementById("help_back"),b_=document.getElementById("replay"),R_=document.getElementById("main_menu_button"),y_=document.getElementById("final_score"),Ka=document.getElementById("death_note"),C_=document.getElementById("version_label"),$t=document.getElementById("record_button"),wr=document.getElementById("speech_transcript"),ia=document.getElementById("run_hint"),sl=document.getElementById("movement_hint"),w_=document.getElementById("move_left_hint"),L_=document.getElementById("move_right_hint"),po=document.getElementById("camera_tool"),P_=document.getElementById("camera_readout"),ho=document.getElementById("camera_adjustments"),mo=document.getElementById("camera_fov_slider"),D_=document.getElementById("camera_fov_value");let Cn=!1,cl=!1;const go=document.getElementById("game_over"),_o=document.getElementById("current_score"),I_=document.getElementById("console_text"),Ya=document.getElementById("music_icon");document.getElementById("autoplayer");const Ci=window.matchMedia("(any-pointer: coarse), (max-width: 760px)");let ra=null,vo=!1;function Ii(){clearTimeout(ra),ra=null,ia.hidden=!0,ia.textContent="",sl.hidden=!0}function N_(){Ii(),w_.textContent=Ci.matches?"Tap to move":"A / ← to move",L_.textContent=Ci.matches?"Tap to move":"D / → to move",sl.hidden=!1,ra=setTimeout(Ii,3e3)}function U_(e){Ii(),ia.textContent=e,ia.hidden=!1,ra=setTimeout(Ii,3e3)}let aa="-999";performance.now();const Yn=["red","orange","yellow","green","blue","purple","pink","black","white","gray"],Ho=So(Yn),ll=["red","orange","yellow","pink","white","gray"];Fo.style.backgroundColor=Ho;Yt.style.backgroundColor=ll.includes(Ho)?"black":"white";Yt.style.color=ll.includes(Ho)?"white":"black";C_.style.color=Yt.style.backgroundColor;Cr.style.backgroundColor=Yt.style.backgroundColor;Cr.style.color=Yt.style.color;function Bo(e){al.hidden=!e,A_.inert=e,Cr.setAttribute("aria-expanded",String(e)),e?ol.focus():Cr.focus()}Cr.addEventListener("click",()=>Bo(!0));ol.addEventListener("click",()=>Bo(!1));document.addEventListener("keydown",e=>{e.key==="Escape"&&!al.hidden&&Bo(!1)});let Tn=[];for(let e=0;e<Yn.length;e++)Tn.push(new ai({color:Yn[e],name:Yn[e]}));const Lr=new Map([["red",Tn[0]],["orange",Tn[1]],["yellow",Tn[2]],["green",Tn[3]],["blue",Tn[4]],["purple",Tn[5]],["pink",Tn[6]],["black",Tn[7]],["white",Tn[8]],["gray",Tn[9]]]),O_=new Map([["LLL_Wall",-6],["LL_Wall",-4],["L_Wall",-2],["Wall",0],["R_Wall",2],["RR_Wall",4],["RRR_Wall",6]]),F_=new Bg,Eo=Array.from(O_.keys()),H_=Eo.length,nr=[];let $a;for(let e=0;e<H_;e++)F_.load("objs/"+Eo[e]+".glb",function(t){$a=t.scene.children[0],$a.position.set(0,1,-10),nr.push($a)},void 0,function(t){console.log("fail!"),console.error(t),console.log("objs/"+Eo[e]+".glb")});console.log("all walls array:");console.log(nr);const B_=new jc;let ul=B_.load("textures/pixel sky.jpg");ul.colorSpace=Li;ui.background=ul;const lt=new $i(40,window.innerWidth/window.innerHeight,.01,1e3);lt.position.x=0;lt.position.y=6.6;lt.position.z=23;lt.rotation.x=-16;lt.rotation.x=0;lt.rotation.x=0;const Ni=new Ag;On.appendChild(Ni.domElement);const xi=new Rg(lt,Ni.domElement);xi.update();const G_=709/1216,k_=76,V_=.8061111333259299;function W_(e,t){const n=yi.degToRad(-15.4);lt.position.set(0,9,24.5),lt.rotation.set(n,0,0),xi.target.set(0,0,24.5-9/Math.tan(-n));const a=yi.degToRad(k_/2);lt.fov=yi.radToDeg(2*Math.atan(Math.tan(a)*G_/lt.aspect)),lt.zoom=1,lt.updateProjectionMatrix(),lt.updateMatrixWorld(!0);const c=(1-new nt(0,.5,10).project(lt).y)/2,l=-(V_-c)*t;lt.setViewOffset(e,t,0,l,e,t),ir.scale.y=38/30,ir.position.z=4}let Za=!1;function pa(){const e=Math.max(1,On.clientWidth),t=Math.max(1,On.clientHeight);if(lt.aspect=e/t,cl){xi.enabled=!1;const n=lt.view;n!=null&&n.enabled&&lt.setViewOffset(e,t,n.offsetX*e/n.fullWidth,n.offsetY*t/n.fullHeight,e,t),lt.updateProjectionMatrix(),Ni.setSize(e,t);return}if(xi.enabled=!Ci.matches,lt.clearViewOffset(),Ci.matches&&lt.aspect<1)W_(e,t),Za=!0;else{Za&&(lt.position.set(0,6.6,23),xi.target.set(0,0,0),xi.update(),ir.scale.y=1,ir.position.z=0,Za=!1),lt.fov=40;const n=Ci.matches?16/9:4/3;lt.zoom=Math.min(1,lt.aspect/n)}lt.updateProjectionMatrix(),Ni.setSize(e,t)}const z_=new Io(16,30),X_=new ai({color:"#B6FE80",side:Rn}),ir=new yn(z_,X_);ir.rotation.x=-1.5708;ui.add(ir);pa();window.addEventListener("resize",pa);Ci.addEventListener("change",pa);window.ResizeObserver&&new ResizeObserver(pa).observe(On);const q_=new No(1,1,1);let fl=Lr.get("red");fl.name="red";let Fn=new yn(q_,fl);Fn.position.set(0,.5,10);ui.add(Fn);function So(e){if(e.length===0)return;const t=Math.floor(Math.random()*e.length);return e[t]}let Xt=[];function j_(){let e;e=So(nr).clone(),e.position.set(0,1,-10),e.material=So(Tn),ui.add(e),Xt.push(e),console.log("Spawned wall: "+e.name+" | Wall color: "+e.material.name)}function Tc(e){let t;return e.name=="LLL_Wall"?t=-6:e.name=="LL_Wall"?t=-4:e.name=="L_Wall"?t=-2:e.name=="Wall"?t=0:e.name=="R_Wall"?t=2:e.name=="RR_Wall"?t=4:e.name=="RRR_Wall"&&(t=6),t}let gn=!1,on=!1;const ha=new Vf;let oa=0,Yr=0;const dl=3,pl=10,hl=.1,K_=6,Y_=.06,$_=5,Go=2,Z_=.01,Q_=4,xc=Math.round((pl-K_)/hl);let sa=dl,xr=0,Mr=0,ko=Go,To,ca=!0;function ml(e){j_(),xr++,ko=Math.min(Q_,Go+(xr-1)*Z_);const t=xr-1,n=Math.max($_,pl-Math.min(t,xc)*hl-Math.max(0,t-xc)*Y_);sa=e+n,ca=!0}function gl(){sa=dl,ko=Go,xr=0,To=void 0,ca=!0}const Mc=1e3/60,J_=.5;let qi=null;function ev(e){(qi===null||e-qi>=Mc)&&(qi=e),!(e+J_<qi)&&(Ni.render(ui,lt),qi+=Mc)}function tv(e){if(!gn){qi=null;return}if(on==!1){if(Yr=Math.min(ha.getDelta(),.1),nr.length>0&&(oa+=Yr),oa>=sa&&nr.length>0&&(ml(sa),xr===1&&!Cn&&!vo)){vo=!0;const t=Xt[Xt.length-1].material.name;U_('Tap red button, then say: "'+t[0].toUpperCase()+t.slice(1)+'"')}if(Xt.length>0){ca==!0&&(To=Tc(Xt[0]),console.log(To),ca=!1);for(let t=0;t<Xt.length;t++)Xt[t].position.z+=ko*Yr;!Cn&&Xt[0].position.z>10&&Xt[0].position.z<11.5&&(Fn.position.x!=Tc(Xt[0])||Fn.material.name!=Xt[0].material.name)&&nv(Xt[0].material.name),Xt[0].position.z>12&&(console.log("Wall array length is: "),console.log(Xt.length),ui.remove(Xt[0]),Xt.shift(),Cn||(Mr++,ri&&Ml(Co)),_o.innerHTML=Mr)}}_o.innerHTML=Mr,ev(e)}Ni.setAnimationLoop(tv);function nv(e){Ii(),on=!0,On.inert=!0,zo(),Fi(),ri&&Ml(wo),go.style.backgroundColor=e,y_.textContent="Final score: "+Mr,Ka.hidden=aa==="-999",Ka.textContent=Ka.hidden?"":aa,go.hidden=!1,rl("#game_over").stop(!0,!0).fadeIn("slow")}function _l(){Ii(),zo(),Fi(),oi=null,Oi=!1;for(const e of Xt)ui.remove(e);Xt.length=0,oa=0,Yr=0,gl(),Mr=0,_o.textContent="0",aa="-999",nn("",""),Fn.position.set(0,.5,10),Fn.material=Lr.get("red"),$t.style.setProperty("--ring-color","red"),on=!1}function vl(){rl("#game_over").stop(!0,!0).hide(),go.hidden=!0}b_.addEventListener("click",()=>{on&&(_l(),vl(),Wo())});R_.addEventListener("click",()=>{on&&(gn=!1,_l(),vl(),Ui=!1,Fo.hidden=!1,wr.hidden=!0,On.inert=!0,Yt.disabled=!1,ha.stop(),Wr!=null&&Wr.isPlaying&&Wr.pause(),Yt.focus())});function xo(e){!gn||on||Cn||(Fn.position.x=Math.max(-6,Math.min(6,Fn.position.x+e)))}function iv(e){return!gn||on||!Lr.has(e)?!1:(Fn.material=Lr.get(e),$t.style.setProperty("--ring-color",e),!0)}let oi=null;On.addEventListener("pointerdown",e=>{!gn||on||Cn||!e.isPrimary||e.button!==0||e.target.closest("button, #camera_tool")||e.pointerType==="mouse"&&!Ci.matches||(oi={id:e.pointerId,x:e.clientX,y:e.clientY})});On.addEventListener("pointercancel",()=>{oi=null});On.addEventListener("pointerup",e=>{if(!oi||oi.id!==e.pointerId)return;const t=oi;if(oi=null,Math.hypot(e.clientX-t.x,e.clientY-t.y)>12)return;const n=Ni.domElement.getBoundingClientRect(),a=e.clientX<n.left+n.width/2?-1:1;xo(a)});document.addEventListener("keyup",e=>{const t=e.key.toLowerCase();t==="a"||t==="arrowleft"?xo(-1):(t==="d"||t==="arrowright")&&xo(1)});const Vo=window.SpeechRecognition||window.webkitSpeechRecognition,rv=`#JSGF V1.0; grammar colors; public <color> = ${Yn.join(" | ")};`;console.log("grammar (disabled for MDN-style recognition)");console.log(rv);let $r="";Yn.forEach((e,t)=>{console.log(e,t),t!=Yn.length-1?$r+=`<span style="font-size: 1em;"> ${Yn[t]}, </span>`:$r+=`<span style="font-size: 1em;"> ${Yn[t]} </span>`,console.log($r)});I_.innerHTML="Colors:"+$r;const av=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ov=4500,Qa=1e4,sv=750;let rn=null,Ui=!1,ii=null,Mo=null;function Mi(e){$t.style.setProperty("--ring-color",Fn.material.name),$t.classList.toggle("listening",e),$t.classList.toggle("natural-listening",e),$t.setAttribute("aria-pressed",String(e))}function wi(e){$t.classList.toggle("starting",e),$t.setAttribute("aria-busy",String(e))}function Ao(e){Ui=!1,Yt.disabled=!1,window.alert(e)}function Wo(){gn=!0,Ui=!1,Fo.hidden=!0,On.inert=!1,wr.hidden||nn("Ready to record",""),Yt.blur(),vo=!1,N_(),ha.start()}const cv=new Map([["grey","gray"],["read","red"],["wait","white"],["why","white"]]);function lv(e){const t=e[0].transcript.toLowerCase().replace(/[^a-z]+/g," ").trim(),n=cv.get(t)??t;return Lr.has(n)?n:null}function nn(e,t){clearTimeout(Mo),Mo=null,wr.textContent=e,wr.dataset.state=t}function uv(e){return{"no-speech":"No speech detected — browser reported no-speech.",aborted:"Recording cancelled.","audio-capture":"Microphone audio could not be captured.","not-allowed":"Microphone access denied or blocked.","service-not-allowed":"Speech recognition service is not allowed.",network:"Speech recognition network error.","language-not-supported":"Recognition does not support English (US).","bad-grammar":"Speech grammar was rejected.","phrases-not-supported":"Speech recognition service rejected contextual phrases."}[e]||"Speech recognition error: "+e}function El(e,t){if(e.feedback)return;const n=e.failure||(e.noSpeech?"No speech detected — browser reported no-speech.":e.speechDetected||e.undetermined?"Indeterminate — speech could not be recognized.":e.audioStartedAt===null&&e.captureEvidenceAt===null?"No result — microphone capture was not confirmed.":"No result — recognition ended without returning text.");nn(n,"error")}function fv(e,t){e.appliedColor||!t||!gn||on||iv(t)&&(e.appliedColor=t,e.colorAppliedAt=performance.now(),console.log("Player color: "+t))}function Sl(e,t,n,a){let l=(a?'Heard: "':'Interim only: "')+e.commandTranscript+'"';e.appliedColor?(l+=" · Color: "+e.appliedColor,t!==e.appliedColor&&(l+=" · Transcript differs from applied color")):l+=" · Not a supported color",t||console.log("Unknown word: "+e.transcript),a||(l+=" · No final transcript"),Number.isFinite(n)&&n>0&&n<=1&&(l+=" · Transcript confidence: "+Math.round(n*100)+"%"),e.feedback={message:l,state:e.appliedColor?"success":"error"}}function dv(e,t){const n=e.commandTranscript||(e.noSpeech&&!e.speechDetected&&!e.undetermined?"no words said":"Indeterminate");console.log("Voice command: "+n)}function pv(e){const t=l=>l===null?null:Math.round(l-e.requestedAt),n=e.audioStartedAt!==null&&e.audioEndedAt!==null,a=e.audioStartedAt??e.readyAt,c=e.audioEndedAt??e.stopRequestedAt??e.finishedAt;console.log("Speech timing (ms):",{recognitionStartCallMs:t(e.startCalledAt),serviceStartMs:t(e.serviceStartedAt),microphoneStartupMs:t(e.audioStartedAt),microphoneStartupEstimateMs:e.audioStartedAt===null?t(e.readyAt):null,readySource:e.readySource,captureDurationMs:n?Math.max(0,Math.round(e.audioEndedAt-e.audioStartedAt)):null,captureDurationEstimateMs:!n&&a!==null?Math.max(0,Math.round(c-a)):null,speechDetectedMs:t(e.speechStartedAt),resultMs:t(e.resultAt),colorAppliedMs:t(e.colorAppliedAt),finalResultMs:t(e.finalResultAt),appliedColor:e.appliedColor,audioEndMs:t(e.audioEndedAt),stopRequestedMs:t(e.stopRequestedAt),sessionEndMs:t(e.finishedAt),browserError:e.browserError,outcome:e.commandTranscript||e.failure||(e.noSpeech?"no-speech":"no result")})}function rr(e,{abort:t=!1}={}){if(rn===e){if(rn=null,e.finishedAt=performance.now(),clearTimeout(e.watchdog),clearTimeout(e.listenTimer),clearTimeout(e.audioStartFallback),wi(!1),Mi(!1),e.mode==="record"&&(!e.feedback&&e.commandTranscript&&(Sl(e,e.latestColor,null,!1),nn(e.feedback.message,e.feedback.state)),dv(e),pv(e),El(e)),t&&e.recognition){ii===e.recognition&&(ii=null);try{e.recognition.abort()}catch(n){console.log("Could not stop speech recognition:",n)}}e.mode==="permission"&&Ui&&Ao("Microphone access did not start. Check permissions and tap Play to retry.")}}function Ar(e,t){clearTimeout(e.watchdog),e.watchdog=setTimeout(()=>{rn===e&&(e.failure||(e.failure=e.ready||e.captureEvidenceAt!==null?"Recognition timed out while processing.":"Microphone did not start in time."),rr(e,{abort:!0}))},t)}function bo(e){if(!(rn!==e||e.stopping||e.audioEndedAt!==null)){if(e.stopping=!0,e.stopRequestedAt=performance.now(),clearTimeout(e.audioStartFallback),clearTimeout(e.listenTimer),clearTimeout(e.watchdog),wi(!1),Mi(!1),!e.recognition||!e.ready&&e.captureEvidenceAt===null){e.failure="Recording ended before the microphone was ready.",rr(e,{abort:!0});return}!e.feedback&&e.mode==="record"&&nn("Processing speech…","processing");try{Ar(e,1500),e.recognition.stop()}catch(t){e.failure="Could not finish recording"+(t!=null&&t.name?" ("+t.name+")":"")+".",rr(e,{abort:!0})}}}function hv(e){if(!(rn!==e||on))try{ii||(ii=new Vo,ii.continuous=!1,ii.lang="en-US",ii.maxAlternatives=1);const t=ii;t.interimResults=e.mode==="record",e.recognition=t;const n=()=>rn===e,a=c=>{if(!n()||e.mode!=="record"||e.stopping||e.audioEndedAt!==null)return;const l=performance.now();c!=="service-start fallback"&&(e.captureEvidenceAt??(e.captureEvidenceAt=l));const f=e.ready&&c==="audiostart"&&e.readySource!=="audiostart";if(e.ready&&!f){e.readySource==="service-start fallback"&&c!=="service-start fallback"&&(e.readySource=c+" (after estimated start)",!e.feedback&&!e.speechEnded&&nn("Listening…","listening"));return}e.ready=!0,e.readyAt=l,e.readySource=c,clearTimeout(e.audioStartFallback),clearTimeout(e.watchdog),clearTimeout(e.listenTimer),wi(!1),f&&(Mi(!1),$t.offsetWidth),Mi(!0),!e.feedback&&!e.speechEnded&&nn(c==="service-start fallback"?"Listening… (audio start unconfirmed)":"Listening…","listening"),e.listenTimer=setTimeout(()=>bo(e),Qa)};t.onstart=()=>{!n()||e.failure||(e.mode==="permission"?(Wo(),Ar(e,1500),t.abort()):(e.serviceStartedAt??(e.serviceStartedAt=performance.now()),!e.ready&&e.audioEndedAt===null&&!e.stopping&&(!e.feedback&&!e.speechEnded&&nn("Starting microphone… waiting for audio","starting"),clearTimeout(e.audioStartFallback),e.audioStartFallback=setTimeout(()=>a("service-start fallback"),sv))))},t.onaudiostart=()=>{!n()||e.mode!=="record"||(e.audioStartedAt??(e.audioStartedAt=performance.now()),a("audiostart"))},t.onsoundstart=()=>{n()&&e.mode==="record"&&a("soundstart")},t.onspeechstart=()=>{n()&&e.mode==="record"&&(e.speechStartedAt??(e.speechStartedAt=performance.now()),e.speechDetected=!0,a("speechstart"),!e.feedback&&!e.stopping&&nn("Listening… speech detected","listening"))},t.onspeechend=()=>{n()&&e.mode==="record"&&(e.speechEnded=!0,e.captureEvidenceAt??(e.captureEvidenceAt=performance.now()),!e.feedback&&!e.failure&&nn("Processing speech…","processing"),bo(e))},t.onnomatch=()=>{n()&&e.mode==="record"&&(e.undetermined=!0,e.feedback||nn("Indeterminate — speech could not be recognized.","error"))},t.onresult=c=>{if(!(!n()||e.mode!=="record"||!gn||on)&&e.finalResultAt===null)for(let l=c.resultIndex??0;l<c.results.length;l++){const f=c.results[l];if(!(f!=null&&f.length))continue;const d=f[0].transcript.trim();if(e.resultAt??(e.resultAt=performance.now()),e.captureEvidenceAt??(e.captureEvidenceAt=e.resultAt),e.speechDetected=!0,!d){e.undetermined=!0;continue}e.commandTranscript=e.transcript=d,aa='🎙️ Your last words were: "'+d+'" ... 🪦';const g=lv(f);if(e.latestColor=g,fv(e,g),f.isFinal===!1){nn('Interim: "'+d+'"'+(e.appliedColor?" · Color: "+e.appliedColor:"")+" · Awaiting final transcript","listening");continue}e.finalResultAt=performance.now(),nn('Evaluating: "'+d+'"',"evaluating"),Sl(e,g,f[0].confidence,!0),Mo=setTimeout(()=>{nn(e.feedback.message,e.feedback.state)},250);break}},t.onaudioend=()=>{if(n()&&e.mode==="record"&&e.audioEndedAt===null){e.audioEndedAt=performance.now(),e.captureEvidenceAt??(e.captureEvidenceAt=e.audioEndedAt),clearTimeout(e.audioStartFallback),clearTimeout(e.listenTimer),wi(!1),Mi(!1),!e.feedback&&!e.undetermined&&!e.failure&&nn("Processing speech…","processing");const c=e.readyAt===null?Qa:Math.max(0,Qa-(e.audioEndedAt-e.readyAt));Ar(e,e.failure?1500:c+1500)}},t.onend=()=>rr(e),t.onerror=c=>{n()&&(console.log("Error occurred in recognition:",c.error),e.browserError=c.error,c.error==="no-speech"?e.noSpeech=!0:e.undetermined=!0,e.failure=uv(c.error),e.stopping=!0,clearTimeout(e.listenTimer),clearTimeout(e.audioStartFallback),wi(!1),Mi(!1),e.mode==="record"&&El(e,!0),Ar(e,1500))},e.startCalledAt=performance.now(),t.start()}catch(t){console.log("Could not start speech recognition:",t),e.failure="Could not start speech recognition"+(t!=null&&t.name?" ("+t.name+")":"")+".",rr(e,{abort:!0})}}function Tl(e){if(!Vo||rn||on)return;const t={mode:e,recognition:null,transcript:"",commandTranscript:"",speechDetected:!1,speechEnded:!1,undetermined:!1,noSpeech:!1,ready:!1,stopping:!1,appliedColor:null,latestColor:null,colorAppliedAt:null,finalResultAt:null,feedback:null,failure:"",requestedAt:performance.now(),startCalledAt:null,serviceStartedAt:null,audioStartedAt:null,captureEvidenceAt:null,readyAt:null,readySource:null,speechStartedAt:null,resultAt:null,audioEndedAt:null,stopRequestedAt:null,finishedAt:null,browserError:null,audioStartFallback:null};rn=t,Ar(t,ov),e==="record"&&(nn("Starting microphone…","starting"),wi(!0)),hv(t)}function xl(){if(!(!gn||on||Cn)){if((rn==null?void 0:rn.mode)==="record"){bo(rn);return}rn||Tl("record")}}function zo(){rn&&(rn.failure="Recording cancelled.",rr(rn,{abort:!0})),wi(!1),Mi(!1)}function la(){const e=lt.position,t=lt.rotation,n=c=>yi.radToDeg(t[c]).toFixed(1),a=lt.getEffectiveFOV().toFixed(1);P_.textContent=`Position  X ${e.x.toFixed(2)}  Y ${e.y.toFixed(2)}  Z ${e.z.toFixed(2)}
Angle °   X ${n("x")}  Y ${n("y")}  Z ${n("z")}
FOV       ${a}°`,mo.value=a,D_.textContent=a+"°"}function mv(){for(const e of Xt)ui.remove(e);Xt.length=0,oa=0,gl(),nr.length&&ml(0),ha.start()}function gv(){!gn||on||Cn||(Ii(),zo(),Cn=!0,cl=!0,xi.enabled=!1,oi=null,mv(),po.hidden=!1,po.classList.add("editing"),ho.hidden=!1,la())}ho.addEventListener("click",e=>{const t=e.target.closest("button");if(!t||!Cn)return;if(t.id==="camera_done"){Cn=!1,ho.hidden=!0,po.classList.remove("editing"),la(),$t.focus({preventScroll:!0});return}const{cameraKind:n,cameraAxis:a,cameraDelta:c}=t.dataset;if(!["x","y","z"].includes(a))return;const l=Number(c);n==="position"?lt.position[a]+=l:n==="rotation"&&(lt.rotation[a]+=yi.degToRad(l)),lt.updateMatrixWorld(!0),la()});mo.addEventListener("input",()=>{if(!Cn)return;const e=Number(mo.value);!Number.isFinite(e)||e<10||e>150||(lt.fov=e,lt.zoom=1,lt.updateProjectionMatrix(),la())});let Ro=null,Yi=null,Oi=!1;function Fi(){clearTimeout(Ro),Ro=null,Yi=null}$t.addEventListener("pointerdown",e=>{var t;!gn||on||!e.isPrimary||e.button!==0||(Fi(),Oi=!1,Yi={id:e.pointerId,x:e.clientX,y:e.clientY},(t=$t.setPointerCapture)==null||t.call($t,e.pointerId),Ro=setTimeout(()=>{Oi=!0,Fi(),gv()},1500))});$t.addEventListener("pointermove",e=>{!Yi||Yi.id!==e.pointerId||Math.hypot(e.clientX-Yi.x,e.clientY-Yi.y)>20&&(Oi=!0,Fi())});$t.addEventListener("pointerup",Fi);$t.addEventListener("pointercancel",()=>{Oi=!0,Fi()});$t.addEventListener("contextmenu",e=>e.preventDefault());$t.addEventListener("click",()=>{if(Oi){Oi=!1;return}xl()});document.addEventListener("keydown",e=>{if(e.code==="Space"&&gn&&!on){e.preventDefault(),e.repeat||xl();return}e.target instanceof HTMLButtonElement||(e.key==="ArrowLeft"||e.key==="ArrowRight")&&e.preventDefault()});async function Xo(e=!1){var t;if(!(gn||Ui||rn)){if(wr.hidden=!e,nn("",""),!Vo){Ao("Speech recognition is not available in this browser. Open Coloral in a browser that supports speech recognition and try again.");return}if(Ui=!0,Yt.disabled=!0,av&&((t=navigator.mediaDevices)!=null&&t.getUserMedia)){try{navigator.audioSession&&(navigator.audioSession.type="play-and-record")}catch(n){console.info("Audio session configuration unavailable:",n)}Lo();try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(a=>a.stop()),Wo()}catch(n){console.log("Microphone permission failed:",n),Ao("Microphone access is required. Allow microphone access in your browser and tap Play to retry.")}}else Lo(),Tl("permission")}}let yo=null,si=null,qo=!1,li=!1;function ar(){clearTimeout(yo),yo=null,si=null,qo=!1}Yt.addEventListener("pointerdown",e=>{var t;gn||Ui||!e.isPrimary||e.button!==0||(ar(),li=!1,si={id:e.pointerId,x:e.clientX,y:e.clientY},(t=Yt.setPointerCapture)==null||t.call(Yt,e.pointerId),yo=setTimeout(()=>{var a;qo=!0;const n=(a=navigator.userActivation)==null?void 0:a.isActive;n===!1||n===void 0&&e.pointerType==="touch"||(li=!0,ar(),Xo(!0))},2e3))});Yt.addEventListener("pointermove",e=>{!si||si.id!==e.pointerId||Math.hypot(e.clientX-si.x,e.clientY-si.y)>20&&(li=!0,ar())});Yt.addEventListener("pointerup",e=>{if(!si||si.id!==e.pointerId)return;const t=qo;ar(),t&&(li=!0,Xo(!0))});Yt.addEventListener("pointercancel",()=>{li=!0,ar()});Yt.addEventListener("contextmenu",e=>e.preventDefault());Yt.addEventListener("click",e=>{if(li&&(e==null?void 0:e.detail)!==0){li=!1;return}return li=!1,ar(),Xo(!1)});let zi,Wr,Co,wo,ri=!0;const Ac=new Gf,_v=!1;function vv(){}function Lo(){try{zi||(zi=new kf,lt.add(zi),Co=new Vs(zi),wo=new Vs(zi),Ac.load("audio/23. OK_Button_Variation.wav",e=>Co.setBuffer(e)),Ac.load("audio/Reject Sound.wav",e=>wo.setBuffer(e))),zi.context.resume().then(vv).catch(console.warn)}catch(e){console.warn("Game audio unavailable:",e)}}function Ml(e){if(!(!ri||!(e!=null&&e.buffer)))try{e.isPlaying&&e.stop(),e.play()}catch(t){console.warn("Could not play sound effect:",t)}}Ya.addEventListener("click",()=>{ri=!ri,Ya.textContent=ri?"🔊":"🔇",Ya.setAttribute("aria-pressed",String(ri)),ri&&Lo()});
