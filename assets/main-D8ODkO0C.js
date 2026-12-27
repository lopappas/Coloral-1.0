import{c as Bl,N as ci,S as wi,C as yt,F as Ec,V as nt,R as Gl,a as mn,w as kr,M as Nn,W as $i,b as Vt,L as Si,H as oa,U as Li,D as Rn,B as Mn,d as Zi,t as kl,e as Vl,f as _n,p as zl,g as Wl,E as Xl,h as It,P as ji,A as ql,i as Ra,j as jn,k as Yr,l as Ro,m as xr,n as Mr,o as Sc,q as jl,r as zi,s as $r,u as Kl,v as Yl,x as hr,O as $l,y as Zl,z as Ql,G as Jl,I as eu,J as tu,K as nu,Q as iu,T as ru,X as au,Y as ou,Z as su,_ as cu,$ as lu,a0 as uu,a1 as Tc,a2 as xc,a3 as Zr,a4 as Vr,a5 as Kn,a6 as gr,a7 as Mc,a8 as Ai,a9 as fu,aa as du,ab as pu,ac as hu,ad as Ac,ae as mu,af as gu,ag as _u,ah as bc,ai as bt,aj as vu,ak as Eu,al as Su,am as Pi,an as yo,ao as bi,ap as yn,aq as Rc,ar as Ri,as as Xn,at as Qr,au as yc,av as Cc,aw as Jr,ax as Co,ay as Tu,az as xu,aA as Mu,aB as wc,aC as Ti,aD as Au,aE as bu,aF as Ru,aG as Lc,aH as yu,aI as Pc,aJ as Dc,aK as ya,aL as Ca,aM as wa,aN as La,aO as Ft,aP as ts,aQ as ns,aR as is,aS as rs,aT as as,aU as os,aV as ss,aW as cs,aX as ls,aY as us,aZ as fs,a_ as ds,a$ as ps,b0 as hs,b1 as ms,b2 as gs,b3 as _s,b4 as vs,b5 as Es,b6 as Ss,b7 as Ts,b8 as Pa,b9 as xs,ba as Ms,bb as Cu,bc as As,bd as bs,be as Rs,bf as Ya,bg as $a,bh as Za,bi as Qa,bj as Ja,bk as eo,bl as to,bm as wu,bn as ys,bo as Lu,bp as zr,bq as Pu,br as Cs,bs as ws,bt as Ls,bu as no,bv as io,bw as Du,bx as Ic,by as Iu,bz as hn,bA as sa,bB as Nu,bC as Uu,bD as Nc,bE as wo,bF as Ps,bG as Uc,bH as Ds,bI as Oc,bJ as Ar,bK as Qi,bL as Fc,bM as ai,bN as Ou,bO as Fu,bP as Hu,bQ as Is,bR as Bu,bS as Gu,bT as ku,bU as Vu,bV as zu,bW as Wu,bX as Xu,bY as qu,bZ as ju,b_ as Ku,b$ as Yu,c0 as $u,c1 as Zu,c2 as Qu,c3 as Ju,c4 as ef,c5 as tf,c6 as nf,c7 as Ki,c8 as Wi,c9 as ea,ca as Ns,cb as rf,cc as yi,cd as af,ce as ro,cf as Hc,cg as of,ch as vr,ci as Bc,cj as Hn,ck as sf,cl as cf,cm as lf,cn as uf,co as ff,cp as Gc,cq as kc,cr as df,cs as pf,ct as hf,cu as Da,cv as mf,cw as Vc,cx as gf,cy as _f,cz as vf,cA as Ef,cB as Sf,cC as Tf,cD as Ia,cE as xf,cF as Mf,cG as Af,cH as bf,cI as zc,cJ as Rf,cK as Us,cL as Os,cM as Fs,cN as yf,cO as Cf,cP as wf,cQ as Lf,cR as Pf,cS as Df,cT as Hs,cU as If}from"./three.core-BcZj9lTS.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wc(){let e=null,n=!1,t=null,a=null;function c(l,f){t(l,f),a=e.requestAnimationFrame(c)}return{start:function(){n!==!0&&t!==null&&(a=e.requestAnimationFrame(c),n=!0)},stop:function(){e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(l){t=l},setContext:function(l){e=l}}}function Nf(e){const n=new WeakMap;function t(d,g){const E=d.array,A=d.usage,x=E.byteLength,y=e.createBuffer();e.bindBuffer(g,y),e.bufferData(g,E,A),d.onUploadCallback();let L;if(E instanceof Float32Array)L=e.FLOAT;else if(E instanceof Uint16Array)d.isFloat16BufferAttribute?L=e.HALF_FLOAT:L=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)L=e.SHORT;else if(E instanceof Uint32Array)L=e.UNSIGNED_INT;else if(E instanceof Int32Array)L=e.INT;else if(E instanceof Int8Array)L=e.BYTE;else if(E instanceof Uint8Array)L=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)L=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:y,type:L,bytesPerElement:E.BYTES_PER_ELEMENT,version:d.version,size:x}}function a(d,g,E){const A=g.array,x=g.updateRanges;if(e.bindBuffer(E,d),x.length===0)e.bufferSubData(E,0,A);else{x.sort((L,N)=>L.start-N.start);let y=0;for(let L=1;L<x.length;L++){const N=x[y],I=x[L];I.start<=N.start+N.count+1?N.count=Math.max(N.count,I.start+I.count-N.start):(++y,x[y]=I)}x.length=y+1;for(let L=0,N=x.length;L<N;L++){const I=x[L];e.bufferSubData(E,I.start*A.BYTES_PER_ELEMENT,A,I.start,I.count)}g.clearUpdateRanges()}g.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=n.get(d);g&&(e.deleteBuffer(g.buffer),n.delete(d))}function f(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const A=n.get(d);(!A||A.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const E=n.get(d);if(E===void 0)n.set(d,t(d,g));else if(E.version<d.version){if(E.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(E.buffer,d,g),E.version=d.version}}return{get:c,remove:l,update:f}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rd=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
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
}`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rd=`uniform bool receiveShadow;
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
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Id=`struct PhysicalMaterial {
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
}`,Nd=`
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,eh=`#define NORMAL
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
}`,th=`#define NORMAL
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
}`,nh=`#define PHONG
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
}`,ih=`#define PHONG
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
}`,rh=`#define STANDARD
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
}`,ah=`#define STANDARD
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
}`,oh=`#define TOON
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
}`,sh=`#define TOON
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
}`,ch=`uniform float size;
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
}`,lh=`uniform vec3 diffuse;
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
}`,uh=`#include <common>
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
}`,fh=`uniform vec3 color;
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
}`,dh=`uniform float rotation;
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
}`,ph=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Uf,alphahash_pars_fragment:Of,alphamap_fragment:Ff,alphamap_pars_fragment:Hf,alphatest_fragment:Bf,alphatest_pars_fragment:Gf,aomap_fragment:kf,aomap_pars_fragment:Vf,batching_pars_vertex:zf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:jf,iridescence_fragment:Kf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:Jf,color_fragment:ed,color_pars_fragment:td,color_pars_vertex:nd,color_vertex:id,common:rd,cube_uv_reflection_fragment:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:sd,displacementmap_vertex:cd,emissivemap_fragment:ld,emissivemap_pars_fragment:ud,colorspace_fragment:fd,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:hd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:yd,envmap_vertex:_d,fog_vertex:vd,fog_pars_vertex:Ed,fog_fragment:Sd,fog_pars_fragment:Td,gradientmap_pars_fragment:xd,lightmap_pars_fragment:Md,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:bd,lights_pars_begin:Rd,lights_toon_fragment:Cd,lights_toon_pars_fragment:wd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Pd,lights_physical_fragment:Dd,lights_physical_pars_fragment:Id,lights_fragment_begin:Nd,lights_fragment_maps:Ud,lights_fragment_end:Od,logdepthbuf_fragment:Fd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Gd,map_fragment:kd,map_pars_fragment:Vd,map_particle_fragment:zd,map_particle_pars_fragment:Wd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:qd,morphinstance_vertex:jd,morphcolor_vertex:Kd,morphnormal_vertex:Yd,morphtarget_pars_vertex:$d,morphtarget_vertex:Zd,normal_fragment_begin:Qd,normal_fragment_maps:Jd,normal_pars_fragment:ep,normal_pars_vertex:tp,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:sp,opaque_fragment:cp,packing:lp,premultiplied_alpha_fragment:up,project_vertex:fp,dithering_fragment:dp,dithering_pars_fragment:pp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:_p,shadowmap_vertex:vp,shadowmask_pars_fragment:Ep,skinbase_vertex:Sp,skinning_pars_vertex:Tp,skinning_vertex:xp,skinnormal_vertex:Mp,specularmap_fragment:Ap,specularmap_pars_fragment:bp,tonemapping_fragment:Rp,tonemapping_pars_fragment:yp,transmission_fragment:Cp,transmission_pars_fragment:wp,uv_pars_fragment:Lp,uv_pars_vertex:Pp,uv_vertex:Dp,worldpos_vertex:Ip,background_vert:Np,background_frag:Up,backgroundCube_vert:Op,backgroundCube_frag:Fp,cube_vert:Hp,cube_frag:Bp,depth_vert:Gp,depth_frag:kp,distanceRGBA_vert:Vp,distanceRGBA_frag:zp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:qp,linedashed_frag:jp,meshbasic_vert:Kp,meshbasic_frag:Yp,meshlambert_vert:$p,meshlambert_frag:Zp,meshmatcap_vert:Qp,meshmatcap_frag:Jp,meshnormal_vert:eh,meshnormal_frag:th,meshphong_vert:nh,meshphong_frag:ih,meshphysical_vert:rh,meshphysical_frag:ah,meshtoon_vert:oh,meshtoon_frag:sh,points_vert:ch,points_frag:lh,shadow_vert:uh,shadow_frag:fh,sprite_vert:dh,sprite_frag:ph},Te={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},In={basic:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:hn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:hn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:hn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:hn([Te.points,Te.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:hn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:hn([Te.common,Te.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:hn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:hn([Te.sprite,Te.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:hn([Te.common,Te.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:hn([Te.lights,Te.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};In.physical={uniforms:hn([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Or={r:0,b:0,g:0},mi=new Uc,hh=new Nn;function mh(e,n,t,a,c,l,f){const d=new yt(0);let g=l===!0?0:1,E,A,x=null,y=0,L=null;function N(F){let P=F.isScene===!0?F.background:null;return P&&P.isTexture&&(P=(F.backgroundBlurriness>0?t:n).get(P)),P}function I(F){let P=!1;const ne=N(F);ne===null?m(d,g):ne&&ne.isColor&&(m(ne,1),P=!0);const W=e.xr.getEnvironmentBlendMode();W==="additive"?a.buffers.color.setClear(0,0,0,1,f):W==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(e.autoClear||P)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(F,P){const ne=N(P);ne&&(ne.isCubeTexture||ne.mapping===sa)?(A===void 0&&(A=new yn(new wo(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Ps(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(W,o,ie){this.matrixWorld.copyPosition(ie.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(A)),mi.copy(P.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,ne.isCubeTexture&&ne.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),A.material.uniforms.envMap.value=ne,A.material.uniforms.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(hh.makeRotationFromEuler(mi)),A.material.toneMapped=Vt.getTransfer(ne.colorSpace)!==Ft,(x!==ne||y!==ne.version||L!==e.toneMapping)&&(A.material.needsUpdate=!0,x=ne,y=ne.version,L=e.toneMapping),A.layers.enableAll(),F.unshift(A,A.geometry,A.material,0,0,null)):ne&&ne.isTexture&&(E===void 0&&(E=new yn(new Co(2,2),new Pi({name:"BackgroundMaterial",uniforms:Ps(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(E)),E.material.uniforms.t2D.value=ne,E.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,E.material.toneMapped=Vt.getTransfer(ne.colorSpace)!==Ft,ne.matrixAutoUpdate===!0&&ne.updateMatrix(),E.material.uniforms.uvTransform.value.copy(ne.matrix),(x!==ne||y!==ne.version||L!==e.toneMapping)&&(E.material.needsUpdate=!0,x=ne,y=ne.version,L=e.toneMapping),E.layers.enableAll(),F.unshift(E,E.geometry,E.material,0,0,null))}function m(F,P){F.getRGB(Or,Nc(e)),a.buffers.color.setClear(Or.r,Or.g,Or.b,P,f)}function k(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0)}return{getClearColor:function(){return d},setClearColor:function(F,P=1){d.set(F),g=P,m(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(F){g=F,m(d,g)},render:I,addToRenderList:S,dispose:k}}function gh(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},c=y(null);let l=c,f=!1;function d(M,z,de,Q,fe){let _e=!1;const ue=x(Q,de,z);l!==ue&&(l=ue,E(l.object)),_e=L(M,Q,de,fe),_e&&N(M,Q,de,fe),fe!==null&&n.update(fe,e.ELEMENT_ARRAY_BUFFER),(_e||f)&&(f=!1,P(M,z,de,Q),fe!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(fe).buffer))}function g(){return e.createVertexArray()}function E(M){return e.bindVertexArray(M)}function A(M){return e.deleteVertexArray(M)}function x(M,z,de){const Q=de.wireframe===!0;let fe=a[M.id];fe===void 0&&(fe={},a[M.id]=fe);let _e=fe[z.id];_e===void 0&&(_e={},fe[z.id]=_e);let ue=_e[Q];return ue===void 0&&(ue=y(g()),_e[Q]=ue),ue}function y(M){const z=[],de=[],Q=[];for(let fe=0;fe<t;fe++)z[fe]=0,de[fe]=0,Q[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:de,attributeDivisors:Q,object:M,attributes:{},index:null}}function L(M,z,de,Q){const fe=l.attributes,_e=z.attributes;let ue=0;const ge=de.getAttributes();for(const oe in ge)if(ge[oe].location>=0){const Ke=fe[oe];let it=_e[oe];if(it===void 0&&(oe==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),oe==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),Ke===void 0||Ke.attribute!==it||it&&Ke.data!==it.data)return!0;ue++}return l.attributesNum!==ue||l.index!==Q}function N(M,z,de,Q){const fe={},_e=z.attributes;let ue=0;const ge=de.getAttributes();for(const oe in ge)if(ge[oe].location>=0){let Ke=_e[oe];Ke===void 0&&(oe==="instanceMatrix"&&M.instanceMatrix&&(Ke=M.instanceMatrix),oe==="instanceColor"&&M.instanceColor&&(Ke=M.instanceColor));const it={};it.attribute=Ke,Ke&&Ke.data&&(it.data=Ke.data),fe[oe]=it,ue++}l.attributes=fe,l.attributesNum=ue,l.index=Q}function I(){const M=l.newAttributes;for(let z=0,de=M.length;z<de;z++)M[z]=0}function S(M){m(M,0)}function m(M,z){const de=l.newAttributes,Q=l.enabledAttributes,fe=l.attributeDivisors;de[M]=1,Q[M]===0&&(e.enableVertexAttribArray(M),Q[M]=1),fe[M]!==z&&(e.vertexAttribDivisor(M,z),fe[M]=z)}function k(){const M=l.newAttributes,z=l.enabledAttributes;for(let de=0,Q=z.length;de<Q;de++)z[de]!==M[de]&&(e.disableVertexAttribArray(de),z[de]=0)}function F(M,z,de,Q,fe,_e,ue){ue===!0?e.vertexAttribIPointer(M,z,de,fe,_e):e.vertexAttribPointer(M,z,de,Q,fe,_e)}function P(M,z,de,Q){I();const fe=Q.attributes,_e=de.getAttributes(),ue=z.defaultAttributeValues;for(const ge in _e){const oe=_e[ge];if(oe.location>=0){let Ue=fe[ge];if(Ue===void 0&&(ge==="instanceMatrix"&&M.instanceMatrix&&(Ue=M.instanceMatrix),ge==="instanceColor"&&M.instanceColor&&(Ue=M.instanceColor)),Ue!==void 0){const Ke=Ue.normalized,it=Ue.itemSize,xt=n.get(Ue);if(xt===void 0)continue;const Nt=xt.buffer,ce=xt.type,Ee=xt.bytesPerElement,Ne=ce===e.INT||ce===e.UNSIGNED_INT||Ue.gpuType===wc;if(Ue.isInterleavedBufferAttribute){const Me=Ue.data,qe=Me.stride,Et=Ue.offset;if(Me.isInstancedInterleavedBuffer){for(let He=0;He<oe.locationSize;He++)m(oe.location+He,Me.meshPerAttribute);M.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<oe.locationSize;He++)S(oe.location+He);e.bindBuffer(e.ARRAY_BUFFER,Nt);for(let He=0;He<oe.locationSize;He++)F(oe.location+He,it/oe.locationSize,ce,Ke,qe*Ee,(Et+it/oe.locationSize*He)*Ee,Ne)}else{if(Ue.isInstancedBufferAttribute){for(let Me=0;Me<oe.locationSize;Me++)m(oe.location+Me,Ue.meshPerAttribute);M.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Me=0;Me<oe.locationSize;Me++)S(oe.location+Me);e.bindBuffer(e.ARRAY_BUFFER,Nt);for(let Me=0;Me<oe.locationSize;Me++)F(oe.location+Me,it/oe.locationSize,ce,Ke,it*Ee,it/oe.locationSize*Me*Ee,Ne)}}else if(ue!==void 0){const Ke=ue[ge];if(Ke!==void 0)switch(Ke.length){case 2:e.vertexAttrib2fv(oe.location,Ke);break;case 3:e.vertexAttrib3fv(oe.location,Ke);break;case 4:e.vertexAttrib4fv(oe.location,Ke);break;default:e.vertexAttrib1fv(oe.location,Ke)}}}}k()}function ne(){ie();for(const M in a){const z=a[M];for(const de in z){const Q=z[de];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete z[de]}delete a[M]}}function W(M){if(a[M.id]===void 0)return;const z=a[M.id];for(const de in z){const Q=z[de];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete z[de]}delete a[M.id]}function o(M){for(const z in a){const de=a[z];if(de[M.id]===void 0)continue;const Q=de[M.id];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete de[M.id]}}function ie(){b(),f=!0,l!==c&&(l=c,E(l.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:ie,resetDefaultState:b,dispose:ne,releaseStatesOfGeometry:W,releaseStatesOfProgram:o,initAttributes:I,enableAttribute:S,disableUnusedAttributes:k}}function _h(e,n,t){let a;function c(E){a=E}function l(E,A){e.drawArrays(a,E,A),t.update(A,a,1)}function f(E,A,x){x!==0&&(e.drawArraysInstanced(a,E,A,x),t.update(A,a,x))}function d(E,A,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,E,0,A,0,x);let L=0;for(let N=0;N<x;N++)L+=A[N];t.update(L,a,1)}function g(E,A,x,y){if(x===0)return;const L=n.get("WEBGL_multi_draw");if(L===null)for(let N=0;N<E.length;N++)f(E[N],A[N],y[N]);else{L.multiDrawArraysInstancedWEBGL(a,E,0,A,0,y,0,x);let N=0;for(let I=0;I<x;I++)N+=A[I]*y[I];t.update(N,a,1)}}this.setMode=c,this.render=l,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function vh(e,n,t,a){let c;function l(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");c=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function f(o){return!(o!==jn&&a.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(o){const ie=o===oa&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==Li&&a.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&o!==Ti&&!ie)}function g(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=t.precision!==void 0?t.precision:"highp";const A=g(E);A!==E&&(console.warn("THREE.WebGLRenderer:",E,"not supported, using",A,"instead."),E=A);const x=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),L=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_TEXTURE_SIZE),S=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),k=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),P=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),ne=N>0,W=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:g,textureFormatReadable:f,textureTypeReadable:d,precision:E,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:L,maxVertexTextures:N,maxTextureSize:I,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:k,maxVaryings:F,maxFragmentUniforms:P,vertexTextures:ne,maxSamples:W}}function Eh(e){const n=this;let t=null,a=0,c=!1,l=!1;const f=new bc,d=new bt,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const L=x.length!==0||y||a!==0||c;return c=y,a=x.length,L},this.beginShadows=function(){l=!0,A(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,y){t=A(x,y,0)},this.setState=function(x,y,L){const N=x.clippingPlanes,I=x.clipIntersection,S=x.clipShadows,m=e.get(x);if(!c||N===null||N.length===0||l&&!S)l?A(null):E();else{const k=l?0:a,F=k*4;let P=m.clippingState||null;g.value=P,P=A(N,y,F,L);for(let ne=0;ne!==F;++ne)P[ne]=t[ne];m.clippingState=P,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=k}};function E(){g.value!==t&&(g.value=t,g.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function A(x,y,L,N){const I=x!==null?x.length:0;let S=null;if(I!==0){if(S=g.value,N!==!0||S===null){const m=L+I*4,k=y.matrixWorldInverse;d.getNormalMatrix(k),(S===null||S.length<m)&&(S=new Float32Array(m));for(let F=0,P=L;F!==I;++F,P+=4)f.copy(x[F]).applyMatrix4(k,d),f.normal.toArray(S,P),S[P+3]=f.constant}g.value=S,g.needsUpdate=!0}return n.numPlanes=I,n.numIntersection=0,S}}function Sh(e){let n=new WeakMap;function t(f,d){return d===no?f.mapping=Ar:d===io&&(f.mapping=Qi),f}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===no||d===io)if(n.has(f)){const g=n.get(f).texture;return t(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const E=new Du(g.height);return E.fromEquirectangularTexture(e,f),n.set(f,E),f.addEventListener("dispose",c),t(E.texture,f.mapping)}else return null}}return f}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function l(){n=new WeakMap}return{get:a,dispose:l}}const Xi=4,Bs=[.125,.215,.35,.446,.526,.582],Ei=20,Na=new Fc,Gs=new yt;let Ua=null,Oa=0,Fa=0,Ha=!1;const vi=(1+Math.sqrt(5))/2,ki=1/vi,ks=[new nt(-vi,ki,0),new nt(vi,ki,0),new nt(-ki,0,vi),new nt(ki,0,vi),new nt(0,vi,-ki),new nt(0,vi,ki),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],Th=new nt;class Vs{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,a=.1,c=100,l={}){const{size:f=256,position:d=Th}=l;Ua=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,a,c,g,d),t>0&&this._blur(g,0,0,t),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ws(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ua,Oa,Fa),this._renderer.xr.enabled=Ha,n.scissorTest=!1,Fr(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Ar||n.mapping===Qi?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ua=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=t||this._allocateTargets();return this._textureToCubeUV(n,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,a={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:oa,format:jn,colorSpace:_n,depthBuffer:!1},c=zs(n,t,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zs(n,t,a);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xh(l)),this._blurMaterial=Mh(l,n,t)}return c}_compileMaterial(n){const t=new yn(this._lodPlanes[0],n);this._renderer.compile(t,Na)}_sceneToCubeUV(n,t,a,c,l){const g=new ji(90,1,t,a),E=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],x=this._renderer,y=x.autoClear,L=x.toneMapping;x.getClearColor(Gs),x.toneMapping=ci,x.autoClear=!1;const N=new ai({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),I=new yn(new wo,N);let S=!1;const m=n.background;m?m.isColor&&(N.color.copy(m),n.background=null,S=!0):(N.color.copy(Gs),S=!0);for(let k=0;k<6;k++){const F=k%3;F===0?(g.up.set(0,E[k],0),g.position.set(l.x,l.y,l.z),g.lookAt(l.x+A[k],l.y,l.z)):F===1?(g.up.set(0,0,E[k]),g.position.set(l.x,l.y,l.z),g.lookAt(l.x,l.y+A[k],l.z)):(g.up.set(0,E[k],0),g.position.set(l.x,l.y,l.z),g.lookAt(l.x,l.y,l.z+A[k]));const P=this._cubeSize;Fr(c,F*P,k>2?P:0,P,P),x.setRenderTarget(c),S&&x.render(I,g),x.render(n,g)}I.geometry.dispose(),I.material.dispose(),x.toneMapping=L,x.autoClear=y,n.background=m}_textureToCubeUV(n,t){const a=this._renderer,c=n.mapping===Ar||n.mapping===Qi;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xs()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ws());const l=c?this._cubemapMaterial:this._equirectMaterial,f=new yn(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=n;const g=this._cubeSize;Fr(t,0,0,3*g,2*g),a.setRenderTarget(t),a.render(f,Na)}_applyPMREM(n){const t=this._renderer,a=t.autoClear;t.autoClear=!1;const c=this._lodPlanes.length;for(let l=1;l<c;l++){const f=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=ks[(c-l-1)%ks.length];this._blur(n,l-1,l,f,d)}t.autoClear=a}_blur(n,t,a,c,l){const f=this._pingPongRenderTarget;this._halfBlur(n,f,t,a,c,"latitudinal",l),this._halfBlur(f,n,a,a,c,"longitudinal",l)}_halfBlur(n,t,a,c,l,f,d){const g=this._renderer,E=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,x=new yn(this._lodPlanes[c],E),y=E.uniforms,L=this._sizeLods[a]-1,N=isFinite(l)?Math.PI/(2*L):2*Math.PI/(2*Ei-1),I=l/N,S=isFinite(l)?1+Math.floor(A*I):Ei;S>Ei&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ei}`);const m=[];let k=0;for(let o=0;o<Ei;++o){const ie=o/I,b=Math.exp(-ie*ie/2);m.push(b),o===0?k+=b:o<S&&(k+=2*b)}for(let o=0;o<m.length;o++)m[o]=m[o]/k;y.envMap.value=n.texture,y.samples.value=S,y.weights.value=m,y.latitudinal.value=f==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:F}=this;y.dTheta.value=N,y.mipInt.value=F-a;const P=this._sizeLods[c],ne=3*P*(c>F-Xi?c-F+Xi:0),W=4*(this._cubeSize-P);Fr(t,ne,W,3*P,2*P),g.setRenderTarget(t),g.render(x,Na)}}function xh(e){const n=[],t=[],a=[];let c=e;const l=e-Xi+1+Bs.length;for(let f=0;f<l;f++){const d=Math.pow(2,c);t.push(d);let g=1/d;f>e-Xi?g=Bs[f-e+Xi-1]:f===0&&(g=0),a.push(g);const E=1/(d-2),A=-E,x=1+E,y=[A,A,x,A,x,x,A,A,x,x,A,x],L=6,N=6,I=3,S=2,m=1,k=new Float32Array(I*N*L),F=new Float32Array(S*N*L),P=new Float32Array(m*N*L);for(let W=0;W<L;W++){const o=W%3*2/3-1,ie=W>2?0:-1,b=[o,ie,0,o+2/3,ie,0,o+2/3,ie+1,0,o,ie,0,o+2/3,ie+1,0,o,ie+1,0];k.set(b,I*N*W),F.set(y,S*N*W);const M=[W,W,W,W,W,W];P.set(M,m*N*W)}const ne=new yo;ne.setAttribute("position",new bi(k,I)),ne.setAttribute("uv",new bi(F,S)),ne.setAttribute("faceIndex",new bi(P,m)),n.push(ne),c>Xi&&c--}return{lodPlanes:n,sizeLods:t,sigmas:a}}function zs(e,n,t){const a=new $i(e,n,t);return a.texture.mapping=sa,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Fr(e,n,t,a,c){e.viewport.set(n,t,a,c),e.scissor.set(n,t,a,c)}function Mh(e,n,t){const a=new Float32Array(Ei),c=new nt(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ws(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Xs(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Lo(){return`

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
	`}function Ah(e){let n=new WeakMap,t=null;function a(d){if(d&&d.isTexture){const g=d.mapping,E=g===no||g===io,A=g===Ar||g===Qi;if(E||A){let x=n.get(d);const y=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return t===null&&(t=new Vs(e)),x=E?t.fromEquirectangular(d,x):t.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{const L=d.image;return E&&L&&L.height>0||A&&L&&c(L)?(t===null&&(t=new Vs(e)),x=E?t.fromEquirectangular(d):t.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",l),x.texture):null}}}return d}function c(d){let g=0;const E=6;for(let A=0;A<E;A++)d[A]!==void 0&&g++;return g===E}function l(d){const g=d.target;g.removeEventListener("dispose",l);const E=n.get(g);E!==void 0&&(n.delete(g),E.dispose())}function f(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:a,dispose:f}}function bh(e){const n={};function t(a){if(n[a]!==void 0)return n[a];let c;switch(a){case"WEBGL_depth_texture":c=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=e.getExtension(a)}return n[a]=c,c}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){const c=t(a);return c===null&&kr("THREE.WebGLRenderer: "+a+" extension not supported."),c}}}function Rh(e,n,t,a){const c={},l=new WeakMap;function f(x){const y=x.target;y.index!==null&&n.remove(y.index);for(const N in y.attributes)n.remove(y.attributes[N]);y.removeEventListener("dispose",f),delete c[y.id];const L=l.get(y);L&&(n.remove(L),l.delete(y)),a.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function d(x,y){return c[y.id]===!0||(y.addEventListener("dispose",f),c[y.id]=!0,t.memory.geometries++),y}function g(x){const y=x.attributes;for(const L in y)n.update(y[L],e.ARRAY_BUFFER)}function E(x){const y=[],L=x.index,N=x.attributes.position;let I=0;if(L!==null){const k=L.array;I=L.version;for(let F=0,P=k.length;F<P;F+=3){const ne=k[F+0],W=k[F+1],o=k[F+2];y.push(ne,W,W,o,o,ne)}}else if(N!==void 0){const k=N.array;I=N.version;for(let F=0,P=k.length/3-1;F<P;F+=3){const ne=F+0,W=F+1,o=F+2;y.push(ne,W,W,o,o,ne)}}else return;const S=new(Hu(y)?Ou:Fu)(y,1);S.version=I;const m=l.get(x);m&&n.remove(m),l.set(x,S)}function A(x){const y=l.get(x);if(y){const L=x.index;L!==null&&y.version<L.version&&E(x)}else E(x);return l.get(x)}return{get:d,update:g,getWireframeAttribute:A}}function yh(e,n,t){let a;function c(y){a=y}let l,f;function d(y){l=y.type,f=y.bytesPerElement}function g(y,L){e.drawElements(a,L,l,y*f),t.update(L,a,1)}function E(y,L,N){N!==0&&(e.drawElementsInstanced(a,L,l,y*f,N),t.update(L,a,N))}function A(y,L,N){if(N===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,L,0,l,y,0,N);let S=0;for(let m=0;m<N;m++)S+=L[m];t.update(S,a,1)}function x(y,L,N,I){if(N===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<y.length;m++)E(y[m]/f,L[m],I[m]);else{S.multiDrawElementsInstancedWEBGL(a,L,0,l,y,0,I,0,N);let m=0;for(let k=0;k<N;k++)m+=L[k]*I[k];t.update(m,a,1)}}this.setMode=c,this.setIndex=d,this.render=g,this.renderInstances=E,this.renderMultiDraw=A,this.renderMultiDrawInstances=x}function Ch(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(l,f,d){switch(t.calls++,f){case e.TRIANGLES:t.triangles+=d*(l/3);break;case e.LINES:t.lines+=d*(l/2);break;case e.LINE_STRIP:t.lines+=d*(l-1);break;case e.LINE_LOOP:t.lines+=d*l;break;case e.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function c(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:c,update:a}}function wh(e,n,t){const a=new WeakMap,c=new mn;function l(f,d,g){const E=f.morphTargetInfluences,A=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=A!==void 0?A.length:0;let y=a.get(d);if(y===void 0||y.count!==x){let b=function(){o.dispose(),a.delete(d),d.removeEventListener("dispose",b)};y!==void 0&&y.texture.dispose();const L=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,I=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],m=d.morphAttributes.normal||[],k=d.morphAttributes.color||[];let F=0;L===!0&&(F=1),N===!0&&(F=2),I===!0&&(F=3);let P=d.attributes.position.count*F,ne=1;P>n.maxTextureSize&&(ne=Math.ceil(P/n.maxTextureSize),P=n.maxTextureSize);const W=new Float32Array(P*ne*4*x),o=new Ic(W,P,ne,x);o.type=Ti,o.needsUpdate=!0;const ie=F*4;for(let M=0;M<x;M++){const z=S[M],de=m[M],Q=k[M],fe=P*ne*4*M;for(let _e=0;_e<z.count;_e++){const ue=_e*ie;L===!0&&(c.fromBufferAttribute(z,_e),W[fe+ue+0]=c.x,W[fe+ue+1]=c.y,W[fe+ue+2]=c.z,W[fe+ue+3]=0),N===!0&&(c.fromBufferAttribute(de,_e),W[fe+ue+4]=c.x,W[fe+ue+5]=c.y,W[fe+ue+6]=c.z,W[fe+ue+7]=0),I===!0&&(c.fromBufferAttribute(Q,_e),W[fe+ue+8]=c.x,W[fe+ue+9]=c.y,W[fe+ue+10]=c.z,W[fe+ue+11]=Q.itemSize===4?c.w:1)}}y={count:x,texture:o,size:new It(P,ne)},a.set(d,y),d.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)g.getUniforms().setValue(e,"morphTexture",f.morphTexture,t);else{let L=0;for(let I=0;I<E.length;I++)L+=E[I];const N=d.morphTargetsRelative?1:1-L;g.getUniforms().setValue(e,"morphTargetBaseInfluence",N),g.getUniforms().setValue(e,"morphTargetInfluences",E)}g.getUniforms().setValue(e,"morphTargetsTexture",y.texture,t),g.getUniforms().setValue(e,"morphTargetsTextureSize",y.size)}return{update:l}}function Lh(e,n,t,a){let c=new WeakMap;function l(g){const E=a.render.frame,A=g.geometry,x=n.get(g,A);if(c.get(x)!==E&&(n.update(x),c.set(x,E)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),c.get(g)!==E&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),c.set(g,E))),g.isSkinnedMesh){const y=g.skeleton;c.get(y)!==E&&(y.update(),c.set(y,E))}return x}function f(){c=new WeakMap}function d(g){const E=g.target;E.removeEventListener("dispose",d),t.remove(E.instanceMatrix),E.instanceColor!==null&&t.remove(E.instanceColor)}return{update:l,dispose:f}}const Xc=new Jr,qs=new Sc(1,1),qc=new Ic,jc=new Yu,Kc=new Ku,js=[],Ks=[],Ys=new Float32Array(16),$s=new Float32Array(9),Zs=new Float32Array(4);function ir(e,n,t){const a=e[0];if(a<=0||a>0)return e;const c=n*t;let l=js[c];if(l===void 0&&(l=new Float32Array(c),js[c]=l),n!==0){a.toArray(l,0);for(let f=1,d=0;f!==n;++f)d+=t,e[f].toArray(l,d)}return l}function $t(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function Zt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function ca(e,n){let t=Ks[n];t===void 0&&(t=new Int32Array(n),Ks[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function Ph(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Dh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if($t(t,n))return;e.uniform2fv(this.addr,n),Zt(t,n)}}function Ih(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if($t(t,n))return;e.uniform3fv(this.addr,n),Zt(t,n)}}function Nh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if($t(t,n))return;e.uniform4fv(this.addr,n),Zt(t,n)}}function Uh(e,n){const t=this.cache,a=n.elements;if(a===void 0){if($t(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Zt(t,n)}else{if($t(t,a))return;Zs.set(a),e.uniformMatrix2fv(this.addr,!1,Zs),Zt(t,a)}}function Oh(e,n){const t=this.cache,a=n.elements;if(a===void 0){if($t(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Zt(t,n)}else{if($t(t,a))return;$s.set(a),e.uniformMatrix3fv(this.addr,!1,$s),Zt(t,a)}}function Fh(e,n){const t=this.cache,a=n.elements;if(a===void 0){if($t(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Zt(t,n)}else{if($t(t,a))return;Ys.set(a),e.uniformMatrix4fv(this.addr,!1,Ys),Zt(t,a)}}function Hh(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Bh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if($t(t,n))return;e.uniform2iv(this.addr,n),Zt(t,n)}}function Gh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if($t(t,n))return;e.uniform3iv(this.addr,n),Zt(t,n)}}function kh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if($t(t,n))return;e.uniform4iv(this.addr,n),Zt(t,n)}}function Vh(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function zh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if($t(t,n))return;e.uniform2uiv(this.addr,n),Zt(t,n)}}function Wh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if($t(t,n))return;e.uniform3uiv(this.addr,n),Zt(t,n)}}function Xh(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if($t(t,n))return;e.uniform4uiv(this.addr,n),Zt(t,n)}}function qh(e,n,t){const a=this.cache,c=t.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c);let l;this.type===e.SAMPLER_2D_SHADOW?(qs.compareFunction=Ac,l=qs):l=Xc,t.setTexture2D(n||l,c)}function jh(e,n,t){const a=this.cache,c=t.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),t.setTexture3D(n||jc,c)}function Kh(e,n,t){const a=this.cache,c=t.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),t.setTextureCube(n||Kc,c)}function Yh(e,n,t){const a=this.cache,c=t.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),t.setTexture2DArray(n||qc,c)}function $h(e){switch(e){case 5126:return Ph;case 35664:return Dh;case 35665:return Ih;case 35666:return Nh;case 35674:return Uh;case 35675:return Oh;case 35676:return Fh;case 5124:case 35670:return Hh;case 35667:case 35671:return Bh;case 35668:case 35672:return Gh;case 35669:case 35673:return kh;case 5125:return Vh;case 36294:return zh;case 36295:return Wh;case 36296:return Xh;case 35678:case 36198:case 36298:case 36306:case 35682:return qh;case 35679:case 36299:case 36307:return jh;case 35680:case 36300:case 36308:case 36293:return Kh;case 36289:case 36303:case 36311:case 36292:return Yh}}function Zh(e,n){e.uniform1fv(this.addr,n)}function Qh(e,n){const t=ir(n,this.size,2);e.uniform2fv(this.addr,t)}function Jh(e,n){const t=ir(n,this.size,3);e.uniform3fv(this.addr,t)}function em(e,n){const t=ir(n,this.size,4);e.uniform4fv(this.addr,t)}function tm(e,n){const t=ir(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function nm(e,n){const t=ir(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function im(e,n){const t=ir(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function rm(e,n){e.uniform1iv(this.addr,n)}function am(e,n){e.uniform2iv(this.addr,n)}function om(e,n){e.uniform3iv(this.addr,n)}function sm(e,n){e.uniform4iv(this.addr,n)}function cm(e,n){e.uniform1uiv(this.addr,n)}function lm(e,n){e.uniform2uiv(this.addr,n)}function um(e,n){e.uniform3uiv(this.addr,n)}function fm(e,n){e.uniform4uiv(this.addr,n)}function dm(e,n,t){const a=this.cache,c=n.length,l=ca(t,c);$t(a,l)||(e.uniform1iv(this.addr,l),Zt(a,l));for(let f=0;f!==c;++f)t.setTexture2D(n[f]||Xc,l[f])}function pm(e,n,t){const a=this.cache,c=n.length,l=ca(t,c);$t(a,l)||(e.uniform1iv(this.addr,l),Zt(a,l));for(let f=0;f!==c;++f)t.setTexture3D(n[f]||jc,l[f])}function hm(e,n,t){const a=this.cache,c=n.length,l=ca(t,c);$t(a,l)||(e.uniform1iv(this.addr,l),Zt(a,l));for(let f=0;f!==c;++f)t.setTextureCube(n[f]||Kc,l[f])}function mm(e,n,t){const a=this.cache,c=n.length,l=ca(t,c);$t(a,l)||(e.uniform1iv(this.addr,l),Zt(a,l));for(let f=0;f!==c;++f)t.setTexture2DArray(n[f]||qc,l[f])}function gm(e){switch(e){case 5126:return Zh;case 35664:return Qh;case 35665:return Jh;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return mm}}class _m{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=$h(t.type)}}class vm{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}}class Em{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){const c=this.seq;for(let l=0,f=c.length;l!==f;++l){const d=c[l];d.setValue(n,t[d.id],a)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function Qs(e,n){e.seq.push(n),e.map[n.id]=n}function Sm(e,n,t){const a=e.name,c=a.length;for(Ba.lastIndex=0;;){const l=Ba.exec(a),f=Ba.lastIndex;let d=l[1];const g=l[2]==="]",E=l[3];if(g&&(d=d|0),E===void 0||E==="["&&f+2===c){Qs(t,E===void 0?new _m(d,e,n):new vm(d,e,n));break}else{let x=t.map[d];x===void 0&&(x=new Em(d),Qs(t,x)),t=x}}}class Wr{constructor(n,t){this.seq=[],this.map={};const a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const l=n.getActiveUniform(t,c),f=n.getUniformLocation(t,l.name);Sm(l,f,this)}}setValue(n,t,a,c){const l=this.map[t];l!==void 0&&l.setValue(n,a,c)}setOptional(n,t,a){const c=t[a];c!==void 0&&this.setValue(n,a,c)}static upload(n,t,a,c){for(let l=0,f=t.length;l!==f;++l){const d=t[l],g=a[d.id];g.needsUpdate!==!1&&d.setValue(n,g.value,c)}}static seqWithValue(n,t){const a=[];for(let c=0,l=n.length;c!==l;++c){const f=n[c];f.id in t&&a.push(f)}return a}}function Js(e,n,t){const a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}const Tm=37297;let xm=0;function Mm(e,n){const t=e.split(`
`),a=[],c=Math.max(n-6,0),l=Math.min(n+6,t.length);for(let f=c;f<l;f++){const d=f+1;a.push(`${d===n?">":" "} ${d}: ${t[f]}`)}return a.join(`
`)}const ec=new bt;function Am(e){Vt._getMatrix(ec,Vt.workingColorSpace,e);const n=`mat3( ${ec.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(e)){case Oc:return[n,"LinearTransferOETF"];case Ft:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function tc(e,n,t){const a=e.getShaderParameter(n,e.COMPILE_STATUS),c=e.getShaderInfoLog(n).trim();if(a&&c==="")return"";const l=/ERROR: 0:(\d+)/.exec(c);if(l){const f=parseInt(l[1]);return t.toUpperCase()+`

`+c+`

`+Mm(e.getShaderSource(n),f)}else return c}function bm(e,n){const t=Am(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rm(e,n){let t;switch(n){case ju:t="Linear";break;case qu:t="Reinhard";break;case Xu:t="Cineon";break;case Wu:t="ACESFilmic";break;case zu:t="AgX";break;case Vu:t="Neutral";break;case ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hr=new nt;function ym(){Vt.getLuminanceCoefficients(Hr);const e=Hr.x.toFixed(4),n=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function wm(e){const n=[];for(const t in e){const a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function Lm(e,n){const t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let c=0;c<a;c++){const l=e.getActiveAttrib(n,c),f=l.name;let d=1;l.type===e.FLOAT_MAT2&&(d=2),l.type===e.FLOAT_MAT3&&(d=3),l.type===e.FLOAT_MAT4&&(d=4),t[f]={type:l.type,location:e.getAttribLocation(n,f),locationSize:d}}return t}function _r(e){return e!==""}function nc(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ic(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(e){return e.replace(Pm,Im)}const Dm=new Map;function Im(e,n){let t=at[n];if(t===void 0){const a=Dm.get(n);if(a!==void 0)t=at[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,a);else throw new Error("Can not resolve #include <"+n+">")}return ao(t)}const Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(e){return e.replace(Nm,Um)}function Um(e,n,t,a){let c="";for(let l=parseInt(n);l<parseInt(t);l++)c+=a.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return c}function ac(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Om(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Rc?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Gu?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Xn&&(n="SHADOWMAP_TYPE_VSM"),n}function Fm(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ar:case Qi:n="ENVMAP_TYPE_CUBE";break;case sa:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Hm(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Qi:n="ENVMAP_MODE_REFRACTION";break}return n}function Bm(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Ju:n="ENVMAP_BLENDING_MULTIPLY";break;case Qu:n="ENVMAP_BLENDING_MIX";break;case Zu:n="ENVMAP_BLENDING_ADD";break}return n}function Gm(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,a=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:a,maxMip:t}}function km(e,n,t,a){const c=e.getContext(),l=t.defines;let f=t.vertexShader,d=t.fragmentShader;const g=Om(t),E=Fm(t),A=Hm(t),x=Bm(t),y=Gm(t),L=Cm(t),N=wm(l),I=c.createProgram();let S,m,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N].filter(_r).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(S=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+g:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.envMap?"#define "+A:"",t.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+g:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?at.tonemapping_pars_fragment:"",t.toneMapping!==ci?Rm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,bm("linearToOutputTexel",t.outputColorSpace),ym(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),f=ao(f),f=nc(f,t),f=ic(f,t),d=ao(d),d=nc(d,t),d=ic(d,t),f=rc(f),d=rc(d),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,S=[L,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Is?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Is?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const F=k+S+f,P=k+m+d,ne=Js(c,c.VERTEX_SHADER,F),W=Js(c,c.FRAGMENT_SHADER,P);c.attachShader(I,ne),c.attachShader(I,W),t.index0AttributeName!==void 0?c.bindAttribLocation(I,0,t.index0AttributeName):t.morphTargets===!0&&c.bindAttribLocation(I,0,"position"),c.linkProgram(I);function o(z){if(e.debug.checkShaderErrors){const de=c.getProgramInfoLog(I).trim(),Q=c.getShaderInfoLog(ne).trim(),fe=c.getShaderInfoLog(W).trim();let _e=!0,ue=!0;if(c.getProgramParameter(I,c.LINK_STATUS)===!1)if(_e=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,I,ne,W);else{const ge=tc(c,ne,"vertex"),oe=tc(c,W,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(I,c.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+de+`
`+ge+`
`+oe)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(Q===""||fe==="")&&(ue=!1);ue&&(z.diagnostics={runnable:_e,programLog:de,vertexShader:{log:Q,prefix:S},fragmentShader:{log:fe,prefix:m}})}c.deleteShader(ne),c.deleteShader(W),ie=new Wr(c,I),b=Lm(c,I)}let ie;this.getUniforms=function(){return ie===void 0&&o(this),ie};let b;this.getAttributes=function(){return b===void 0&&o(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=c.getProgramParameter(I,Tm)),M},this.destroy=function(){a.releaseStatesOfProgram(this),c.deleteProgram(I),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xm++,this.cacheKey=n,this.usedTimes=1,this.program=I,this.vertexShader=ne,this.fragmentShader=W,this}let Vm=0;class zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,a=n.fragmentShader,c=this._getShaderStage(t),l=this._getShaderStage(a),f=this._getShaderCacheForMaterial(n);return f.has(c)===!1&&(f.add(c),c.usedTimes++),f.has(l)===!1&&(f.add(l),l.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){const t=this.shaderCache;let a=t.get(n);return a===void 0&&(a=new Wm(n),t.set(n,a)),a}}class Wm{constructor(n){this.id=Vm++,this.code=n,this.usedTimes=0}}function Xm(e,n,t,a,c,l,f){const d=new Bu,g=new zm,E=new Set,A=[],x=c.logarithmicDepthBuffer,y=c.vertexTextures;let L=c.precision;const N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function I(b){return E.add(b),b===0?"uv":`uv${b}`}function S(b,M,z,de,Q){const fe=de.fog,_e=Q.geometry,ue=b.isMeshStandardMaterial?de.environment:null,ge=(b.isMeshStandardMaterial?t:n).get(b.envMap||ue),oe=ge&&ge.mapping===sa?ge.image.height:null,Ue=N[b.type];b.precision!==null&&(L=c.getMaxPrecision(b.precision),L!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",L,"instead."));const Ke=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,it=Ke!==void 0?Ke.length:0;let xt=0;_e.morphAttributes.position!==void 0&&(xt=1),_e.morphAttributes.normal!==void 0&&(xt=2),_e.morphAttributes.color!==void 0&&(xt=3);let Nt,ce,Ee,Ne;if(Ue){const Rt=In[Ue];Nt=Rt.vertexShader,ce=Rt.fragmentShader}else Nt=b.vertexShader,ce=b.fragmentShader,g.update(b),Ee=g.getVertexShaderID(b),Ne=g.getFragmentShaderID(b);const Me=e.getRenderTarget(),qe=e.state.buffers.depth.getReversed(),Et=Q.isInstancedMesh===!0,He=Q.isBatchedMesh===!0,Bt=!!b.map,Ct=!!b.matcap,ot=!!ge,U=!!b.aoMap,ln=!!b.lightMap,ut=!!b.bumpMap,st=!!b.normalMap,Ie=!!b.displacementMap,Dt=!!b.emissiveMap,Ge=!!b.metalnessMap,C=!!b.roughnessMap,v=b.anisotropy>0,q=b.clearcoat>0,se=b.dispersion>0,j=b.iridescence>0,te=b.sheen>0,Fe=b.transmission>0,Ae=v&&!!b.anisotropyMap,je=q&&!!b.clearcoatMap,Ye=q&&!!b.clearcoatNormalMap,he=q&&!!b.clearcoatRoughnessMap,Le=j&&!!b.iridescenceMap,Be=j&&!!b.iridescenceThicknessMap,We=te&&!!b.sheenColorMap,we=te&&!!b.sheenRoughnessMap,gt=!!b.specularMap,et=!!b.specularColorMap,wt=!!b.specularIntensityMap,B=Fe&&!!b.transmissionMap,be=Fe&&!!b.thicknessMap,ee=!!b.gradientMap,le=!!b.alphaMap,Re=b.alphaTest>0,xe=!!b.alphaHash,ze=!!b.extensions;let ft=ci;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ft=e.toneMapping);const zt={shaderID:Ue,shaderType:b.type,shaderName:b.name,vertexShader:Nt,fragmentShader:ce,defines:b.defines,customVertexShaderID:Ee,customFragmentShaderID:Ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:L,batching:He,batchingColor:He&&Q._colorsTexture!==null,instancing:Et,instancingColor:Et&&Q.instanceColor!==null,instancingMorph:Et&&Q.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:_n,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:Ct,envMap:ot,envMapMode:ot&&ge.mapping,envMapCubeUVHeight:oe,aoMap:U,lightMap:ln,bumpMap:ut,normalMap:st,displacementMap:y&&Ie,emissiveMap:Dt,normalMapObjectSpace:st&&b.normalMapType===Uu,normalMapTangentSpace:st&&b.normalMapType===Nu,metalnessMap:Ge,roughnessMap:C,anisotropy:v,anisotropyMap:Ae,clearcoat:q,clearcoatMap:je,clearcoatNormalMap:Ye,clearcoatRoughnessMap:he,dispersion:se,iridescence:j,iridescenceMap:Le,iridescenceThicknessMap:Be,sheen:te,sheenColorMap:We,sheenRoughnessMap:we,specularMap:gt,specularColorMap:et,specularIntensityMap:wt,transmission:Fe,transmissionMap:B,thicknessMap:be,gradientMap:ee,opaque:b.transparent===!1&&b.blending===zr&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Re,alphaHash:xe,combine:b.combine,mapUv:Bt&&I(b.map.channel),aoMapUv:U&&I(b.aoMap.channel),lightMapUv:ln&&I(b.lightMap.channel),bumpMapUv:ut&&I(b.bumpMap.channel),normalMapUv:st&&I(b.normalMap.channel),displacementMapUv:Ie&&I(b.displacementMap.channel),emissiveMapUv:Dt&&I(b.emissiveMap.channel),metalnessMapUv:Ge&&I(b.metalnessMap.channel),roughnessMapUv:C&&I(b.roughnessMap.channel),anisotropyMapUv:Ae&&I(b.anisotropyMap.channel),clearcoatMapUv:je&&I(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&I(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&I(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&I(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&I(b.iridescenceThicknessMap.channel),sheenColorMapUv:We&&I(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&I(b.sheenRoughnessMap.channel),specularMapUv:gt&&I(b.specularMap.channel),specularColorMapUv:et&&I(b.specularColorMap.channel),specularIntensityMapUv:wt&&I(b.specularIntensityMap.channel),transmissionMapUv:B&&I(b.transmissionMap.channel),thicknessMapUv:be&&I(b.thicknessMap.channel),alphaMapUv:le&&I(b.alphaMap.channel),vertexTangents:!!_e.attributes.tangent&&(st||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!_e.attributes.uv&&(Bt||le),fog:!!fe,useFog:b.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:qe,skinning:Q.isSkinnedMesh===!0,morphTargets:_e.morphAttributes.position!==void 0,morphNormals:_e.morphAttributes.normal!==void 0,morphColors:_e.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&Vt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rn,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||He)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return zt.vertexUv1s=E.has(1),zt.vertexUv2s=E.has(2),zt.vertexUv3s=E.has(3),E.clear(),zt}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)M.push(z),M.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(k(M,b),F(M,b),M.push(e.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function k(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function F(b,M){d.disableAll(),M.supportsVertexTextures&&d.enable(0),M.instancing&&d.enable(1),M.instancingColor&&d.enable(2),M.instancingMorph&&d.enable(3),M.matcap&&d.enable(4),M.envMap&&d.enable(5),M.normalMapObjectSpace&&d.enable(6),M.normalMapTangentSpace&&d.enable(7),M.clearcoat&&d.enable(8),M.iridescence&&d.enable(9),M.alphaTest&&d.enable(10),M.vertexColors&&d.enable(11),M.vertexAlphas&&d.enable(12),M.vertexUv1s&&d.enable(13),M.vertexUv2s&&d.enable(14),M.vertexUv3s&&d.enable(15),M.vertexTangents&&d.enable(16),M.anisotropy&&d.enable(17),M.alphaHash&&d.enable(18),M.batching&&d.enable(19),M.dispersion&&d.enable(20),M.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),M.fog&&d.enable(0),M.useFog&&d.enable(1),M.flatShading&&d.enable(2),M.logarithmicDepthBuffer&&d.enable(3),M.reverseDepthBuffer&&d.enable(4),M.skinning&&d.enable(5),M.morphTargets&&d.enable(6),M.morphNormals&&d.enable(7),M.morphColors&&d.enable(8),M.premultipliedAlpha&&d.enable(9),M.shadowMapEnabled&&d.enable(10),M.doubleSided&&d.enable(11),M.flipSided&&d.enable(12),M.useDepthPacking&&d.enable(13),M.dithering&&d.enable(14),M.transmission&&d.enable(15),M.sheen&&d.enable(16),M.opaque&&d.enable(17),M.pointsUvs&&d.enable(18),M.decodeVideoTexture&&d.enable(19),M.decodeVideoTextureEmissive&&d.enable(20),M.alphaToCoverage&&d.enable(21),b.push(d.mask)}function P(b){const M=N[b.type];let z;if(M){const de=In[M];z=Iu.clone(de.uniforms)}else z=b.uniforms;return z}function ne(b,M){let z;for(let de=0,Q=A.length;de<Q;de++){const fe=A[de];if(fe.cacheKey===M){z=fe,++z.usedTimes;break}}return z===void 0&&(z=new km(e,M,b,l),A.push(z)),z}function W(b){if(--b.usedTimes===0){const M=A.indexOf(b);A[M]=A[A.length-1],A.pop(),b.destroy()}}function o(b){g.remove(b)}function ie(){g.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:P,acquireProgram:ne,releaseProgram:W,releaseShaderCache:o,programs:A,dispose:ie}}function qm(){let e=new WeakMap;function n(f){return e.has(f)}function t(f){let d=e.get(f);return d===void 0&&(d={},e.set(f,d)),d}function a(f){e.delete(f)}function c(f,d,g){e.get(f)[d]=g}function l(){e=new WeakMap}return{has:n,get:t,remove:a,update:c,dispose:l}}function jm(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function oc(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function sc(){const e=[];let n=0;const t=[],a=[],c=[];function l(){n=0,t.length=0,a.length=0,c.length=0}function f(x,y,L,N,I,S){let m=e[n];return m===void 0?(m={id:x.id,object:x,geometry:y,material:L,groupOrder:N,renderOrder:x.renderOrder,z:I,group:S},e[n]=m):(m.id=x.id,m.object=x,m.geometry=y,m.material=L,m.groupOrder=N,m.renderOrder=x.renderOrder,m.z=I,m.group=S),n++,m}function d(x,y,L,N,I,S){const m=f(x,y,L,N,I,S);L.transmission>0?a.push(m):L.transparent===!0?c.push(m):t.push(m)}function g(x,y,L,N,I,S){const m=f(x,y,L,N,I,S);L.transmission>0?a.unshift(m):L.transparent===!0?c.unshift(m):t.unshift(m)}function E(x,y){t.length>1&&t.sort(x||jm),a.length>1&&a.sort(y||oc),c.length>1&&c.sort(y||oc)}function A(){for(let x=n,y=e.length;x<y;x++){const L=e[x];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:t,transmissive:a,transparent:c,init:l,push:d,unshift:g,finish:A,sort:E}}function Km(){let e=new WeakMap;function n(a,c){const l=e.get(a);let f;return l===void 0?(f=new sc,e.set(a,[f])):c>=l.length?(f=new sc,l.push(f)):f=l[c],f}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ym(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new nt,color:new yt};break;case"SpotLight":t={position:new nt,direction:new nt,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new nt,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new nt,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return e[n.id]=t,t}}}function $m(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Zm=0;function Qm(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Jm(e){const n=new Ym,t=$m(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)a.probe.push(new nt);const c=new nt,l=new Nn,f=new Nn;function d(E){let A=0,x=0,y=0;for(let b=0;b<9;b++)a.probe[b].set(0,0,0);let L=0,N=0,I=0,S=0,m=0,k=0,F=0,P=0,ne=0,W=0,o=0;E.sort(Qm);for(let b=0,M=E.length;b<M;b++){const z=E[b],de=z.color,Q=z.intensity,fe=z.distance,_e=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)A+=de.r*Q,x+=de.g*Q,y+=de.b*Q;else if(z.isLightProbe){for(let ue=0;ue<9;ue++)a.probe[ue].addScaledVector(z.sh.coefficients[ue],Q);o++}else if(z.isDirectionalLight){const ue=n.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ge=z.shadow,oe=t.get(z);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,a.directionalShadow[L]=oe,a.directionalShadowMap[L]=_e,a.directionalShadowMatrix[L]=z.shadow.matrix,k++}a.directional[L]=ue,L++}else if(z.isSpotLight){const ue=n.get(z);ue.position.setFromMatrixPosition(z.matrixWorld),ue.color.copy(de).multiplyScalar(Q),ue.distance=fe,ue.coneCos=Math.cos(z.angle),ue.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ue.decay=z.decay,a.spot[I]=ue;const ge=z.shadow;if(z.map&&(a.spotLightMap[ne]=z.map,ne++,ge.updateMatrices(z),z.castShadow&&W++),a.spotLightMatrix[I]=ge.matrix,z.castShadow){const oe=t.get(z);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,a.spotShadow[I]=oe,a.spotShadowMap[I]=_e,P++}I++}else if(z.isRectAreaLight){const ue=n.get(z);ue.color.copy(de).multiplyScalar(Q),ue.halfWidth.set(z.width*.5,0,0),ue.halfHeight.set(0,z.height*.5,0),a.rectArea[S]=ue,S++}else if(z.isPointLight){const ue=n.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),ue.distance=z.distance,ue.decay=z.decay,z.castShadow){const ge=z.shadow,oe=t.get(z);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,oe.shadowCameraNear=ge.camera.near,oe.shadowCameraFar=ge.camera.far,a.pointShadow[N]=oe,a.pointShadowMap[N]=_e,a.pointShadowMatrix[N]=z.shadow.matrix,F++}a.point[N]=ue,N++}else if(z.isHemisphereLight){const ue=n.get(z);ue.skyColor.copy(z.color).multiplyScalar(Q),ue.groundColor.copy(z.groundColor).multiplyScalar(Q),a.hemi[m]=ue,m++}}S>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Te.LTC_FLOAT_1,a.rectAreaLTC2=Te.LTC_FLOAT_2):(a.rectAreaLTC1=Te.LTC_HALF_1,a.rectAreaLTC2=Te.LTC_HALF_2)),a.ambient[0]=A,a.ambient[1]=x,a.ambient[2]=y;const ie=a.hash;(ie.directionalLength!==L||ie.pointLength!==N||ie.spotLength!==I||ie.rectAreaLength!==S||ie.hemiLength!==m||ie.numDirectionalShadows!==k||ie.numPointShadows!==F||ie.numSpotShadows!==P||ie.numSpotMaps!==ne||ie.numLightProbes!==o)&&(a.directional.length=L,a.spot.length=I,a.rectArea.length=S,a.point.length=N,a.hemi.length=m,a.directionalShadow.length=k,a.directionalShadowMap.length=k,a.pointShadow.length=F,a.pointShadowMap.length=F,a.spotShadow.length=P,a.spotShadowMap.length=P,a.directionalShadowMatrix.length=k,a.pointShadowMatrix.length=F,a.spotLightMatrix.length=P+ne-W,a.spotLightMap.length=ne,a.numSpotLightShadowsWithMaps=W,a.numLightProbes=o,ie.directionalLength=L,ie.pointLength=N,ie.spotLength=I,ie.rectAreaLength=S,ie.hemiLength=m,ie.numDirectionalShadows=k,ie.numPointShadows=F,ie.numSpotShadows=P,ie.numSpotMaps=ne,ie.numLightProbes=o,a.version=Zm++)}function g(E,A){let x=0,y=0,L=0,N=0,I=0;const S=A.matrixWorldInverse;for(let m=0,k=E.length;m<k;m++){const F=E[m];if(F.isDirectionalLight){const P=a.directional[x];P.direction.setFromMatrixPosition(F.matrixWorld),c.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(S),x++}else if(F.isSpotLight){const P=a.spot[L];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),P.direction.setFromMatrixPosition(F.matrixWorld),c.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(S),L++}else if(F.isRectAreaLight){const P=a.rectArea[N];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),f.identity(),l.copy(F.matrixWorld),l.premultiply(S),f.extractRotation(l),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),N++}else if(F.isPointLight){const P=a.point[y];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),y++}else if(F.isHemisphereLight){const P=a.hemi[I];P.direction.setFromMatrixPosition(F.matrixWorld),P.direction.transformDirection(S),I++}}}return{setup:d,setupView:g,state:a}}function cc(e){const n=new Jm(e),t=[],a=[];function c(A){E.camera=A,t.length=0,a.length=0}function l(A){t.push(A)}function f(A){a.push(A)}function d(){n.setup(t)}function g(A){n.setupView(t,A)}const E={lightsArray:t,shadowsArray:a,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:E,setupLights:d,setupLightsView:g,pushLight:l,pushShadow:f}}function eg(e){let n=new WeakMap;function t(c,l=0){const f=n.get(c);let d;return f===void 0?(d=new cc(e),n.set(c,[d])):l>=f.length?(d=new cc(e),f.push(d)):d=f[l],d}function a(){n=new WeakMap}return{get:t,dispose:a}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`;function ig(e,n,t){let a=new Ec;const c=new It,l=new It,f=new mn,d=new vu({depthPacking:Eu}),g=new Su,E={},A=t.maxTextureSize,x={[Zi]:Mn,[Mn]:Zi,[Rn]:Rn},y=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:tg,fragmentShader:ng}),L=y.clone();L.defines.HORIZONTAL_PASS=1;const N=new yo;N.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const I=new yn(N,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let m=this.type;this.render=function(W,o,ie){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||W.length===0)return;const b=e.getRenderTarget(),M=e.getActiveCubeFace(),z=e.getActiveMipmapLevel(),de=e.state;de.setBlending(Ri),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);const Q=m!==Xn&&this.type===Xn,fe=m===Xn&&this.type!==Xn;for(let _e=0,ue=W.length;_e<ue;_e++){const ge=W[_e],oe=ge.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;c.copy(oe.mapSize);const Ue=oe.getFrameExtents();if(c.multiply(Ue),l.copy(oe.mapSize),(c.x>A||c.y>A)&&(c.x>A&&(l.x=Math.floor(A/Ue.x),c.x=l.x*Ue.x,oe.mapSize.x=l.x),c.y>A&&(l.y=Math.floor(A/Ue.y),c.y=l.y*Ue.y,oe.mapSize.y=l.y)),oe.map===null||Q===!0||fe===!0){const it=this.type!==Xn?{minFilter:Ai,magFilter:Ai}:{};oe.map!==null&&oe.map.dispose(),oe.map=new $i(c.x,c.y,it),oe.map.texture.name=ge.name+".shadowMap",oe.camera.updateProjectionMatrix()}e.setRenderTarget(oe.map),e.clear();const Ke=oe.getViewportCount();for(let it=0;it<Ke;it++){const xt=oe.getViewport(it);f.set(l.x*xt.x,l.y*xt.y,l.x*xt.z,l.y*xt.w),de.viewport(f),oe.updateMatrices(ge,it),a=oe.getFrustum(),P(o,ie,oe.camera,ge,this.type)}oe.isPointLightShadow!==!0&&this.type===Xn&&k(oe,ie),oe.needsUpdate=!1}m=this.type,S.needsUpdate=!1,e.setRenderTarget(b,M,z)};function k(W,o){const ie=n.update(I);y.defines.VSM_SAMPLES!==W.blurSamples&&(y.defines.VSM_SAMPLES=W.blurSamples,L.defines.VSM_SAMPLES=W.blurSamples,y.needsUpdate=!0,L.needsUpdate=!0),W.mapPass===null&&(W.mapPass=new $i(c.x,c.y)),y.uniforms.shadow_pass.value=W.map.texture,y.uniforms.resolution.value=W.mapSize,y.uniforms.radius.value=W.radius,e.setRenderTarget(W.mapPass),e.clear(),e.renderBufferDirect(o,null,ie,y,I,null),L.uniforms.shadow_pass.value=W.mapPass.texture,L.uniforms.resolution.value=W.mapSize,L.uniforms.radius.value=W.radius,e.setRenderTarget(W.map),e.clear(),e.renderBufferDirect(o,null,ie,L,I,null)}function F(W,o,ie,b){let M=null;const z=ie.isPointLight===!0?W.customDistanceMaterial:W.customDepthMaterial;if(z!==void 0)M=z;else if(M=ie.isPointLight===!0?g:d,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const de=M.uuid,Q=o.uuid;let fe=E[de];fe===void 0&&(fe={},E[de]=fe);let _e=fe[Q];_e===void 0&&(_e=M.clone(),fe[Q]=_e,o.addEventListener("dispose",ne)),M=_e}if(M.visible=o.visible,M.wireframe=o.wireframe,b===Xn?M.side=o.shadowSide!==null?o.shadowSide:o.side:M.side=o.shadowSide!==null?o.shadowSide:x[o.side],M.alphaMap=o.alphaMap,M.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,M.map=o.map,M.clipShadows=o.clipShadows,M.clippingPlanes=o.clippingPlanes,M.clipIntersection=o.clipIntersection,M.displacementMap=o.displacementMap,M.displacementScale=o.displacementScale,M.displacementBias=o.displacementBias,M.wireframeLinewidth=o.wireframeLinewidth,M.linewidth=o.linewidth,ie.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const de=e.properties.get(M);de.light=ie}return M}function P(W,o,ie,b,M){if(W.visible===!1)return;if(W.layers.test(o.layers)&&(W.isMesh||W.isLine||W.isPoints)&&(W.castShadow||W.receiveShadow&&M===Xn)&&(!W.frustumCulled||a.intersectsObject(W))){W.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,W.matrixWorld);const Q=n.update(W),fe=W.material;if(Array.isArray(fe)){const _e=Q.groups;for(let ue=0,ge=_e.length;ue<ge;ue++){const oe=_e[ue],Ue=fe[oe.materialIndex];if(Ue&&Ue.visible){const Ke=F(W,Ue,b,M);W.onBeforeShadow(e,W,o,ie,Q,Ke,oe),e.renderBufferDirect(ie,null,Q,Ke,W,oe),W.onAfterShadow(e,W,o,ie,Q,Ke,oe)}}}else if(fe.visible){const _e=F(W,fe,b,M);W.onBeforeShadow(e,W,o,ie,Q,_e,null),e.renderBufferDirect(ie,null,Q,_e,W,null),W.onAfterShadow(e,W,o,ie,Q,_e,null)}}const de=W.children;for(let Q=0,fe=de.length;Q<fe;Q++)P(de[Q],o,ie,b,M)}function ne(W){W.target.removeEventListener("dispose",ne);for(const ie in E){const b=E[ie],M=W.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const rg={[to]:eo,[Ja]:$a,[Qa]:Ya,[$r]:Za,[eo]:to,[$a]:Ja,[Ya]:Qa,[Za]:$r};function ag(e,n){function t(){let B=!1;const be=new mn;let ee=null;const le=new mn(0,0,0,0);return{setMask:function(Re){ee!==Re&&!B&&(e.colorMask(Re,Re,Re,Re),ee=Re)},setLocked:function(Re){B=Re},setClear:function(Re,xe,ze,ft,zt){zt===!0&&(Re*=ft,xe*=ft,ze*=ft),be.set(Re,xe,ze,ft),le.equals(be)===!1&&(e.clearColor(Re,xe,ze,ft),le.copy(be))},reset:function(){B=!1,ee=null,le.set(-1,0,0,0)}}}function a(){let B=!1,be=!1,ee=null,le=null,Re=null;return{setReversed:function(xe){if(be!==xe){const ze=n.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),be=xe;const ft=Re;Re=null,this.setClear(ft)}},getReversed:function(){return be},setTest:function(xe){xe?Me(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!B&&(e.depthMask(xe),ee=xe)},setFunc:function(xe){if(be&&(xe=rg[xe]),le!==xe){switch(xe){case to:e.depthFunc(e.NEVER);break;case eo:e.depthFunc(e.ALWAYS);break;case Ja:e.depthFunc(e.LESS);break;case $r:e.depthFunc(e.LEQUAL);break;case Qa:e.depthFunc(e.EQUAL);break;case Za:e.depthFunc(e.GEQUAL);break;case $a:e.depthFunc(e.GREATER);break;case Ya:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=xe}},setLocked:function(xe){B=xe},setClear:function(xe){Re!==xe&&(be&&(xe=1-xe),e.clearDepth(xe),Re=xe)},reset:function(){B=!1,ee=null,le=null,Re=null,be=!1}}}function c(){let B=!1,be=null,ee=null,le=null,Re=null,xe=null,ze=null,ft=null,zt=null;return{setTest:function(Rt){B||(Rt?Me(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(Rt){be!==Rt&&!B&&(e.stencilMask(Rt),be=Rt)},setFunc:function(Rt,un,vn){(ee!==Rt||le!==un||Re!==vn)&&(e.stencilFunc(Rt,un,vn),ee=Rt,le=un,Re=vn)},setOp:function(Rt,un,vn){(xe!==Rt||ze!==un||ft!==vn)&&(e.stencilOp(Rt,un,vn),xe=Rt,ze=un,ft=vn)},setLocked:function(Rt){B=Rt},setClear:function(Rt){zt!==Rt&&(e.clearStencil(Rt),zt=Rt)},reset:function(){B=!1,be=null,ee=null,le=null,Re=null,xe=null,ze=null,ft=null,zt=null}}}const l=new t,f=new a,d=new c,g=new WeakMap,E=new WeakMap;let A={},x={},y=new WeakMap,L=[],N=null,I=!1,S=null,m=null,k=null,F=null,P=null,ne=null,W=null,o=new yt(0,0,0),ie=0,b=!1,M=null,z=null,de=null,Q=null,fe=null;const _e=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,ge=0;const oe=e.getParameter(e.VERSION);oe.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ue=ge>=1):oe.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ue=ge>=2);let Ue=null,Ke={};const it=e.getParameter(e.SCISSOR_BOX),xt=e.getParameter(e.VIEWPORT),Nt=new mn().fromArray(it),ce=new mn().fromArray(xt);function Ee(B,be,ee,le){const Re=new Uint8Array(4),xe=e.createTexture();e.bindTexture(B,xe),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ze=0;ze<ee;ze++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(be,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(be+ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return xe}const Ne={};Ne[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),l.setClear(0,0,0,1),f.setClear(1),d.setClear(0),Me(e.DEPTH_TEST),f.setFunc($r),ut(!1),st(ys),Me(e.CULL_FACE),U(Ri);function Me(B){A[B]!==!0&&(e.enable(B),A[B]=!0)}function qe(B){A[B]!==!1&&(e.disable(B),A[B]=!1)}function Et(B,be){return x[B]!==be?(e.bindFramebuffer(B,be),x[B]=be,B===e.DRAW_FRAMEBUFFER&&(x[e.FRAMEBUFFER]=be),B===e.FRAMEBUFFER&&(x[e.DRAW_FRAMEBUFFER]=be),!0):!1}function He(B,be){let ee=L,le=!1;if(B){ee=y.get(be),ee===void 0&&(ee=[],y.set(be,ee));const Re=B.textures;if(ee.length!==Re.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let xe=0,ze=Re.length;xe<ze;xe++)ee[xe]=e.COLOR_ATTACHMENT0+xe;ee.length=Re.length,le=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,le=!0);le&&e.drawBuffers(ee)}function Bt(B){return N!==B?(e.useProgram(B),N=B,!0):!1}const Ct={[hr]:e.FUNC_ADD,[Yl]:e.FUNC_SUBTRACT,[Kl]:e.FUNC_REVERSE_SUBTRACT};Ct[ef]=e.MIN,Ct[tf]=e.MAX;const ot={[uu]:e.ZERO,[lu]:e.ONE,[cu]:e.SRC_COLOR,[su]:e.SRC_ALPHA,[ou]:e.SRC_ALPHA_SATURATE,[au]:e.DST_COLOR,[ru]:e.DST_ALPHA,[iu]:e.ONE_MINUS_SRC_COLOR,[nu]:e.ONE_MINUS_SRC_ALPHA,[tu]:e.ONE_MINUS_DST_COLOR,[eu]:e.ONE_MINUS_DST_ALPHA,[Jl]:e.CONSTANT_COLOR,[Ql]:e.ONE_MINUS_CONSTANT_COLOR,[Zl]:e.CONSTANT_ALPHA,[$l]:e.ONE_MINUS_CONSTANT_ALPHA};function U(B,be,ee,le,Re,xe,ze,ft,zt,Rt){if(B===Ri){I===!0&&(qe(e.BLEND),I=!1);return}if(I===!1&&(Me(e.BLEND),I=!0),B!==Pu){if(B!==S||Rt!==b){if((m!==hr||P!==hr)&&(e.blendEquation(e.FUNC_ADD),m=hr,P=hr),Rt)switch(B){case zr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ls:e.blendFunc(e.ONE,e.ONE);break;case ws:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cs:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case zr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ls:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case ws:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cs:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}k=null,F=null,ne=null,W=null,o.set(0,0,0),ie=0,S=B,b=Rt}return}Re=Re||be,xe=xe||ee,ze=ze||le,(be!==m||Re!==P)&&(e.blendEquationSeparate(Ct[be],Ct[Re]),m=be,P=Re),(ee!==k||le!==F||xe!==ne||ze!==W)&&(e.blendFuncSeparate(ot[ee],ot[le],ot[xe],ot[ze]),k=ee,F=le,ne=xe,W=ze),(ft.equals(o)===!1||zt!==ie)&&(e.blendColor(ft.r,ft.g,ft.b,zt),o.copy(ft),ie=zt),S=B,b=!1}function ln(B,be){B.side===Rn?qe(e.CULL_FACE):Me(e.CULL_FACE);let ee=B.side===Mn;be&&(ee=!ee),ut(ee),B.blending===zr&&B.transparent===!1?U(Ri):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),f.setFunc(B.depthFunc),f.setTest(B.depthTest),f.setMask(B.depthWrite),l.setMask(B.colorWrite);const le=B.stencilWrite;d.setTest(le),le&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Dt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ut(B){M!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),M=B)}function st(B){B!==wu?(Me(e.CULL_FACE),B!==z&&(B===ys?e.cullFace(e.BACK):B===Lu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),z=B}function Ie(B){B!==de&&(ue&&e.lineWidth(B),de=B)}function Dt(B,be,ee){B?(Me(e.POLYGON_OFFSET_FILL),(Q!==be||fe!==ee)&&(e.polygonOffset(be,ee),Q=be,fe=ee)):qe(e.POLYGON_OFFSET_FILL)}function Ge(B){B?Me(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function C(B){B===void 0&&(B=e.TEXTURE0+_e-1),Ue!==B&&(e.activeTexture(B),Ue=B)}function v(B,be,ee){ee===void 0&&(Ue===null?ee=e.TEXTURE0+_e-1:ee=Ue);let le=Ke[ee];le===void 0&&(le={type:void 0,texture:void 0},Ke[ee]=le),(le.type!==B||le.texture!==be)&&(Ue!==ee&&(e.activeTexture(ee),Ue=ee),e.bindTexture(B,be||Ne[B]),le.type=B,le.texture=be)}function q(){const B=Ke[Ue];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function se(){try{e.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{e.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{e.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{e.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{e.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{e.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{e.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(B){Nt.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),Nt.copy(B))}function we(B){ce.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),ce.copy(B))}function gt(B,be){let ee=E.get(be);ee===void 0&&(ee=new WeakMap,E.set(be,ee));let le=ee.get(B);le===void 0&&(le=e.getUniformBlockIndex(be,B.name),ee.set(B,le))}function et(B,be){const le=E.get(be).get(B);g.get(be)!==le&&(e.uniformBlockBinding(be,le,B.__bindingPointIndex),g.set(be,le))}function wt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),A={},Ue=null,Ke={},x={},y=new WeakMap,L=[],N=null,I=!1,S=null,m=null,k=null,F=null,P=null,ne=null,W=null,o=new yt(0,0,0),ie=0,b=!1,M=null,z=null,de=null,Q=null,fe=null,Nt.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),l.reset(),f.reset(),d.reset()}return{buffers:{color:l,depth:f,stencil:d},enable:Me,disable:qe,bindFramebuffer:Et,drawBuffers:He,useProgram:Bt,setBlending:U,setMaterial:ln,setFlipSided:ut,setCullFace:st,setLineWidth:Ie,setPolygonOffset:Dt,setScissorTest:Ge,activeTexture:C,bindTexture:v,unbindTexture:q,compressedTexImage2D:se,compressedTexImage3D:j,texImage2D:Le,texImage3D:Be,updateUBOMapping:gt,uniformBlockBinding:et,texStorage2D:Ye,texStorage3D:he,texSubImage2D:te,texSubImage3D:Fe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:We,viewport:we,reset:wt}}function og(e,n,t,a,c,l,f){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new It,A=new WeakMap;let x;const y=new WeakMap;let L=!1;try{L=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(C,v){return L?new OffscreenCanvas(C,v):$u("canvas")}function I(C,v,q){let se=1;const j=Ge(C);if((j.width>q||j.height>q)&&(se=q/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(se*j.width),Fe=Math.floor(se*j.height);x===void 0&&(x=N(te,Fe));const Ae=v?N(te,Fe):x;return Ae.width=te,Ae.height=Fe,Ae.getContext("2d").drawImage(C,0,0,te,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+te+"x"+Fe+")."),Ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function S(C){return C.generateMipmaps}function m(C){e.generateMipmap(C)}function k(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function F(C,v,q,se,j=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=v;if(v===e.RED&&(q===e.FLOAT&&(te=e.R32F),q===e.HALF_FLOAT&&(te=e.R16F),q===e.UNSIGNED_BYTE&&(te=e.R8)),v===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.R8UI),q===e.UNSIGNED_SHORT&&(te=e.R16UI),q===e.UNSIGNED_INT&&(te=e.R32UI),q===e.BYTE&&(te=e.R8I),q===e.SHORT&&(te=e.R16I),q===e.INT&&(te=e.R32I)),v===e.RG&&(q===e.FLOAT&&(te=e.RG32F),q===e.HALF_FLOAT&&(te=e.RG16F),q===e.UNSIGNED_BYTE&&(te=e.RG8)),v===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RG8UI),q===e.UNSIGNED_SHORT&&(te=e.RG16UI),q===e.UNSIGNED_INT&&(te=e.RG32UI),q===e.BYTE&&(te=e.RG8I),q===e.SHORT&&(te=e.RG16I),q===e.INT&&(te=e.RG32I)),v===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RGB8UI),q===e.UNSIGNED_SHORT&&(te=e.RGB16UI),q===e.UNSIGNED_INT&&(te=e.RGB32UI),q===e.BYTE&&(te=e.RGB8I),q===e.SHORT&&(te=e.RGB16I),q===e.INT&&(te=e.RGB32I)),v===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(te=e.RGBA16UI),q===e.UNSIGNED_INT&&(te=e.RGBA32UI),q===e.BYTE&&(te=e.RGBA8I),q===e.SHORT&&(te=e.RGBA16I),q===e.INT&&(te=e.RGBA32I)),v===e.RGB&&q===e.UNSIGNED_INT_5_9_9_9_REV&&(te=e.RGB9_E5),v===e.RGBA){const Fe=j?Oc:Vt.getTransfer(se);q===e.FLOAT&&(te=e.RGBA32F),q===e.HALF_FLOAT&&(te=e.RGBA16F),q===e.UNSIGNED_BYTE&&(te=Fe===Ft?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT_4_4_4_4&&(te=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(te=e.RGB5_A1)}return(te===e.R16F||te===e.R32F||te===e.RG16F||te===e.RG32F||te===e.RGBA16F||te===e.RGBA32F)&&n.get("EXT_color_buffer_float"),te}function P(C,v){let q;return C?v===null||v===Mr||v===xr?q=e.DEPTH24_STENCIL8:v===Ti?q=e.DEPTH32F_STENCIL8:v===Qr&&(q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Mr||v===xr?q=e.DEPTH_COMPONENT24:v===Ti?q=e.DEPTH_COMPONENT32F:v===Qr&&(q=e.DEPTH_COMPONENT16),q}function ne(C,v){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ai&&C.minFilter!==Kn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function W(C){const v=C.target;v.removeEventListener("dispose",W),ie(v),v.isVideoTexture&&A.delete(v)}function o(C){const v=C.target;v.removeEventListener("dispose",o),M(v)}function ie(C){const v=a.get(C);if(v.__webglInit===void 0)return;const q=C.source,se=y.get(q);if(se){const j=se[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(C),Object.keys(se).length===0&&y.delete(q)}a.remove(C)}function b(C){const v=a.get(C);e.deleteTexture(v.__webglTexture);const q=C.source,se=y.get(q);delete se[v.__cacheKey],f.memory.textures--}function M(C){const v=a.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),a.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let j=0;j<v.__webglFramebuffer[se].length;j++)e.deleteFramebuffer(v.__webglFramebuffer[se][j]);else e.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)e.deleteFramebuffer(v.__webglFramebuffer[se]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const q=C.textures;for(let se=0,j=q.length;se<j;se++){const te=a.get(q[se]);te.__webglTexture&&(e.deleteTexture(te.__webglTexture),f.memory.textures--),a.remove(q[se])}a.remove(C)}let z=0;function de(){z=0}function Q(){const C=z;return C>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+c.maxTextures),z+=1,C}function fe(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function _e(C,v){const q=a.get(C);if(C.isVideoTexture&&Ie(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){const se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(q,C,v);return}}t.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+v)}function ue(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){ce(q,C,v);return}t.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+v)}function ge(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){ce(q,C,v);return}t.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+v)}function oe(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){Ee(q,C,v);return}t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+v)}const Ue={[Zr]:e.REPEAT,[xc]:e.CLAMP_TO_EDGE,[Tc]:e.MIRRORED_REPEAT},Ke={[Ai]:e.NEAREST,[Mc]:e.NEAREST_MIPMAP_NEAREST,[gr]:e.NEAREST_MIPMAP_LINEAR,[Kn]:e.LINEAR,[Vr]:e.LINEAR_MIPMAP_NEAREST,[Si]:e.LINEAR_MIPMAP_LINEAR},it={[_u]:e.NEVER,[gu]:e.ALWAYS,[mu]:e.LESS,[Ac]:e.LEQUAL,[hu]:e.EQUAL,[pu]:e.GEQUAL,[du]:e.GREATER,[fu]:e.NOTEQUAL};function xt(C,v){if(v.type===Ti&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===Kn||v.magFilter===Vr||v.magFilter===gr||v.magFilter===Si||v.minFilter===Kn||v.minFilter===Vr||v.minFilter===gr||v.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,Ue[v.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ue[v.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ue[v.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ke[v.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ke[v.minFilter]),v.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ai||v.minFilter!==gr&&v.minFilter!==Si||v.type===Ti&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||a.get(v).__currentAnisotropy){const q=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,c.getMaxAnisotropy())),a.get(v).__currentAnisotropy=v.anisotropy}}}function Nt(C,v){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",W));const se=v.source;let j=y.get(se);j===void 0&&(j={},y.set(se,j));const te=fe(v);if(te!==C.__cacheKey){j[te]===void 0&&(j[te]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,q=!0),j[te].usedTimes++;const Fe=j[C.__cacheKey];Fe!==void 0&&(j[C.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(v)),C.__cacheKey=te,C.__webglTexture=j[te].texture}return q}function ce(C,v,q){let se=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=e.TEXTURE_3D);const j=Nt(C,v),te=v.source;t.bindTexture(se,C.__webglTexture,e.TEXTURE0+q);const Fe=a.get(te);if(te.version!==Fe.__version||j===!0){t.activeTexture(e.TEXTURE0+q);const Ae=Vt.getPrimaries(Vt.workingColorSpace),je=v.colorSpace===zi?null:Vt.getPrimaries(v.colorSpace),Ye=v.colorSpace===zi||Ae===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let he=I(v.image,!1,c.maxTextureSize);he=Dt(v,he);const Le=l.convert(v.format,v.colorSpace),Be=l.convert(v.type);let We=F(v.internalFormat,Le,Be,v.colorSpace,v.isVideoTexture);xt(se,v);let we;const gt=v.mipmaps,et=v.isVideoTexture!==!0,wt=Fe.__version===void 0||j===!0,B=te.dataReady,be=ne(v,he);if(v.isDepthTexture)We=P(v.format===Yr,v.type),wt&&(et?t.texStorage2D(e.TEXTURE_2D,1,We,he.width,he.height):t.texImage2D(e.TEXTURE_2D,0,We,he.width,he.height,0,Le,Be,null));else if(v.isDataTexture)if(gt.length>0){et&&wt&&t.texStorage2D(e.TEXTURE_2D,be,We,gt[0].width,gt[0].height);for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],et?B&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,Be,we.data):t.texImage2D(e.TEXTURE_2D,ee,We,we.width,we.height,0,Le,Be,we.data);v.generateMipmaps=!1}else et?(wt&&t.texStorage2D(e.TEXTURE_2D,be,We,he.width,he.height),B&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,he.width,he.height,Le,Be,he.data)):t.texImage2D(e.TEXTURE_2D,0,We,he.width,he.height,0,Le,Be,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&wt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,be,We,gt[0].width,gt[0].height,he.depth);for(let ee=0,le=gt.length;ee<le;ee++)if(we=gt[ee],v.format!==jn)if(Le!==null)if(et){if(B)if(v.layerUpdates.size>0){const Re=Ds(we.width,we.height,v.format,v.type);for(const xe of v.layerUpdates){const ze=we.data.subarray(xe*Re/we.data.BYTES_PER_ELEMENT,(xe+1)*Re/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,xe,we.width,we.height,1,Le,ze)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,he.depth,Le,we.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,We,we.width,we.height,he.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?B&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,he.depth,Le,Be,we.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ee,We,we.width,we.height,he.depth,0,Le,Be,we.data)}else{et&&wt&&t.texStorage2D(e.TEXTURE_2D,be,We,gt[0].width,gt[0].height);for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],v.format!==jn?Le!==null?et?B&&t.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,we.data):t.compressedTexImage2D(e.TEXTURE_2D,ee,We,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?B&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,Be,we.data):t.texImage2D(e.TEXTURE_2D,ee,We,we.width,we.height,0,Le,Be,we.data)}else if(v.isDataArrayTexture)if(et){if(wt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,be,We,he.width,he.height,he.depth),B)if(v.layerUpdates.size>0){const ee=Ds(he.width,he.height,v.format,v.type);for(const le of v.layerUpdates){const Re=he.data.subarray(le*ee/he.data.BYTES_PER_ELEMENT,(le+1)*ee/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,le,he.width,he.height,1,Le,Be,Re)}v.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,Be,he.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,We,he.width,he.height,he.depth,0,Le,Be,he.data);else if(v.isData3DTexture)et?(wt&&t.texStorage3D(e.TEXTURE_3D,be,We,he.width,he.height,he.depth),B&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,Be,he.data)):t.texImage3D(e.TEXTURE_3D,0,We,he.width,he.height,he.depth,0,Le,Be,he.data);else if(v.isFramebufferTexture){if(wt)if(et)t.texStorage2D(e.TEXTURE_2D,be,We,he.width,he.height);else{let ee=he.width,le=he.height;for(let Re=0;Re<be;Re++)t.texImage2D(e.TEXTURE_2D,Re,We,ee,le,0,Le,Be,null),ee>>=1,le>>=1}}else if(gt.length>0){if(et&&wt){const ee=Ge(gt[0]);t.texStorage2D(e.TEXTURE_2D,be,We,ee.width,ee.height)}for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],et?B&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,Le,Be,we):t.texImage2D(e.TEXTURE_2D,ee,We,Le,Be,we);v.generateMipmaps=!1}else if(et){if(wt){const ee=Ge(he);t.texStorage2D(e.TEXTURE_2D,be,We,ee.width,ee.height)}B&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Le,Be,he)}else t.texImage2D(e.TEXTURE_2D,0,We,Le,Be,he);S(v)&&m(se),Fe.__version=te.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ee(C,v,q){if(v.image.length!==6)return;const se=Nt(C,v),j=v.source;t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+q);const te=a.get(j);if(j.version!==te.__version||se===!0){t.activeTexture(e.TEXTURE0+q);const Fe=Vt.getPrimaries(Vt.workingColorSpace),Ae=v.colorSpace===zi?null:Vt.getPrimaries(v.colorSpace),je=v.colorSpace===zi||Fe===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,he=v.image[0]&&v.image[0].isDataTexture,Le=[];for(let le=0;le<6;le++)!Ye&&!he?Le[le]=I(v.image[le],!0,c.maxCubemapSize):Le[le]=he?v.image[le].image:v.image[le],Le[le]=Dt(v,Le[le]);const Be=Le[0],We=l.convert(v.format,v.colorSpace),we=l.convert(v.type),gt=F(v.internalFormat,We,we,v.colorSpace),et=v.isVideoTexture!==!0,wt=te.__version===void 0||se===!0,B=j.dataReady;let be=ne(v,Be);xt(e.TEXTURE_CUBE_MAP,v);let ee;if(Ye){et&&wt&&t.texStorage2D(e.TEXTURE_CUBE_MAP,be,gt,Be.width,Be.height);for(let le=0;le<6;le++){ee=Le[le].mipmaps;for(let Re=0;Re<ee.length;Re++){const xe=ee[Re];v.format!==jn?We!==null?et?B&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,xe.width,xe.height,We,xe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,gt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,xe.width,xe.height,We,we,xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,gt,xe.width,xe.height,0,We,we,xe.data)}}}else{if(ee=v.mipmaps,et&&wt){ee.length>0&&be++;const le=Ge(Le[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,be,gt,le.width,le.height)}for(let le=0;le<6;le++)if(he){et?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Le[le].width,Le[le].height,We,we,Le[le].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,Le[le].width,Le[le].height,0,We,we,Le[le].data);for(let Re=0;Re<ee.length;Re++){const ze=ee[Re].image[le].image;et?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,ze.width,ze.height,We,we,ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,gt,ze.width,ze.height,0,We,we,ze.data)}}else{et?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,We,we,Le[le]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,We,we,Le[le]);for(let Re=0;Re<ee.length;Re++){const xe=ee[Re];et?B&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,We,we,xe.image[le]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,gt,We,we,xe.image[le])}}}S(v)&&m(e.TEXTURE_CUBE_MAP),te.__version=j.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ne(C,v,q,se,j,te){const Fe=l.convert(q.format,q.colorSpace),Ae=l.convert(q.type),je=F(q.internalFormat,Fe,Ae,q.colorSpace),Ye=a.get(v),he=a.get(q);if(he.__renderTarget=v,!Ye.__hasExternalTextures){const Le=Math.max(1,v.width>>te),Be=Math.max(1,v.height>>te);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,te,je,Le,Be,v.depth,0,Fe,Ae,null):t.texImage2D(j,te,je,Le,Be,0,Fe,Ae,null)}t.bindFramebuffer(e.FRAMEBUFFER,C),st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,j,he.__webglTexture,0,ut(v)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,se,j,he.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(C,v,q){if(e.bindRenderbuffer(e.RENDERBUFFER,C),v.depthBuffer){const se=v.depthTexture,j=se&&se.isDepthTexture?se.type:null,te=P(v.stencilBuffer,j),Fe=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=ut(v);st(v)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae,te,v.width,v.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,te,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,te,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Fe,e.RENDERBUFFER,C)}else{const se=v.textures;for(let j=0;j<se.length;j++){const te=se[j],Fe=l.convert(te.format,te.colorSpace),Ae=l.convert(te.type),je=F(te.internalFormat,Fe,Ae,te.colorSpace),Ye=ut(v);q&&st(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ye,je,v.width,v.height):st(v)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ye,je,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,je,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qe(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=a.get(v.depthTexture);se.__renderTarget=v,(!se.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),_e(v.depthTexture,0);const j=se.__webglTexture,te=ut(v);if(v.depthTexture.format===Ro)st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(v.depthTexture.format===Yr)st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Et(C){const v=a.get(C),q=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=se}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const se=C.texture.mipmaps;se&&se.length>0?qe(v.__webglFramebuffer[0],C):qe(v.__webglFramebuffer,C)}else if(q){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=e.createRenderbuffer(),Me(v.__webglDepthbuffer[se],C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,te)}}else{const se=C.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Me(v.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,te)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function He(C,v,q){const se=a.get(C);v!==void 0&&Ne(se.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&Et(C)}function Bt(C){const v=C.texture,q=a.get(C),se=a.get(v);C.addEventListener("dispose",o);const j=C.textures,te=C.isWebGLCubeRenderTarget===!0,Fe=j.length>1;if(Fe||(se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture()),se.__version=v.version,f.memory.textures++),te){q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer[Ae]=[];for(let je=0;je<v.mipmaps.length;je++)q.__webglFramebuffer[Ae][je]=e.createFramebuffer()}else q.__webglFramebuffer[Ae]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)q.__webglFramebuffer[Ae]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Fe)for(let Ae=0,je=j.length;Ae<je;Ae++){const Ye=a.get(j[Ae]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=e.createTexture(),f.memory.textures++)}if(C.samples>0&&st(C)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<j.length;Ae++){const je=j[Ae];q.__webglColorRenderbuffer[Ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[Ae]);const Ye=l.convert(je.format,je.colorSpace),he=l.convert(je.type),Le=F(je.internalFormat,Ye,he,je.colorSpace,C.isXRRenderTarget===!0),Be=ut(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Be,Le,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.RENDERBUFFER,q.__webglColorRenderbuffer[Ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),xt(e.TEXTURE_CUBE_MAP,v);for(let Ae=0;Ae<6;Ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let je=0;je<v.mipmaps.length;je++)Ne(q.__webglFramebuffer[Ae][je],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je);else Ne(q.__webglFramebuffer[Ae],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);S(v)&&m(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Ae=0,je=j.length;Ae<je;Ae++){const Ye=j[Ae],he=a.get(Ye);t.bindTexture(e.TEXTURE_2D,he.__webglTexture),xt(e.TEXTURE_2D,Ye),Ne(q.__webglFramebuffer,C,Ye,e.COLOR_ATTACHMENT0+Ae,e.TEXTURE_2D,0),S(Ye)&&m(e.TEXTURE_2D)}t.unbindTexture()}else{let Ae=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Ae,se.__webglTexture),xt(Ae,v),v.mipmaps&&v.mipmaps.length>0)for(let je=0;je<v.mipmaps.length;je++)Ne(q.__webglFramebuffer[je],C,v,e.COLOR_ATTACHMENT0,Ae,je);else Ne(q.__webglFramebuffer,C,v,e.COLOR_ATTACHMENT0,Ae,0);S(v)&&m(Ae),t.unbindTexture()}C.depthBuffer&&Et(C)}function Ct(C){const v=C.textures;for(let q=0,se=v.length;q<se;q++){const j=v[q];if(S(j)){const te=k(C),Fe=a.get(j).__webglTexture;t.bindTexture(te,Fe),m(te),t.unbindTexture()}}}const ot=[],U=[];function ln(C){if(C.samples>0){if(st(C)===!1){const v=C.textures,q=C.width,se=C.height;let j=e.COLOR_BUFFER_BIT;const te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Fe=a.get(C),Ae=v.length>1;if(Ae)for(let Ye=0;Ye<v.length;Ye++)t.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const je=C.texture.mipmaps;je&&je.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ye=0;Ye<v.length;Ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),Ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ye]);const he=a.get(v[Ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}e.blitFramebuffer(0,0,q,se,0,0,q,se,j,e.NEAREST),g===!0&&(ot.length=0,U.length=0,ot.push(e.COLOR_ATTACHMENT0+Ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ot.push(te),U.push(te),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,U)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ae)for(let Ye=0;Ye<v.length;Ye++){t.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ye]);const he=a.get(v[Ye]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.TEXTURE_2D,he,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&g){const v=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ut(C){return Math.min(c.maxSamples,C.samples)}function st(C){const v=a.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(C){const v=f.render.frame;A.get(C)!==v&&(A.set(C,v),C.update())}function Dt(C,v){const q=C.colorSpace,se=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==_n&&q!==zi&&(Vt.getTransfer(q)===Ft?(se!==jn||j!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),v}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(E.width=C.naturalWidth||C.width,E.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(E.width=C.displayWidth,E.height=C.displayHeight):(E.width=C.width,E.height=C.height),E}this.allocateTextureUnit=Q,this.resetTextureUnits=de,this.setTexture2D=_e,this.setTexture2DArray=ue,this.setTexture3D=ge,this.setTextureCube=oe,this.rebindTextures=He,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=st}function sg(e,n){function t(a,c=zi){let l;const f=Vt.getTransfer(c);if(a===Li)return e.UNSIGNED_BYTE;if(a===yc)return e.UNSIGNED_SHORT_4_4_4_4;if(a===Cc)return e.UNSIGNED_SHORT_5_5_5_1;if(a===Tu)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===xu)return e.BYTE;if(a===Mu)return e.SHORT;if(a===Qr)return e.UNSIGNED_SHORT;if(a===wc)return e.INT;if(a===Mr)return e.UNSIGNED_INT;if(a===Ti)return e.FLOAT;if(a===oa)return e.HALF_FLOAT;if(a===Au)return e.ALPHA;if(a===bu)return e.RGB;if(a===jn)return e.RGBA;if(a===Ro)return e.DEPTH_COMPONENT;if(a===Yr)return e.DEPTH_STENCIL;if(a===Ru)return e.RED;if(a===Lc)return e.RED_INTEGER;if(a===yu)return e.RG;if(a===Pc)return e.RG_INTEGER;if(a===Dc)return e.RGBA_INTEGER;if(a===ya||a===Ca||a===wa||a===La)if(f===Ft)if(l=n.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(a===ya)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Ca)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===wa)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===La)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=n.get("WEBGL_compressed_texture_s3tc"),l!==null){if(a===ya)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Ca)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===wa)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===La)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===ts||a===ns||a===is||a===rs)if(l=n.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(a===ts)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===ns)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===is)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===rs)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===as||a===os||a===ss)if(l=n.get("WEBGL_compressed_texture_etc"),l!==null){if(a===as||a===os)return f===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(a===ss)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===cs||a===ls||a===us||a===fs||a===ds||a===ps||a===hs||a===ms||a===gs||a===_s||a===vs||a===Es||a===Ss||a===Ts)if(l=n.get("WEBGL_compressed_texture_astc"),l!==null){if(a===cs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ls)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===us)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===fs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===ds)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===ps)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===hs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===ms)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===gs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===_s)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===vs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Es)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Ss)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Ts)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Pa||a===xs||a===Ms)if(l=n.get("EXT_texture_compression_bptc"),l!==null){if(a===Pa)return f===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===xs)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Ms)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Cu||a===As||a===bs||a===Rs)if(l=n.get("EXT_texture_compression_rgtc"),l!==null){if(a===Pa)return l.COMPRESSED_RED_RGTC1_EXT;if(a===As)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===bs)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Rs)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===xr?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,a){if(this.texture===null){const c=new Jr,l=n.properties.get(c);l.__webglTexture=t.texture,(t.depthNear!==a.depthNear||t.depthFar!==a.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=c}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,a=new Pi({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yn(new Co(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends Xl{constructor(n,t){super();const a=this;let c=null,l=1,f=null,d="local-floor",g=1,E=null,A=null,x=null,y=null,L=null,N=null;const I=new ug,S=t.getContextAttributes();let m=null,k=null;const F=[],P=[],ne=new It;let W=null;const o=new ji;o.viewport=new mn;const ie=new ji;ie.viewport=new mn;const b=[o,ie],M=new ql;let z=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new Ra,F[ce]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new Ra,F[ce]=Ee),Ee.getGripSpace()},this.getHand=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new Ra,F[ce]=Ee),Ee.getHandSpace()};function Q(ce){const Ee=P.indexOf(ce.inputSource);if(Ee===-1)return;const Ne=F[Ee];Ne!==void 0&&(Ne.update(ce.inputSource,ce.frame,E||f),Ne.dispatchEvent({type:ce.type,data:ce.inputSource}))}function fe(){c.removeEventListener("select",Q),c.removeEventListener("selectstart",Q),c.removeEventListener("selectend",Q),c.removeEventListener("squeeze",Q),c.removeEventListener("squeezestart",Q),c.removeEventListener("squeezeend",Q),c.removeEventListener("end",fe),c.removeEventListener("inputsourceschange",_e);for(let ce=0;ce<F.length;ce++){const Ee=P[ce];Ee!==null&&(P[ce]=null,F[ce].disconnect(Ee))}z=null,de=null,I.reset(),n.setRenderTarget(m),L=null,y=null,x=null,c=null,k=null,Nt.stop(),a.isPresenting=!1,n.setPixelRatio(W),n.setSize(ne.width,ne.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){l=ce,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){d=ce,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||f},this.setReferenceSpace=function(ce){E=ce},this.getBaseLayer=function(){return y!==null?y:L},this.getBinding=function(){return x},this.getFrame=function(){return N},this.getSession=function(){return c},this.setSession=async function(ce){if(c=ce,c!==null){if(m=n.getRenderTarget(),c.addEventListener("select",Q),c.addEventListener("selectstart",Q),c.addEventListener("selectend",Q),c.addEventListener("squeeze",Q),c.addEventListener("squeezestart",Q),c.addEventListener("squeezeend",Q),c.addEventListener("end",fe),c.addEventListener("inputsourceschange",_e),S.xrCompatible!==!0&&await t.makeXRCompatible(),W=n.getPixelRatio(),n.getSize(ne),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Me=null,qe=null;S.depth&&(qe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?Yr:Ro,Me=S.stencil?xr:Mr);const Et={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:l};x=new XRWebGLBinding(c,t),y=x.createProjectionLayer(Et),c.updateRenderState({layers:[y]}),n.setPixelRatio(1),n.setSize(y.textureWidth,y.textureHeight,!1),k=new $i(y.textureWidth,y.textureHeight,{format:jn,type:Li,depthTexture:new Sc(y.textureWidth,y.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};L=new XRWebGLLayer(c,t,Ne),c.updateRenderState({baseLayer:L}),n.setPixelRatio(1),n.setSize(L.framebufferWidth,L.framebufferHeight,!1),k=new $i(L.framebufferWidth,L.framebufferHeight,{format:jn,type:Li,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(g),E=null,f=await c.requestReferenceSpace(d),Nt.setContext(c),Nt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function _e(ce){for(let Ee=0;Ee<ce.removed.length;Ee++){const Ne=ce.removed[Ee],Me=P.indexOf(Ne);Me>=0&&(P[Me]=null,F[Me].disconnect(Ne))}for(let Ee=0;Ee<ce.added.length;Ee++){const Ne=ce.added[Ee];let Me=P.indexOf(Ne);if(Me===-1){for(let Et=0;Et<F.length;Et++)if(Et>=P.length){P.push(Ne),Me=Et;break}else if(P[Et]===null){P[Et]=Ne,Me=Et;break}if(Me===-1)break}const qe=F[Me];qe&&qe.connect(Ne)}}const ue=new nt,ge=new nt;function oe(ce,Ee,Ne){ue.setFromMatrixPosition(Ee.matrixWorld),ge.setFromMatrixPosition(Ne.matrixWorld);const Me=ue.distanceTo(ge),qe=Ee.projectionMatrix.elements,Et=Ne.projectionMatrix.elements,He=qe[14]/(qe[10]-1),Bt=qe[14]/(qe[10]+1),Ct=(qe[9]+1)/qe[5],ot=(qe[9]-1)/qe[5],U=(qe[8]-1)/qe[0],ln=(Et[8]+1)/Et[0],ut=He*U,st=He*ln,Ie=Me/(-U+ln),Dt=Ie*-U;if(Ee.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Dt),ce.translateZ(Ie),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),qe[10]===-1)ce.projectionMatrix.copy(Ee.projectionMatrix),ce.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const Ge=He+Ie,C=Bt+Ie,v=ut-Dt,q=st+(Me-Dt),se=Ct*Bt/C*Ge,j=ot*Bt/C*Ge;ce.projectionMatrix.makePerspective(v,q,se,j,Ge,C),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Ue(ce,Ee){Ee===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Ee.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(c===null)return;let Ee=ce.near,Ne=ce.far;I.texture!==null&&(I.depthNear>0&&(Ee=I.depthNear),I.depthFar>0&&(Ne=I.depthFar)),M.near=ie.near=o.near=Ee,M.far=ie.far=o.far=Ne,(z!==M.near||de!==M.far)&&(c.updateRenderState({depthNear:M.near,depthFar:M.far}),z=M.near,de=M.far),o.layers.mask=ce.layers.mask|2,ie.layers.mask=ce.layers.mask|4,M.layers.mask=o.layers.mask|ie.layers.mask;const Me=ce.parent,qe=M.cameras;Ue(M,Me);for(let Et=0;Et<qe.length;Et++)Ue(qe[Et],Me);qe.length===2?oe(M,o,ie):M.projectionMatrix.copy(o.projectionMatrix),Ke(ce,M,Me)};function Ke(ce,Ee,Ne){Ne===null?ce.matrix.copy(Ee.matrixWorld):(ce.matrix.copy(Ne.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Ee.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Ee.projectionMatrix),ce.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=jl*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(y===null&&L===null))return g},this.setFoveation=function(ce){g=ce,y!==null&&(y.fixedFoveation=ce),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=ce)},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(M)};let it=null;function xt(ce,Ee){if(A=Ee.getViewerPose(E||f),N=Ee,A!==null){const Ne=A.views;L!==null&&(n.setRenderTargetFramebuffer(k,L.framebuffer),n.setRenderTarget(k));let Me=!1;Ne.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let He=0;He<Ne.length;He++){const Bt=Ne[He];let Ct=null;if(L!==null)Ct=L.getViewport(Bt);else{const U=x.getViewSubImage(y,Bt);Ct=U.viewport,He===0&&(n.setRenderTargetTextures(k,U.colorTexture,U.depthStencilTexture),n.setRenderTarget(k))}let ot=b[He];ot===void 0&&(ot=new ji,ot.layers.enable(He),ot.viewport=new mn,b[He]=ot),ot.matrix.fromArray(Bt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Bt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),He===0&&(M.matrix.copy(ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(ot)}const qe=c.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&x){const He=x.getDepthInformation(Ne[0]);He&&He.isValid&&He.texture&&I.init(n,He,c.renderState)}}for(let Ne=0;Ne<F.length;Ne++){const Me=P[Ne],qe=F[Ne];Me!==null&&qe!==void 0&&qe.update(Me,Ee,E||f)}it&&it(ce,Ee),Ee.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:Ee}),N=null}const Nt=new Wc;Nt.setAnimationLoop(xt),this.setAnimationLoop=function(ce){it=ce},this.dispose=function(){}}}const gi=new Uc,dg=new Nn;function pg(e,n){function t(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function a(S,m){m.color.getRGB(S.fogColor.value,Nc(e)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function c(S,m,k,F,P){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(S,m):m.isMeshToonMaterial?(l(S,m),x(S,m)):m.isMeshPhongMaterial?(l(S,m),A(S,m)):m.isMeshStandardMaterial?(l(S,m),y(S,m),m.isMeshPhysicalMaterial&&L(S,m,P)):m.isMeshMatcapMaterial?(l(S,m),N(S,m)):m.isMeshDepthMaterial?l(S,m):m.isMeshDistanceMaterial?(l(S,m),I(S,m)):m.isMeshNormalMaterial?l(S,m):m.isLineBasicMaterial?(f(S,m),m.isLineDashedMaterial&&d(S,m)):m.isPointsMaterial?g(S,m,k,F):m.isSpriteMaterial?E(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,t(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,t(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===Mn&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,t(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===Mn&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,t(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,t(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const k=n.get(m),F=k.envMap,P=k.envMapRotation;F&&(S.envMap.value=F,gi.copy(P),gi.x*=-1,gi.y*=-1,gi.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),S.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(gi)),S.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,S.aoMapTransform))}function f(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,t(m.map,S.mapTransform))}function d(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function g(S,m,k,F){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*k,S.scale.value=F*.5,m.map&&(S.map.value=m.map,t(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function E(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,t(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function A(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function x(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function y(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function L(S,m,k){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=k.texture,S.transmissionSamplerSize.value.set(k.width,k.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,S.specularIntensityMapTransform))}function N(S,m){m.matcap&&(S.matcap.value=m.matcap)}function I(S,m){const k=n.get(m).light;S.referencePosition.value.setFromMatrixPosition(k.matrixWorld),S.nearDistance.value=k.shadow.camera.near,S.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:c}}function hg(e,n,t,a){let c={},l={},f=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function g(k,F){const P=F.program;a.uniformBlockBinding(k,P)}function E(k,F){let P=c[k.id];P===void 0&&(N(k),P=A(k),c[k.id]=P,k.addEventListener("dispose",S));const ne=F.program;a.updateUBOMapping(k,ne);const W=n.render.frame;l[k.id]!==W&&(y(k),l[k.id]=W)}function A(k){const F=x();k.__bindingPointIndex=F;const P=e.createBuffer(),ne=k.__size,W=k.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,ne,W),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,F,P),P}function x(){for(let k=0;k<d;k++)if(f.indexOf(k)===-1)return f.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(k){const F=c[k.id],P=k.uniforms,ne=k.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let W=0,o=P.length;W<o;W++){const ie=Array.isArray(P[W])?P[W]:[P[W]];for(let b=0,M=ie.length;b<M;b++){const z=ie[b];if(L(z,W,b,ne)===!0){const de=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value];let fe=0;for(let _e=0;_e<Q.length;_e++){const ue=Q[_e],ge=I(ue);typeof ue=="number"||typeof ue=="boolean"?(z.__data[0]=ue,e.bufferSubData(e.UNIFORM_BUFFER,de+fe,z.__data)):ue.isMatrix3?(z.__data[0]=ue.elements[0],z.__data[1]=ue.elements[1],z.__data[2]=ue.elements[2],z.__data[3]=0,z.__data[4]=ue.elements[3],z.__data[5]=ue.elements[4],z.__data[6]=ue.elements[5],z.__data[7]=0,z.__data[8]=ue.elements[6],z.__data[9]=ue.elements[7],z.__data[10]=ue.elements[8],z.__data[11]=0):(ue.toArray(z.__data,fe),fe+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,de,z.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function L(k,F,P,ne){const W=k.value,o=F+"_"+P;if(ne[o]===void 0)return typeof W=="number"||typeof W=="boolean"?ne[o]=W:ne[o]=W.clone(),!0;{const ie=ne[o];if(typeof W=="number"||typeof W=="boolean"){if(ie!==W)return ne[o]=W,!0}else if(ie.equals(W)===!1)return ie.copy(W),!0}return!1}function N(k){const F=k.uniforms;let P=0;const ne=16;for(let o=0,ie=F.length;o<ie;o++){const b=Array.isArray(F[o])?F[o]:[F[o]];for(let M=0,z=b.length;M<z;M++){const de=b[M],Q=Array.isArray(de.value)?de.value:[de.value];for(let fe=0,_e=Q.length;fe<_e;fe++){const ue=Q[fe],ge=I(ue),oe=P%ne,Ue=oe%ge.boundary,Ke=oe+Ue;P+=Ue,Ke!==0&&ne-Ke<ge.storage&&(P+=ne-Ke),de.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=P,P+=ge.storage}}}const W=P%ne;return W>0&&(P+=ne-W),k.__size=P,k.__cache={},this}function I(k){const F={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(F.boundary=4,F.storage=4):k.isVector2?(F.boundary=8,F.storage=8):k.isVector3||k.isColor?(F.boundary=16,F.storage=12):k.isVector4?(F.boundary=16,F.storage=16):k.isMatrix3?(F.boundary=48,F.storage=48):k.isMatrix4?(F.boundary=64,F.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),F}function S(k){const F=k.target;F.removeEventListener("dispose",S);const P=f.indexOf(F.__bindingPointIndex);f.splice(P,1),e.deleteBuffer(c[F.id]),delete c[F.id],delete l[F.id]}function m(){for(const k in c)e.deleteBuffer(c[k]);f=[],c={},l={}}return{bind:g,update:E,dispose:m}}class mg{constructor(n={}){const{canvas:t=Bl(),context:a=null,depth:c=!0,stencil:l=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:E=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=n;this.isWebGLRenderer=!0;let L;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");L=a.getContextAttributes().alpha}else L=f;const N=new Uint32Array(4),I=new Int32Array(4);let S=null,m=null;const k=[],F=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let ne=!1;this._outputColorSpace=wi;let W=0,o=0,ie=null,b=-1,M=null;const z=new mn,de=new mn;let Q=null;const fe=new yt(0);let _e=0,ue=t.width,ge=t.height,oe=1,Ue=null,Ke=null;const it=new mn(0,0,ue,ge),xt=new mn(0,0,ue,ge);let Nt=!1;const ce=new Ec;let Ee=!1,Ne=!1;const Me=new Nn,qe=new Nn,Et=new nt,He=new mn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function ot(){return ie===null?oe:1}let U=a;function ln(T,G){return t.getContext(T,G)}try{const T={alpha:!0,depth:c,stencil:l,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:E,powerPreference:A,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gl}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const G="webgl2";if(U=ln(G,T),U===null)throw ln(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,st,Ie,Dt,Ge,C,v,q,se,j,te,Fe,Ae,je,Ye,he,Le,Be,We,we,gt,et,wt,B;function be(){ut=new bh(U),ut.init(),et=new sg(U,ut),st=new vh(U,ut,n,et),Ie=new ag(U,ut),st.reverseDepthBuffer&&y&&Ie.buffers.depth.setReversed(!0),Dt=new Ch(U),Ge=new qm,C=new og(U,ut,Ie,Ge,st,et,Dt),v=new Sh(P),q=new Ah(P),se=new Nf(U),wt=new gh(U,se),j=new Rh(U,se,Dt,wt),te=new Lh(U,j,se,Dt),We=new wh(U,st,C),he=new Eh(Ge),Fe=new Xm(P,v,q,ut,st,wt,he),Ae=new pg(P,Ge),je=new Km,Ye=new eg(ut),Be=new mh(P,v,q,Ie,te,L,g),Le=new ig(P,te,st),B=new hg(U,Dt,st,Ie),we=new _h(U,ut,Dt),gt=new yh(U,ut,Dt),Dt.programs=Fe.programs,P.capabilities=st,P.extensions=ut,P.properties=Ge,P.renderLists=je,P.shadowMap=Le,P.state=Ie,P.info=Dt}be();const ee=new fg(P,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ue,ge,!1))},this.getSize=function(T){return T.set(ue,ge)},this.setSize=function(T,G,Y=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,ge=G,t.width=Math.floor(T*oe),t.height=Math.floor(G*oe),Y===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(ue*oe,ge*oe).floor()},this.setDrawingBufferSize=function(T,G,Y){ue=T,ge=G,oe=Y,t.width=Math.floor(T*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,G,Y,$){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,G,Y,$),Ie.viewport(z.copy(it).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,G,Y,$){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,G,Y,$),Ie.scissor(de.copy(xt).multiplyScalar(oe).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){Ie.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,Y=!0){let $=0;if(T){let V=!1;if(ie!==null){const me=ie.texture.format;V=me===Dc||me===Pc||me===Lc}if(V){const me=ie.texture.type,Se=me===Li||me===Mr||me===Qr||me===xr||me===yc||me===Cc,Pe=Be.getClearColor(),De=Be.getClearAlpha(),Qe=Pe.r,$e=Pe.g,Ve=Pe.b;Se?(N[0]=Qe,N[1]=$e,N[2]=Ve,N[3]=De,U.clearBufferuiv(U.COLOR,0,N)):(I[0]=Qe,I[1]=$e,I[2]=Ve,I[3]=De,U.clearBufferiv(U.COLOR,0,I))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),Y&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Be.dispose(),je.dispose(),Ye.dispose(),Ge.dispose(),v.dispose(),q.dispose(),te.dispose(),wt.dispose(),B.dispose(),Fe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Bn),ee.removeEventListener("sessionend",Gn),An.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ne=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),ne=!1;const T=Dt.autoReset,G=Le.enabled,Y=Le.autoUpdate,$=Le.needsUpdate,V=Le.type;be(),Dt.autoReset=T,Le.enabled=G,Le.autoUpdate=Y,Le.needsUpdate=$,Le.type=V}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){const G=T.target;G.removeEventListener("dispose",ze),ft(G)}function ft(T){zt(T),Ge.remove(T)}function zt(T){const G=Ge.get(T).programs;G!==void 0&&(G.forEach(function(Y){Fe.releaseProgram(Y)}),T.isShaderMaterial&&Fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Y,$,V,me){G===null&&(G=Bt);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Pe=fa(T,G,Y,$,V);Ie.setMaterial($,Se);let De=Y.index,Qe=1;if($.wireframe===!0){if(De=j.getWireframeAttribute(Y),De===void 0)return;Qe=2}const $e=Y.drawRange,Ve=Y.attributes.position;let _t=$e.start*Qe,St=($e.start+$e.count)*Qe;me!==null&&(_t=Math.max(_t,me.start*Qe),St=Math.min(St,(me.start+me.count)*Qe)),De!==null?(_t=Math.max(_t,0),St=Math.min(St,De.count)):Ve!=null&&(_t=Math.max(_t,0),St=Math.min(St,Ve.count));const Gt=St-_t;if(Gt<0||Gt===1/0)return;wt.setup(V,$,Pe,Y,De);let dt,ct=we;if(De!==null&&(dt=se.get(De),ct=gt,ct.setIndex(dt)),V.isMesh)$.wireframe===!0?(Ie.setLineWidth($.wireframeLinewidth*ot()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(V.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),Ie.setLineWidth(ke*ot()),V.isLineSegments?ct.setMode(U.LINES):V.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else V.isPoints?ct.setMode(U.POINTS):V.isSprite&&ct.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ke=V._multiDrawStarts,Xt=V._multiDrawCounts,At=V._multiDrawCount,sn=De?se.get(De).bytesPerElement:1,kn=Ge.get($).currentProgram.getUniforms();for(let Qt=0;Qt<At;Qt++)kn.setValue(U,"_gl_DrawID",Qt),ct.render(ke[Qt]/sn,Xt[Qt])}else if(V.isInstancedMesh)ct.renderInstances(_t,Gt,V.count);else if(Y.isInstancedBufferGeometry){const ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xt=Math.min(Y.instanceCount,ke);ct.renderInstances(_t,Gt,Xt)}else ct.render(_t,Gt)};function Rt(T,G,Y){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Fi(T,G,Y),T.side=Zi,T.needsUpdate=!0,Fi(T,G,Y),T.side=Rn):Fi(T,G,Y)}this.compile=function(T,G,Y=null){Y===null&&(Y=T),m=Ye.get(Y),m.init(G),F.push(m),Y.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const $=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const me=V.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const Pe=me[Se];Rt(Pe,Y,V),$.add(Pe)}else Rt(me,Y,V),$.add(me)}),m=F.pop(),$},this.compileAsync=function(T,G,Y=null){const $=this.compile(T,G,Y);return new Promise(V=>{function me(){if($.forEach(function(Se){Ge.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(T);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let un=null;function vn(T){un&&un(T)}function Bn(){An.stop()}function Gn(){An.start()}const An=new Wc;An.setAnimationLoop(vn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){un=T,ee.setAnimationLoop(T),T===null?An.stop():An.start()},ee.addEventListener("sessionstart",Bn),ee.addEventListener("sessionend",Gn),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ne===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(G),G=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,G,ie),m=Ye.get(T,F.length),m.init(G),F.push(m),qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ce.setFromProjectionMatrix(qe),Ne=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ne),S=je.get(T,k.length),S.init(),k.push(S),ee.enabled===!0&&ee.isPresenting===!0){const me=P.xr.getDepthSensingMesh();me!==null&&$n(me,G,-1/0,P.sortObjects)}$n(T,G,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort(Ue,Ke),Ct=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ct&&Be.addToRenderList(S,T),this.info.render.frame++,Ee===!0&&he.beginShadows();const Y=m.state.shadowsArray;Le.render(Y,T,G),Ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=S.opaque,V=S.transmissive;if(m.setupLights(),G.isArrayCamera){const me=G.cameras;if(V.length>0)for(let Se=0,Pe=me.length;Se<Pe;Se++){const De=me[Se];wr($,V,T,De)}Ct&&Be.render(T);for(let Se=0,Pe=me.length;Se<Pe;Se++){const De=me[Se];Cr(S,T,De,De.viewport)}}else V.length>0&&wr($,V,T,G),Ct&&Be.render(T),Cr(S,T,G);ie!==null&&o===0&&(C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie)),T.isScene===!0&&T.onAfterRender(P,T,G),wt.resetDefaultState(),b=-1,M=null,F.pop(),F.length>0?(m=F[F.length-1],Ee===!0&&he.setGlobalState(P.clippingPlanes,m.state.camera)):m=null,k.pop(),k.length>0?S=k[k.length-1]:S=null};function $n(T,G,Y,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ce.intersectsSprite(T)){$&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);const Se=te.update(T),Pe=T.material;Pe.visible&&S.push(T,Se,Pe,Y,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ce.intersectsObject(T))){const Se=te.update(T),Pe=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Pe)){const De=Se.groups;for(let Qe=0,$e=De.length;Qe<$e;Qe++){const Ve=De[Qe],_t=Pe[Ve.materialIndex];_t&&_t.visible&&S.push(T,Se,_t,Y,He.z,Ve)}}else Pe.visible&&S.push(T,Se,Pe,Y,He.z,null)}}const me=T.children;for(let Se=0,Pe=me.length;Se<Pe;Se++)$n(me[Se],G,Y,$)}function Cr(T,G,Y,$){const V=T.opaque,me=T.transmissive,Se=T.transparent;m.setupLightsView(Y),Ee===!0&&he.setGlobalState(P.clippingPlanes,Y),$&&Ie.viewport(z.copy($)),V.length>0&&Oi(V,G,Y),me.length>0&&Oi(me,G,Y),Se.length>0&&Oi(Se,G,Y),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function wr(T,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new $i(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?oa:Li,minFilter:Si,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const me=m.state.transmissionRenderTarget[$.id],Se=$.viewport||z;me.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);const Pe=P.getRenderTarget();P.setRenderTarget(me),P.getClearColor(fe),_e=P.getClearAlpha(),_e<1&&P.setClearColor(16777215,.5),P.clear(),Ct&&Be.render(Y);const De=P.toneMapping;P.toneMapping=ci;const Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Ee===!0&&he.setGlobalState(P.clippingPlanes,$),Oi(T,Y,$),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ve=0,_t=G.length;Ve<_t;Ve++){const St=G[Ve],Gt=St.object,dt=St.geometry,ct=St.material,ke=St.group;if(ct.side===Rn&&Gt.layers.test($.layers)){const Xt=ct.side;ct.side=Mn,ct.needsUpdate=!0,rr(Gt,Y,$,dt,ct,ke),ct.side=Xt,ct.needsUpdate=!0,$e=!0}}$e===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}P.setRenderTarget(Pe),P.setClearColor(fe,_e),Qe!==void 0&&($.viewport=Qe),P.toneMapping=De}function Oi(T,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,me=T.length;V<me;V++){const Se=T[V],Pe=Se.object,De=Se.geometry,Qe=Se.group;let $e=Se.material;$e.allowOverride===!0&&$!==null&&($e=$),Pe.layers.test(Y.layers)&&rr(Pe,G,Y,De,$e,Qe)}}function rr(T,G,Y,$,V,me){T.onBeforeRender(P,G,Y,$,V,me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(P,G,Y,$,T,me),V.transparent===!0&&V.side===Rn&&V.forceSinglePass===!1?(V.side=Mn,V.needsUpdate=!0,P.renderBufferDirect(Y,G,$,V,T,me),V.side=Zi,V.needsUpdate=!0,P.renderBufferDirect(Y,G,$,V,T,me),V.side=Rn):P.renderBufferDirect(Y,G,$,V,T,me),T.onAfterRender(P,G,Y,$,V,me)}function Fi(T,G,Y){G.isScene!==!0&&(G=Bt);const $=Ge.get(T),V=m.state.lights,me=m.state.shadowsArray,Se=V.state.version,Pe=Fe.getParameters(T,V.state,me,G,Y),De=Fe.getProgramCacheKey(Pe);let Qe=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?q:v).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",ze),Qe=new Map,$.programs=Qe);let $e=Qe.get(De);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Se)return ar(T,Pe),$e}else Pe.uniforms=Fe.getUniforms(T),T.onBeforeCompile(Pe,P),$e=Fe.acquireProgram(Pe,De),Qe.set(De,$e),$.uniforms=Pe.uniforms;const Ve=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=he.uniform),ar(T,Pe),$.needsLights=Pr(T),$.lightsStateVersion=Se,$.needsLights&&(Ve.ambientLightColor.value=V.state.ambient,Ve.lightProbe.value=V.state.probe,Ve.directionalLights.value=V.state.directional,Ve.directionalLightShadows.value=V.state.directionalShadow,Ve.spotLights.value=V.state.spot,Ve.spotLightShadows.value=V.state.spotShadow,Ve.rectAreaLights.value=V.state.rectArea,Ve.ltc_1.value=V.state.rectAreaLTC1,Ve.ltc_2.value=V.state.rectAreaLTC2,Ve.pointLights.value=V.state.point,Ve.pointLightShadows.value=V.state.pointShadow,Ve.hemisphereLights.value=V.state.hemi,Ve.directionalShadowMap.value=V.state.directionalShadowMap,Ve.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ve.spotShadowMap.value=V.state.spotShadowMap,Ve.spotLightMatrix.value=V.state.spotLightMatrix,Ve.spotLightMap.value=V.state.spotLightMap,Ve.pointShadowMap.value=V.state.pointShadowMap,Ve.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function Lr(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Wr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function ar(T,G){const Y=Ge.get(T);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function fa(T,G,Y,$,V){G.isScene!==!0&&(G=Bt),C.resetTextureUnits();const me=G.fog,Se=$.isMeshStandardMaterial?G.environment:null,Pe=ie===null?P.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:_n,De=($.isMeshStandardMaterial?q:v).get($.envMap||Se),Qe=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color;let Gt=ci;$.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Gt=P.toneMapping);const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=dt!==void 0?dt.length:0,ke=Ge.get($),Xt=m.state.lights;if(Ee===!0&&(Ne===!0||T!==M)){const Jt=T===M&&$.id===b;he.setState($,T,Jt)}let At=!1;$.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Xt.state.version||ke.outputColorSpace!==Pe||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==De||$.fog===!0&&ke.fog!==me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==he.numPlanes||ke.numIntersection!==he.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==$e||ke.morphTargets!==Ve||ke.morphNormals!==_t||ke.morphColors!==St||ke.toneMapping!==Gt||ke.morphTargetsCount!==ct)&&(At=!0):(At=!0,ke.__version=$.version);let sn=ke.currentProgram;At===!0&&(sn=Fi($,G,V));let kn=!1,Qt=!1,Qn=!1;const Ut=sn.getUniforms(),fn=ke.uniforms;if(Ie.useProgram(sn.program)&&(kn=!0,Qt=!0,Qn=!0),$.id!==b&&(b=$.id,Qt=!0),kn||M!==T){Ie.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),kl(Me),Vl(Me),Ut.setValue(U,"projectionMatrix",Me)):Ut.setValue(U,"projectionMatrix",T.projectionMatrix),Ut.setValue(U,"viewMatrix",T.matrixWorldInverse);const Wt=Ut.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,Et.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Qt=!0,Qn=!0)}if(V.isSkinnedMesh){Ut.setOptional(U,V,"bindMatrix"),Ut.setOptional(U,V,"bindMatrixInverse");const Jt=V.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ut.setValue(U,"boneTexture",Jt.boneTexture,C))}V.isBatchedMesh&&(Ut.setOptional(U,V,"batchingTexture"),Ut.setValue(U,"batchingTexture",V._matricesTexture,C),Ut.setOptional(U,V,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",V._indirectTexture,C),Ut.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",V._colorsTexture,C));const Ht=Y.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&We.update(V,Y,sn),(Qt||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,Ut.setValue(U,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(fn.envMap.value=De,fn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(fn.envMapIntensity.value=G.environmentIntensity),Qt&&(Ut.setValue(U,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&Zn(fn,Qn),me&&$.fog===!0&&Ae.refreshFogUniforms(fn,me),Ae.refreshMaterialUniforms(fn,$,oe,ge,m.state.transmissionRenderTarget[T.id]),Wr.upload(U,Lr(ke),fn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wr.upload(U,Lr(ke),fn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ut.setValue(U,"center",V.center),Ut.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ut.setValue(U,"normalMatrix",V.normalMatrix),Ut.setValue(U,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Jt=$.uniformsGroups;for(let Wt=0,cr=Jt.length;Wt<cr;Wt++){const Vn=Jt[Wt];B.update(Vn,sn),B.bind(Vn,sn)}}return sn}function Zn(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Pr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return o},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(T,G,Y){const $=Ge.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=G,Ge.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const Y=Ge.get(T);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const or=U.createFramebuffer();this.setRenderTarget=function(T,G=0,Y=0){ie=T,W=G,o=Y;let $=!0,V=null,me=!1,Se=!1;if(T){const De=Ge.get(T);if(De.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(De.__hasExternalTextures)C.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&Ge.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Se=!0);const $e=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[G])?V=$e[G][Y]:V=$e[G],me=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[Y]:V=$e,z.copy(T.viewport),de.copy(T.scissor),Q=T.scissorTest}else z.copy(it).multiplyScalar(oe).floor(),de.copy(xt).multiplyScalar(oe).floor(),Q=Nt;if(Y!==0&&(V=or),Ie.bindFramebuffer(U.FRAMEBUFFER,V)&&$&&Ie.drawBuffers(T,V),Ie.viewport(z),Ie.scissor(de),Ie.setScissorTest(Q),me){const De=Ge.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,Y)}else if(Se){const De=Ge.get(T.texture),Qe=G;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,Y,Qe)}else if(T!==null&&Y!==0){const De=Ge.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,G,Y,$,V,me,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){Ie.bindFramebuffer(U.FRAMEBUFFER,Pe);try{const De=T.texture,Qe=De.format,$e=De.type;if(!st.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&Y>=0&&Y<=T.height-V&&U.readPixels(G,Y,$,V,et.convert(Qe),et.convert($e),me)}finally{const De=ie!==null?Ge.get(ie).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,G,Y,$,V,me,Se){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe)if(G>=0&&G<=T.width-$&&Y>=0&&Y<=T.height-V){Ie.bindFramebuffer(U.FRAMEBUFFER,Pe);const De=T.texture,Qe=De.format,$e=De.type;if(!st.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(G,Y,$,V,et.convert(Qe),et.convert($e),0);const _t=ie!==null?Ge.get(ie).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,_t);const St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zl(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(Ve),U.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,Y=0){const $=Math.pow(2,-Y),V=Math.floor(T.image.width*$),me=Math.floor(T.image.height*$),Se=G!==null?G.x:0,Pe=G!==null?G.y:0;C.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Se,Pe,V,me),Ie.unbindTexture()};const sr=U.createFramebuffer(),Hi=U.createFramebuffer();this.copyTextureToTexture=function(T,G,Y=null,$=null,V=0,me=null){me===null&&(V!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=V,V=0):me=0);let Se,Pe,De,Qe,$e,Ve,_t,St,Gt;const dt=T.isCompressedTexture?T.mipmaps[me]:T.image;if(Y!==null)Se=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,Qe=Y.min.x,$e=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const Ht=Math.pow(2,-V);Se=Math.floor(dt.width*Ht),Pe=Math.floor(dt.height*Ht),T.isDataArrayTexture?De=dt.depth:T.isData3DTexture?De=Math.floor(dt.depth*Ht):De=1,Qe=0,$e=0,Ve=0}$!==null?(_t=$.x,St=$.y,Gt=$.z):(_t=0,St=0,Gt=0);const ct=et.convert(G.format),ke=et.convert(G.type);let Xt;G.isData3DTexture?(C.setTexture3D(G,0),Xt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),Xt=U.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),Xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const At=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=U.getParameter(U.UNPACK_SKIP_PIXELS),Qt=U.getParameter(U.UNPACK_SKIP_ROWS),Qn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,dt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const Ut=T.isDataArrayTexture||T.isData3DTexture,fn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const Ht=Ge.get(T),Jt=Ge.get(G),Wt=Ge.get(Ht.__renderTarget),cr=Ge.get(Jt.__renderTarget);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,cr.__webglFramebuffer);for(let Vn=0;Vn<De;Vn++)Ut&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,V,Ve+Vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(G).__webglTexture,me,Gt+Vn)),U.blitFramebuffer(Qe,$e,Se,Pe,_t,St,Se,Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ge.has(T)){const Ht=Ge.get(T),Jt=Ge.get(G);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,sr),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,Hi);for(let Wt=0;Wt<De;Wt++)Ut?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,V,Ve+Wt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,V),fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Jt.__webglTexture,me,Gt+Wt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Jt.__webglTexture,me),V!==0?U.blitFramebuffer(Qe,$e,Se,Pe,_t,St,Se,Pe,U.COLOR_BUFFER_BIT,U.NEAREST):fn?U.copyTexSubImage3D(Xt,me,_t,St,Gt+Wt,Qe,$e,Se,Pe):U.copyTexSubImage2D(Xt,me,_t,St,Qe,$e,Se,Pe);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Xt,me,_t,St,Gt,Se,Pe,De,ct,ke,dt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Xt,me,_t,St,Gt,Se,Pe,De,ct,dt.data):U.texSubImage3D(Xt,me,_t,St,Gt,Se,Pe,De,ct,ke,dt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,_t,St,Se,Pe,ct,ke,dt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,_t,St,dt.width,dt.height,ct,dt.data):U.texSubImage2D(U.TEXTURE_2D,me,_t,St,Se,Pe,ct,ke,dt);U.pixelStorei(U.UNPACK_ROW_LENGTH,At),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qn),me===0&&G.generateMipmaps&&U.generateMipmap(Xt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Y=null,$=null,V=0){return kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,Y,$,V)},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){W=0,o=0,ie=null,Ie.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Vt._getUnpackColorSpace()}}const lc={type:"change"},Po={type:"start"},Yc={type:"end"},Br=new rf,uc=new bc,gg=Math.cos(70*yi.DEG2RAD),jt=new nt,pn=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ga=1e-6;class _g extends nf{constructor(n,t=null){super(n,t),this.state=Pt.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new ea,this._lastTargetPosition=new nt,this._quat=new ea().setFromUnitVectors(n.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ns,this._sphericalDelta=new Ns,this._scale=1,this._panOffset=new nt,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new nt,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Eg.bind(this),this._onPointerDown=vg.bind(this),this._onPointerUp=Sg.bind(this),this._onContextMenu=yg.bind(this),this._onMouseWheel=Mg.bind(this),this._onKeyDown=Ag.bind(this),this._onTouchStart=bg.bind(this),this._onTouchMove=Rg.bind(this),this._onMouseDown=Tg.bind(this),this._onMouseMove=xg.bind(this),this._interceptControlDown=Cg.bind(this),this._interceptControlUp=wg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lc),this.update(),this.state=Pt.NONE}update(n=null){const t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(a)&&isFinite(c)&&(a<-Math.PI?a+=pn:a>Math.PI&&(a-=pn),c<-Math.PI?c+=pn:c>Math.PI&&(c-=pn),a<=c?this._spherical.theta=Math.max(a,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+c)/2?Math.max(a,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=f!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const d=jt.length();f=this._clampDistance(d*this._scale);const g=d-f;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),l=!!g}else if(this.object.isOrthographicCamera){const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=g!==this.object.zoom;const E=new nt(this._mouse.x,this._mouse.y,0);E.unproject(this.object),this.object.position.sub(E).add(d),this.object.updateMatrixWorld(),f=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Br.origin.copy(this.object.position),Br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Br.direction))<gg?this.object.lookAt(this.target):(uc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Br.intersectPlane(uc,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Ga||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ga||this._lastTargetPosition.distanceToSquared(this.target)>Ga?(this.dispatchEvent(lc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?pn/60*this.autoRotateSpeed*n:pn/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-n),this._panOffset.add(jt)}_panUp(n,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(n),this._panOffset.add(jt)}_pan(n,t){const a=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;jt.copy(c).sub(this.target);let l=jt.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*l/a.clientHeight,this.object.matrix),this._panUp(2*t*l/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),c=n-a.left,l=t-a.top,f=a.width,d=a.height;this._mouse.x=c/f*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),a=.5*(n.pageX+t.x),c=.5*(n.pageY+t.y);this._rotateStart.set(a,c)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),a=.5*(n.pageX+t.x),c=.5*(n.pageY+t.y);this._panStart.set(a,c)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),a=n.pageX-t.x,c=n.pageY-t.y,l=Math.sqrt(a*a+c*c);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const a=this._getSecondPointerPosition(n),c=.5*(n.pageX+a.x),l=.5*(n.pageY+a.y);this._rotateEnd.set(c,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),a=.5*(n.pageX+t.x),c=.5*(n.pageY+t.y);this._panEnd.set(a,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),a=n.pageX-t.x,c=n.pageY-t.y,l=Math.sqrt(a*a+c*c);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(n.pageX+t.x)*.5,d=(n.pageY+t.y)*.5;this._updateZoomParameters(f,d)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new It,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,a={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function vg(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Eg(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Sg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yc),this.state=Pt.NONE;break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Tg(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Pt.DOLLY;break;case Ki.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Pt.ROTATE}break;case Ki.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Po)}function xg(e){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Mg(e){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(e.preventDefault(),this.dispatchEvent(Po),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Yc))}function Ag(e){this.enabled!==!1&&this._handleKeyDown(e)}function bg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Pt.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Pt.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Po)}function Rg(e){switch(this._trackPointer(e),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Pt.NONE}}function yg(e){this.enabled!==!1&&e.preventDefault()}function Cg(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wg(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fc(e,n){if(n===af)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===ro||n===Hc){let t=e.getIndex();if(t===null){const f=[],d=e.getAttribute("position");if(d!==void 0){for(let g=0;g<d.count;g++)f.push(g);e.setIndex(f),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const a=t.count-2,c=[];if(n===ro)for(let f=1;f<=a;f++)c.push(t.getX(0)),c.push(t.getX(f)),c.push(t.getX(f+1));else for(let f=0;f<a;f++)f%2===0?(c.push(t.getX(f)),c.push(t.getX(f+1)),c.push(t.getX(f+2))):(c.push(t.getX(f+2)),c.push(t.getX(f+1)),c.push(t.getX(f)));c.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const l=e.clone();return l.setIndex(c),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}class Lg extends of{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ug(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Xg(t)}),this.register(function(t){return new qg(t)}),this.register(function(t){return new jg(t)}),this.register(function(t){return new Hg(t)}),this.register(function(t){return new Bg(t)}),this.register(function(t){return new Gg(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new Vg(t)}),this.register(function(t){return new Fg(t)}),this.register(function(t){return new Wg(t)}),this.register(function(t){return new zg(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new Yg(t)})}load(n,t,a,c){const l=this;let f;if(this.resourcePath!=="")f=this.resourcePath;else if(this.path!==""){const E=vr.extractUrlBase(n);f=vr.resolveURL(E,this.path)}else f=vr.extractUrlBase(n);this.manager.itemStart(n);const d=function(E){c?c(E):console.error(E),l.manager.itemError(n),l.manager.itemEnd(n)},g=new Bc(this.manager);g.setPath(this.path),g.setResponseType("arraybuffer"),g.setRequestHeader(this.requestHeader),g.setWithCredentials(this.withCredentials),g.load(n,function(E){try{l.parse(E,f,function(A){t(A),l.manager.itemEnd(n)},d)}catch(A){d(A)}},a,d)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,a,c){let l;const f={},d={},g=new TextDecoder;if(typeof n=="string")l=JSON.parse(n);else if(n instanceof ArrayBuffer)if(g.decode(new Uint8Array(n,0,4))===$c){try{f[mt.KHR_BINARY_GLTF]=new $g(n)}catch(x){c&&c(x);return}l=JSON.parse(f[mt.KHR_BINARY_GLTF].content)}else l=JSON.parse(g.decode(n));else l=n;if(l.asset===void 0||l.asset.version[0]<2){c&&c(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const E=new l_(l,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});E.fileLoader.setRequestHeader(this.requestHeader);for(let A=0;A<this.pluginCallbacks.length;A++){const x=this.pluginCallbacks[A](E);x.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),d[x.name]=x,f[x.name]=!0}if(l.extensionsUsed)for(let A=0;A<l.extensionsUsed.length;++A){const x=l.extensionsUsed[A],y=l.extensionsRequired||[];switch(x){case mt.KHR_MATERIALS_UNLIT:f[x]=new Ig;break;case mt.KHR_DRACO_MESH_COMPRESSION:f[x]=new Zg(l,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:f[x]=new Qg;break;case mt.KHR_MESH_QUANTIZATION:f[x]=new Jg;break;default:y.indexOf(x)>=0&&d[x]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+x+'".')}}E.setExtensions(f),E.setPlugins(d),E.parse(a,c)}parseAsync(n,t){const a=this;return new Promise(function(c,l){a.parse(n,t,c,l)})}}function Pg(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Dg{constructor(n){this.parser=n,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let a=0,c=t.length;a<c;a++){const l=t[a];l.extensions&&l.extensions[this.name]&&l.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,l.extensions[this.name].light)}}_loadLight(n){const t=this.parser,a="light:"+n;let c=t.cache.get(a);if(c)return c;const l=t.json,g=((l.extensions&&l.extensions[this.name]||{}).lights||[])[n];let E;const A=new yt(16777215);g.color!==void 0&&A.setRGB(g.color[0],g.color[1],g.color[2],_n);const x=g.range!==void 0?g.range:0;switch(g.type){case"directional":E=new lf(A),E.target.position.set(0,0,-1),E.add(E.target);break;case"point":E=new cf(A),E.distance=x;break;case"spot":E=new sf(A),E.distance=x,g.spot=g.spot||{},g.spot.innerConeAngle=g.spot.innerConeAngle!==void 0?g.spot.innerConeAngle:0,g.spot.outerConeAngle=g.spot.outerConeAngle!==void 0?g.spot.outerConeAngle:Math.PI/4,E.angle=g.spot.outerConeAngle,E.penumbra=1-g.spot.innerConeAngle/g.spot.outerConeAngle,E.target.position.set(0,0,-1),E.add(E.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+g.type)}return E.position.set(0,0,0),qn(E,g),g.intensity!==void 0&&(E.intensity=g.intensity),E.name=t.createUniqueName(g.name||"light_"+n),c=Promise.resolve(E),t.cache.add(a,c),c}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,a=this.parser,l=a.json.nodes[n],d=(l.extensions&&l.extensions[this.name]||{}).light;return d===void 0?null:this._loadLight(d).then(function(g){return a._getNodeRef(t.cache,d,g)})}}class Ig{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ai}extendParams(n,t,a){const c=[];n.color=new yt(1,1,1),n.opacity=1;const l=t.pbrMetallicRoughness;if(l){if(Array.isArray(l.baseColorFactor)){const f=l.baseColorFactor;n.color.setRGB(f[0],f[1],f[2],_n),n.opacity=f[3]}l.baseColorTexture!==void 0&&c.push(a.assignTexture(n,"map",l.baseColorTexture,wi))}return Promise.all(c)}}class Ng{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const c=this.parser.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name].emissiveStrength;return l!==void 0&&(t.emissiveIntensity=l),Promise.resolve()}}class Ug{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];if(f.clearcoatFactor!==void 0&&(t.clearcoat=f.clearcoatFactor),f.clearcoatTexture!==void 0&&l.push(a.assignTexture(t,"clearcoatMap",f.clearcoatTexture)),f.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=f.clearcoatRoughnessFactor),f.clearcoatRoughnessTexture!==void 0&&l.push(a.assignTexture(t,"clearcoatRoughnessMap",f.clearcoatRoughnessTexture)),f.clearcoatNormalTexture!==void 0&&(l.push(a.assignTexture(t,"clearcoatNormalMap",f.clearcoatNormalTexture)),f.clearcoatNormalTexture.scale!==void 0)){const d=f.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new It(d,d)}return Promise.all(l)}}class Og{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const c=this.parser.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name];return t.dispersion=l.dispersion!==void 0?l.dispersion:0,Promise.resolve()}}class Fg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.iridescenceFactor!==void 0&&(t.iridescence=f.iridescenceFactor),f.iridescenceTexture!==void 0&&l.push(a.assignTexture(t,"iridescenceMap",f.iridescenceTexture)),f.iridescenceIor!==void 0&&(t.iridescenceIOR=f.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),f.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=f.iridescenceThicknessMinimum),f.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=f.iridescenceThicknessMaximum),f.iridescenceThicknessTexture!==void 0&&l.push(a.assignTexture(t,"iridescenceThicknessMap",f.iridescenceThicknessTexture)),Promise.all(l)}}class Hg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[];t.sheenColor=new yt(0,0,0),t.sheenRoughness=0,t.sheen=1;const f=c.extensions[this.name];if(f.sheenColorFactor!==void 0){const d=f.sheenColorFactor;t.sheenColor.setRGB(d[0],d[1],d[2],_n)}return f.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=f.sheenRoughnessFactor),f.sheenColorTexture!==void 0&&l.push(a.assignTexture(t,"sheenColorMap",f.sheenColorTexture,wi)),f.sheenRoughnessTexture!==void 0&&l.push(a.assignTexture(t,"sheenRoughnessMap",f.sheenRoughnessTexture)),Promise.all(l)}}class Bg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.transmissionFactor!==void 0&&(t.transmission=f.transmissionFactor),f.transmissionTexture!==void 0&&l.push(a.assignTexture(t,"transmissionMap",f.transmissionTexture)),Promise.all(l)}}class Gg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];t.thickness=f.thicknessFactor!==void 0?f.thicknessFactor:0,f.thicknessTexture!==void 0&&l.push(a.assignTexture(t,"thicknessMap",f.thicknessTexture)),t.attenuationDistance=f.attenuationDistance||1/0;const d=f.attenuationColor||[1,1,1];return t.attenuationColor=new yt().setRGB(d[0],d[1],d[2],_n),Promise.all(l)}}class kg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const c=this.parser.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name];return t.ior=l.ior!==void 0?l.ior:1.5,Promise.resolve()}}class Vg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];t.specularIntensity=f.specularFactor!==void 0?f.specularFactor:1,f.specularTexture!==void 0&&l.push(a.assignTexture(t,"specularIntensityMap",f.specularTexture));const d=f.specularColorFactor||[1,1,1];return t.specularColor=new yt().setRGB(d[0],d[1],d[2],_n),f.specularColorTexture!==void 0&&l.push(a.assignTexture(t,"specularColorMap",f.specularColorTexture,wi)),Promise.all(l)}}class zg{constructor(n){this.parser=n,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return t.bumpScale=f.bumpFactor!==void 0?f.bumpFactor:1,f.bumpTexture!==void 0&&l.push(a.assignTexture(t,"bumpMap",f.bumpTexture)),Promise.all(l)}}class Wg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,t){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.anisotropyStrength!==void 0&&(t.anisotropy=f.anisotropyStrength),f.anisotropyRotation!==void 0&&(t.anisotropyRotation=f.anisotropyRotation),f.anisotropyTexture!==void 0&&l.push(a.assignTexture(t,"anisotropyMap",f.anisotropyTexture)),Promise.all(l)}}class Xg{constructor(n){this.parser=n,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,a=t.json,c=a.textures[n];if(!c.extensions||!c.extensions[this.name])return null;const l=c.extensions[this.name],f=t.options.ktx2Loader;if(!f){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,l.source,f)}}class qg{constructor(n){this.parser=n,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,a=this.parser,c=a.json,l=c.textures[n];if(!l.extensions||!l.extensions[t])return null;const f=l.extensions[t],d=c.images[f.source];let g=a.textureLoader;if(d.uri){const E=a.options.manager.getHandler(d.uri);E!==null&&(g=E)}return a.loadTextureImage(n,f.source,g)}}class jg{constructor(n){this.parser=n,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,a=this.parser,c=a.json,l=c.textures[n];if(!l.extensions||!l.extensions[t])return null;const f=l.extensions[t],d=c.images[f.source];let g=a.textureLoader;if(d.uri){const E=a.options.manager.getHandler(d.uri);E!==null&&(g=E)}return a.loadTextureImage(n,f.source,g)}}class Kg{constructor(n){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,a=t.bufferViews[n];if(a.extensions&&a.extensions[this.name]){const c=a.extensions[this.name],l=this.parser.getDependency("buffer",c.buffer),f=this.parser.options.meshoptDecoder;if(!f||!f.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return l.then(function(d){const g=c.byteOffset||0,E=c.byteLength||0,A=c.count,x=c.byteStride,y=new Uint8Array(d,g,E);return f.decodeGltfBufferAsync?f.decodeGltfBufferAsync(A,x,y,c.mode,c.filter).then(function(L){return L.buffer}):f.ready.then(function(){const L=new ArrayBuffer(A*x);return f.decodeGltfBuffer(new Uint8Array(L),A,x,y,c.mode,c.filter),L})})}else return null}}class Yg{constructor(n){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,a=t.nodes[n];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const c=t.meshes[a.mesh];for(const E of c.primitives)if(E.mode!==xn.TRIANGLES&&E.mode!==xn.TRIANGLE_STRIP&&E.mode!==xn.TRIANGLE_FAN&&E.mode!==void 0)return null;const f=a.extensions[this.name].attributes,d=[],g={};for(const E in f)d.push(this.parser.getDependency("accessor",f[E]).then(A=>(g[E]=A,g[E])));return d.length<1?null:(d.push(this.parser.createNodeMesh(n)),Promise.all(d).then(E=>{const A=E.pop(),x=A.isGroup?A.children:[A],y=E[0].count,L=[];for(const N of x){const I=new Nn,S=new nt,m=new ea,k=new nt(1,1,1),F=new uf(N.geometry,N.material,y);for(let P=0;P<y;P++)g.TRANSLATION&&S.fromBufferAttribute(g.TRANSLATION,P),g.ROTATION&&m.fromBufferAttribute(g.ROTATION,P),g.SCALE&&k.fromBufferAttribute(g.SCALE,P),F.setMatrixAt(P,I.compose(S,m,k));for(const P in g)if(P==="_COLOR_0"){const ne=g[P];F.instanceColor=new ff(ne.array,ne.itemSize,ne.normalized)}else P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"&&N.geometry.setAttribute(P,g[P]);Gc.prototype.copy.call(F,N),this.parser.assignFinalMaterial(F),L.push(F)}return A.isGroup?(A.clear(),A.add(...L),A):L[0]}))}}const $c="glTF",mr=12,dc={JSON:1313821514,BIN:5130562};class $g{constructor(n){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,mr),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$c)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const c=this.header.length-mr,l=new DataView(n,mr);let f=0;for(;f<c;){const d=l.getUint32(f,!0);f+=4;const g=l.getUint32(f,!0);if(f+=4,g===dc.JSON){const E=new Uint8Array(n,mr+f,d);this.content=a.decode(E)}else if(g===dc.BIN){const E=mr+f;this.body=n.slice(E,E+d)}f+=d}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zg{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const a=this.json,c=this.dracoLoader,l=n.extensions[this.name].bufferView,f=n.extensions[this.name].attributes,d={},g={},E={};for(const A in f){const x=oo[A]||A.toLowerCase();d[x]=f[A]}for(const A in n.attributes){const x=oo[A]||A.toLowerCase();if(f[A]!==void 0){const y=a.accessors[n.attributes[A]],L=Yi[y.componentType];E[x]=L.name,g[x]=y.normalized===!0}}return t.getDependency("bufferView",l).then(function(A){return new Promise(function(x,y){c.decodeDracoFile(A,function(L){for(const N in L.attributes){const I=L.attributes[N],S=g[N];S!==void 0&&(I.normalized=S)}x(L)},d,E,_n,y)})})}}class Qg{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Jg{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class Zc extends yf{constructor(n,t,a,c){super(n,t,a,c)}copySampleValue_(n){const t=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=n*c*3+c;for(let f=0;f!==c;f++)t[f]=a[l+f];return t}interpolate_(n,t,a,c){const l=this.resultBuffer,f=this.sampleValues,d=this.valueSize,g=d*2,E=d*3,A=c-t,x=(a-t)/A,y=x*x,L=y*x,N=n*E,I=N-E,S=-2*L+3*y,m=L-y,k=1-S,F=m-y+x;for(let P=0;P!==d;P++){const ne=f[I+P+d],W=f[I+P+g]*A,o=f[N+P+d],ie=f[N+P]*A;l[P]=k*ne+F*W+S*o+m*ie}return l}}const e_=new ea;class t_ extends Zc{interpolate_(n,t,a,c){const l=super.interpolate_(n,t,a,c);return e_.fromArray(l).normalize().toArray(l),l}}const xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Yi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pc={9728:Ai,9729:Kn,9984:Mc,9985:Vr,9986:gr,9987:Si},hc={33071:xc,33648:Tc,10497:Zr},ka={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},n_={CUBICSPLINE:void 0,LINEAR:zc,STEP:bf},Va={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function i_(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Vc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zi})),e.DefaultMaterial}function _i(e,n,t){for(const a in t.extensions)e[a]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[a]=t.extensions[a])}function qn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function r_(e,n,t){let a=!1,c=!1,l=!1;for(let E=0,A=n.length;E<A;E++){const x=n[E];if(x.POSITION!==void 0&&(a=!0),x.NORMAL!==void 0&&(c=!0),x.COLOR_0!==void 0&&(l=!0),a&&c&&l)break}if(!a&&!c&&!l)return Promise.resolve(e);const f=[],d=[],g=[];for(let E=0,A=n.length;E<A;E++){const x=n[E];if(a){const y=x.POSITION!==void 0?t.getDependency("accessor",x.POSITION):e.attributes.position;f.push(y)}if(c){const y=x.NORMAL!==void 0?t.getDependency("accessor",x.NORMAL):e.attributes.normal;d.push(y)}if(l){const y=x.COLOR_0!==void 0?t.getDependency("accessor",x.COLOR_0):e.attributes.color;g.push(y)}}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(g)]).then(function(E){const A=E[0],x=E[1],y=E[2];return a&&(e.morphAttributes.position=A),c&&(e.morphAttributes.normal=x),l&&(e.morphAttributes.color=y),e.morphTargetsRelative=!0,e})}function a_(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,a=n.weights.length;t<a;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let a=0,c=t.length;a<c;a++)e.morphTargetDictionary[t[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function o_(e){let n;const t=e.extensions&&e.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+za(t.attributes):n=e.indices+":"+za(e.attributes)+":"+e.mode,e.targets!==void 0)for(let a=0,c=e.targets.length;a<c;a++)n+=":"+za(e.targets[a]);return n}function za(e){let n="";const t=Object.keys(e).sort();for(let a=0,c=t.length;a<c;a++)n+=t[a]+":"+e[t[a]]+";";return n}function so(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function s_(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const c_=new Nn;class l_{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Pg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,c=-1,l=!1,f=-1;if(typeof navigator<"u"){const d=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(d)===!0;const g=d.match(/Version\/(\d+)/);c=a&&g?parseInt(g[1],10):-1,l=d.indexOf("Firefox")>-1,f=l?d.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&c<17||l&&f<98?this.textureLoader=new kc(this.options.manager):this.textureLoader=new df(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const a=this,c=this.json,l=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(f){return f._markDefs&&f._markDefs()}),Promise.all(this._invokeAll(function(f){return f.beforeRoot&&f.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(f){const d={scene:f[0][c.scene||0],scenes:f[0],animations:f[1],cameras:f[2],asset:c.asset,parser:a,userData:{}};return _i(l,d,c),qn(d,c),Promise.all(a._invokeAll(function(g){return g.afterRoot&&g.afterRoot(d)})).then(function(){for(const g of d.scenes)g.updateMatrixWorld();n(d)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],a=this.json.meshes||[];for(let c=0,l=t.length;c<l;c++){const f=t[c].joints;for(let d=0,g=f.length;d<g;d++)n[f[d]].isBone=!0}for(let c=0,l=n.length;c<l;c++){const f=n[c];f.mesh!==void 0&&(this._addNodeRef(this.meshCache,f.mesh),f.skin!==void 0&&(a[f.mesh].isSkinnedMesh=!0)),f.camera!==void 0&&this._addNodeRef(this.cameraCache,f.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,a){if(n.refs[t]<=1)return a;const c=a.clone(),l=(f,d)=>{const g=this.associations.get(f);g!=null&&this.associations.set(d,g);for(const[E,A]of f.children.entries())l(A,d.children[E])};return l(a,c),c.name+="_instance_"+n.uses[t]++,c}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let a=0;a<t.length;a++){const c=n(t[a]);if(c)return c}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const a=[];for(let c=0;c<t.length;c++){const l=n(t[c]);l&&a.push(l)}return a}getDependency(n,t){const a=n+":"+t;let c=this.cache.get(a);if(!c){switch(n){case"scene":c=this.loadScene(t);break;case"node":c=this._invokeOne(function(l){return l.loadNode&&l.loadNode(t)});break;case"mesh":c=this._invokeOne(function(l){return l.loadMesh&&l.loadMesh(t)});break;case"accessor":c=this.loadAccessor(t);break;case"bufferView":c=this._invokeOne(function(l){return l.loadBufferView&&l.loadBufferView(t)});break;case"buffer":c=this.loadBuffer(t);break;case"material":c=this._invokeOne(function(l){return l.loadMaterial&&l.loadMaterial(t)});break;case"texture":c=this._invokeOne(function(l){return l.loadTexture&&l.loadTexture(t)});break;case"skin":c=this.loadSkin(t);break;case"animation":c=this._invokeOne(function(l){return l.loadAnimation&&l.loadAnimation(t)});break;case"camera":c=this.loadCamera(t);break;default:if(c=this._invokeOne(function(l){return l!=this&&l.getDependency&&l.getDependency(n,t)}),!c)throw new Error("Unknown type: "+n);break}this.cache.add(a,c)}return c}getDependencies(n){let t=this.cache.get(n);if(!t){const a=this,c=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(c.map(function(l,f){return a.getDependency(n,f)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],a=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);const c=this.options;return new Promise(function(l,f){a.load(vr.resolveURL(t.uri,c.path),l,void 0,function(){f(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(a){const c=t.byteLength||0,l=t.byteOffset||0;return a.slice(l,l+c)})}loadAccessor(n){const t=this,a=this.json,c=this.json.accessors[n];if(c.bufferView===void 0&&c.sparse===void 0){const f=ka[c.type],d=Yi[c.componentType],g=c.normalized===!0,E=new d(c.count*f);return Promise.resolve(new bi(E,f,g))}const l=[];return c.bufferView!==void 0?l.push(this.getDependency("bufferView",c.bufferView)):l.push(null),c.sparse!==void 0&&(l.push(this.getDependency("bufferView",c.sparse.indices.bufferView)),l.push(this.getDependency("bufferView",c.sparse.values.bufferView))),Promise.all(l).then(function(f){const d=f[0],g=ka[c.type],E=Yi[c.componentType],A=E.BYTES_PER_ELEMENT,x=A*g,y=c.byteOffset||0,L=c.bufferView!==void 0?a.bufferViews[c.bufferView].byteStride:void 0,N=c.normalized===!0;let I,S;if(L&&L!==x){const m=Math.floor(y/L),k="InterleavedBuffer:"+c.bufferView+":"+c.componentType+":"+m+":"+c.count;let F=t.cache.get(k);F||(I=new E(d,m*L,c.count*L/A),F=new pf(I,L/A),t.cache.add(k,F)),S=new Rf(F,g,y%L/A,N)}else d===null?I=new E(c.count*g):I=new E(d,y,c.count*g),S=new bi(I,g,N);if(c.sparse!==void 0){const m=ka.SCALAR,k=Yi[c.sparse.indices.componentType],F=c.sparse.indices.byteOffset||0,P=c.sparse.values.byteOffset||0,ne=new k(f[1],F,c.sparse.count*m),W=new E(f[2],P,c.sparse.count*g);d!==null&&(S=new bi(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let o=0,ie=ne.length;o<ie;o++){const b=ne[o];if(S.setX(b,W[o*g]),g>=2&&S.setY(b,W[o*g+1]),g>=3&&S.setZ(b,W[o*g+2]),g>=4&&S.setW(b,W[o*g+3]),g>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=N}return S})}loadTexture(n){const t=this.json,a=this.options,l=t.textures[n].source,f=t.images[l];let d=this.textureLoader;if(f.uri){const g=a.manager.getHandler(f.uri);g!==null&&(d=g)}return this.loadTextureImage(n,l,d)}loadTextureImage(n,t,a){const c=this,l=this.json,f=l.textures[n],d=l.images[t],g=(d.uri||d.bufferView)+":"+f.sampler;if(this.textureCache[g])return this.textureCache[g];const E=this.loadImageSource(t,a).then(function(A){A.flipY=!1,A.name=f.name||d.name||"",A.name===""&&typeof d.uri=="string"&&d.uri.startsWith("data:image/")===!1&&(A.name=d.uri);const y=(l.samplers||{})[f.sampler]||{};return A.magFilter=pc[y.magFilter]||Kn,A.minFilter=pc[y.minFilter]||Si,A.wrapS=hc[y.wrapS]||Zr,A.wrapT=hc[y.wrapT]||Zr,A.generateMipmaps=!A.isCompressedTexture&&A.minFilter!==Ai&&A.minFilter!==Kn,c.associations.set(A,{textures:n}),A}).catch(function(){return null});return this.textureCache[g]=E,E}loadImageSource(n,t){const a=this,c=this.json,l=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(x=>x.clone());const f=c.images[n],d=self.URL||self.webkitURL;let g=f.uri||"",E=!1;if(f.bufferView!==void 0)g=a.getDependency("bufferView",f.bufferView).then(function(x){E=!0;const y=new Blob([x],{type:f.mimeType});return g=d.createObjectURL(y),g});else if(f.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const A=Promise.resolve(g).then(function(x){return new Promise(function(y,L){let N=y;t.isImageBitmapLoader===!0&&(N=function(I){const S=new Jr(I);S.needsUpdate=!0,y(S)}),t.load(vr.resolveURL(x,l.path),N,void 0,L)})}).then(function(x){return E===!0&&d.revokeObjectURL(g),qn(x,f),x.userData.mimeType=f.mimeType||s_(f.uri),x}).catch(function(x){throw console.error("THREE.GLTFLoader: Couldn't load texture",g),x});return this.sourceCache[n]=A,A}assignTexture(n,t,a,c){const l=this;return this.getDependency("texture",a.index).then(function(f){if(!f)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(f=f.clone(),f.channel=a.texCoord),l.extensions[mt.KHR_TEXTURE_TRANSFORM]){const d=a.extensions!==void 0?a.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(d){const g=l.associations.get(f);f=l.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(f,d),l.associations.set(f,g)}}return c!==void 0&&(f.colorSpace=c),n[t]=f,f})}assignFinalMaterial(n){const t=n.geometry;let a=n.material;const c=t.attributes.tangent===void 0,l=t.attributes.color!==void 0,f=t.attributes.normal===void 0;if(n.isPoints){const d="PointsMaterial:"+a.uuid;let g=this.cache.get(d);g||(g=new hf,Da.prototype.copy.call(g,a),g.color.copy(a.color),g.map=a.map,g.sizeAttenuation=!1,this.cache.add(d,g)),a=g}else if(n.isLine){const d="LineBasicMaterial:"+a.uuid;let g=this.cache.get(d);g||(g=new mf,Da.prototype.copy.call(g,a),g.color.copy(a.color),g.map=a.map,this.cache.add(d,g)),a=g}if(c||l||f){let d="ClonedMaterial:"+a.uuid+":";c&&(d+="derivative-tangents:"),l&&(d+="vertex-colors:"),f&&(d+="flat-shading:");let g=this.cache.get(d);g||(g=a.clone(),l&&(g.vertexColors=!0),f&&(g.flatShading=!0),c&&(g.normalScale&&(g.normalScale.y*=-1),g.clearcoatNormalScale&&(g.clearcoatNormalScale.y*=-1)),this.cache.add(d,g),this.associations.set(g,this.associations.get(a))),a=g}n.material=a}getMaterialType(){return Vc}loadMaterial(n){const t=this,a=this.json,c=this.extensions,l=a.materials[n];let f;const d={},g=l.extensions||{},E=[];if(g[mt.KHR_MATERIALS_UNLIT]){const x=c[mt.KHR_MATERIALS_UNLIT];f=x.getMaterialType(),E.push(x.extendParams(d,l,t))}else{const x=l.pbrMetallicRoughness||{};if(d.color=new yt(1,1,1),d.opacity=1,Array.isArray(x.baseColorFactor)){const y=x.baseColorFactor;d.color.setRGB(y[0],y[1],y[2],_n),d.opacity=y[3]}x.baseColorTexture!==void 0&&E.push(t.assignTexture(d,"map",x.baseColorTexture,wi)),d.metalness=x.metallicFactor!==void 0?x.metallicFactor:1,d.roughness=x.roughnessFactor!==void 0?x.roughnessFactor:1,x.metallicRoughnessTexture!==void 0&&(E.push(t.assignTexture(d,"metalnessMap",x.metallicRoughnessTexture)),E.push(t.assignTexture(d,"roughnessMap",x.metallicRoughnessTexture))),f=this._invokeOne(function(y){return y.getMaterialType&&y.getMaterialType(n)}),E.push(Promise.all(this._invokeAll(function(y){return y.extendMaterialParams&&y.extendMaterialParams(n,d)})))}l.doubleSided===!0&&(d.side=Rn);const A=l.alphaMode||Va.OPAQUE;if(A===Va.BLEND?(d.transparent=!0,d.depthWrite=!1):(d.transparent=!1,A===Va.MASK&&(d.alphaTest=l.alphaCutoff!==void 0?l.alphaCutoff:.5)),l.normalTexture!==void 0&&f!==ai&&(E.push(t.assignTexture(d,"normalMap",l.normalTexture)),d.normalScale=new It(1,1),l.normalTexture.scale!==void 0)){const x=l.normalTexture.scale;d.normalScale.set(x,x)}if(l.occlusionTexture!==void 0&&f!==ai&&(E.push(t.assignTexture(d,"aoMap",l.occlusionTexture)),l.occlusionTexture.strength!==void 0&&(d.aoMapIntensity=l.occlusionTexture.strength)),l.emissiveFactor!==void 0&&f!==ai){const x=l.emissiveFactor;d.emissive=new yt().setRGB(x[0],x[1],x[2],_n)}return l.emissiveTexture!==void 0&&f!==ai&&E.push(t.assignTexture(d,"emissiveMap",l.emissiveTexture,wi)),Promise.all(E).then(function(){const x=new f(d);return l.name&&(x.name=l.name),qn(x,l),t.associations.set(x,{materials:n}),l.extensions&&_i(c,x,l),x})}createUniqueName(n){const t=gf.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,a=this.extensions,c=this.primitiveCache;function l(d){return a[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(d,t).then(function(g){return mc(g,d,t)})}const f=[];for(let d=0,g=n.length;d<g;d++){const E=n[d],A=o_(E),x=c[A];if(x)f.push(x.promise);else{let y;E.extensions&&E.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?y=l(E):y=mc(new yo,E,t),c[A]={primitive:E,promise:y},f.push(y)}}return Promise.all(f)}loadMesh(n){const t=this,a=this.json,c=this.extensions,l=a.meshes[n],f=l.primitives,d=[];for(let g=0,E=f.length;g<E;g++){const A=f[g].material===void 0?i_(this.cache):this.getDependency("material",f[g].material);d.push(A)}return d.push(t.loadGeometries(f)),Promise.all(d).then(function(g){const E=g.slice(0,g.length-1),A=g[g.length-1],x=[];for(let L=0,N=A.length;L<N;L++){const I=A[L],S=f[L];let m;const k=E[L];if(S.mode===xn.TRIANGLES||S.mode===xn.TRIANGLE_STRIP||S.mode===xn.TRIANGLE_FAN||S.mode===void 0)m=l.isSkinnedMesh===!0?new _f(I,k):new yn(I,k),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),S.mode===xn.TRIANGLE_STRIP?m.geometry=fc(m.geometry,Hc):S.mode===xn.TRIANGLE_FAN&&(m.geometry=fc(m.geometry,ro));else if(S.mode===xn.LINES)m=new vf(I,k);else if(S.mode===xn.LINE_STRIP)m=new Ef(I,k);else if(S.mode===xn.LINE_LOOP)m=new Sf(I,k);else if(S.mode===xn.POINTS)m=new Tf(I,k);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(m.geometry.morphAttributes).length>0&&a_(m,l),m.name=t.createUniqueName(l.name||"mesh_"+n),qn(m,l),S.extensions&&_i(c,m,S),t.assignFinalMaterial(m),x.push(m)}for(let L=0,N=x.length;L<N;L++)t.associations.set(x[L],{meshes:n,primitives:L});if(x.length===1)return l.extensions&&_i(c,x[0],l),x[0];const y=new Ia;l.extensions&&_i(c,y,l),t.associations.set(y,{meshes:n});for(let L=0,N=x.length;L<N;L++)y.add(x[L]);return y})}loadCamera(n){let t;const a=this.json.cameras[n],c=a[a.type];if(!c){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?t=new ji(yi.radToDeg(c.yfov),c.aspectRatio||1,c.znear||1,c.zfar||2e6):a.type==="orthographic"&&(t=new Fc(-c.xmag,c.xmag,c.ymag,-c.ymag,c.znear,c.zfar)),a.name&&(t.name=this.createUniqueName(a.name)),qn(t,a),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],a=[];for(let c=0,l=t.joints.length;c<l;c++)a.push(this._loadNodeShallow(t.joints[c]));return t.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",t.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(c){const l=c.pop(),f=c,d=[],g=[];for(let E=0,A=f.length;E<A;E++){const x=f[E];if(x){d.push(x);const y=new Nn;l!==null&&y.fromArray(l.array,E*16),g.push(y)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[E])}return new xf(d,g)})}loadAnimation(n){const t=this.json,a=this,c=t.animations[n],l=c.name?c.name:"animation_"+n,f=[],d=[],g=[],E=[],A=[];for(let x=0,y=c.channels.length;x<y;x++){const L=c.channels[x],N=c.samplers[L.sampler],I=L.target,S=I.node,m=c.parameters!==void 0?c.parameters[N.input]:N.input,k=c.parameters!==void 0?c.parameters[N.output]:N.output;I.node!==void 0&&(f.push(this.getDependency("node",S)),d.push(this.getDependency("accessor",m)),g.push(this.getDependency("accessor",k)),E.push(N),A.push(I))}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(g),Promise.all(E),Promise.all(A)]).then(function(x){const y=x[0],L=x[1],N=x[2],I=x[3],S=x[4],m=[];for(let k=0,F=y.length;k<F;k++){const P=y[k],ne=L[k],W=N[k],o=I[k],ie=S[k];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const b=a._createAnimationTracks(P,ne,W,o,ie);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new Mf(l,void 0,m)})}createNodeMesh(n){const t=this.json,a=this,c=t.nodes[n];return c.mesh===void 0?null:a.getDependency("mesh",c.mesh).then(function(l){const f=a._getNodeRef(a.meshCache,c.mesh,l);return c.weights!==void 0&&f.traverse(function(d){if(d.isMesh)for(let g=0,E=c.weights.length;g<E;g++)d.morphTargetInfluences[g]=c.weights[g]}),f})}loadNode(n){const t=this.json,a=this,c=t.nodes[n],l=a._loadNodeShallow(n),f=[],d=c.children||[];for(let E=0,A=d.length;E<A;E++)f.push(a.getDependency("node",d[E]));const g=c.skin===void 0?Promise.resolve(null):a.getDependency("skin",c.skin);return Promise.all([l,Promise.all(f),g]).then(function(E){const A=E[0],x=E[1],y=E[2];y!==null&&A.traverse(function(L){L.isSkinnedMesh&&L.bind(y,c_)});for(let L=0,N=x.length;L<N;L++)A.add(x[L]);return A})}_loadNodeShallow(n){const t=this.json,a=this.extensions,c=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const l=t.nodes[n],f=l.name?c.createUniqueName(l.name):"",d=[],g=c._invokeOne(function(E){return E.createNodeMesh&&E.createNodeMesh(n)});return g&&d.push(g),l.camera!==void 0&&d.push(c.getDependency("camera",l.camera).then(function(E){return c._getNodeRef(c.cameraCache,l.camera,E)})),c._invokeAll(function(E){return E.createNodeAttachment&&E.createNodeAttachment(n)}).forEach(function(E){d.push(E)}),this.nodeCache[n]=Promise.all(d).then(function(E){let A;if(l.isBone===!0?A=new Af:E.length>1?A=new Ia:E.length===1?A=E[0]:A=new Gc,A!==E[0])for(let x=0,y=E.length;x<y;x++)A.add(E[x]);if(l.name&&(A.userData.name=l.name,A.name=f),qn(A,l),l.extensions&&_i(a,A,l),l.matrix!==void 0){const x=new Nn;x.fromArray(l.matrix),A.applyMatrix4(x)}else l.translation!==void 0&&A.position.fromArray(l.translation),l.rotation!==void 0&&A.quaternion.fromArray(l.rotation),l.scale!==void 0&&A.scale.fromArray(l.scale);return c.associations.has(A)||c.associations.set(A,{}),c.associations.get(A).nodes=n,A}),this.nodeCache[n]}loadScene(n){const t=this.extensions,a=this.json.scenes[n],c=this,l=new Ia;a.name&&(l.name=c.createUniqueName(a.name)),qn(l,a),a.extensions&&_i(t,l,a);const f=a.nodes||[],d=[];for(let g=0,E=f.length;g<E;g++)d.push(c.getDependency("node",f[g]));return Promise.all(d).then(function(g){for(let A=0,x=g.length;A<x;A++)l.add(g[A]);const E=A=>{const x=new Map;for(const[y,L]of c.associations)(y instanceof Da||y instanceof Jr)&&x.set(y,L);return A.traverse(y=>{const L=c.associations.get(y);L!=null&&x.set(y,L)}),x};return c.associations=E(l),l})}_createAnimationTracks(n,t,a,c,l){const f=[],d=n.name?n.name:n.uuid,g=[];ni[l.path]===ni.weights?n.traverse(function(y){y.morphTargetInfluences&&g.push(y.name?y.name:y.uuid)}):g.push(d);let E;switch(ni[l.path]){case ni.weights:E=Os;break;case ni.rotation:E=Fs;break;case ni.translation:case ni.scale:E=Us;break;default:switch(a.itemSize){case 1:E=Os;break;case 2:case 3:default:E=Us;break}break}const A=c.interpolation!==void 0?n_[c.interpolation]:zc,x=this._getArrayFromAccessor(a);for(let y=0,L=g.length;y<L;y++){const N=new E(g[y]+"."+ni[l.path],t.array,x,A);c.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(N),f.push(N)}return f}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const a=so(t.constructor),c=new Float32Array(t.length);for(let l=0,f=t.length;l<f;l++)c[l]=t[l]*a;t=c}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(a){const c=this instanceof Fs?t_:Zc;return new c(this.times,this.values,this.getValueSize()/3,a)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function u_(e,n,t){const a=n.attributes,c=new Cf;if(a.POSITION!==void 0){const d=t.json.accessors[a.POSITION],g=d.min,E=d.max;if(g!==void 0&&E!==void 0){if(c.set(new nt(g[0],g[1],g[2]),new nt(E[0],E[1],E[2])),d.normalized){const A=so(Yi[d.componentType]);c.min.multiplyScalar(A),c.max.multiplyScalar(A)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const l=n.targets;if(l!==void 0){const d=new nt,g=new nt;for(let E=0,A=l.length;E<A;E++){const x=l[E];if(x.POSITION!==void 0){const y=t.json.accessors[x.POSITION],L=y.min,N=y.max;if(L!==void 0&&N!==void 0){if(g.setX(Math.max(Math.abs(L[0]),Math.abs(N[0]))),g.setY(Math.max(Math.abs(L[1]),Math.abs(N[1]))),g.setZ(Math.max(Math.abs(L[2]),Math.abs(N[2]))),y.normalized){const I=so(Yi[y.componentType]);g.multiplyScalar(I)}d.max(g)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}c.expandByVector(d)}e.boundingBox=c;const f=new wf;c.getCenter(f.center),f.radius=c.min.distanceTo(c.max)/2,e.boundingSphere=f}function mc(e,n,t){const a=n.attributes,c=[];function l(f,d){return t.getDependency("accessor",f).then(function(g){e.setAttribute(d,g)})}for(const f in a){const d=oo[f]||f.toLowerCase();d in e.attributes||c.push(l(a[f],d))}if(n.indices!==void 0&&!e.index){const f=t.getDependency("accessor",n.indices).then(function(d){e.setIndex(d)});c.push(f)}return Vt.workingColorSpace!==_n&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),qn(e,n),u_(e,n,t),Promise.all(c).then(function(){return n.targets!==void 0?r_(e,n.targets,t):e})}function f_(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Xr={exports:{}};/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */var d_=Xr.exports,gc;function p_(){return gc||(gc=1,function(e){(function(n,t){e.exports=n.document?t(n,!0):function(a){if(!a.document)throw new Error("jQuery requires a window with a document");return t(a)}})(typeof window<"u"?window:d_,function(n,t){var a=[],c=Object.getPrototypeOf,l=a.slice,f=a.flat?function(i){return a.flat.call(i)}:function(i){return a.concat.apply([],i)},d=a.push,g=a.indexOf,E={},A=E.toString,x=E.hasOwnProperty,y=x.toString,L=y.call(Object),N={},I=function(r){return typeof r=="function"&&typeof r.nodeType!="number"&&typeof r.item!="function"},S=function(r){return r!=null&&r===r.window},m=n.document,k={type:!0,src:!0,nonce:!0,noModule:!0};function F(i,r,s){s=s||m;var u,p,h=s.createElement("script");if(h.text=i,r)for(u in k)p=r[u]||r.getAttribute&&r.getAttribute(u),p&&h.setAttribute(u,p);s.head.appendChild(h).parentNode.removeChild(h)}function P(i){return i==null?i+"":typeof i=="object"||typeof i=="function"?E[A.call(i)]||"object":typeof i}var ne="3.7.1",W=/HTML$/i,o=function(i,r){return new o.fn.init(i,r)};o.fn=o.prototype={jquery:ne,constructor:o,length:0,toArray:function(){return l.call(this)},get:function(i){return i==null?l.call(this):i<0?this[i+this.length]:this[i]},pushStack:function(i){var r=o.merge(this.constructor(),i);return r.prevObject=this,r},each:function(i){return o.each(this,i)},map:function(i){return this.pushStack(o.map(this,function(r,s){return i.call(r,s,r)}))},slice:function(){return this.pushStack(l.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(o.grep(this,function(i,r){return(r+1)%2}))},odd:function(){return this.pushStack(o.grep(this,function(i,r){return r%2}))},eq:function(i){var r=this.length,s=+i+(i<0?r:0);return this.pushStack(s>=0&&s<r?[this[s]]:[])},end:function(){return this.prevObject||this.constructor()},push:d,sort:a.sort,splice:a.splice},o.extend=o.fn.extend=function(){var i,r,s,u,p,h,_=arguments[0]||{},D=1,w=arguments.length,H=!1;for(typeof _=="boolean"&&(H=_,_=arguments[D]||{},D++),typeof _!="object"&&!I(_)&&(_={}),D===w&&(_=this,D--);D<w;D++)if((i=arguments[D])!=null)for(r in i)u=i[r],!(r==="__proto__"||_===u)&&(H&&u&&(o.isPlainObject(u)||(p=Array.isArray(u)))?(s=_[r],p&&!Array.isArray(s)?h=[]:!p&&!o.isPlainObject(s)?h={}:h=s,p=!1,_[r]=o.extend(H,h,u)):u!==void 0&&(_[r]=u));return _},o.extend({expando:"jQuery"+(ne+Math.random()).replace(/\D/g,""),isReady:!0,error:function(i){throw new Error(i)},noop:function(){},isPlainObject:function(i){var r,s;return!i||A.call(i)!=="[object Object]"?!1:(r=c(i),r?(s=x.call(r,"constructor")&&r.constructor,typeof s=="function"&&y.call(s)===L):!0)},isEmptyObject:function(i){var r;for(r in i)return!1;return!0},globalEval:function(i,r,s){F(i,{nonce:r&&r.nonce},s)},each:function(i,r){var s,u=0;if(ie(i))for(s=i.length;u<s&&r.call(i[u],u,i[u])!==!1;u++);else for(u in i)if(r.call(i[u],u,i[u])===!1)break;return i},text:function(i){var r,s="",u=0,p=i.nodeType;if(!p)for(;r=i[u++];)s+=o.text(r);return p===1||p===11?i.textContent:p===9?i.documentElement.textContent:p===3||p===4?i.nodeValue:s},makeArray:function(i,r){var s=r||[];return i!=null&&(ie(Object(i))?o.merge(s,typeof i=="string"?[i]:i):d.call(s,i)),s},inArray:function(i,r,s){return r==null?-1:g.call(r,i,s)},isXMLDoc:function(i){var r=i&&i.namespaceURI,s=i&&(i.ownerDocument||i).documentElement;return!W.test(r||s&&s.nodeName||"HTML")},merge:function(i,r){for(var s=+r.length,u=0,p=i.length;u<s;u++)i[p++]=r[u];return i.length=p,i},grep:function(i,r,s){for(var u,p=[],h=0,_=i.length,D=!s;h<_;h++)u=!r(i[h],h),u!==D&&p.push(i[h]);return p},map:function(i,r,s){var u,p,h=0,_=[];if(ie(i))for(u=i.length;h<u;h++)p=r(i[h],h,s),p!=null&&_.push(p);else for(h in i)p=r(i[h],h,s),p!=null&&_.push(p);return f(_)},guid:1,support:N}),typeof Symbol=="function"&&(o.fn[Symbol.iterator]=a[Symbol.iterator]),o.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(i,r){E["[object "+r+"]"]=r.toLowerCase()});function ie(i){var r=!!i&&"length"in i&&i.length,s=P(i);return I(i)||S(i)?!1:s==="array"||r===0||typeof r=="number"&&r>0&&r-1 in i}function b(i,r){return i.nodeName&&i.nodeName.toLowerCase()===r.toLowerCase()}var M=a.pop,z=a.sort,de=a.splice,Q="[\\x20\\t\\r\\n\\f]",fe=new RegExp("^"+Q+"+|((?:^|[^\\\\])(?:\\\\.)*)"+Q+"+$","g");o.contains=function(i,r){var s=r&&r.parentNode;return i===s||!!(s&&s.nodeType===1&&(i.contains?i.contains(s):i.compareDocumentPosition&&i.compareDocumentPosition(s)&16))};var _e=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;function ue(i,r){return r?i==="\0"?"�":i.slice(0,-1)+"\\"+i.charCodeAt(i.length-1).toString(16)+" ":"\\"+i}o.escapeSelector=function(i){return(i+"").replace(_e,ue)};var ge=m,oe=d;(function(){var i,r,s,u,p,h=oe,_,D,w,H,J,ae=o.expando,K=0,pe=0,Je=Dr(),Tt=Dr(),rt=Dr(),tn=Dr(),qt=function(R,O){return R===O&&(p=!0),0},Cn="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",wn="(?:\\\\[\\da-fA-F]{1,6}"+Q+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",vt="\\["+Q+"*("+wn+")(?:"+Q+"*([*^$|!~]?=)"+Q+`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(`+wn+"))|)"+Q+"*\\]",pi=":("+wn+`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|`+vt+")*)|.*)\\)|)",Mt=new RegExp(Q+"+","g"),kt=new RegExp("^"+Q+"*,"+Q+"*"),fr=new RegExp("^"+Q+"*([>+~]|"+Q+")"+Q+"*"),Ea=new RegExp(Q+"|>"),Ln=new RegExp(pi),dr=new RegExp("^"+wn+"$"),Pn={ID:new RegExp("^#("+wn+")"),CLASS:new RegExp("^\\.("+wn+")"),TAG:new RegExp("^("+wn+"|[*])"),ATTR:new RegExp("^"+vt),PSEUDO:new RegExp("^"+pi),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+Q+"*(even|odd|(([+-]|)(\\d*)n|)"+Q+"*(?:([+-]|)"+Q+"*(\\d+)|))"+Q+"*\\)|)","i"),bool:new RegExp("^(?:"+Cn+")$","i"),needsContext:new RegExp("^"+Q+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+Q+"*((?:-\\d)?\\d*)"+Q+"*\\)|)(?=[^-]|$)","i")},Jn=/^(?:input|select|textarea|button)$/i,ei=/^h\d$/i,En=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Sa=/[+~]/,zn=new RegExp("\\\\[\\da-fA-F]{1,6}"+Q+"?|\\\\([^\\r\\n\\f])","g"),Wn=function(R,O){var X="0x"+R.slice(1)-65536;return O||(X<0?String.fromCharCode(X+65536):String.fromCharCode(X>>10|55296,X&1023|56320))},Dl=function(){ti()},Il=Nr(function(R){return R.disabled===!0&&b(R,"fieldset")},{dir:"parentNode",next:"legend"});function Nl(){try{return _.activeElement}catch{}}try{h.apply(a=l.call(ge.childNodes),ge.childNodes),a[ge.childNodes.length].nodeType}catch{h={apply:function(O,X){oe.apply(O,l.call(X))},call:function(O){oe.apply(O,l.call(arguments,1))}}}function Lt(R,O,X,Z){var re,ve,ye,Oe,Ce,pt,Ze,tt=O&&O.ownerDocument,ht=O?O.nodeType:9;if(X=X||[],typeof R!="string"||!R||ht!==1&&ht!==9&&ht!==11)return X;if(!Z&&(ti(O),O=O||_,w)){if(ht!==11&&(Ce=En.exec(R)))if(re=Ce[1]){if(ht===9)if(ye=O.getElementById(re)){if(ye.id===re)return h.call(X,ye),X}else return X;else if(tt&&(ye=tt.getElementById(re))&&Lt.contains(O,ye)&&ye.id===re)return h.call(X,ye),X}else{if(Ce[2])return h.apply(X,O.getElementsByTagName(R)),X;if((re=Ce[3])&&O.getElementsByClassName)return h.apply(X,O.getElementsByClassName(re)),X}if(!tn[R+" "]&&(!H||!H.test(R))){if(Ze=R,tt=O,ht===1&&(Ea.test(R)||fr.test(R))){for(tt=Sa.test(R)&&Ta(O.parentNode)||O,(tt!=O||!N.scope)&&((Oe=O.getAttribute("id"))?Oe=o.escapeSelector(Oe):O.setAttribute("id",Oe=ae)),pt=pr(R),ve=pt.length;ve--;)pt[ve]=(Oe?"#"+Oe:":scope")+" "+Ir(pt[ve]);Ze=pt.join(",")}try{return h.apply(X,tt.querySelectorAll(Ze)),X}catch{tn(R,!0)}finally{Oe===ae&&O.removeAttribute("id")}}}return es(R.replace(fe,"$1"),O,X,Z)}function Dr(){var R=[];function O(X,Z){return R.push(X+" ")>r.cacheLength&&delete O[R.shift()],O[X+" "]=Z}return O}function bn(R){return R[ae]=!0,R}function Bi(R){var O=_.createElement("fieldset");try{return!!R(O)}catch{return!1}finally{O.parentNode&&O.parentNode.removeChild(O),O=null}}function Ul(R){return function(O){return b(O,"input")&&O.type===R}}function Ol(R){return function(O){return(b(O,"input")||b(O,"button"))&&O.type===R}}function Qo(R){return function(O){return"form"in O?O.parentNode&&O.disabled===!1?"label"in O?"label"in O.parentNode?O.parentNode.disabled===R:O.disabled===R:O.isDisabled===R||O.isDisabled!==!R&&Il(O)===R:O.disabled===R:"label"in O?O.disabled===R:!1}}function hi(R){return bn(function(O){return O=+O,bn(function(X,Z){for(var re,ve=R([],X.length,O),ye=ve.length;ye--;)X[re=ve[ye]]&&(X[re]=!(Z[re]=X[re]))})})}function Ta(R){return R&&typeof R.getElementsByTagName<"u"&&R}function ti(R){var O,X=R?R.ownerDocument||R:ge;return X==_||X.nodeType!==9||!X.documentElement||(_=X,D=_.documentElement,w=!o.isXMLDoc(_),J=D.matches||D.webkitMatchesSelector||D.msMatchesSelector,D.msMatchesSelector&&ge!=_&&(O=_.defaultView)&&O.top!==O&&O.addEventListener("unload",Dl),N.getById=Bi(function(Z){return D.appendChild(Z).id=o.expando,!_.getElementsByName||!_.getElementsByName(o.expando).length}),N.disconnectedMatch=Bi(function(Z){return J.call(Z,"*")}),N.scope=Bi(function(){return _.querySelectorAll(":scope")}),N.cssHas=Bi(function(){try{return _.querySelector(":has(*,:jqfake)"),!1}catch{return!0}}),N.getById?(r.filter.ID=function(Z){var re=Z.replace(zn,Wn);return function(ve){return ve.getAttribute("id")===re}},r.find.ID=function(Z,re){if(typeof re.getElementById<"u"&&w){var ve=re.getElementById(Z);return ve?[ve]:[]}}):(r.filter.ID=function(Z){var re=Z.replace(zn,Wn);return function(ve){var ye=typeof ve.getAttributeNode<"u"&&ve.getAttributeNode("id");return ye&&ye.value===re}},r.find.ID=function(Z,re){if(typeof re.getElementById<"u"&&w){var ve,ye,Oe,Ce=re.getElementById(Z);if(Ce){if(ve=Ce.getAttributeNode("id"),ve&&ve.value===Z)return[Ce];for(Oe=re.getElementsByName(Z),ye=0;Ce=Oe[ye++];)if(ve=Ce.getAttributeNode("id"),ve&&ve.value===Z)return[Ce]}return[]}}),r.find.TAG=function(Z,re){return typeof re.getElementsByTagName<"u"?re.getElementsByTagName(Z):re.querySelectorAll(Z)},r.find.CLASS=function(Z,re){if(typeof re.getElementsByClassName<"u"&&w)return re.getElementsByClassName(Z)},H=[],Bi(function(Z){var re;D.appendChild(Z).innerHTML="<a id='"+ae+"' href='' disabled='disabled'></a><select id='"+ae+"-\r\\' disabled='disabled'><option selected=''></option></select>",Z.querySelectorAll("[selected]").length||H.push("\\["+Q+"*(?:value|"+Cn+")"),Z.querySelectorAll("[id~="+ae+"-]").length||H.push("~="),Z.querySelectorAll("a#"+ae+"+*").length||H.push(".#.+[+~]"),Z.querySelectorAll(":checked").length||H.push(":checked"),re=_.createElement("input"),re.setAttribute("type","hidden"),Z.appendChild(re).setAttribute("name","D"),D.appendChild(Z).disabled=!0,Z.querySelectorAll(":disabled").length!==2&&H.push(":enabled",":disabled"),re=_.createElement("input"),re.setAttribute("name",""),Z.appendChild(re),Z.querySelectorAll("[name='']").length||H.push("\\["+Q+"*name"+Q+"*="+Q+`*(?:''|"")`)}),N.cssHas||H.push(":has"),H=H.length&&new RegExp(H.join("|")),qt=function(Z,re){if(Z===re)return p=!0,0;var ve=!Z.compareDocumentPosition-!re.compareDocumentPosition;return ve||(ve=(Z.ownerDocument||Z)==(re.ownerDocument||re)?Z.compareDocumentPosition(re):1,ve&1||!N.sortDetached&&re.compareDocumentPosition(Z)===ve?Z===_||Z.ownerDocument==ge&&Lt.contains(ge,Z)?-1:re===_||re.ownerDocument==ge&&Lt.contains(ge,re)?1:u?g.call(u,Z)-g.call(u,re):0:ve&4?-1:1)}),_}Lt.matches=function(R,O){return Lt(R,null,null,O)},Lt.matchesSelector=function(R,O){if(ti(R),w&&!tn[O+" "]&&(!H||!H.test(O)))try{var X=J.call(R,O);if(X||N.disconnectedMatch||R.document&&R.document.nodeType!==11)return X}catch{tn(O,!0)}return Lt(O,_,null,[R]).length>0},Lt.contains=function(R,O){return(R.ownerDocument||R)!=_&&ti(R),o.contains(R,O)},Lt.attr=function(R,O){(R.ownerDocument||R)!=_&&ti(R);var X=r.attrHandle[O.toLowerCase()],Z=X&&x.call(r.attrHandle,O.toLowerCase())?X(R,O,!w):void 0;return Z!==void 0?Z:R.getAttribute(O)},Lt.error=function(R){throw new Error("Syntax error, unrecognized expression: "+R)},o.uniqueSort=function(R){var O,X=[],Z=0,re=0;if(p=!N.sortStable,u=!N.sortStable&&l.call(R,0),z.call(R,qt),p){for(;O=R[re++];)O===R[re]&&(Z=X.push(re));for(;Z--;)de.call(R,X[Z],1)}return u=null,R},o.fn.uniqueSort=function(){return this.pushStack(o.uniqueSort(l.apply(this)))},r=o.expr={cacheLength:50,createPseudo:bn,match:Pn,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(R){return R[1]=R[1].replace(zn,Wn),R[3]=(R[3]||R[4]||R[5]||"").replace(zn,Wn),R[2]==="~="&&(R[3]=" "+R[3]+" "),R.slice(0,4)},CHILD:function(R){return R[1]=R[1].toLowerCase(),R[1].slice(0,3)==="nth"?(R[3]||Lt.error(R[0]),R[4]=+(R[4]?R[5]+(R[6]||1):2*(R[3]==="even"||R[3]==="odd")),R[5]=+(R[7]+R[8]||R[3]==="odd")):R[3]&&Lt.error(R[0]),R},PSEUDO:function(R){var O,X=!R[6]&&R[2];return Pn.CHILD.test(R[0])?null:(R[3]?R[2]=R[4]||R[5]||"":X&&Ln.test(X)&&(O=pr(X,!0))&&(O=X.indexOf(")",X.length-O)-X.length)&&(R[0]=R[0].slice(0,O),R[2]=X.slice(0,O)),R.slice(0,3))}},filter:{TAG:function(R){var O=R.replace(zn,Wn).toLowerCase();return R==="*"?function(){return!0}:function(X){return b(X,O)}},CLASS:function(R){var O=Je[R+" "];return O||(O=new RegExp("(^|"+Q+")"+R+"("+Q+"|$)"))&&Je(R,function(X){return O.test(typeof X.className=="string"&&X.className||typeof X.getAttribute<"u"&&X.getAttribute("class")||"")})},ATTR:function(R,O,X){return function(Z){var re=Lt.attr(Z,R);return re==null?O==="!=":O?(re+="",O==="="?re===X:O==="!="?re!==X:O==="^="?X&&re.indexOf(X)===0:O==="*="?X&&re.indexOf(X)>-1:O==="$="?X&&re.slice(-X.length)===X:O==="~="?(" "+re.replace(Mt," ")+" ").indexOf(X)>-1:O==="|="?re===X||re.slice(0,X.length+1)===X+"-":!1):!0}},CHILD:function(R,O,X,Z,re){var ve=R.slice(0,3)!=="nth",ye=R.slice(-4)!=="last",Oe=O==="of-type";return Z===1&&re===0?function(Ce){return!!Ce.parentNode}:function(Ce,pt,Ze){var tt,ht,Xe,Ot,dn,an=ve!==ye?"nextSibling":"previousSibling",Sn=Ce.parentNode,Dn=Oe&&Ce.nodeName.toLowerCase(),Gi=!Ze&&!Oe,cn=!1;if(Sn){if(ve){for(;an;){for(Xe=Ce;Xe=Xe[an];)if(Oe?b(Xe,Dn):Xe.nodeType===1)return!1;dn=an=R==="only"&&!dn&&"nextSibling"}return!0}if(dn=[ye?Sn.firstChild:Sn.lastChild],ye&&Gi){for(ht=Sn[ae]||(Sn[ae]={}),tt=ht[R]||[],Ot=tt[0]===K&&tt[1],cn=Ot&&tt[2],Xe=Ot&&Sn.childNodes[Ot];Xe=++Ot&&Xe&&Xe[an]||(cn=Ot=0)||dn.pop();)if(Xe.nodeType===1&&++cn&&Xe===Ce){ht[R]=[K,Ot,cn];break}}else if(Gi&&(ht=Ce[ae]||(Ce[ae]={}),tt=ht[R]||[],Ot=tt[0]===K&&tt[1],cn=Ot),cn===!1)for(;(Xe=++Ot&&Xe&&Xe[an]||(cn=Ot=0)||dn.pop())&&!((Oe?b(Xe,Dn):Xe.nodeType===1)&&++cn&&(Gi&&(ht=Xe[ae]||(Xe[ae]={}),ht[R]=[K,cn]),Xe===Ce)););return cn-=re,cn===Z||cn%Z===0&&cn/Z>=0}}},PSEUDO:function(R,O){var X,Z=r.pseudos[R]||r.setFilters[R.toLowerCase()]||Lt.error("unsupported pseudo: "+R);return Z[ae]?Z(O):Z.length>1?(X=[R,R,"",O],r.setFilters.hasOwnProperty(R.toLowerCase())?bn(function(re,ve){for(var ye,Oe=Z(re,O),Ce=Oe.length;Ce--;)ye=g.call(re,Oe[Ce]),re[ye]=!(ve[ye]=Oe[Ce])}):function(re){return Z(re,0,X)}):Z}},pseudos:{not:bn(function(R){var O=[],X=[],Z=ba(R.replace(fe,"$1"));return Z[ae]?bn(function(re,ve,ye,Oe){for(var Ce,pt=Z(re,null,Oe,[]),Ze=re.length;Ze--;)(Ce=pt[Ze])&&(re[Ze]=!(ve[Ze]=Ce))}):function(re,ve,ye){return O[0]=re,Z(O,null,ye,X),O[0]=null,!X.pop()}}),has:bn(function(R){return function(O){return Lt(R,O).length>0}}),contains:bn(function(R){return R=R.replace(zn,Wn),function(O){return(O.textContent||o.text(O)).indexOf(R)>-1}}),lang:bn(function(R){return dr.test(R||"")||Lt.error("unsupported lang: "+R),R=R.replace(zn,Wn).toLowerCase(),function(O){var X;do if(X=w?O.lang:O.getAttribute("xml:lang")||O.getAttribute("lang"))return X=X.toLowerCase(),X===R||X.indexOf(R+"-")===0;while((O=O.parentNode)&&O.nodeType===1);return!1}}),target:function(R){var O=n.location&&n.location.hash;return O&&O.slice(1)===R.id},root:function(R){return R===D},focus:function(R){return R===Nl()&&_.hasFocus()&&!!(R.type||R.href||~R.tabIndex)},enabled:Qo(!1),disabled:Qo(!0),checked:function(R){return b(R,"input")&&!!R.checked||b(R,"option")&&!!R.selected},selected:function(R){return R.parentNode&&R.parentNode.selectedIndex,R.selected===!0},empty:function(R){for(R=R.firstChild;R;R=R.nextSibling)if(R.nodeType<6)return!1;return!0},parent:function(R){return!r.pseudos.empty(R)},header:function(R){return ei.test(R.nodeName)},input:function(R){return Jn.test(R.nodeName)},button:function(R){return b(R,"input")&&R.type==="button"||b(R,"button")},text:function(R){var O;return b(R,"input")&&R.type==="text"&&((O=R.getAttribute("type"))==null||O.toLowerCase()==="text")},first:hi(function(){return[0]}),last:hi(function(R,O){return[O-1]}),eq:hi(function(R,O,X){return[X<0?X+O:X]}),even:hi(function(R,O){for(var X=0;X<O;X+=2)R.push(X);return R}),odd:hi(function(R,O){for(var X=1;X<O;X+=2)R.push(X);return R}),lt:hi(function(R,O,X){var Z;for(X<0?Z=X+O:X>O?Z=O:Z=X;--Z>=0;)R.push(Z);return R}),gt:hi(function(R,O,X){for(var Z=X<0?X+O:X;++Z<O;)R.push(Z);return R})}},r.pseudos.nth=r.pseudos.eq;for(i in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})r.pseudos[i]=Ul(i);for(i in{submit:!0,reset:!0})r.pseudos[i]=Ol(i);function Jo(){}Jo.prototype=r.filters=r.pseudos,r.setFilters=new Jo;function pr(R,O){var X,Z,re,ve,ye,Oe,Ce,pt=Tt[R+" "];if(pt)return O?0:pt.slice(0);for(ye=R,Oe=[],Ce=r.preFilter;ye;){(!X||(Z=kt.exec(ye)))&&(Z&&(ye=ye.slice(Z[0].length)||ye),Oe.push(re=[])),X=!1,(Z=fr.exec(ye))&&(X=Z.shift(),re.push({value:X,type:Z[0].replace(fe," ")}),ye=ye.slice(X.length));for(ve in r.filter)(Z=Pn[ve].exec(ye))&&(!Ce[ve]||(Z=Ce[ve](Z)))&&(X=Z.shift(),re.push({value:X,type:ve,matches:Z}),ye=ye.slice(X.length));if(!X)break}return O?ye.length:ye?Lt.error(R):Tt(R,Oe).slice(0)}function Ir(R){for(var O=0,X=R.length,Z="";O<X;O++)Z+=R[O].value;return Z}function Nr(R,O,X){var Z=O.dir,re=O.next,ve=re||Z,ye=X&&ve==="parentNode",Oe=pe++;return O.first?function(Ce,pt,Ze){for(;Ce=Ce[Z];)if(Ce.nodeType===1||ye)return R(Ce,pt,Ze);return!1}:function(Ce,pt,Ze){var tt,ht,Xe=[K,Oe];if(Ze){for(;Ce=Ce[Z];)if((Ce.nodeType===1||ye)&&R(Ce,pt,Ze))return!0}else for(;Ce=Ce[Z];)if(Ce.nodeType===1||ye)if(ht=Ce[ae]||(Ce[ae]={}),re&&b(Ce,re))Ce=Ce[Z]||Ce;else{if((tt=ht[ve])&&tt[0]===K&&tt[1]===Oe)return Xe[2]=tt[2];if(ht[ve]=Xe,Xe[2]=R(Ce,pt,Ze))return!0}return!1}}function xa(R){return R.length>1?function(O,X,Z){for(var re=R.length;re--;)if(!R[re](O,X,Z))return!1;return!0}:R[0]}function Fl(R,O,X){for(var Z=0,re=O.length;Z<re;Z++)Lt(R,O[Z],X);return X}function Ur(R,O,X,Z,re){for(var ve,ye=[],Oe=0,Ce=R.length,pt=O!=null;Oe<Ce;Oe++)(ve=R[Oe])&&(!X||X(ve,Z,re))&&(ye.push(ve),pt&&O.push(Oe));return ye}function Ma(R,O,X,Z,re,ve){return Z&&!Z[ae]&&(Z=Ma(Z)),re&&!re[ae]&&(re=Ma(re,ve)),bn(function(ye,Oe,Ce,pt){var Ze,tt,ht,Xe,Ot=[],dn=[],an=Oe.length,Sn=ye||Fl(O||"*",Ce.nodeType?[Ce]:Ce,[]),Dn=R&&(ye||!O)?Ur(Sn,Ot,R,Ce,pt):Sn;if(X?(Xe=re||(ye?R:an||Z)?[]:Oe,X(Dn,Xe,Ce,pt)):Xe=Dn,Z)for(Ze=Ur(Xe,dn),Z(Ze,[],Ce,pt),tt=Ze.length;tt--;)(ht=Ze[tt])&&(Xe[dn[tt]]=!(Dn[dn[tt]]=ht));if(ye){if(re||R){if(re){for(Ze=[],tt=Xe.length;tt--;)(ht=Xe[tt])&&Ze.push(Dn[tt]=ht);re(null,Xe=[],Ze,pt)}for(tt=Xe.length;tt--;)(ht=Xe[tt])&&(Ze=re?g.call(ye,ht):Ot[tt])>-1&&(ye[Ze]=!(Oe[Ze]=ht))}}else Xe=Ur(Xe===Oe?Xe.splice(an,Xe.length):Xe),re?re(null,Oe,Xe,pt):h.apply(Oe,Xe)})}function Aa(R){for(var O,X,Z,re=R.length,ve=r.relative[R[0].type],ye=ve||r.relative[" "],Oe=ve?1:0,Ce=Nr(function(tt){return tt===O},ye,!0),pt=Nr(function(tt){return g.call(O,tt)>-1},ye,!0),Ze=[function(tt,ht,Xe){var Ot=!ve&&(Xe||ht!=s)||((O=ht).nodeType?Ce(tt,ht,Xe):pt(tt,ht,Xe));return O=null,Ot}];Oe<re;Oe++)if(X=r.relative[R[Oe].type])Ze=[Nr(xa(Ze),X)];else{if(X=r.filter[R[Oe].type].apply(null,R[Oe].matches),X[ae]){for(Z=++Oe;Z<re&&!r.relative[R[Z].type];Z++);return Ma(Oe>1&&xa(Ze),Oe>1&&Ir(R.slice(0,Oe-1).concat({value:R[Oe-2].type===" "?"*":""})).replace(fe,"$1"),X,Oe<Z&&Aa(R.slice(Oe,Z)),Z<re&&Aa(R=R.slice(Z)),Z<re&&Ir(R))}Ze.push(X)}return xa(Ze)}function Hl(R,O){var X=O.length>0,Z=R.length>0,re=function(ve,ye,Oe,Ce,pt){var Ze,tt,ht,Xe=0,Ot="0",dn=ve&&[],an=[],Sn=s,Dn=ve||Z&&r.find.TAG("*",pt),Gi=K+=Sn==null?1:Math.random()||.1,cn=Dn.length;for(pt&&(s=ye==_||ye||pt);Ot!==cn&&(Ze=Dn[Ot])!=null;Ot++){if(Z&&Ze){for(tt=0,!ye&&Ze.ownerDocument!=_&&(ti(Ze),Oe=!w);ht=R[tt++];)if(ht(Ze,ye||_,Oe)){h.call(Ce,Ze);break}pt&&(K=Gi)}X&&((Ze=!ht&&Ze)&&Xe--,ve&&dn.push(Ze))}if(Xe+=Ot,X&&Ot!==Xe){for(tt=0;ht=O[tt++];)ht(dn,an,ye,Oe);if(ve){if(Xe>0)for(;Ot--;)dn[Ot]||an[Ot]||(an[Ot]=M.call(Ce));an=Ur(an)}h.apply(Ce,an),pt&&!ve&&an.length>0&&Xe+O.length>1&&o.uniqueSort(Ce)}return pt&&(K=Gi,s=Sn),dn};return X?bn(re):re}function ba(R,O){var X,Z=[],re=[],ve=rt[R+" "];if(!ve){for(O||(O=pr(R)),X=O.length;X--;)ve=Aa(O[X]),ve[ae]?Z.push(ve):re.push(ve);ve=rt(R,Hl(re,Z)),ve.selector=R}return ve}function es(R,O,X,Z){var re,ve,ye,Oe,Ce,pt=typeof R=="function"&&R,Ze=!Z&&pr(R=pt.selector||R);if(X=X||[],Ze.length===1){if(ve=Ze[0]=Ze[0].slice(0),ve.length>2&&(ye=ve[0]).type==="ID"&&O.nodeType===9&&w&&r.relative[ve[1].type]){if(O=(r.find.ID(ye.matches[0].replace(zn,Wn),O)||[])[0],O)pt&&(O=O.parentNode);else return X;R=R.slice(ve.shift().value.length)}for(re=Pn.needsContext.test(R)?0:ve.length;re--&&(ye=ve[re],!r.relative[Oe=ye.type]);)if((Ce=r.find[Oe])&&(Z=Ce(ye.matches[0].replace(zn,Wn),Sa.test(ve[0].type)&&Ta(O.parentNode)||O))){if(ve.splice(re,1),R=Z.length&&Ir(ve),!R)return h.apply(X,Z),X;break}}return(pt||ba(R,Ze))(Z,O,!w,X,!O||Sa.test(R)&&Ta(O.parentNode)||O),X}N.sortStable=ae.split("").sort(qt).join("")===ae,ti(),N.sortDetached=Bi(function(R){return R.compareDocumentPosition(_.createElement("fieldset"))&1}),o.find=Lt,o.expr[":"]=o.expr.pseudos,o.unique=o.uniqueSort,Lt.compile=ba,Lt.select=es,Lt.setDocument=ti,Lt.tokenize=pr,Lt.escape=o.escapeSelector,Lt.getText=o.text,Lt.isXML=o.isXMLDoc,Lt.selectors=o.expr,Lt.support=o.support,Lt.uniqueSort=o.uniqueSort})();var Ue=function(i,r,s){for(var u=[],p=s!==void 0;(i=i[r])&&i.nodeType!==9;)if(i.nodeType===1){if(p&&o(i).is(s))break;u.push(i)}return u},Ke=function(i,r){for(var s=[];i;i=i.nextSibling)i.nodeType===1&&i!==r&&s.push(i);return s},it=o.expr.match.needsContext,xt=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function Nt(i,r,s){return I(r)?o.grep(i,function(u,p){return!!r.call(u,p,u)!==s}):r.nodeType?o.grep(i,function(u){return u===r!==s}):typeof r!="string"?o.grep(i,function(u){return g.call(r,u)>-1!==s}):o.filter(r,i,s)}o.filter=function(i,r,s){var u=r[0];return s&&(i=":not("+i+")"),r.length===1&&u.nodeType===1?o.find.matchesSelector(u,i)?[u]:[]:o.find.matches(i,o.grep(r,function(p){return p.nodeType===1}))},o.fn.extend({find:function(i){var r,s,u=this.length,p=this;if(typeof i!="string")return this.pushStack(o(i).filter(function(){for(r=0;r<u;r++)if(o.contains(p[r],this))return!0}));for(s=this.pushStack([]),r=0;r<u;r++)o.find(i,p[r],s);return u>1?o.uniqueSort(s):s},filter:function(i){return this.pushStack(Nt(this,i||[],!1))},not:function(i){return this.pushStack(Nt(this,i||[],!0))},is:function(i){return!!Nt(this,typeof i=="string"&&it.test(i)?o(i):i||[],!1).length}});var ce,Ee=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,Ne=o.fn.init=function(i,r,s){var u,p;if(!i)return this;if(s=s||ce,typeof i=="string")if(i[0]==="<"&&i[i.length-1]===">"&&i.length>=3?u=[null,i,null]:u=Ee.exec(i),u&&(u[1]||!r))if(u[1]){if(r=r instanceof o?r[0]:r,o.merge(this,o.parseHTML(u[1],r&&r.nodeType?r.ownerDocument||r:m,!0)),xt.test(u[1])&&o.isPlainObject(r))for(u in r)I(this[u])?this[u](r[u]):this.attr(u,r[u]);return this}else return p=m.getElementById(u[2]),p&&(this[0]=p,this.length=1),this;else return!r||r.jquery?(r||s).find(i):this.constructor(r).find(i);else{if(i.nodeType)return this[0]=i,this.length=1,this;if(I(i))return s.ready!==void 0?s.ready(i):i(o)}return o.makeArray(i,this)};Ne.prototype=o.fn,ce=o(m);var Me=/^(?:parents|prev(?:Until|All))/,qe={children:!0,contents:!0,next:!0,prev:!0};o.fn.extend({has:function(i){var r=o(i,this),s=r.length;return this.filter(function(){for(var u=0;u<s;u++)if(o.contains(this,r[u]))return!0})},closest:function(i,r){var s,u=0,p=this.length,h=[],_=typeof i!="string"&&o(i);if(!it.test(i)){for(;u<p;u++)for(s=this[u];s&&s!==r;s=s.parentNode)if(s.nodeType<11&&(_?_.index(s)>-1:s.nodeType===1&&o.find.matchesSelector(s,i))){h.push(s);break}}return this.pushStack(h.length>1?o.uniqueSort(h):h)},index:function(i){return i?typeof i=="string"?g.call(o(i),this[0]):g.call(this,i.jquery?i[0]:i):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(i,r){return this.pushStack(o.uniqueSort(o.merge(this.get(),o(i,r))))},addBack:function(i){return this.add(i==null?this.prevObject:this.prevObject.filter(i))}});function Et(i,r){for(;(i=i[r])&&i.nodeType!==1;);return i}o.each({parent:function(i){var r=i.parentNode;return r&&r.nodeType!==11?r:null},parents:function(i){return Ue(i,"parentNode")},parentsUntil:function(i,r,s){return Ue(i,"parentNode",s)},next:function(i){return Et(i,"nextSibling")},prev:function(i){return Et(i,"previousSibling")},nextAll:function(i){return Ue(i,"nextSibling")},prevAll:function(i){return Ue(i,"previousSibling")},nextUntil:function(i,r,s){return Ue(i,"nextSibling",s)},prevUntil:function(i,r,s){return Ue(i,"previousSibling",s)},siblings:function(i){return Ke((i.parentNode||{}).firstChild,i)},children:function(i){return Ke(i.firstChild)},contents:function(i){return i.contentDocument!=null&&c(i.contentDocument)?i.contentDocument:(b(i,"template")&&(i=i.content||i),o.merge([],i.childNodes))}},function(i,r){o.fn[i]=function(s,u){var p=o.map(this,r,s);return i.slice(-5)!=="Until"&&(u=s),u&&typeof u=="string"&&(p=o.filter(u,p)),this.length>1&&(qe[i]||o.uniqueSort(p),Me.test(i)&&p.reverse()),this.pushStack(p)}});var He=/[^\x20\t\r\n\f]+/g;function Bt(i){var r={};return o.each(i.match(He)||[],function(s,u){r[u]=!0}),r}o.Callbacks=function(i){i=typeof i=="string"?Bt(i):o.extend({},i);var r,s,u,p,h=[],_=[],D=-1,w=function(){for(p=p||i.once,u=r=!0;_.length;D=-1)for(s=_.shift();++D<h.length;)h[D].apply(s[0],s[1])===!1&&i.stopOnFalse&&(D=h.length,s=!1);i.memory||(s=!1),r=!1,p&&(s?h=[]:h="")},H={add:function(){return h&&(s&&!r&&(D=h.length-1,_.push(s)),function J(ae){o.each(ae,function(K,pe){I(pe)?(!i.unique||!H.has(pe))&&h.push(pe):pe&&pe.length&&P(pe)!=="string"&&J(pe)})}(arguments),s&&!r&&w()),this},remove:function(){return o.each(arguments,function(J,ae){for(var K;(K=o.inArray(ae,h,K))>-1;)h.splice(K,1),K<=D&&D--}),this},has:function(J){return J?o.inArray(J,h)>-1:h.length>0},empty:function(){return h&&(h=[]),this},disable:function(){return p=_=[],h=s="",this},disabled:function(){return!h},lock:function(){return p=_=[],!s&&!r&&(h=s=""),this},locked:function(){return!!p},fireWith:function(J,ae){return p||(ae=ae||[],ae=[J,ae.slice?ae.slice():ae],_.push(ae),r||w()),this},fire:function(){return H.fireWith(this,arguments),this},fired:function(){return!!u}};return H};function Ct(i){return i}function ot(i){throw i}function U(i,r,s,u){var p;try{i&&I(p=i.promise)?p.call(i).done(r).fail(s):i&&I(p=i.then)?p.call(i,r,s):r.apply(void 0,[i].slice(u))}catch(h){s.apply(void 0,[h])}}o.extend({Deferred:function(i){var r=[["notify","progress",o.Callbacks("memory"),o.Callbacks("memory"),2],["resolve","done",o.Callbacks("once memory"),o.Callbacks("once memory"),0,"resolved"],["reject","fail",o.Callbacks("once memory"),o.Callbacks("once memory"),1,"rejected"]],s="pending",u={state:function(){return s},always:function(){return p.done(arguments).fail(arguments),this},catch:function(h){return u.then(null,h)},pipe:function(){var h=arguments;return o.Deferred(function(_){o.each(r,function(D,w){var H=I(h[w[4]])&&h[w[4]];p[w[1]](function(){var J=H&&H.apply(this,arguments);J&&I(J.promise)?J.promise().progress(_.notify).done(_.resolve).fail(_.reject):_[w[0]+"With"](this,H?[J]:arguments)})}),h=null}).promise()},then:function(h,_,D){var w=0;function H(J,ae,K,pe){return function(){var Je=this,Tt=arguments,rt=function(){var qt,Cn;if(!(J<w)){if(qt=K.apply(Je,Tt),qt===ae.promise())throw new TypeError("Thenable self-resolution");Cn=qt&&(typeof qt=="object"||typeof qt=="function")&&qt.then,I(Cn)?pe?Cn.call(qt,H(w,ae,Ct,pe),H(w,ae,ot,pe)):(w++,Cn.call(qt,H(w,ae,Ct,pe),H(w,ae,ot,pe),H(w,ae,Ct,ae.notifyWith))):(K!==Ct&&(Je=void 0,Tt=[qt]),(pe||ae.resolveWith)(Je,Tt))}},tn=pe?rt:function(){try{rt()}catch(qt){o.Deferred.exceptionHook&&o.Deferred.exceptionHook(qt,tn.error),J+1>=w&&(K!==ot&&(Je=void 0,Tt=[qt]),ae.rejectWith(Je,Tt))}};J?tn():(o.Deferred.getErrorHook?tn.error=o.Deferred.getErrorHook():o.Deferred.getStackHook&&(tn.error=o.Deferred.getStackHook()),n.setTimeout(tn))}}return o.Deferred(function(J){r[0][3].add(H(0,J,I(D)?D:Ct,J.notifyWith)),r[1][3].add(H(0,J,I(h)?h:Ct)),r[2][3].add(H(0,J,I(_)?_:ot))}).promise()},promise:function(h){return h!=null?o.extend(h,u):u}},p={};return o.each(r,function(h,_){var D=_[2],w=_[5];u[_[1]]=D.add,w&&D.add(function(){s=w},r[3-h][2].disable,r[3-h][3].disable,r[0][2].lock,r[0][3].lock),D.add(_[3].fire),p[_[0]]=function(){return p[_[0]+"With"](this===p?void 0:this,arguments),this},p[_[0]+"With"]=D.fireWith}),u.promise(p),i&&i.call(p,p),p},when:function(i){var r=arguments.length,s=r,u=Array(s),p=l.call(arguments),h=o.Deferred(),_=function(D){return function(w){u[D]=this,p[D]=arguments.length>1?l.call(arguments):w,--r||h.resolveWith(u,p)}};if(r<=1&&(U(i,h.done(_(s)).resolve,h.reject,!r),h.state()==="pending"||I(p[s]&&p[s].then)))return h.then();for(;s--;)U(p[s],_(s),h.reject);return h.promise()}});var ln=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;o.Deferred.exceptionHook=function(i,r){n.console&&n.console.warn&&i&&ln.test(i.name)&&n.console.warn("jQuery.Deferred exception: "+i.message,i.stack,r)},o.readyException=function(i){n.setTimeout(function(){throw i})};var ut=o.Deferred();o.fn.ready=function(i){return ut.then(i).catch(function(r){o.readyException(r)}),this},o.extend({isReady:!1,readyWait:1,ready:function(i){(i===!0?--o.readyWait:o.isReady)||(o.isReady=!0,!(i!==!0&&--o.readyWait>0)&&ut.resolveWith(m,[o]))}}),o.ready.then=ut.then;function st(){m.removeEventListener("DOMContentLoaded",st),n.removeEventListener("load",st),o.ready()}m.readyState==="complete"||m.readyState!=="loading"&&!m.documentElement.doScroll?n.setTimeout(o.ready):(m.addEventListener("DOMContentLoaded",st),n.addEventListener("load",st));var Ie=function(i,r,s,u,p,h,_){var D=0,w=i.length,H=s==null;if(P(s)==="object"){p=!0;for(D in s)Ie(i,r,D,s[D],!0,h,_)}else if(u!==void 0&&(p=!0,I(u)||(_=!0),H&&(_?(r.call(i,u),r=null):(H=r,r=function(J,ae,K){return H.call(o(J),K)})),r))for(;D<w;D++)r(i[D],s,_?u:u.call(i[D],D,r(i[D],s)));return p?i:H?r.call(i):w?r(i[0],s):h},Dt=/^-ms-/,Ge=/-([a-z])/g;function C(i,r){return r.toUpperCase()}function v(i){return i.replace(Dt,"ms-").replace(Ge,C)}var q=function(i){return i.nodeType===1||i.nodeType===9||!+i.nodeType};function se(){this.expando=o.expando+se.uid++}se.uid=1,se.prototype={cache:function(i){var r=i[this.expando];return r||(r={},q(i)&&(i.nodeType?i[this.expando]=r:Object.defineProperty(i,this.expando,{value:r,configurable:!0}))),r},set:function(i,r,s){var u,p=this.cache(i);if(typeof r=="string")p[v(r)]=s;else for(u in r)p[v(u)]=r[u];return p},get:function(i,r){return r===void 0?this.cache(i):i[this.expando]&&i[this.expando][v(r)]},access:function(i,r,s){return r===void 0||r&&typeof r=="string"&&s===void 0?this.get(i,r):(this.set(i,r,s),s!==void 0?s:r)},remove:function(i,r){var s,u=i[this.expando];if(u!==void 0){if(r!==void 0)for(Array.isArray(r)?r=r.map(v):(r=v(r),r=r in u?[r]:r.match(He)||[]),s=r.length;s--;)delete u[r[s]];(r===void 0||o.isEmptyObject(u))&&(i.nodeType?i[this.expando]=void 0:delete i[this.expando])}},hasData:function(i){var r=i[this.expando];return r!==void 0&&!o.isEmptyObject(r)}};var j=new se,te=new se,Fe=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Ae=/[A-Z]/g;function je(i){return i==="true"?!0:i==="false"?!1:i==="null"?null:i===+i+""?+i:Fe.test(i)?JSON.parse(i):i}function Ye(i,r,s){var u;if(s===void 0&&i.nodeType===1)if(u="data-"+r.replace(Ae,"-$&").toLowerCase(),s=i.getAttribute(u),typeof s=="string"){try{s=je(s)}catch{}te.set(i,r,s)}else s=void 0;return s}o.extend({hasData:function(i){return te.hasData(i)||j.hasData(i)},data:function(i,r,s){return te.access(i,r,s)},removeData:function(i,r){te.remove(i,r)},_data:function(i,r,s){return j.access(i,r,s)},_removeData:function(i,r){j.remove(i,r)}}),o.fn.extend({data:function(i,r){var s,u,p,h=this[0],_=h&&h.attributes;if(i===void 0){if(this.length&&(p=te.get(h),h.nodeType===1&&!j.get(h,"hasDataAttrs"))){for(s=_.length;s--;)_[s]&&(u=_[s].name,u.indexOf("data-")===0&&(u=v(u.slice(5)),Ye(h,u,p[u])));j.set(h,"hasDataAttrs",!0)}return p}return typeof i=="object"?this.each(function(){te.set(this,i)}):Ie(this,function(D){var w;if(h&&D===void 0)return w=te.get(h,i),w!==void 0||(w=Ye(h,i),w!==void 0)?w:void 0;this.each(function(){te.set(this,i,D)})},null,r,arguments.length>1,null,!0)},removeData:function(i){return this.each(function(){te.remove(this,i)})}}),o.extend({queue:function(i,r,s){var u;if(i)return r=(r||"fx")+"queue",u=j.get(i,r),s&&(!u||Array.isArray(s)?u=j.access(i,r,o.makeArray(s)):u.push(s)),u||[]},dequeue:function(i,r){r=r||"fx";var s=o.queue(i,r),u=s.length,p=s.shift(),h=o._queueHooks(i,r),_=function(){o.dequeue(i,r)};p==="inprogress"&&(p=s.shift(),u--),p&&(r==="fx"&&s.unshift("inprogress"),delete h.stop,p.call(i,_,h)),!u&&h&&h.empty.fire()},_queueHooks:function(i,r){var s=r+"queueHooks";return j.get(i,s)||j.access(i,s,{empty:o.Callbacks("once memory").add(function(){j.remove(i,[r+"queue",s])})})}}),o.fn.extend({queue:function(i,r){var s=2;return typeof i!="string"&&(r=i,i="fx",s--),arguments.length<s?o.queue(this[0],i):r===void 0?this:this.each(function(){var u=o.queue(this,i,r);o._queueHooks(this,i),i==="fx"&&u[0]!=="inprogress"&&o.dequeue(this,i)})},dequeue:function(i){return this.each(function(){o.dequeue(this,i)})},clearQueue:function(i){return this.queue(i||"fx",[])},promise:function(i,r){var s,u=1,p=o.Deferred(),h=this,_=this.length,D=function(){--u||p.resolveWith(h,[h])};for(typeof i!="string"&&(r=i,i=void 0),i=i||"fx";_--;)s=j.get(h[_],i+"queueHooks"),s&&s.empty&&(u++,s.empty.add(D));return D(),p.promise(r)}});var he=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Le=new RegExp("^(?:([+-])=|)("+he+")([a-z%]*)$","i"),Be=["Top","Right","Bottom","Left"],We=m.documentElement,we=function(i){return o.contains(i.ownerDocument,i)},gt={composed:!0};We.getRootNode&&(we=function(i){return o.contains(i.ownerDocument,i)||i.getRootNode(gt)===i.ownerDocument});var et=function(i,r){return i=r||i,i.style.display==="none"||i.style.display===""&&we(i)&&o.css(i,"display")==="none"};function wt(i,r,s,u){var p,h,_=20,D=u?function(){return u.cur()}:function(){return o.css(i,r,"")},w=D(),H=s&&s[3]||(o.cssNumber[r]?"":"px"),J=i.nodeType&&(o.cssNumber[r]||H!=="px"&&+w)&&Le.exec(o.css(i,r));if(J&&J[3]!==H){for(w=w/2,H=H||J[3],J=+w||1;_--;)o.style(i,r,J+H),(1-h)*(1-(h=D()/w||.5))<=0&&(_=0),J=J/h;J=J*2,o.style(i,r,J+H),s=s||[]}return s&&(J=+J||+w||0,p=s[1]?J+(s[1]+1)*s[2]:+s[2],u&&(u.unit=H,u.start=J,u.end=p)),p}var B={};function be(i){var r,s=i.ownerDocument,u=i.nodeName,p=B[u];return p||(r=s.body.appendChild(s.createElement(u)),p=o.css(r,"display"),r.parentNode.removeChild(r),p==="none"&&(p="block"),B[u]=p,p)}function ee(i,r){for(var s,u,p=[],h=0,_=i.length;h<_;h++)u=i[h],u.style&&(s=u.style.display,r?(s==="none"&&(p[h]=j.get(u,"display")||null,p[h]||(u.style.display="")),u.style.display===""&&et(u)&&(p[h]=be(u))):s!=="none"&&(p[h]="none",j.set(u,"display",s)));for(h=0;h<_;h++)p[h]!=null&&(i[h].style.display=p[h]);return i}o.fn.extend({show:function(){return ee(this,!0)},hide:function(){return ee(this)},toggle:function(i){return typeof i=="boolean"?i?this.show():this.hide():this.each(function(){et(this)?o(this).show():o(this).hide()})}});var le=/^(?:checkbox|radio)$/i,Re=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,xe=/^$|^module$|\/(?:java|ecma)script/i;(function(){var i=m.createDocumentFragment(),r=i.appendChild(m.createElement("div")),s=m.createElement("input");s.setAttribute("type","radio"),s.setAttribute("checked","checked"),s.setAttribute("name","t"),r.appendChild(s),N.checkClone=r.cloneNode(!0).cloneNode(!0).lastChild.checked,r.innerHTML="<textarea>x</textarea>",N.noCloneChecked=!!r.cloneNode(!0).lastChild.defaultValue,r.innerHTML="<option></option>",N.option=!!r.lastChild})();var ze={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};ze.tbody=ze.tfoot=ze.colgroup=ze.caption=ze.thead,ze.th=ze.td,N.option||(ze.optgroup=ze.option=[1,"<select multiple='multiple'>","</select>"]);function ft(i,r){var s;return typeof i.getElementsByTagName<"u"?s=i.getElementsByTagName(r||"*"):typeof i.querySelectorAll<"u"?s=i.querySelectorAll(r||"*"):s=[],r===void 0||r&&b(i,r)?o.merge([i],s):s}function zt(i,r){for(var s=0,u=i.length;s<u;s++)j.set(i[s],"globalEval",!r||j.get(r[s],"globalEval"))}var Rt=/<|&#?\w+;/;function un(i,r,s,u,p){for(var h,_,D,w,H,J,ae=r.createDocumentFragment(),K=[],pe=0,Je=i.length;pe<Je;pe++)if(h=i[pe],h||h===0)if(P(h)==="object")o.merge(K,h.nodeType?[h]:h);else if(!Rt.test(h))K.push(r.createTextNode(h));else{for(_=_||ae.appendChild(r.createElement("div")),D=(Re.exec(h)||["",""])[1].toLowerCase(),w=ze[D]||ze._default,_.innerHTML=w[1]+o.htmlPrefilter(h)+w[2],J=w[0];J--;)_=_.lastChild;o.merge(K,_.childNodes),_=ae.firstChild,_.textContent=""}for(ae.textContent="",pe=0;h=K[pe++];){if(u&&o.inArray(h,u)>-1){p&&p.push(h);continue}if(H=we(h),_=ft(ae.appendChild(h),"script"),H&&zt(_),s)for(J=0;h=_[J++];)xe.test(h.type||"")&&s.push(h)}return ae}var vn=/^([^.]*)(?:\.(.+)|)/;function Bn(){return!0}function Gn(){return!1}function An(i,r,s,u,p,h){var _,D;if(typeof r=="object"){typeof s!="string"&&(u=u||s,s=void 0);for(D in r)An(i,D,s,u,r[D],h);return i}if(u==null&&p==null?(p=s,u=s=void 0):p==null&&(typeof s=="string"?(p=u,u=void 0):(p=u,u=s,s=void 0)),p===!1)p=Gn;else if(!p)return i;return h===1&&(_=p,p=function(w){return o().off(w),_.apply(this,arguments)},p.guid=_.guid||(_.guid=o.guid++)),i.each(function(){o.event.add(this,r,p,u,s)})}o.event={global:{},add:function(i,r,s,u,p){var h,_,D,w,H,J,ae,K,pe,Je,Tt,rt=j.get(i);if(q(i))for(s.handler&&(h=s,s=h.handler,p=h.selector),p&&o.find.matchesSelector(We,p),s.guid||(s.guid=o.guid++),(w=rt.events)||(w=rt.events=Object.create(null)),(_=rt.handle)||(_=rt.handle=function(tn){return typeof o<"u"&&o.event.triggered!==tn.type?o.event.dispatch.apply(i,arguments):void 0}),r=(r||"").match(He)||[""],H=r.length;H--;)D=vn.exec(r[H])||[],pe=Tt=D[1],Je=(D[2]||"").split(".").sort(),pe&&(ae=o.event.special[pe]||{},pe=(p?ae.delegateType:ae.bindType)||pe,ae=o.event.special[pe]||{},J=o.extend({type:pe,origType:Tt,data:u,handler:s,guid:s.guid,selector:p,needsContext:p&&o.expr.match.needsContext.test(p),namespace:Je.join(".")},h),(K=w[pe])||(K=w[pe]=[],K.delegateCount=0,(!ae.setup||ae.setup.call(i,u,Je,_)===!1)&&i.addEventListener&&i.addEventListener(pe,_)),ae.add&&(ae.add.call(i,J),J.handler.guid||(J.handler.guid=s.guid)),p?K.splice(K.delegateCount++,0,J):K.push(J),o.event.global[pe]=!0)},remove:function(i,r,s,u,p){var h,_,D,w,H,J,ae,K,pe,Je,Tt,rt=j.hasData(i)&&j.get(i);if(!(!rt||!(w=rt.events))){for(r=(r||"").match(He)||[""],H=r.length;H--;){if(D=vn.exec(r[H])||[],pe=Tt=D[1],Je=(D[2]||"").split(".").sort(),!pe){for(pe in w)o.event.remove(i,pe+r[H],s,u,!0);continue}for(ae=o.event.special[pe]||{},pe=(u?ae.delegateType:ae.bindType)||pe,K=w[pe]||[],D=D[2]&&new RegExp("(^|\\.)"+Je.join("\\.(?:.*\\.|)")+"(\\.|$)"),_=h=K.length;h--;)J=K[h],(p||Tt===J.origType)&&(!s||s.guid===J.guid)&&(!D||D.test(J.namespace))&&(!u||u===J.selector||u==="**"&&J.selector)&&(K.splice(h,1),J.selector&&K.delegateCount--,ae.remove&&ae.remove.call(i,J));_&&!K.length&&((!ae.teardown||ae.teardown.call(i,Je,rt.handle)===!1)&&o.removeEvent(i,pe,rt.handle),delete w[pe])}o.isEmptyObject(w)&&j.remove(i,"handle events")}},dispatch:function(i){var r,s,u,p,h,_,D=new Array(arguments.length),w=o.event.fix(i),H=(j.get(this,"events")||Object.create(null))[w.type]||[],J=o.event.special[w.type]||{};for(D[0]=w,r=1;r<arguments.length;r++)D[r]=arguments[r];if(w.delegateTarget=this,!(J.preDispatch&&J.preDispatch.call(this,w)===!1)){for(_=o.event.handlers.call(this,w,H),r=0;(p=_[r++])&&!w.isPropagationStopped();)for(w.currentTarget=p.elem,s=0;(h=p.handlers[s++])&&!w.isImmediatePropagationStopped();)(!w.rnamespace||h.namespace===!1||w.rnamespace.test(h.namespace))&&(w.handleObj=h,w.data=h.data,u=((o.event.special[h.origType]||{}).handle||h.handler).apply(p.elem,D),u!==void 0&&(w.result=u)===!1&&(w.preventDefault(),w.stopPropagation()));return J.postDispatch&&J.postDispatch.call(this,w),w.result}},handlers:function(i,r){var s,u,p,h,_,D=[],w=r.delegateCount,H=i.target;if(w&&H.nodeType&&!(i.type==="click"&&i.button>=1)){for(;H!==this;H=H.parentNode||this)if(H.nodeType===1&&!(i.type==="click"&&H.disabled===!0)){for(h=[],_={},s=0;s<w;s++)u=r[s],p=u.selector+" ",_[p]===void 0&&(_[p]=u.needsContext?o(p,this).index(H)>-1:o.find(p,this,null,[H]).length),_[p]&&h.push(u);h.length&&D.push({elem:H,handlers:h})}}return H=this,w<r.length&&D.push({elem:H,handlers:r.slice(w)}),D},addProp:function(i,r){Object.defineProperty(o.Event.prototype,i,{enumerable:!0,configurable:!0,get:I(r)?function(){if(this.originalEvent)return r(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[i]},set:function(s){Object.defineProperty(this,i,{enumerable:!0,configurable:!0,writable:!0,value:s})}})},fix:function(i){return i[o.expando]?i:new o.Event(i)},special:{load:{noBubble:!0},click:{setup:function(i){var r=this||i;return le.test(r.type)&&r.click&&b(r,"input")&&$n(r,"click",!0),!1},trigger:function(i){var r=this||i;return le.test(r.type)&&r.click&&b(r,"input")&&$n(r,"click"),!0},_default:function(i){var r=i.target;return le.test(r.type)&&r.click&&b(r,"input")&&j.get(r,"click")||b(r,"a")}},beforeunload:{postDispatch:function(i){i.result!==void 0&&i.originalEvent&&(i.originalEvent.returnValue=i.result)}}}};function $n(i,r,s){if(!s){j.get(i,r)===void 0&&o.event.add(i,r,Bn);return}j.set(i,r,!1),o.event.add(i,r,{namespace:!1,handler:function(u){var p,h=j.get(this,r);if(u.isTrigger&1&&this[r]){if(h)(o.event.special[r]||{}).delegateType&&u.stopPropagation();else if(h=l.call(arguments),j.set(this,r,h),this[r](),p=j.get(this,r),j.set(this,r,!1),h!==p)return u.stopImmediatePropagation(),u.preventDefault(),p}else h&&(j.set(this,r,o.event.trigger(h[0],h.slice(1),this)),u.stopPropagation(),u.isImmediatePropagationStopped=Bn)}})}o.removeEvent=function(i,r,s){i.removeEventListener&&i.removeEventListener(r,s)},o.Event=function(i,r){if(!(this instanceof o.Event))return new o.Event(i,r);i&&i.type?(this.originalEvent=i,this.type=i.type,this.isDefaultPrevented=i.defaultPrevented||i.defaultPrevented===void 0&&i.returnValue===!1?Bn:Gn,this.target=i.target&&i.target.nodeType===3?i.target.parentNode:i.target,this.currentTarget=i.currentTarget,this.relatedTarget=i.relatedTarget):this.type=i,r&&o.extend(this,r),this.timeStamp=i&&i.timeStamp||Date.now(),this[o.expando]=!0},o.Event.prototype={constructor:o.Event,isDefaultPrevented:Gn,isPropagationStopped:Gn,isImmediatePropagationStopped:Gn,isSimulated:!1,preventDefault:function(){var i=this.originalEvent;this.isDefaultPrevented=Bn,i&&!this.isSimulated&&i.preventDefault()},stopPropagation:function(){var i=this.originalEvent;this.isPropagationStopped=Bn,i&&!this.isSimulated&&i.stopPropagation()},stopImmediatePropagation:function(){var i=this.originalEvent;this.isImmediatePropagationStopped=Bn,i&&!this.isSimulated&&i.stopImmediatePropagation(),this.stopPropagation()}},o.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,char:!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},o.event.addProp),o.each({focus:"focusin",blur:"focusout"},function(i,r){function s(u){if(m.documentMode){var p=j.get(this,"handle"),h=o.event.fix(u);h.type=u.type==="focusin"?"focus":"blur",h.isSimulated=!0,p(u),h.target===h.currentTarget&&p(h)}else o.event.simulate(r,u.target,o.event.fix(u))}o.event.special[i]={setup:function(){var u;if($n(this,i,!0),m.documentMode)u=j.get(this,r),u||this.addEventListener(r,s),j.set(this,r,(u||0)+1);else return!1},trigger:function(){return $n(this,i),!0},teardown:function(){var u;if(m.documentMode)u=j.get(this,r)-1,u?j.set(this,r,u):(this.removeEventListener(r,s),j.remove(this,r));else return!1},_default:function(u){return j.get(u.target,i)},delegateType:r},o.event.special[r]={setup:function(){var u=this.ownerDocument||this.document||this,p=m.documentMode?this:u,h=j.get(p,r);h||(m.documentMode?this.addEventListener(r,s):u.addEventListener(i,s,!0)),j.set(p,r,(h||0)+1)},teardown:function(){var u=this.ownerDocument||this.document||this,p=m.documentMode?this:u,h=j.get(p,r)-1;h?j.set(p,r,h):(m.documentMode?this.removeEventListener(r,s):u.removeEventListener(i,s,!0),j.remove(p,r))}}}),o.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(i,r){o.event.special[i]={delegateType:r,bindType:r,handle:function(s){var u,p=this,h=s.relatedTarget,_=s.handleObj;return(!h||h!==p&&!o.contains(p,h))&&(s.type=_.origType,u=_.handler.apply(this,arguments),s.type=r),u}}}),o.fn.extend({on:function(i,r,s,u){return An(this,i,r,s,u)},one:function(i,r,s,u){return An(this,i,r,s,u,1)},off:function(i,r,s){var u,p;if(i&&i.preventDefault&&i.handleObj)return u=i.handleObj,o(i.delegateTarget).off(u.namespace?u.origType+"."+u.namespace:u.origType,u.selector,u.handler),this;if(typeof i=="object"){for(p in i)this.off(p,r,i[p]);return this}return(r===!1||typeof r=="function")&&(s=r,r=void 0),s===!1&&(s=Gn),this.each(function(){o.event.remove(this,i,s,r)})}});var Cr=/<script|<style|<link/i,wr=/checked\s*(?:[^=]|=\s*.checked.)/i,Oi=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function rr(i,r){return b(i,"table")&&b(r.nodeType!==11?r:r.firstChild,"tr")&&o(i).children("tbody")[0]||i}function Fi(i){return i.type=(i.getAttribute("type")!==null)+"/"+i.type,i}function Lr(i){return(i.type||"").slice(0,5)==="true/"?i.type=i.type.slice(5):i.removeAttribute("type"),i}function ar(i,r){var s,u,p,h,_,D,w;if(r.nodeType===1){if(j.hasData(i)&&(h=j.get(i),w=h.events,w)){j.remove(r,"handle events");for(p in w)for(s=0,u=w[p].length;s<u;s++)o.event.add(r,p,w[p][s])}te.hasData(i)&&(_=te.access(i),D=o.extend({},_),te.set(r,D))}}function fa(i,r){var s=r.nodeName.toLowerCase();s==="input"&&le.test(i.type)?r.checked=i.checked:(s==="input"||s==="textarea")&&(r.defaultValue=i.defaultValue)}function Zn(i,r,s,u){r=f(r);var p,h,_,D,w,H,J=0,ae=i.length,K=ae-1,pe=r[0],Je=I(pe);if(Je||ae>1&&typeof pe=="string"&&!N.checkClone&&wr.test(pe))return i.each(function(Tt){var rt=i.eq(Tt);Je&&(r[0]=pe.call(this,Tt,rt.html())),Zn(rt,r,s,u)});if(ae&&(p=un(r,i[0].ownerDocument,!1,i,u),h=p.firstChild,p.childNodes.length===1&&(p=h),h||u)){for(_=o.map(ft(p,"script"),Fi),D=_.length;J<ae;J++)w=p,J!==K&&(w=o.clone(w,!0,!0),D&&o.merge(_,ft(w,"script"))),s.call(i[J],w,J);if(D)for(H=_[_.length-1].ownerDocument,o.map(_,Lr),J=0;J<D;J++)w=_[J],xe.test(w.type||"")&&!j.access(w,"globalEval")&&o.contains(H,w)&&(w.src&&(w.type||"").toLowerCase()!=="module"?o._evalUrl&&!w.noModule&&o._evalUrl(w.src,{nonce:w.nonce||w.getAttribute("nonce")},H):F(w.textContent.replace(Oi,""),w,H))}return i}function Pr(i,r,s){for(var u,p=r?o.filter(r,i):i,h=0;(u=p[h])!=null;h++)!s&&u.nodeType===1&&o.cleanData(ft(u)),u.parentNode&&(s&&we(u)&&zt(ft(u,"script")),u.parentNode.removeChild(u));return i}o.extend({htmlPrefilter:function(i){return i},clone:function(i,r,s){var u,p,h,_,D=i.cloneNode(!0),w=we(i);if(!N.noCloneChecked&&(i.nodeType===1||i.nodeType===11)&&!o.isXMLDoc(i))for(_=ft(D),h=ft(i),u=0,p=h.length;u<p;u++)fa(h[u],_[u]);if(r)if(s)for(h=h||ft(i),_=_||ft(D),u=0,p=h.length;u<p;u++)ar(h[u],_[u]);else ar(i,D);return _=ft(D,"script"),_.length>0&&zt(_,!w&&ft(i,"script")),D},cleanData:function(i){for(var r,s,u,p=o.event.special,h=0;(s=i[h])!==void 0;h++)if(q(s)){if(r=s[j.expando]){if(r.events)for(u in r.events)p[u]?o.event.remove(s,u):o.removeEvent(s,u,r.handle);s[j.expando]=void 0}s[te.expando]&&(s[te.expando]=void 0)}}}),o.fn.extend({detach:function(i){return Pr(this,i,!0)},remove:function(i){return Pr(this,i)},text:function(i){return Ie(this,function(r){return r===void 0?o.text(this):this.empty().each(function(){(this.nodeType===1||this.nodeType===11||this.nodeType===9)&&(this.textContent=r)})},null,i,arguments.length)},append:function(){return Zn(this,arguments,function(i){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=rr(this,i);r.appendChild(i)}})},prepend:function(){return Zn(this,arguments,function(i){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=rr(this,i);r.insertBefore(i,r.firstChild)}})},before:function(){return Zn(this,arguments,function(i){this.parentNode&&this.parentNode.insertBefore(i,this)})},after:function(){return Zn(this,arguments,function(i){this.parentNode&&this.parentNode.insertBefore(i,this.nextSibling)})},empty:function(){for(var i,r=0;(i=this[r])!=null;r++)i.nodeType===1&&(o.cleanData(ft(i,!1)),i.textContent="");return this},clone:function(i,r){return i=i??!1,r=r??i,this.map(function(){return o.clone(this,i,r)})},html:function(i){return Ie(this,function(r){var s=this[0]||{},u=0,p=this.length;if(r===void 0&&s.nodeType===1)return s.innerHTML;if(typeof r=="string"&&!Cr.test(r)&&!ze[(Re.exec(r)||["",""])[1].toLowerCase()]){r=o.htmlPrefilter(r);try{for(;u<p;u++)s=this[u]||{},s.nodeType===1&&(o.cleanData(ft(s,!1)),s.innerHTML=r);s=0}catch{}}s&&this.empty().append(r)},null,i,arguments.length)},replaceWith:function(){var i=[];return Zn(this,arguments,function(r){var s=this.parentNode;o.inArray(this,i)<0&&(o.cleanData(ft(this)),s&&s.replaceChild(r,this))},i)}}),o.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(i,r){o.fn[i]=function(s){for(var u,p=[],h=o(s),_=h.length-1,D=0;D<=_;D++)u=D===_?this:this.clone(!0),o(h[D])[r](u),d.apply(p,u.get());return this.pushStack(p)}});var or=new RegExp("^("+he+")(?!px)[a-z%]+$","i"),sr=/^--/,Hi=function(i){var r=i.ownerDocument.defaultView;return(!r||!r.opener)&&(r=n),r.getComputedStyle(i)},T=function(i,r,s){var u,p,h={};for(p in r)h[p]=i.style[p],i.style[p]=r[p];u=s.call(i);for(p in r)i.style[p]=h[p];return u},G=new RegExp(Be.join("|"),"i");(function(){function i(){if(H){w.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",H.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",We.appendChild(w).appendChild(H);var J=n.getComputedStyle(H);s=J.top!=="1%",D=r(J.marginLeft)===12,H.style.right="60%",h=r(J.right)===36,u=r(J.width)===36,H.style.position="absolute",p=r(H.offsetWidth/3)===12,We.removeChild(w),H=null}}function r(J){return Math.round(parseFloat(J))}var s,u,p,h,_,D,w=m.createElement("div"),H=m.createElement("div");H.style&&(H.style.backgroundClip="content-box",H.cloneNode(!0).style.backgroundClip="",N.clearCloneStyle=H.style.backgroundClip==="content-box",o.extend(N,{boxSizingReliable:function(){return i(),u},pixelBoxStyles:function(){return i(),h},pixelPosition:function(){return i(),s},reliableMarginLeft:function(){return i(),D},scrollboxSize:function(){return i(),p},reliableTrDimensions:function(){var J,ae,K,pe;return _==null&&(J=m.createElement("table"),ae=m.createElement("tr"),K=m.createElement("div"),J.style.cssText="position:absolute;left:-11111px;border-collapse:separate",ae.style.cssText="box-sizing:content-box;border:1px solid",ae.style.height="1px",K.style.height="9px",K.style.display="block",We.appendChild(J).appendChild(ae).appendChild(K),pe=n.getComputedStyle(ae),_=parseInt(pe.height,10)+parseInt(pe.borderTopWidth,10)+parseInt(pe.borderBottomWidth,10)===ae.offsetHeight,We.removeChild(J)),_}}))})();function Y(i,r,s){var u,p,h,_,D=sr.test(r),w=i.style;return s=s||Hi(i),s&&(_=s.getPropertyValue(r)||s[r],D&&_&&(_=_.replace(fe,"$1")||void 0),_===""&&!we(i)&&(_=o.style(i,r)),!N.pixelBoxStyles()&&or.test(_)&&G.test(r)&&(u=w.width,p=w.minWidth,h=w.maxWidth,w.minWidth=w.maxWidth=w.width=_,_=s.width,w.width=u,w.minWidth=p,w.maxWidth=h)),_!==void 0?_+"":_}function $(i,r){return{get:function(){if(i()){delete this.get;return}return(this.get=r).apply(this,arguments)}}}var V=["Webkit","Moz","ms"],me=m.createElement("div").style,Se={};function Pe(i){for(var r=i[0].toUpperCase()+i.slice(1),s=V.length;s--;)if(i=V[s]+r,i in me)return i}function De(i){var r=o.cssProps[i]||Se[i];return r||(i in me?i:Se[i]=Pe(i)||i)}var Qe=/^(none|table(?!-c[ea]).+)/,$e={position:"absolute",visibility:"hidden",display:"block"},Ve={letterSpacing:"0",fontWeight:"400"};function _t(i,r,s){var u=Le.exec(r);return u?Math.max(0,u[2]-(s||0))+(u[3]||"px"):r}function St(i,r,s,u,p,h){var _=r==="width"?1:0,D=0,w=0,H=0;if(s===(u?"border":"content"))return 0;for(;_<4;_+=2)s==="margin"&&(H+=o.css(i,s+Be[_],!0,p)),u?(s==="content"&&(w-=o.css(i,"padding"+Be[_],!0,p)),s!=="margin"&&(w-=o.css(i,"border"+Be[_]+"Width",!0,p))):(w+=o.css(i,"padding"+Be[_],!0,p),s!=="padding"?w+=o.css(i,"border"+Be[_]+"Width",!0,p):D+=o.css(i,"border"+Be[_]+"Width",!0,p));return!u&&h>=0&&(w+=Math.max(0,Math.ceil(i["offset"+r[0].toUpperCase()+r.slice(1)]-h-w-D-.5))||0),w+H}function Gt(i,r,s){var u=Hi(i),p=!N.boxSizingReliable()||s,h=p&&o.css(i,"boxSizing",!1,u)==="border-box",_=h,D=Y(i,r,u),w="offset"+r[0].toUpperCase()+r.slice(1);if(or.test(D)){if(!s)return D;D="auto"}return(!N.boxSizingReliable()&&h||!N.reliableTrDimensions()&&b(i,"tr")||D==="auto"||!parseFloat(D)&&o.css(i,"display",!1,u)==="inline")&&i.getClientRects().length&&(h=o.css(i,"boxSizing",!1,u)==="border-box",_=w in i,_&&(D=i[w])),D=parseFloat(D)||0,D+St(i,r,s||(h?"border":"content"),_,u,D)+"px"}o.extend({cssHooks:{opacity:{get:function(i,r){if(r){var s=Y(i,"opacity");return s===""?"1":s}}}},cssNumber:{animationIterationCount:!0,aspectRatio:!0,borderImageSlice:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,scale:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeMiterlimit:!0,strokeOpacity:!0},cssProps:{},style:function(i,r,s,u){if(!(!i||i.nodeType===3||i.nodeType===8||!i.style)){var p,h,_,D=v(r),w=sr.test(r),H=i.style;if(w||(r=De(D)),_=o.cssHooks[r]||o.cssHooks[D],s!==void 0){if(h=typeof s,h==="string"&&(p=Le.exec(s))&&p[1]&&(s=wt(i,r,p),h="number"),s==null||s!==s)return;h==="number"&&!w&&(s+=p&&p[3]||(o.cssNumber[D]?"":"px")),!N.clearCloneStyle&&s===""&&r.indexOf("background")===0&&(H[r]="inherit"),(!_||!("set"in _)||(s=_.set(i,s,u))!==void 0)&&(w?H.setProperty(r,s):H[r]=s)}else return _&&"get"in _&&(p=_.get(i,!1,u))!==void 0?p:H[r]}},css:function(i,r,s,u){var p,h,_,D=v(r),w=sr.test(r);return w||(r=De(D)),_=o.cssHooks[r]||o.cssHooks[D],_&&"get"in _&&(p=_.get(i,!0,s)),p===void 0&&(p=Y(i,r,u)),p==="normal"&&r in Ve&&(p=Ve[r]),s===""||s?(h=parseFloat(p),s===!0||isFinite(h)?h||0:p):p}}),o.each(["height","width"],function(i,r){o.cssHooks[r]={get:function(s,u,p){if(u)return Qe.test(o.css(s,"display"))&&(!s.getClientRects().length||!s.getBoundingClientRect().width)?T(s,$e,function(){return Gt(s,r,p)}):Gt(s,r,p)},set:function(s,u,p){var h,_=Hi(s),D=!N.scrollboxSize()&&_.position==="absolute",w=D||p,H=w&&o.css(s,"boxSizing",!1,_)==="border-box",J=p?St(s,r,p,H,_):0;return H&&D&&(J-=Math.ceil(s["offset"+r[0].toUpperCase()+r.slice(1)]-parseFloat(_[r])-St(s,r,"border",!1,_)-.5)),J&&(h=Le.exec(u))&&(h[3]||"px")!=="px"&&(s.style[r]=u,u=o.css(s,r)),_t(s,u,J)}}}),o.cssHooks.marginLeft=$(N.reliableMarginLeft,function(i,r){if(r)return(parseFloat(Y(i,"marginLeft"))||i.getBoundingClientRect().left-T(i,{marginLeft:0},function(){return i.getBoundingClientRect().left}))+"px"}),o.each({margin:"",padding:"",border:"Width"},function(i,r){o.cssHooks[i+r]={expand:function(s){for(var u=0,p={},h=typeof s=="string"?s.split(" "):[s];u<4;u++)p[i+Be[u]+r]=h[u]||h[u-2]||h[0];return p}},i!=="margin"&&(o.cssHooks[i+r].set=_t)}),o.fn.extend({css:function(i,r){return Ie(this,function(s,u,p){var h,_,D={},w=0;if(Array.isArray(u)){for(h=Hi(s),_=u.length;w<_;w++)D[u[w]]=o.css(s,u[w],!1,h);return D}return p!==void 0?o.style(s,u,p):o.css(s,u)},i,r,arguments.length>1)}});function dt(i,r,s,u,p){return new dt.prototype.init(i,r,s,u,p)}o.Tween=dt,dt.prototype={constructor:dt,init:function(i,r,s,u,p,h){this.elem=i,this.prop=s,this.easing=p||o.easing._default,this.options=r,this.start=this.now=this.cur(),this.end=u,this.unit=h||(o.cssNumber[s]?"":"px")},cur:function(){var i=dt.propHooks[this.prop];return i&&i.get?i.get(this):dt.propHooks._default.get(this)},run:function(i){var r,s=dt.propHooks[this.prop];return this.options.duration?this.pos=r=o.easing[this.easing](i,this.options.duration*i,0,1,this.options.duration):this.pos=r=i,this.now=(this.end-this.start)*r+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),s&&s.set?s.set(this):dt.propHooks._default.set(this),this}},dt.prototype.init.prototype=dt.prototype,dt.propHooks={_default:{get:function(i){var r;return i.elem.nodeType!==1||i.elem[i.prop]!=null&&i.elem.style[i.prop]==null?i.elem[i.prop]:(r=o.css(i.elem,i.prop,""),!r||r==="auto"?0:r)},set:function(i){o.fx.step[i.prop]?o.fx.step[i.prop](i):i.elem.nodeType===1&&(o.cssHooks[i.prop]||i.elem.style[De(i.prop)]!=null)?o.style(i.elem,i.prop,i.now+i.unit):i.elem[i.prop]=i.now}}},dt.propHooks.scrollTop=dt.propHooks.scrollLeft={set:function(i){i.elem.nodeType&&i.elem.parentNode&&(i.elem[i.prop]=i.now)}},o.easing={linear:function(i){return i},swing:function(i){return .5-Math.cos(i*Math.PI)/2},_default:"swing"},o.fx=dt.prototype.init,o.fx.step={};var ct,ke,Xt=/^(?:toggle|show|hide)$/,At=/queueHooks$/;function sn(){ke&&(m.hidden===!1&&n.requestAnimationFrame?n.requestAnimationFrame(sn):n.setTimeout(sn,o.fx.interval),o.fx.tick())}function kn(){return n.setTimeout(function(){ct=void 0}),ct=Date.now()}function Qt(i,r){var s,u=0,p={height:i};for(r=r?1:0;u<4;u+=2-r)s=Be[u],p["margin"+s]=p["padding"+s]=i;return r&&(p.opacity=p.width=i),p}function Qn(i,r,s){for(var u,p=(Ht.tweeners[r]||[]).concat(Ht.tweeners["*"]),h=0,_=p.length;h<_;h++)if(u=p[h].call(s,r,i))return u}function Ut(i,r,s){var u,p,h,_,D,w,H,J,ae="width"in r||"height"in r,K=this,pe={},Je=i.style,Tt=i.nodeType&&et(i),rt=j.get(i,"fxshow");s.queue||(_=o._queueHooks(i,"fx"),_.unqueued==null&&(_.unqueued=0,D=_.empty.fire,_.empty.fire=function(){_.unqueued||D()}),_.unqueued++,K.always(function(){K.always(function(){_.unqueued--,o.queue(i,"fx").length||_.empty.fire()})}));for(u in r)if(p=r[u],Xt.test(p)){if(delete r[u],h=h||p==="toggle",p===(Tt?"hide":"show"))if(p==="show"&&rt&&rt[u]!==void 0)Tt=!0;else continue;pe[u]=rt&&rt[u]||o.style(i,u)}if(w=!o.isEmptyObject(r),!(!w&&o.isEmptyObject(pe))){ae&&i.nodeType===1&&(s.overflow=[Je.overflow,Je.overflowX,Je.overflowY],H=rt&&rt.display,H==null&&(H=j.get(i,"display")),J=o.css(i,"display"),J==="none"&&(H?J=H:(ee([i],!0),H=i.style.display||H,J=o.css(i,"display"),ee([i]))),(J==="inline"||J==="inline-block"&&H!=null)&&o.css(i,"float")==="none"&&(w||(K.done(function(){Je.display=H}),H==null&&(J=Je.display,H=J==="none"?"":J)),Je.display="inline-block")),s.overflow&&(Je.overflow="hidden",K.always(function(){Je.overflow=s.overflow[0],Je.overflowX=s.overflow[1],Je.overflowY=s.overflow[2]})),w=!1;for(u in pe)w||(rt?"hidden"in rt&&(Tt=rt.hidden):rt=j.access(i,"fxshow",{display:H}),h&&(rt.hidden=!Tt),Tt&&ee([i],!0),K.done(function(){Tt||ee([i]),j.remove(i,"fxshow");for(u in pe)o.style(i,u,pe[u])})),w=Qn(Tt?rt[u]:0,u,K),u in rt||(rt[u]=w.start,Tt&&(w.end=w.start,w.start=0))}}function fn(i,r){var s,u,p,h,_;for(s in i)if(u=v(s),p=r[u],h=i[s],Array.isArray(h)&&(p=h[1],h=i[s]=h[0]),s!==u&&(i[u]=h,delete i[s]),_=o.cssHooks[u],_&&"expand"in _){h=_.expand(h),delete i[u];for(s in h)s in i||(i[s]=h[s],r[s]=p)}else r[u]=p}function Ht(i,r,s){var u,p,h=0,_=Ht.prefilters.length,D=o.Deferred().always(function(){delete w.elem}),w=function(){if(p)return!1;for(var ae=ct||kn(),K=Math.max(0,H.startTime+H.duration-ae),pe=K/H.duration||0,Je=1-pe,Tt=0,rt=H.tweens.length;Tt<rt;Tt++)H.tweens[Tt].run(Je);return D.notifyWith(i,[H,Je,K]),Je<1&&rt?K:(rt||D.notifyWith(i,[H,1,0]),D.resolveWith(i,[H]),!1)},H=D.promise({elem:i,props:o.extend({},r),opts:o.extend(!0,{specialEasing:{},easing:o.easing._default},s),originalProperties:r,originalOptions:s,startTime:ct||kn(),duration:s.duration,tweens:[],createTween:function(ae,K){var pe=o.Tween(i,H.opts,ae,K,H.opts.specialEasing[ae]||H.opts.easing);return H.tweens.push(pe),pe},stop:function(ae){var K=0,pe=ae?H.tweens.length:0;if(p)return this;for(p=!0;K<pe;K++)H.tweens[K].run(1);return ae?(D.notifyWith(i,[H,1,0]),D.resolveWith(i,[H,ae])):D.rejectWith(i,[H,ae]),this}}),J=H.props;for(fn(J,H.opts.specialEasing);h<_;h++)if(u=Ht.prefilters[h].call(H,i,J,H.opts),u)return I(u.stop)&&(o._queueHooks(H.elem,H.opts.queue).stop=u.stop.bind(u)),u;return o.map(J,Qn,H),I(H.opts.start)&&H.opts.start.call(i,H),H.progress(H.opts.progress).done(H.opts.done,H.opts.complete).fail(H.opts.fail).always(H.opts.always),o.fx.timer(o.extend(w,{elem:i,anim:H,queue:H.opts.queue})),H}o.Animation=o.extend(Ht,{tweeners:{"*":[function(i,r){var s=this.createTween(i,r);return wt(s.elem,i,Le.exec(r),s),s}]},tweener:function(i,r){I(i)?(r=i,i=["*"]):i=i.match(He);for(var s,u=0,p=i.length;u<p;u++)s=i[u],Ht.tweeners[s]=Ht.tweeners[s]||[],Ht.tweeners[s].unshift(r)},prefilters:[Ut],prefilter:function(i,r){r?Ht.prefilters.unshift(i):Ht.prefilters.push(i)}}),o.speed=function(i,r,s){var u=i&&typeof i=="object"?o.extend({},i):{complete:s||!s&&r||I(i)&&i,duration:i,easing:s&&r||r&&!I(r)&&r};return o.fx.off?u.duration=0:typeof u.duration!="number"&&(u.duration in o.fx.speeds?u.duration=o.fx.speeds[u.duration]:u.duration=o.fx.speeds._default),(u.queue==null||u.queue===!0)&&(u.queue="fx"),u.old=u.complete,u.complete=function(){I(u.old)&&u.old.call(this),u.queue&&o.dequeue(this,u.queue)},u},o.fn.extend({fadeTo:function(i,r,s,u){return this.filter(et).css("opacity",0).show().end().animate({opacity:r},i,s,u)},animate:function(i,r,s,u){var p=o.isEmptyObject(i),h=o.speed(r,s,u),_=function(){var D=Ht(this,o.extend({},i),h);(p||j.get(this,"finish"))&&D.stop(!0)};return _.finish=_,p||h.queue===!1?this.each(_):this.queue(h.queue,_)},stop:function(i,r,s){var u=function(p){var h=p.stop;delete p.stop,h(s)};return typeof i!="string"&&(s=r,r=i,i=void 0),r&&this.queue(i||"fx",[]),this.each(function(){var p=!0,h=i!=null&&i+"queueHooks",_=o.timers,D=j.get(this);if(h)D[h]&&D[h].stop&&u(D[h]);else for(h in D)D[h]&&D[h].stop&&At.test(h)&&u(D[h]);for(h=_.length;h--;)_[h].elem===this&&(i==null||_[h].queue===i)&&(_[h].anim.stop(s),p=!1,_.splice(h,1));(p||!s)&&o.dequeue(this,i)})},finish:function(i){return i!==!1&&(i=i||"fx"),this.each(function(){var r,s=j.get(this),u=s[i+"queue"],p=s[i+"queueHooks"],h=o.timers,_=u?u.length:0;for(s.finish=!0,o.queue(this,i,[]),p&&p.stop&&p.stop.call(this,!0),r=h.length;r--;)h[r].elem===this&&h[r].queue===i&&(h[r].anim.stop(!0),h.splice(r,1));for(r=0;r<_;r++)u[r]&&u[r].finish&&u[r].finish.call(this);delete s.finish})}}),o.each(["toggle","show","hide"],function(i,r){var s=o.fn[r];o.fn[r]=function(u,p,h){return u==null||typeof u=="boolean"?s.apply(this,arguments):this.animate(Qt(r,!0),u,p,h)}}),o.each({slideDown:Qt("show"),slideUp:Qt("hide"),slideToggle:Qt("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(i,r){o.fn[i]=function(s,u,p){return this.animate(r,s,u,p)}}),o.timers=[],o.fx.tick=function(){var i,r=0,s=o.timers;for(ct=Date.now();r<s.length;r++)i=s[r],!i()&&s[r]===i&&s.splice(r--,1);s.length||o.fx.stop(),ct=void 0},o.fx.timer=function(i){o.timers.push(i),o.fx.start()},o.fx.interval=13,o.fx.start=function(){ke||(ke=!0,sn())},o.fx.stop=function(){ke=null},o.fx.speeds={slow:600,fast:200,_default:400},o.fn.delay=function(i,r){return i=o.fx&&o.fx.speeds[i]||i,r=r||"fx",this.queue(r,function(s,u){var p=n.setTimeout(s,i);u.stop=function(){n.clearTimeout(p)}})},function(){var i=m.createElement("input"),r=m.createElement("select"),s=r.appendChild(m.createElement("option"));i.type="checkbox",N.checkOn=i.value!=="",N.optSelected=s.selected,i=m.createElement("input"),i.value="t",i.type="radio",N.radioValue=i.value==="t"}();var Jt,Wt=o.expr.attrHandle;o.fn.extend({attr:function(i,r){return Ie(this,o.attr,i,r,arguments.length>1)},removeAttr:function(i){return this.each(function(){o.removeAttr(this,i)})}}),o.extend({attr:function(i,r,s){var u,p,h=i.nodeType;if(!(h===3||h===8||h===2)){if(typeof i.getAttribute>"u")return o.prop(i,r,s);if((h!==1||!o.isXMLDoc(i))&&(p=o.attrHooks[r.toLowerCase()]||(o.expr.match.bool.test(r)?Jt:void 0)),s!==void 0){if(s===null){o.removeAttr(i,r);return}return p&&"set"in p&&(u=p.set(i,s,r))!==void 0?u:(i.setAttribute(r,s+""),s)}return p&&"get"in p&&(u=p.get(i,r))!==null?u:(u=o.find.attr(i,r),u??void 0)}},attrHooks:{type:{set:function(i,r){if(!N.radioValue&&r==="radio"&&b(i,"input")){var s=i.value;return i.setAttribute("type",r),s&&(i.value=s),r}}}},removeAttr:function(i,r){var s,u=0,p=r&&r.match(He);if(p&&i.nodeType===1)for(;s=p[u++];)i.removeAttribute(s)}}),Jt={set:function(i,r,s){return r===!1?o.removeAttr(i,s):i.setAttribute(s,s),s}},o.each(o.expr.match.bool.source.match(/\w+/g),function(i,r){var s=Wt[r]||o.find.attr;Wt[r]=function(u,p,h){var _,D,w=p.toLowerCase();return h||(D=Wt[w],Wt[w]=_,_=s(u,p,h)!=null?w:null,Wt[w]=D),_}});var cr=/^(?:input|select|textarea|button)$/i,Vn=/^(?:a|area)$/i;o.fn.extend({prop:function(i,r){return Ie(this,o.prop,i,r,arguments.length>1)},removeProp:function(i){return this.each(function(){delete this[o.propFix[i]||i]})}}),o.extend({prop:function(i,r,s){var u,p,h=i.nodeType;if(!(h===3||h===8||h===2))return(h!==1||!o.isXMLDoc(i))&&(r=o.propFix[r]||r,p=o.propHooks[r]),s!==void 0?p&&"set"in p&&(u=p.set(i,s,r))!==void 0?u:i[r]=s:p&&"get"in p&&(u=p.get(i,r))!==null?u:i[r]},propHooks:{tabIndex:{get:function(i){var r=o.find.attr(i,"tabindex");return r?parseInt(r,10):cr.test(i.nodeName)||Vn.test(i.nodeName)&&i.href?0:-1}}},propFix:{for:"htmlFor",class:"className"}}),N.optSelected||(o.propHooks.selected={get:function(i){var r=i.parentNode;return r&&r.parentNode&&r.parentNode.selectedIndex,null},set:function(i){var r=i.parentNode;r&&(r.selectedIndex,r.parentNode&&r.parentNode.selectedIndex)}}),o.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){o.propFix[this.toLowerCase()]=this});function fi(i){var r=i.match(He)||[];return r.join(" ")}function di(i){return i.getAttribute&&i.getAttribute("class")||""}function da(i){return Array.isArray(i)?i:typeof i=="string"?i.match(He)||[]:[]}o.fn.extend({addClass:function(i){var r,s,u,p,h,_;return I(i)?this.each(function(D){o(this).addClass(i.call(this,D,di(this)))}):(r=da(i),r.length?this.each(function(){if(u=di(this),s=this.nodeType===1&&" "+fi(u)+" ",s){for(h=0;h<r.length;h++)p=r[h],s.indexOf(" "+p+" ")<0&&(s+=p+" ");_=fi(s),u!==_&&this.setAttribute("class",_)}}):this)},removeClass:function(i){var r,s,u,p,h,_;return I(i)?this.each(function(D){o(this).removeClass(i.call(this,D,di(this)))}):arguments.length?(r=da(i),r.length?this.each(function(){if(u=di(this),s=this.nodeType===1&&" "+fi(u)+" ",s){for(h=0;h<r.length;h++)for(p=r[h];s.indexOf(" "+p+" ")>-1;)s=s.replace(" "+p+" "," ");_=fi(s),u!==_&&this.setAttribute("class",_)}}):this):this.attr("class","")},toggleClass:function(i,r){var s,u,p,h,_=typeof i,D=_==="string"||Array.isArray(i);return I(i)?this.each(function(w){o(this).toggleClass(i.call(this,w,di(this),r),r)}):typeof r=="boolean"&&D?r?this.addClass(i):this.removeClass(i):(s=da(i),this.each(function(){if(D)for(h=o(this),p=0;p<s.length;p++)u=s[p],h.hasClass(u)?h.removeClass(u):h.addClass(u);else(i===void 0||_==="boolean")&&(u=di(this),u&&j.set(this,"__className__",u),this.setAttribute&&this.setAttribute("class",u||i===!1?"":j.get(this,"__className__")||""))}))},hasClass:function(i){var r,s,u=0;for(r=" "+i+" ";s=this[u++];)if(s.nodeType===1&&(" "+fi(di(s))+" ").indexOf(r)>-1)return!0;return!1}});var ml=/\r/g;o.fn.extend({val:function(i){var r,s,u,p=this[0];return arguments.length?(u=I(i),this.each(function(h){var _;this.nodeType===1&&(u?_=i.call(this,h,o(this).val()):_=i,_==null?_="":typeof _=="number"?_+="":Array.isArray(_)&&(_=o.map(_,function(D){return D==null?"":D+""})),r=o.valHooks[this.type]||o.valHooks[this.nodeName.toLowerCase()],(!r||!("set"in r)||r.set(this,_,"value")===void 0)&&(this.value=_))})):p?(r=o.valHooks[p.type]||o.valHooks[p.nodeName.toLowerCase()],r&&"get"in r&&(s=r.get(p,"value"))!==void 0?s:(s=p.value,typeof s=="string"?s.replace(ml,""):s??"")):void 0}}),o.extend({valHooks:{option:{get:function(i){var r=o.find.attr(i,"value");return r??fi(o.text(i))}},select:{get:function(i){var r,s,u,p=i.options,h=i.selectedIndex,_=i.type==="select-one",D=_?null:[],w=_?h+1:p.length;for(h<0?u=w:u=_?h:0;u<w;u++)if(s=p[u],(s.selected||u===h)&&!s.disabled&&(!s.parentNode.disabled||!b(s.parentNode,"optgroup"))){if(r=o(s).val(),_)return r;D.push(r)}return D},set:function(i,r){for(var s,u,p=i.options,h=o.makeArray(r),_=p.length;_--;)u=p[_],(u.selected=o.inArray(o.valHooks.option.get(u),h)>-1)&&(s=!0);return s||(i.selectedIndex=-1),h}}}}),o.each(["radio","checkbox"],function(){o.valHooks[this]={set:function(i,r){if(Array.isArray(r))return i.checked=o.inArray(o(i).val(),r)>-1}},N.checkOn||(o.valHooks[this].get=function(i){return i.getAttribute("value")===null?"on":i.value})});var lr=n.location,zo={guid:Date.now()},pa=/\?/;o.parseXML=function(i){var r,s;if(!i||typeof i!="string")return null;try{r=new n.DOMParser().parseFromString(i,"text/xml")}catch{}return s=r&&r.getElementsByTagName("parsererror")[0],(!r||s)&&o.error("Invalid XML: "+(s?o.map(s.childNodes,function(u){return u.textContent}).join(`
`):i)),r};var Wo=/^(?:focusinfocus|focusoutblur)$/,Xo=function(i){i.stopPropagation()};o.extend(o.event,{trigger:function(i,r,s,u){var p,h,_,D,w,H,J,ae,K=[s||m],pe=x.call(i,"type")?i.type:i,Je=x.call(i,"namespace")?i.namespace.split("."):[];if(h=ae=_=s=s||m,!(s.nodeType===3||s.nodeType===8)&&!Wo.test(pe+o.event.triggered)&&(pe.indexOf(".")>-1&&(Je=pe.split("."),pe=Je.shift(),Je.sort()),w=pe.indexOf(":")<0&&"on"+pe,i=i[o.expando]?i:new o.Event(pe,typeof i=="object"&&i),i.isTrigger=u?2:3,i.namespace=Je.join("."),i.rnamespace=i.namespace?new RegExp("(^|\\.)"+Je.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,i.result=void 0,i.target||(i.target=s),r=r==null?[i]:o.makeArray(r,[i]),J=o.event.special[pe]||{},!(!u&&J.trigger&&J.trigger.apply(s,r)===!1))){if(!u&&!J.noBubble&&!S(s)){for(D=J.delegateType||pe,Wo.test(D+pe)||(h=h.parentNode);h;h=h.parentNode)K.push(h),_=h;_===(s.ownerDocument||m)&&K.push(_.defaultView||_.parentWindow||n)}for(p=0;(h=K[p++])&&!i.isPropagationStopped();)ae=h,i.type=p>1?D:J.bindType||pe,H=(j.get(h,"events")||Object.create(null))[i.type]&&j.get(h,"handle"),H&&H.apply(h,r),H=w&&h[w],H&&H.apply&&q(h)&&(i.result=H.apply(h,r),i.result===!1&&i.preventDefault());return i.type=pe,!u&&!i.isDefaultPrevented()&&(!J._default||J._default.apply(K.pop(),r)===!1)&&q(s)&&w&&I(s[pe])&&!S(s)&&(_=s[w],_&&(s[w]=null),o.event.triggered=pe,i.isPropagationStopped()&&ae.addEventListener(pe,Xo),s[pe](),i.isPropagationStopped()&&ae.removeEventListener(pe,Xo),o.event.triggered=void 0,_&&(s[w]=_)),i.result}},simulate:function(i,r,s){var u=o.extend(new o.Event,s,{type:i,isSimulated:!0});o.event.trigger(u,null,r)}}),o.fn.extend({trigger:function(i,r){return this.each(function(){o.event.trigger(i,r,this)})},triggerHandler:function(i,r){var s=this[0];if(s)return o.event.trigger(i,r,s,!0)}});var gl=/\[\]$/,qo=/\r?\n/g,_l=/^(?:submit|button|image|reset|file)$/i,vl=/^(?:input|select|textarea|keygen)/i;function ha(i,r,s,u){var p;if(Array.isArray(r))o.each(r,function(h,_){s||gl.test(i)?u(i,_):ha(i+"["+(typeof _=="object"&&_!=null?h:"")+"]",_,s,u)});else if(!s&&P(r)==="object")for(p in r)ha(i+"["+p+"]",r[p],s,u);else u(i,r)}o.param=function(i,r){var s,u=[],p=function(h,_){var D=I(_)?_():_;u[u.length]=encodeURIComponent(h)+"="+encodeURIComponent(D??"")};if(i==null)return"";if(Array.isArray(i)||i.jquery&&!o.isPlainObject(i))o.each(i,function(){p(this.name,this.value)});else for(s in i)ha(s,i[s],r,p);return u.join("&")},o.fn.extend({serialize:function(){return o.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var i=o.prop(this,"elements");return i?o.makeArray(i):this}).filter(function(){var i=this.type;return this.name&&!o(this).is(":disabled")&&vl.test(this.nodeName)&&!_l.test(i)&&(this.checked||!le.test(i))}).map(function(i,r){var s=o(this).val();return s==null?null:Array.isArray(s)?o.map(s,function(u){return{name:r.name,value:u.replace(qo,`\r
`)}}):{name:r.name,value:s.replace(qo,`\r
`)}}).get()}});var El=/%20/g,Sl=/#.*$/,Tl=/([?&])_=[^&]*/,xl=/^(.*?):[ \t]*([^\r\n]*)$/mg,Ml=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,Al=/^(?:GET|HEAD)$/,bl=/^\/\//,jo={},ma={},Ko="*/".concat("*"),ga=m.createElement("a");ga.href=lr.href;function Yo(i){return function(r,s){typeof r!="string"&&(s=r,r="*");var u,p=0,h=r.toLowerCase().match(He)||[];if(I(s))for(;u=h[p++];)u[0]==="+"?(u=u.slice(1)||"*",(i[u]=i[u]||[]).unshift(s)):(i[u]=i[u]||[]).push(s)}}function $o(i,r,s,u){var p={},h=i===ma;function _(D){var w;return p[D]=!0,o.each(i[D]||[],function(H,J){var ae=J(r,s,u);if(typeof ae=="string"&&!h&&!p[ae])return r.dataTypes.unshift(ae),_(ae),!1;if(h)return!(w=ae)}),w}return _(r.dataTypes[0])||!p["*"]&&_("*")}function _a(i,r){var s,u,p=o.ajaxSettings.flatOptions||{};for(s in r)r[s]!==void 0&&((p[s]?i:u||(u={}))[s]=r[s]);return u&&o.extend(!0,i,u),i}function Rl(i,r,s){for(var u,p,h,_,D=i.contents,w=i.dataTypes;w[0]==="*";)w.shift(),u===void 0&&(u=i.mimeType||r.getResponseHeader("Content-Type"));if(u){for(p in D)if(D[p]&&D[p].test(u)){w.unshift(p);break}}if(w[0]in s)h=w[0];else{for(p in s){if(!w[0]||i.converters[p+" "+w[0]]){h=p;break}_||(_=p)}h=h||_}if(h)return h!==w[0]&&w.unshift(h),s[h]}function yl(i,r,s,u){var p,h,_,D,w,H={},J=i.dataTypes.slice();if(J[1])for(_ in i.converters)H[_.toLowerCase()]=i.converters[_];for(h=J.shift();h;)if(i.responseFields[h]&&(s[i.responseFields[h]]=r),!w&&u&&i.dataFilter&&(r=i.dataFilter(r,i.dataType)),w=h,h=J.shift(),h){if(h==="*")h=w;else if(w!=="*"&&w!==h){if(_=H[w+" "+h]||H["* "+h],!_){for(p in H)if(D=p.split(" "),D[1]===h&&(_=H[w+" "+D[0]]||H["* "+D[0]],_)){_===!0?_=H[p]:H[p]!==!0&&(h=D[0],J.unshift(D[1]));break}}if(_!==!0)if(_&&i.throws)r=_(r);else try{r=_(r)}catch(ae){return{state:"parsererror",error:_?ae:"No conversion from "+w+" to "+h}}}}return{state:"success",data:r}}o.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:lr.href,type:"GET",isLocal:Ml.test(lr.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":Ko,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":o.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(i,r){return r?_a(_a(i,o.ajaxSettings),r):_a(o.ajaxSettings,i)},ajaxPrefilter:Yo(jo),ajaxTransport:Yo(ma),ajax:function(i,r){typeof i=="object"&&(r=i,i=void 0),r=r||{};var s,u,p,h,_,D,w,H,J,ae,K=o.ajaxSetup({},r),pe=K.context||K,Je=K.context&&(pe.nodeType||pe.jquery)?o(pe):o.event,Tt=o.Deferred(),rt=o.Callbacks("once memory"),tn=K.statusCode||{},qt={},Cn={},wn="canceled",vt={readyState:0,getResponseHeader:function(Mt){var kt;if(w){if(!h)for(h={};kt=xl.exec(p);)h[kt[1].toLowerCase()+" "]=(h[kt[1].toLowerCase()+" "]||[]).concat(kt[2]);kt=h[Mt.toLowerCase()+" "]}return kt==null?null:kt.join(", ")},getAllResponseHeaders:function(){return w?p:null},setRequestHeader:function(Mt,kt){return w==null&&(Mt=Cn[Mt.toLowerCase()]=Cn[Mt.toLowerCase()]||Mt,qt[Mt]=kt),this},overrideMimeType:function(Mt){return w==null&&(K.mimeType=Mt),this},statusCode:function(Mt){var kt;if(Mt)if(w)vt.always(Mt[vt.status]);else for(kt in Mt)tn[kt]=[tn[kt],Mt[kt]];return this},abort:function(Mt){var kt=Mt||wn;return s&&s.abort(kt),pi(0,kt),this}};if(Tt.promise(vt),K.url=((i||K.url||lr.href)+"").replace(bl,lr.protocol+"//"),K.type=r.method||r.type||K.method||K.type,K.dataTypes=(K.dataType||"*").toLowerCase().match(He)||[""],K.crossDomain==null){D=m.createElement("a");try{D.href=K.url,D.href=D.href,K.crossDomain=ga.protocol+"//"+ga.host!=D.protocol+"//"+D.host}catch{K.crossDomain=!0}}if(K.data&&K.processData&&typeof K.data!="string"&&(K.data=o.param(K.data,K.traditional)),$o(jo,K,r,vt),w)return vt;H=o.event&&K.global,H&&o.active++===0&&o.event.trigger("ajaxStart"),K.type=K.type.toUpperCase(),K.hasContent=!Al.test(K.type),u=K.url.replace(Sl,""),K.hasContent?K.data&&K.processData&&(K.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&(K.data=K.data.replace(El,"+")):(ae=K.url.slice(u.length),K.data&&(K.processData||typeof K.data=="string")&&(u+=(pa.test(u)?"&":"?")+K.data,delete K.data),K.cache===!1&&(u=u.replace(Tl,"$1"),ae=(pa.test(u)?"&":"?")+"_="+zo.guid+++ae),K.url=u+ae),K.ifModified&&(o.lastModified[u]&&vt.setRequestHeader("If-Modified-Since",o.lastModified[u]),o.etag[u]&&vt.setRequestHeader("If-None-Match",o.etag[u])),(K.data&&K.hasContent&&K.contentType!==!1||r.contentType)&&vt.setRequestHeader("Content-Type",K.contentType),vt.setRequestHeader("Accept",K.dataTypes[0]&&K.accepts[K.dataTypes[0]]?K.accepts[K.dataTypes[0]]+(K.dataTypes[0]!=="*"?", "+Ko+"; q=0.01":""):K.accepts["*"]);for(J in K.headers)vt.setRequestHeader(J,K.headers[J]);if(K.beforeSend&&(K.beforeSend.call(pe,vt,K)===!1||w))return vt.abort();if(wn="abort",rt.add(K.complete),vt.done(K.success),vt.fail(K.error),s=$o(ma,K,r,vt),!s)pi(-1,"No Transport");else{if(vt.readyState=1,H&&Je.trigger("ajaxSend",[vt,K]),w)return vt;K.async&&K.timeout>0&&(_=n.setTimeout(function(){vt.abort("timeout")},K.timeout));try{w=!1,s.send(qt,pi)}catch(Mt){if(w)throw Mt;pi(-1,Mt)}}function pi(Mt,kt,fr,Ea){var Ln,dr,Pn,Jn,ei,En=kt;w||(w=!0,_&&n.clearTimeout(_),s=void 0,p=Ea||"",vt.readyState=Mt>0?4:0,Ln=Mt>=200&&Mt<300||Mt===304,fr&&(Jn=Rl(K,vt,fr)),!Ln&&o.inArray("script",K.dataTypes)>-1&&o.inArray("json",K.dataTypes)<0&&(K.converters["text script"]=function(){}),Jn=yl(K,Jn,vt,Ln),Ln?(K.ifModified&&(ei=vt.getResponseHeader("Last-Modified"),ei&&(o.lastModified[u]=ei),ei=vt.getResponseHeader("etag"),ei&&(o.etag[u]=ei)),Mt===204||K.type==="HEAD"?En="nocontent":Mt===304?En="notmodified":(En=Jn.state,dr=Jn.data,Pn=Jn.error,Ln=!Pn)):(Pn=En,(Mt||!En)&&(En="error",Mt<0&&(Mt=0))),vt.status=Mt,vt.statusText=(kt||En)+"",Ln?Tt.resolveWith(pe,[dr,En,vt]):Tt.rejectWith(pe,[vt,En,Pn]),vt.statusCode(tn),tn=void 0,H&&Je.trigger(Ln?"ajaxSuccess":"ajaxError",[vt,K,Ln?dr:Pn]),rt.fireWith(pe,[vt,En]),H&&(Je.trigger("ajaxComplete",[vt,K]),--o.active||o.event.trigger("ajaxStop")))}return vt},getJSON:function(i,r,s){return o.get(i,r,s,"json")},getScript:function(i,r){return o.get(i,void 0,r,"script")}}),o.each(["get","post"],function(i,r){o[r]=function(s,u,p,h){return I(u)&&(h=h||p,p=u,u=void 0),o.ajax(o.extend({url:s,type:r,dataType:h,data:u,success:p},o.isPlainObject(s)&&s))}}),o.ajaxPrefilter(function(i){var r;for(r in i.headers)r.toLowerCase()==="content-type"&&(i.contentType=i.headers[r]||"")}),o._evalUrl=function(i,r,s){return o.ajax({url:i,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(u){o.globalEval(u,r,s)}})},o.fn.extend({wrapAll:function(i){var r;return this[0]&&(I(i)&&(i=i.call(this[0])),r=o(i,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&r.insertBefore(this[0]),r.map(function(){for(var s=this;s.firstElementChild;)s=s.firstElementChild;return s}).append(this)),this},wrapInner:function(i){return I(i)?this.each(function(r){o(this).wrapInner(i.call(this,r))}):this.each(function(){var r=o(this),s=r.contents();s.length?s.wrapAll(i):r.append(i)})},wrap:function(i){var r=I(i);return this.each(function(s){o(this).wrapAll(r?i.call(this,s):i)})},unwrap:function(i){return this.parent(i).not("body").each(function(){o(this).replaceWith(this.childNodes)}),this}}),o.expr.pseudos.hidden=function(i){return!o.expr.pseudos.visible(i)},o.expr.pseudos.visible=function(i){return!!(i.offsetWidth||i.offsetHeight||i.getClientRects().length)},o.ajaxSettings.xhr=function(){try{return new n.XMLHttpRequest}catch{}};var Cl={0:200,1223:204},ur=o.ajaxSettings.xhr();N.cors=!!ur&&"withCredentials"in ur,N.ajax=ur=!!ur,o.ajaxTransport(function(i){var r,s;if(N.cors||ur&&!i.crossDomain)return{send:function(u,p){var h,_=i.xhr();if(_.open(i.type,i.url,i.async,i.username,i.password),i.xhrFields)for(h in i.xhrFields)_[h]=i.xhrFields[h];i.mimeType&&_.overrideMimeType&&_.overrideMimeType(i.mimeType),!i.crossDomain&&!u["X-Requested-With"]&&(u["X-Requested-With"]="XMLHttpRequest");for(h in u)_.setRequestHeader(h,u[h]);r=function(D){return function(){r&&(r=s=_.onload=_.onerror=_.onabort=_.ontimeout=_.onreadystatechange=null,D==="abort"?_.abort():D==="error"?typeof _.status!="number"?p(0,"error"):p(_.status,_.statusText):p(Cl[_.status]||_.status,_.statusText,(_.responseType||"text")!=="text"||typeof _.responseText!="string"?{binary:_.response}:{text:_.responseText},_.getAllResponseHeaders()))}},_.onload=r(),s=_.onerror=_.ontimeout=r("error"),_.onabort!==void 0?_.onabort=s:_.onreadystatechange=function(){_.readyState===4&&n.setTimeout(function(){r&&s()})},r=r("abort");try{_.send(i.hasContent&&i.data||null)}catch(D){if(r)throw D}},abort:function(){r&&r()}}}),o.ajaxPrefilter(function(i){i.crossDomain&&(i.contents.script=!1)}),o.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(i){return o.globalEval(i),i}}}),o.ajaxPrefilter("script",function(i){i.cache===void 0&&(i.cache=!1),i.crossDomain&&(i.type="GET")}),o.ajaxTransport("script",function(i){if(i.crossDomain||i.scriptAttrs){var r,s;return{send:function(u,p){r=o("<script>").attr(i.scriptAttrs||{}).prop({charset:i.scriptCharset,src:i.url}).on("load error",s=function(h){r.remove(),s=null,h&&p(h.type==="error"?404:200,h.type)}),m.head.appendChild(r[0])},abort:function(){s&&s()}}}});var Zo=[],va=/(=)\?(?=&|$)|\?\?/;o.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var i=Zo.pop()||o.expando+"_"+zo.guid++;return this[i]=!0,i}}),o.ajaxPrefilter("json jsonp",function(i,r,s){var u,p,h,_=i.jsonp!==!1&&(va.test(i.url)?"url":typeof i.data=="string"&&(i.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&va.test(i.data)&&"data");if(_||i.dataTypes[0]==="jsonp")return u=i.jsonpCallback=I(i.jsonpCallback)?i.jsonpCallback():i.jsonpCallback,_?i[_]=i[_].replace(va,"$1"+u):i.jsonp!==!1&&(i.url+=(pa.test(i.url)?"&":"?")+i.jsonp+"="+u),i.converters["script json"]=function(){return h||o.error(u+" was not called"),h[0]},i.dataTypes[0]="json",p=n[u],n[u]=function(){h=arguments},s.always(function(){p===void 0?o(n).removeProp(u):n[u]=p,i[u]&&(i.jsonpCallback=r.jsonpCallback,Zo.push(u)),h&&I(p)&&p(h[0]),h=p=void 0}),"script"}),N.createHTMLDocument=function(){var i=m.implementation.createHTMLDocument("").body;return i.innerHTML="<form></form><form></form>",i.childNodes.length===2}(),o.parseHTML=function(i,r,s){if(typeof i!="string")return[];typeof r=="boolean"&&(s=r,r=!1);var u,p,h;return r||(N.createHTMLDocument?(r=m.implementation.createHTMLDocument(""),u=r.createElement("base"),u.href=m.location.href,r.head.appendChild(u)):r=m),p=xt.exec(i),h=!s&&[],p?[r.createElement(p[1])]:(p=un([i],r,h),h&&h.length&&o(h).remove(),o.merge([],p.childNodes))},o.fn.load=function(i,r,s){var u,p,h,_=this,D=i.indexOf(" ");return D>-1&&(u=fi(i.slice(D)),i=i.slice(0,D)),I(r)?(s=r,r=void 0):r&&typeof r=="object"&&(p="POST"),_.length>0&&o.ajax({url:i,type:p||"GET",dataType:"html",data:r}).done(function(w){h=arguments,_.html(u?o("<div>").append(o.parseHTML(w)).find(u):w)}).always(s&&function(w,H){_.each(function(){s.apply(this,h||[w.responseText,H,w])})}),this},o.expr.pseudos.animated=function(i){return o.grep(o.timers,function(r){return i===r.elem}).length},o.offset={setOffset:function(i,r,s){var u,p,h,_,D,w,H,J=o.css(i,"position"),ae=o(i),K={};J==="static"&&(i.style.position="relative"),D=ae.offset(),h=o.css(i,"top"),w=o.css(i,"left"),H=(J==="absolute"||J==="fixed")&&(h+w).indexOf("auto")>-1,H?(u=ae.position(),_=u.top,p=u.left):(_=parseFloat(h)||0,p=parseFloat(w)||0),I(r)&&(r=r.call(i,s,o.extend({},D))),r.top!=null&&(K.top=r.top-D.top+_),r.left!=null&&(K.left=r.left-D.left+p),"using"in r?r.using.call(i,K):ae.css(K)}},o.fn.extend({offset:function(i){if(arguments.length)return i===void 0?this:this.each(function(p){o.offset.setOffset(this,i,p)});var r,s,u=this[0];if(u)return u.getClientRects().length?(r=u.getBoundingClientRect(),s=u.ownerDocument.defaultView,{top:r.top+s.pageYOffset,left:r.left+s.pageXOffset}):{top:0,left:0}},position:function(){if(this[0]){var i,r,s,u=this[0],p={top:0,left:0};if(o.css(u,"position")==="fixed")r=u.getBoundingClientRect();else{for(r=this.offset(),s=u.ownerDocument,i=u.offsetParent||s.documentElement;i&&(i===s.body||i===s.documentElement)&&o.css(i,"position")==="static";)i=i.parentNode;i&&i!==u&&i.nodeType===1&&(p=o(i).offset(),p.top+=o.css(i,"borderTopWidth",!0),p.left+=o.css(i,"borderLeftWidth",!0))}return{top:r.top-p.top-o.css(u,"marginTop",!0),left:r.left-p.left-o.css(u,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){for(var i=this.offsetParent;i&&o.css(i,"position")==="static";)i=i.offsetParent;return i||We})}}),o.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(i,r){var s=r==="pageYOffset";o.fn[i]=function(u){return Ie(this,function(p,h,_){var D;if(S(p)?D=p:p.nodeType===9&&(D=p.defaultView),_===void 0)return D?D[r]:p[h];D?D.scrollTo(s?D.pageXOffset:_,s?_:D.pageYOffset):p[h]=_},i,u,arguments.length)}}),o.each(["top","left"],function(i,r){o.cssHooks[r]=$(N.pixelPosition,function(s,u){if(u)return u=Y(s,r),or.test(u)?o(s).position()[r]+"px":u})}),o.each({Height:"height",Width:"width"},function(i,r){o.each({padding:"inner"+i,content:r,"":"outer"+i},function(s,u){o.fn[u]=function(p,h){var _=arguments.length&&(s||typeof p!="boolean"),D=s||(p===!0||h===!0?"margin":"border");return Ie(this,function(w,H,J){var ae;return S(w)?u.indexOf("outer")===0?w["inner"+i]:w.document.documentElement["client"+i]:w.nodeType===9?(ae=w.documentElement,Math.max(w.body["scroll"+i],ae["scroll"+i],w.body["offset"+i],ae["offset"+i],ae["client"+i])):J===void 0?o.css(w,H,D):o.style(w,H,J,D)},r,_?p:void 0,_)}})}),o.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(i,r){o.fn[r]=function(s){return this.on(r,s)}}),o.fn.extend({bind:function(i,r,s){return this.on(i,null,r,s)},unbind:function(i,r){return this.off(i,null,r)},delegate:function(i,r,s,u){return this.on(r,i,s,u)},undelegate:function(i,r,s){return arguments.length===1?this.off(i,"**"):this.off(r,i||"**",s)},hover:function(i,r){return this.on("mouseenter",i).on("mouseleave",r||i)}}),o.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(i,r){o.fn[r]=function(s,u){return arguments.length>0?this.on(r,null,s,u):this.trigger(r)}});var wl=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;o.proxy=function(i,r){var s,u,p;if(typeof r=="string"&&(s=i[r],r=i,i=s),!!I(i))return u=l.call(arguments,2),p=function(){return i.apply(r||this,u.concat(l.call(arguments)))},p.guid=i.guid=i.guid||o.guid++,p},o.holdReady=function(i){i?o.readyWait++:o.ready(!0)},o.isArray=Array.isArray,o.parseJSON=JSON.parse,o.nodeName=b,o.isFunction=I,o.isWindow=S,o.camelCase=v,o.type=P,o.now=Date.now,o.isNumeric=function(i){var r=o.type(i);return(r==="number"||r==="string")&&!isNaN(i-parseFloat(i))},o.trim=function(i){return i==null?"":(i+"").replace(wl,"$1")};var Ll=n.jQuery,Pl=n.$;return o.noConflict=function(i){return n.$===o&&(n.$=Pl),i&&n.jQuery===o&&(n.jQuery=Ll),o},typeof t>"u"&&(n.jQuery=n.$=o),o})}(Xr)),Xr.exports}var h_=p_();const Qc=f_(h_),ui=new Lf,Un=document.getElementById("game_view"),Do=document.getElementById("opening_screen"),Kt=document.getElementById("play_button"),m_=document.getElementById("menu_actions"),br=document.getElementById("help_button"),Jc=document.getElementById("help_panel"),el=document.getElementById("help_back"),g_=document.getElementById("replay"),__=document.getElementById("main_menu_button"),v_=document.getElementById("final_score"),Wa=document.getElementById("death_note"),E_=document.getElementById("version_label"),Yt=document.getElementById("record_button"),Rr=document.getElementById("speech_transcript"),co=document.getElementById("camera_tool"),S_=document.getElementById("camera_readout"),lo=document.getElementById("camera_adjustments"),uo=document.getElementById("camera_fov_slider"),T_=document.getElementById("camera_fov_value");let On=!1,tl=!1;const fo=document.getElementById("game_over"),po=document.getElementById("current_score"),x_=document.getElementById("console_text"),Xa=document.getElementById("music_icon");document.getElementById("autoplayer");const Er=window.matchMedia("(any-pointer: coarse), (max-width: 760px)");let ta="-999";performance.now();const Yn=["red","orange","yellow","green","blue","purple","pink","black","white","gray"],Io=mo(Yn),nl=["red","orange","yellow","pink","white","gray"];Do.style.backgroundColor=Io;Kt.style.backgroundColor=nl.includes(Io)?"black":"white";Kt.style.color=nl.includes(Io)?"white":"black";E_.style.color=Kt.style.backgroundColor;br.style.backgroundColor=Kt.style.backgroundColor;br.style.color=Kt.style.color;function No(e){Jc.hidden=!e,m_.inert=e,br.setAttribute("aria-expanded",String(e)),e?el.focus():br.focus()}br.addEventListener("click",()=>No(!0));el.addEventListener("click",()=>No(!1));document.addEventListener("keydown",e=>{e.key==="Escape"&&!Jc.hidden&&No(!1)});let Tn=[];for(let e=0;e<Yn.length;e++)Tn.push(new ai({color:Yn[e],name:Yn[e]}));const yr=new Map([["red",Tn[0]],["orange",Tn[1]],["yellow",Tn[2]],["green",Tn[3]],["blue",Tn[4]],["purple",Tn[5]],["pink",Tn[6]],["black",Tn[7]],["white",Tn[8]],["gray",Tn[9]]]),M_=new Map([["LLL_Wall",-6],["LL_Wall",-4],["L_Wall",-2],["Wall",0],["R_Wall",2],["RR_Wall",4],["RRR_Wall",6]]),A_=new Lg,ho=Array.from(M_.keys()),b_=ho.length,Ji=[];let qa;for(let e=0;e<b_;e++)A_.load("objs/"+ho[e]+".glb",function(n){qa=n.scene.children[0],qa.position.set(0,1,-10),Ji.push(qa)},void 0,function(n){console.log("fail!"),console.error(n),console.log("objs/"+ho[e]+".glb")});console.log("all walls array:");console.log(Ji);const R_=new kc;let il=R_.load("textures/pixel sky.jpg");il.colorSpace=wi;ui.background=il;const lt=new ji(40,window.innerWidth/window.innerHeight,.01,1e3);lt.position.x=0;lt.position.y=6.6;lt.position.z=23;lt.rotation.x=-16;lt.rotation.x=0;lt.rotation.x=0;const Di=new mg;Un.appendChild(Di.domElement);const xi=new _g(lt,Di.domElement);xi.update();const y_=709/1216,C_=76,w_=.8061111333259299;function L_(e,n){const t=yi.degToRad(-15.4);lt.position.set(0,9,24.5),lt.rotation.set(t,0,0),xi.target.set(0,0,24.5-9/Math.tan(-t));const a=yi.degToRad(C_/2);lt.fov=yi.radToDeg(2*Math.atan(Math.tan(a)*y_/lt.aspect)),lt.zoom=1,lt.updateProjectionMatrix(),lt.updateMatrixWorld(!0);const c=(1-new nt(0,.5,10).project(lt).y)/2,l=-(w_-c)*n;lt.setViewOffset(e,n,0,l,e,n),er.scale.y=38/30,er.position.z=4}let ja=!1;function la(){const e=Math.max(1,Un.clientWidth),n=Math.max(1,Un.clientHeight);if(lt.aspect=e/n,tl){xi.enabled=!1;const t=lt.view;t!=null&&t.enabled&&lt.setViewOffset(e,n,t.offsetX*e/t.fullWidth,t.offsetY*n/t.fullHeight,e,n),lt.updateProjectionMatrix(),Di.setSize(e,n);return}if(xi.enabled=!Er.matches,lt.clearViewOffset(),Er.matches&&lt.aspect<1)L_(e,n),ja=!0;else{ja&&(lt.position.set(0,6.6,23),xi.target.set(0,0,0),xi.update(),er.scale.y=1,er.position.z=0,ja=!1),lt.fov=40;const t=Er.matches?16/9:4/3;lt.zoom=Math.min(1,lt.aspect/t)}lt.updateProjectionMatrix(),Di.setSize(e,n)}const P_=new Co(16,30),D_=new ai({color:"#B6FE80",side:Rn}),er=new yn(P_,D_);er.rotation.x=-1.5708;ui.add(er);la();window.addEventListener("resize",la);Er.addEventListener("change",la);window.ResizeObserver&&new ResizeObserver(la).observe(Un);const I_=new wo(1,1,1);let rl=yr.get("red");rl.name="red";let Fn=new yn(I_,rl);Fn.position.set(0,.5,10);ui.add(Fn);function mo(e){if(e.length===0)return;const n=Math.floor(Math.random()*e.length);return e[n]}let en=[];function N_(){let e;e=mo(Ji).clone(),e.position.set(0,1,-10),e.material=mo(Tn),ui.add(e),en.push(e),console.log("Spawned wall: "+e.name+" | Wall color: "+e.material.name)}function _c(e){let n;return e.name=="LLL_Wall"?n=-6:e.name=="LL_Wall"?n=-4:e.name=="L_Wall"?n=-2:e.name=="Wall"?n=0:e.name=="R_Wall"?n=2:e.name=="RR_Wall"?n=4:e.name=="RRR_Wall"&&(n=6),n}let gn=!1,on=!1;const ua=new If;let na=0,qr=0;const al=3,U_=10,O_=.1,F_=6,Uo=1.8,H_=.005,B_=2.2;let ia=al,jr=0,Sr=0,Oo=Uo,go,ra=!0;function ol(e){N_(),jr++,Oo=Math.min(B_,Uo+(jr-1)*H_);const n=Math.max(F_,U_-(jr-1)*O_);ia=e+n,ra=!0}function sl(){ia=al,Oo=Uo,jr=0,go=void 0,ra=!0}function G_(){if(gn){if(on==!1&&(qr=Math.min(ua.getDelta(),.1),Ji.length>0&&(na+=qr),na>=ia&&Ji.length>0&&ol(ia),en.length>0)){ra==!0&&(go=_c(en[0]),console.log(go),ra=!1);for(let e=0;e<en.length;e++)en[e].position.z+=Oo*qr;!On&&en[0].position.z>10&&en[0].position.z<11.5&&(Fn.position.x!=_c(en[0])||Fn.material.name!=en[0].material.name)&&k_(en[0].material.name),en[0].position.z>12&&(console.log("Wall array length is: "),console.log(en.length),ui.remove(en[0]),en.shift(),On||(Sr++,ri&&hl(Mo)),po.innerHTML=Sr)}po.innerHTML=Sr,Di.render(ui,lt)}}Di.setAnimationLoop(G_);function k_(e){on=!0,Un.inert=!0,Go(),Ui(),ri&&hl(Ao),fo.style.backgroundColor=e,v_.textContent="Final score: "+Sr,Wa.hidden=ta==="-999",Wa.textContent=Wa.hidden?"":ta,fo.hidden=!1,Qc("#game_over").stop(!0,!0).fadeIn("slow")}function cl(){Go(),Ui(),oi=null,Ni=!1;for(const e of en)ui.remove(e);en.length=0,na=0,qr=0,sl(),Sr=0,po.textContent="0",ta="-999",nn("",""),Fn.position.set(0,.5,10),Fn.material=yr.get("red"),Yt.style.setProperty("--ring-color","red"),on=!1}function ll(){Qc("#game_over").stop(!0,!0).hide(),fo.hidden=!0}g_.addEventListener("click",()=>{on&&(cl(),ll(),Bo())});__.addEventListener("click",()=>{on&&(gn=!1,cl(),ll(),Ii=!1,Do.hidden=!1,Rr.hidden=!0,Un.inert=!0,Kt.disabled=!1,ua.stop(),Gr!=null&&Gr.isPlaying&&Gr.pause(),Kt.focus())});function _o(e){!gn||on||On||(Fn.position.x=Math.max(-6,Math.min(6,Fn.position.x+e)))}function V_(e){return!gn||on||!yr.has(e)?!1:(Fn.material=yr.get(e),Yt.style.setProperty("--ring-color",e),!0)}let oi=null;Un.addEventListener("pointerdown",e=>{!gn||on||On||!e.isPrimary||e.button!==0||e.target.closest("button, #camera_tool")||e.pointerType==="mouse"&&!Er.matches||(oi={id:e.pointerId,x:e.clientX,y:e.clientY})});Un.addEventListener("pointercancel",()=>{oi=null});Un.addEventListener("pointerup",e=>{if(!oi||oi.id!==e.pointerId)return;const n=oi;if(oi=null,Math.hypot(e.clientX-n.x,e.clientY-n.y)>12)return;const t=Di.domElement.getBoundingClientRect(),a=e.clientX<t.left+t.width/2?-1:1;_o(a)});document.addEventListener("keyup",e=>{const n=e.key.toLowerCase();n==="a"||n==="arrowleft"?_o(-1):(n==="d"||n==="arrowright")&&_o(1)});const Fo=window.SpeechRecognition||window.webkitSpeechRecognition,z_=`#JSGF V1.0; grammar colors; public <color> = ${Yn.join(" | ")};`;console.log("grammar (disabled for MDN-style recognition)");console.log(z_);let Kr="";Yn.forEach((e,n)=>{console.log(e,n),n!=Yn.length-1?Kr+=`<span style="font-size: 1em;"> ${Yn[n]}, </span>`:Kr+=`<span style="font-size: 1em;"> ${Yn[n]} </span>`,console.log(Kr)});x_.innerHTML="Colors:"+Kr;const Ho=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,W_=4500,Ka=Ho?1e4:2500,X_=750;let rn=null,Ii=!1,ii=null,vo=null;function Mi(e){Yt.style.setProperty("--ring-color",Fn.material.name),Yt.classList.toggle("listening",e),Yt.classList.toggle("natural-listening",e&&Ho),Yt.setAttribute("aria-pressed",String(e))}function Ci(e){Yt.classList.toggle("starting",e),Yt.setAttribute("aria-busy",String(e))}function Eo(e){Ii=!1,Kt.disabled=!1,window.alert(e)}function Bo(){gn=!0,Ii=!1,Do.hidden=!0,Un.inert=!1,Rr.hidden||nn("Ready to record",""),Kt.blur(),ua.start()}const q_=new Map([["grey","gray"],["read","red"]]);function j_(e){const n=e[0].transcript.toLowerCase().replace(/[^a-z]+/g," ").trim(),t=q_.get(n)??n;return yr.has(t)?t:null}function nn(e,n){clearTimeout(vo),vo=null,Rr.textContent=e,Rr.dataset.state=n}function K_(e){return{"no-speech":"No speech detected — browser reported no-speech.",aborted:"Recording cancelled.","audio-capture":"Microphone audio could not be captured.","not-allowed":"Microphone access denied or blocked.","service-not-allowed":"Speech recognition service is not allowed.",network:"Speech recognition network error.","language-not-supported":"Recognition does not support English (US).","bad-grammar":"Speech grammar was rejected.","phrases-not-supported":"Speech recognition service rejected contextual phrases."}[e]||"Speech recognition error: "+e}function ul(e,n){if(e.feedback)return;const t=e.failure||(e.noSpeech?"No speech detected — browser reported no-speech.":e.speechDetected||e.undetermined?"Indeterminate — speech could not be recognized.":e.audioStartedAt===null&&e.captureEvidenceAt===null?"No result — microphone capture was not confirmed.":"No result — recognition ended without returning text.");nn(t,"error")}function Y_(e,n){e.appliedColor||!n||!gn||on||V_(n)&&(e.appliedColor=n,e.colorAppliedAt=performance.now(),console.log("Player color: "+n))}function fl(e,n,t,a){let l=(a?'Heard: "':'Interim only: "')+e.commandTranscript+'"';e.appliedColor?(l+=" · Color: "+e.appliedColor,n!==e.appliedColor&&(l+=" · Transcript differs from applied color")):l+=" · Not a supported color",n||console.log("Unknown word: "+e.transcript),a||(l+=" · No final transcript"),Number.isFinite(t)&&t>0&&t<=1&&(l+=" · Transcript confidence: "+Math.round(t*100)+"%"),e.feedback={message:l,state:e.appliedColor?"success":"error"}}function $_(e,n){const t=e.commandTranscript||(e.noSpeech&&!e.speechDetected&&!e.undetermined?"no words said":"Indeterminate");console.log("Voice command: "+t)}function Z_(e){const n=l=>l===null?null:Math.round(l-e.requestedAt),t=e.audioStartedAt!==null&&e.audioEndedAt!==null,a=e.audioStartedAt??e.readyAt,c=e.audioEndedAt??e.stopRequestedAt??e.finishedAt;console.log("Speech timing (ms):",{recognitionStartCallMs:n(e.startCalledAt),serviceStartMs:n(e.serviceStartedAt),microphoneStartupMs:n(e.audioStartedAt),microphoneStartupEstimateMs:e.audioStartedAt===null?n(e.readyAt):null,readySource:e.readySource,captureDurationMs:t?Math.max(0,Math.round(e.audioEndedAt-e.audioStartedAt)):null,captureDurationEstimateMs:!t&&a!==null?Math.max(0,Math.round(c-a)):null,speechDetectedMs:n(e.speechStartedAt),resultMs:n(e.resultAt),colorAppliedMs:n(e.colorAppliedAt),finalResultMs:n(e.finalResultAt),appliedColor:e.appliedColor,audioEndMs:n(e.audioEndedAt),stopRequestedMs:n(e.stopRequestedAt),sessionEndMs:n(e.finishedAt),browserError:e.browserError,outcome:e.commandTranscript||e.failure||(e.noSpeech?"no-speech":"no result")})}function tr(e,{abort:n=!1}={}){if(rn===e){if(rn=null,e.finishedAt=performance.now(),clearTimeout(e.watchdog),clearTimeout(e.listenTimer),clearTimeout(e.audioStartFallback),Ci(!1),Mi(!1),e.mode==="record"&&(!e.feedback&&e.commandTranscript&&(fl(e,e.latestColor,null,!1),nn(e.feedback.message,e.feedback.state)),$_(e),Z_(e),ul(e)),n&&e.recognition){ii===e.recognition&&(ii=null);try{e.recognition.abort()}catch(t){console.log("Could not stop speech recognition:",t)}}e.mode==="permission"&&Ii&&Eo("Microphone access did not start. Check permissions and tap Play to retry.")}}function Tr(e,n){clearTimeout(e.watchdog),e.watchdog=setTimeout(()=>{rn===e&&(e.failure||(e.failure=e.ready||e.captureEvidenceAt!==null?"Recognition timed out while processing.":"Microphone did not start in time."),tr(e,{abort:!0}))},n)}function So(e){if(!(rn!==e||e.stopping||e.audioEndedAt!==null)){if(e.stopping=!0,e.stopRequestedAt=performance.now(),clearTimeout(e.audioStartFallback),clearTimeout(e.listenTimer),clearTimeout(e.watchdog),Ci(!1),Mi(!1),!e.recognition||!e.ready&&e.captureEvidenceAt===null){e.failure="Recording ended before the microphone was ready.",tr(e,{abort:!0});return}!e.feedback&&e.mode==="record"&&nn("Processing speech…","processing");try{Tr(e,1500),e.recognition.stop()}catch(n){e.failure="Could not finish recording"+(n!=null&&n.name?" ("+n.name+")":"")+".",tr(e,{abort:!0})}}}function Q_(e){if(!(rn!==e||on))try{ii||(ii=new Fo,ii.continuous=!1,ii.lang="en-US",ii.maxAlternatives=1);const n=ii;n.interimResults=e.mode==="record",e.recognition=n;const t=()=>rn===e,a=c=>{if(!t()||e.mode!=="record"||e.stopping||e.audioEndedAt!==null)return;const l=performance.now();c!=="service-start fallback"&&(e.captureEvidenceAt??(e.captureEvidenceAt=l));const f=e.ready&&c==="audiostart"&&e.readySource!=="audiostart";if(e.ready&&!f){e.readySource==="service-start fallback"&&c!=="service-start fallback"&&(e.readySource=c+" (after estimated start)",!e.feedback&&!e.speechEnded&&nn("Listening…","listening"));return}e.ready=!0,e.readyAt=l,e.readySource=c,clearTimeout(e.audioStartFallback),clearTimeout(e.watchdog),clearTimeout(e.listenTimer),Ci(!1),f&&(Mi(!1),Yt.offsetWidth),Mi(!0),!e.feedback&&!e.speechEnded&&nn(c==="service-start fallback"?"Listening… (audio start unconfirmed)":"Listening…","listening"),e.listenTimer=setTimeout(()=>So(e),Ka)};n.onstart=()=>{!t()||e.failure||(e.mode==="permission"?(Bo(),Tr(e,1500),n.abort()):(e.serviceStartedAt??(e.serviceStartedAt=performance.now()),!e.ready&&e.audioEndedAt===null&&!e.stopping&&(!e.feedback&&!e.speechEnded&&nn("Starting microphone… waiting for audio","starting"),clearTimeout(e.audioStartFallback),e.audioStartFallback=setTimeout(()=>a("service-start fallback"),X_))))},n.onaudiostart=()=>{!t()||e.mode!=="record"||(e.audioStartedAt??(e.audioStartedAt=performance.now()),a("audiostart"))},n.onsoundstart=()=>{t()&&e.mode==="record"&&a("soundstart")},n.onspeechstart=()=>{t()&&e.mode==="record"&&(e.speechStartedAt??(e.speechStartedAt=performance.now()),e.speechDetected=!0,a("speechstart"),!e.feedback&&!e.stopping&&nn("Listening… speech detected","listening"))},n.onspeechend=()=>{t()&&e.mode==="record"&&(e.speechEnded=!0,e.captureEvidenceAt??(e.captureEvidenceAt=performance.now()),!e.feedback&&!e.failure&&nn("Processing speech…","processing"),So(e))},n.onnomatch=()=>{t()&&e.mode==="record"&&(e.undetermined=!0,e.feedback||nn("Indeterminate — speech could not be recognized.","error"))},n.onresult=c=>{if(!(!t()||e.mode!=="record"||!gn||on)&&e.finalResultAt===null)for(let l=c.resultIndex??0;l<c.results.length;l++){const f=c.results[l];if(!(f!=null&&f.length))continue;const d=f[0].transcript.trim();if(e.resultAt??(e.resultAt=performance.now()),e.captureEvidenceAt??(e.captureEvidenceAt=e.resultAt),e.speechDetected=!0,!d){e.undetermined=!0;continue}e.commandTranscript=e.transcript=d,ta='🎙️ Your last words were: "'+d+'" ... 🪦';const g=j_(f);if(e.latestColor=g,Y_(e,g),f.isFinal===!1){nn('Interim: "'+d+'"'+(e.appliedColor?" · Color: "+e.appliedColor:"")+" · Awaiting final transcript","listening");continue}e.finalResultAt=performance.now(),nn('Evaluating: "'+d+'"',"evaluating"),fl(e,g,f[0].confidence,!0),vo=setTimeout(()=>{nn(e.feedback.message,e.feedback.state)},250);break}},n.onaudioend=()=>{if(t()&&e.mode==="record"&&e.audioEndedAt===null){e.audioEndedAt=performance.now(),e.captureEvidenceAt??(e.captureEvidenceAt=e.audioEndedAt),clearTimeout(e.audioStartFallback),clearTimeout(e.listenTimer),Ci(!1),Mi(!1),!e.feedback&&!e.undetermined&&!e.failure&&nn("Processing speech…","processing");const c=e.readyAt===null?Ka:Math.max(0,Ka-(e.audioEndedAt-e.readyAt));Tr(e,e.failure?1500:c+1500)}},n.onend=()=>tr(e),n.onerror=c=>{t()&&(console.log("Error occurred in recognition:",c.error),e.browserError=c.error,c.error==="no-speech"?e.noSpeech=!0:e.undetermined=!0,e.failure=K_(c.error),e.stopping=!0,clearTimeout(e.listenTimer),clearTimeout(e.audioStartFallback),Ci(!1),Mi(!1),e.mode==="record"&&ul(e,!0),Tr(e,1500))},e.startCalledAt=performance.now(),n.start()}catch(n){console.log("Could not start speech recognition:",n),e.failure="Could not start speech recognition"+(n!=null&&n.name?" ("+n.name+")":"")+".",tr(e,{abort:!0})}}function dl(e){if(!Fo||rn||on)return;const n={mode:e,recognition:null,transcript:"",commandTranscript:"",speechDetected:!1,speechEnded:!1,undetermined:!1,noSpeech:!1,ready:!1,stopping:!1,appliedColor:null,latestColor:null,colorAppliedAt:null,finalResultAt:null,feedback:null,failure:"",requestedAt:performance.now(),startCalledAt:null,serviceStartedAt:null,audioStartedAt:null,captureEvidenceAt:null,readyAt:null,readySource:null,speechStartedAt:null,resultAt:null,audioEndedAt:null,stopRequestedAt:null,finishedAt:null,browserError:null,audioStartFallback:null};rn=n,Tr(n,W_),e==="record"&&(nn("Starting microphone…","starting"),Ci(!0)),Q_(n)}function pl(){if(!(!gn||on||On)){if((rn==null?void 0:rn.mode)==="record"){So(rn);return}rn||dl("record")}}function Go(){rn&&(rn.failure="Recording cancelled.",tr(rn,{abort:!0})),Ci(!1),Mi(!1)}function aa(){const e=lt.position,n=lt.rotation,t=c=>yi.radToDeg(n[c]).toFixed(1),a=lt.getEffectiveFOV().toFixed(1);S_.textContent=`Position  X ${e.x.toFixed(2)}  Y ${e.y.toFixed(2)}  Z ${e.z.toFixed(2)}
Angle °   X ${t("x")}  Y ${t("y")}  Z ${t("z")}
FOV       ${a}°`,uo.value=a,T_.textContent=a+"°"}function J_(){for(const e of en)ui.remove(e);en.length=0,na=0,sl(),Ji.length&&ol(0),ua.start()}function ev(){!gn||on||On||(Go(),On=!0,tl=!0,xi.enabled=!1,oi=null,J_(),co.hidden=!1,co.classList.add("editing"),lo.hidden=!1,aa())}lo.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||!On)return;if(n.id==="camera_done"){On=!1,lo.hidden=!0,co.classList.remove("editing"),aa(),Yt.focus({preventScroll:!0});return}const{cameraKind:t,cameraAxis:a,cameraDelta:c}=n.dataset;if(!["x","y","z"].includes(a))return;const l=Number(c);t==="position"?lt.position[a]+=l:t==="rotation"&&(lt.rotation[a]+=yi.degToRad(l)),lt.updateMatrixWorld(!0),aa()});uo.addEventListener("input",()=>{if(!On)return;const e=Number(uo.value);!Number.isFinite(e)||e<10||e>150||(lt.fov=e,lt.zoom=1,lt.updateProjectionMatrix(),aa())});let To=null,qi=null,Ni=!1;function Ui(){clearTimeout(To),To=null,qi=null}Yt.addEventListener("pointerdown",e=>{var n;!gn||on||!e.isPrimary||e.button!==0||(Ui(),Ni=!1,qi={id:e.pointerId,x:e.clientX,y:e.clientY},(n=Yt.setPointerCapture)==null||n.call(Yt,e.pointerId),To=setTimeout(()=>{Ni=!0,Ui(),ev()},1500))});Yt.addEventListener("pointermove",e=>{!qi||qi.id!==e.pointerId||Math.hypot(e.clientX-qi.x,e.clientY-qi.y)>20&&(Ni=!0,Ui())});Yt.addEventListener("pointerup",Ui);Yt.addEventListener("pointercancel",()=>{Ni=!0,Ui()});Yt.addEventListener("contextmenu",e=>e.preventDefault());Yt.addEventListener("click",()=>{if(Ni){Ni=!1;return}pl()});document.addEventListener("keydown",e=>{if(e.code==="Space"&&gn&&!on){e.preventDefault(),e.repeat||pl();return}e.target instanceof HTMLButtonElement||(e.key==="ArrowLeft"||e.key==="ArrowRight")&&e.preventDefault()});async function ko(e=!1){var n;if(!(gn||Ii||rn)){if(Rr.hidden=!e,nn("",""),!Fo){Eo("Speech recognition is not available in this browser. Open Coloral in a browser that supports speech recognition and try again.");return}if(Ii=!0,Kt.disabled=!0,Ho&&((n=navigator.mediaDevices)!=null&&n.getUserMedia)){try{navigator.audioSession&&(navigator.audioSession.type="play-and-record")}catch(t){console.info("Audio session configuration unavailable:",t)}bo();try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(a=>a.stop()),Bo()}catch(t){console.log("Microphone permission failed:",t),Eo("Microphone access is required. Allow microphone access in your browser and tap Play to retry.")}}else bo(),dl("permission")}}let xo=null,si=null,Vo=!1,li=!1;function nr(){clearTimeout(xo),xo=null,si=null,Vo=!1}Kt.addEventListener("pointerdown",e=>{var n;gn||Ii||!e.isPrimary||e.button!==0||(nr(),li=!1,si={id:e.pointerId,x:e.clientX,y:e.clientY},(n=Kt.setPointerCapture)==null||n.call(Kt,e.pointerId),xo=setTimeout(()=>{var a;Vo=!0;const t=(a=navigator.userActivation)==null?void 0:a.isActive;t===!1||t===void 0&&e.pointerType==="touch"||(li=!0,nr(),ko(!0))},2e3))});Kt.addEventListener("pointermove",e=>{!si||si.id!==e.pointerId||Math.hypot(e.clientX-si.x,e.clientY-si.y)>20&&(li=!0,nr())});Kt.addEventListener("pointerup",e=>{if(!si||si.id!==e.pointerId)return;const n=Vo;nr(),n&&(li=!0,ko(!0))});Kt.addEventListener("pointercancel",()=>{li=!0,nr()});Kt.addEventListener("contextmenu",e=>e.preventDefault());Kt.addEventListener("click",e=>{if(li&&(e==null?void 0:e.detail)!==0){li=!1;return}return li=!1,nr(),ko(!1)});let Vi,Gr,Mo,Ao,ri=!0;const vc=new Pf,tv=!1;function nv(){}function bo(){try{Vi||(Vi=new Df,lt.add(Vi),Mo=new Hs(Vi),Ao=new Hs(Vi),vc.load("audio/23. OK_Button_Variation.wav",e=>Mo.setBuffer(e)),vc.load("audio/Reject Sound.wav",e=>Ao.setBuffer(e))),Vi.context.resume().then(nv).catch(console.warn)}catch(e){console.warn("Game audio unavailable:",e)}}function hl(e){if(!(!ri||!(e!=null&&e.buffer)))try{e.isPlaying&&e.stop(),e.play()}catch(n){console.warn("Could not play sound effect:",n)}}Xa.addEventListener("click",()=>{ri=!ri,Xa.textContent=ri?"🔊":"🔇",Xa.setAttribute("aria-pressed",String(ri)),ri&&bo()});
