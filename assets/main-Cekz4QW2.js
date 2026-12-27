import{c as Dl,N as si,S as yi,C as yt,F as pc,V as nt,R as Il,a as pn,w as Fr,M as Nn,W as ji,b as Vt,L as vi,H as na,U as Ci,D as bn,B as xn,d as Ki,t as Nl,e as Ul,f as mn,p as Ol,g as Fl,E as Hl,h as It,P as Wi,A as Bl,i as xa,j as Kn,k as Xr,l as To,m as Er,n as Sr,o as hc,q as Gl,r as Gi,s as qr,u as kl,v as Vl,x as fr,O as zl,y as Wl,z as Xl,G as ql,I as jl,J as Kl,K as Yl,Q as $l,T as Zl,X as Ql,Y as Jl,Z as eu,_ as tu,$ as nu,a0 as iu,a1 as mc,a2 as gc,a3 as jr,a4 as Hr,a5 as Yn,a6 as pr,a7 as _c,a8 as xi,a9 as ru,aa as au,ab as ou,ac as su,ad as vc,ae as cu,af as lu,ag as uu,ah as Ec,ai as bt,aj as fu,ak as du,al as pu,am as wi,an as xo,ao as Mi,ap as Rn,aq as Sc,ar as Ai,as as Xn,at as Kr,au as Tc,av as xc,aw as Yr,ax as Mo,ay as hu,az as mu,aA as gu,aB as Mc,aC as Ei,aD as _u,aE as vu,aF as Eu,aG as Ac,aH as Su,aI as bc,aJ as Rc,aK as Ma,aL as Aa,aM as ba,aN as Ra,aO as Ft,aP as Ko,aQ as Yo,aR as $o,aS as Zo,aT as Qo,aU as Jo,aV as es,aW as ts,aX as ns,aY as is,aZ as rs,a_ as as,a$ as os,b0 as ss,b1 as cs,b2 as ls,b3 as us,b4 as fs,b5 as ds,b6 as ps,b7 as hs,b8 as ya,b9 as ms,ba as gs,bb as Tu,bc as _s,bd as vs,be as Es,bf as Xa,bg as qa,bh as ja,bi as Ka,bj as Ya,bk as $a,bl as Za,bm as xu,bn as Ss,bo as Mu,bp as Br,bq as Au,br as Ts,bs as xs,bt as Ms,bu as Qa,bv as Ja,bw as bu,bx as yc,by as Ru,bz as dn,bA as ia,bB as yu,bC as Cu,bD as Cc,bE as Ao,bF as As,bG as wc,bH as bs,bI as Lc,bJ as Tr,bK as Yi,bL as Pc,bM as ai,bN as wu,bO as Lu,bP as Pu,bQ as Rs,bR as Du,bS as Iu,bT as Nu,bU as Uu,bV as Ou,bW as Fu,bX as Hu,bY as Bu,bZ as Gu,b_ as ku,b$ as Vu,c0 as zu,c1 as Wu,c2 as Xu,c3 as qu,c4 as ju,c5 as Ku,c6 as Yu,c7 as Xi,c8 as ki,c9 as $r,ca as ys,cb as $u,cc as bi,cd as Zu,ce as eo,cf as Dc,cg as Qu,ch as mr,ci as Ic,cj as Hn,ck as Ju,cl as ef,cm as tf,cn as nf,co as rf,cp as Nc,cq as Uc,cr as af,cs as of,ct as sf,cu as Ca,cv as cf,cw as Oc,cx as lf,cy as uf,cz as ff,cA as df,cB as pf,cC as hf,cD as wa,cE as mf,cF as gf,cG as _f,cH as vf,cI as Fc,cJ as Ef,cK as Cs,cL as ws,cM as Ls,cN as Sf,cO as Tf,cP as xf,cQ as Mf,cR as Af,cS as bf,cT as Ps,cU as Rf}from"./three.core-BcZj9lTS.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hc(){let e=null,n=!1,i=null,a=null;function c(l,f){i(l,f),a=e.requestAnimationFrame(c)}return{start:function(){n!==!0&&i!==null&&(a=e.requestAnimationFrame(c),n=!0)},stop:function(){e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(l){i=l},setContext:function(l){e=l}}}function yf(e){const n=new WeakMap;function i(d,g){const E=d.array,A=d.usage,x=E.byteLength,y=e.createBuffer();e.bindBuffer(g,y),e.bufferData(g,E,A),d.onUploadCallback();let L;if(E instanceof Float32Array)L=e.FLOAT;else if(E instanceof Uint16Array)d.isFloat16BufferAttribute?L=e.HALF_FLOAT:L=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)L=e.SHORT;else if(E instanceof Uint32Array)L=e.UNSIGNED_INT;else if(E instanceof Int32Array)L=e.INT;else if(E instanceof Int8Array)L=e.BYTE;else if(E instanceof Uint8Array)L=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)L=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:y,type:L,bytesPerElement:E.BYTES_PER_ELEMENT,version:d.version,size:x}}function a(d,g,E){const A=g.array,x=g.updateRanges;if(e.bindBuffer(E,d),x.length===0)e.bufferSubData(E,0,A);else{x.sort((L,N)=>L.start-N.start);let y=0;for(let L=1;L<x.length;L++){const N=x[y],I=x[L];I.start<=N.start+N.count+1?N.count=Math.max(N.count,I.start+I.count-N.start):(++y,x[y]=I)}x.length=y+1;for(let L=0,N=x.length;L<N;L++){const I=x[L];e.bufferSubData(E,I.start*A.BYTES_PER_ELEMENT,A,I.start,I.count)}g.clearUpdateRanges()}g.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=n.get(d);g&&(e.deleteBuffer(g.buffer),n.delete(d))}function f(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const A=n.get(d);(!A||A.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const E=n.get(d);if(E===void 0)n.set(d,i(d,g));else if(E.version<d.version){if(E.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(E.buffer,d,g),E.version=d.version}}return{get:c,remove:l,update:f}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,md=`#ifdef USE_GRADIENTMAP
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
}`,gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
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
#endif`,Rd=`struct PhysicalMaterial {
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
}`,yd=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Zp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,eh=`#define TOON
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
}`,th=`uniform float size;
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
}`,nh=`uniform vec3 diffuse;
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
}`,ih=`#include <common>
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
}`,rh=`uniform vec3 color;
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
}`,ah=`uniform float rotation;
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
}`,oh=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Cf,alphahash_pars_fragment:wf,alphamap_fragment:Lf,alphamap_pars_fragment:Pf,alphatest_fragment:Df,alphatest_pars_fragment:If,aomap_fragment:Nf,aomap_pars_fragment:Uf,batching_pars_vertex:Of,batching_vertex:Ff,begin_vertex:Hf,beginnormal_vertex:Bf,bsdfs:Gf,iridescence_fragment:kf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:jf,color_pars_fragment:Kf,color_pars_vertex:Yf,color_vertex:$f,common:Zf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:ed,displacementmap_vertex:td,emissivemap_fragment:nd,emissivemap_pars_fragment:id,colorspace_fragment:rd,colorspace_pars_fragment:ad,envmap_fragment:od,envmap_common_pars_fragment:sd,envmap_pars_fragment:cd,envmap_pars_vertex:ld,envmap_physical_pars_fragment:Sd,envmap_vertex:ud,fog_vertex:fd,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:hd,gradientmap_pars_fragment:md,lightmap_pars_fragment:gd,lights_lambert_fragment:_d,lights_lambert_pars_fragment:vd,lights_pars_begin:Ed,lights_toon_fragment:Td,lights_toon_pars_fragment:xd,lights_phong_fragment:Md,lights_phong_pars_fragment:Ad,lights_physical_fragment:bd,lights_physical_pars_fragment:Rd,lights_fragment_begin:yd,lights_fragment_maps:Cd,lights_fragment_end:wd,logdepthbuf_fragment:Ld,logdepthbuf_pars_fragment:Pd,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Id,map_fragment:Nd,map_pars_fragment:Ud,map_particle_fragment:Od,map_particle_pars_fragment:Fd,metalnessmap_fragment:Hd,metalnessmap_pars_fragment:Bd,morphinstance_vertex:Gd,morphcolor_vertex:kd,morphnormal_vertex:Vd,morphtarget_pars_vertex:zd,morphtarget_vertex:Wd,normal_fragment_begin:Xd,normal_fragment_maps:qd,normal_pars_fragment:jd,normal_pars_vertex:Kd,normal_vertex:Yd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Qd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:sp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:up,shadowmap_vertex:fp,shadowmask_pars_fragment:dp,skinbase_vertex:pp,skinning_pars_vertex:hp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:_p,specularmap_pars_fragment:vp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Sp,transmission_fragment:Tp,transmission_pars_fragment:xp,uv_pars_fragment:Mp,uv_pars_vertex:Ap,uv_vertex:bp,worldpos_vertex:Rp,background_vert:yp,background_frag:Cp,backgroundCube_vert:wp,backgroundCube_frag:Lp,cube_vert:Pp,cube_frag:Dp,depth_vert:Ip,depth_frag:Np,distanceRGBA_vert:Up,distanceRGBA_frag:Op,equirect_vert:Fp,equirect_frag:Hp,linedashed_vert:Bp,linedashed_frag:Gp,meshbasic_vert:kp,meshbasic_frag:Vp,meshlambert_vert:zp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:jp,meshnormal_frag:Kp,meshphong_vert:Yp,meshphong_frag:$p,meshphysical_vert:Zp,meshphysical_frag:Qp,meshtoon_vert:Jp,meshtoon_frag:eh,points_vert:th,points_frag:nh,shadow_vert:ih,shadow_frag:rh,sprite_vert:ah,sprite_frag:oh},Te={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},In={basic:{uniforms:dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:dn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:dn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:dn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:dn([Te.points,Te.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:dn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:dn([Te.common,Te.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:dn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:dn([Te.sprite,Te.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:dn([Te.common,Te.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:dn([Te.lights,Te.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};In.physical={uniforms:dn([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Dr={r:0,b:0,g:0},pi=new wc,sh=new Nn;function ch(e,n,i,a,c,l,f){const d=new yt(0);let g=l===!0?0:1,E,A,x=null,y=0,L=null;function N(F){let P=F.isScene===!0?F.background:null;return P&&P.isTexture&&(P=(F.backgroundBlurriness>0?i:n).get(P)),P}function I(F){let P=!1;const ne=N(F);ne===null?m(d,g):ne&&ne.isColor&&(m(ne,1),P=!0);const W=e.xr.getEnvironmentBlendMode();W==="additive"?a.buffers.color.setClear(0,0,0,1,f):W==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(e.autoClear||P)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(F,P){const ne=N(P);ne&&(ne.isCubeTexture||ne.mapping===ia)?(A===void 0&&(A=new Rn(new Ao(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:As(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(W,o,ie){this.matrixWorld.copyPosition(ie.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(A)),pi.copy(P.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,ne.isCubeTexture&&ne.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),A.material.uniforms.envMap.value=ne,A.material.uniforms.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(sh.makeRotationFromEuler(pi)),A.material.toneMapped=Vt.getTransfer(ne.colorSpace)!==Ft,(x!==ne||y!==ne.version||L!==e.toneMapping)&&(A.material.needsUpdate=!0,x=ne,y=ne.version,L=e.toneMapping),A.layers.enableAll(),F.unshift(A,A.geometry,A.material,0,0,null)):ne&&ne.isTexture&&(E===void 0&&(E=new Rn(new Mo(2,2),new wi({name:"BackgroundMaterial",uniforms:As(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(E)),E.material.uniforms.t2D.value=ne,E.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,E.material.toneMapped=Vt.getTransfer(ne.colorSpace)!==Ft,ne.matrixAutoUpdate===!0&&ne.updateMatrix(),E.material.uniforms.uvTransform.value.copy(ne.matrix),(x!==ne||y!==ne.version||L!==e.toneMapping)&&(E.material.needsUpdate=!0,x=ne,y=ne.version,L=e.toneMapping),E.layers.enableAll(),F.unshift(E,E.geometry,E.material,0,0,null))}function m(F,P){F.getRGB(Dr,Cc(e)),a.buffers.color.setClear(Dr.r,Dr.g,Dr.b,P,f)}function k(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0)}return{getClearColor:function(){return d},setClearColor:function(F,P=1){d.set(F),g=P,m(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(F){g=F,m(d,g)},render:I,addToRenderList:S,dispose:k}}function lh(e,n){const i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},c=y(null);let l=c,f=!1;function d(M,z,de,Q,fe){let _e=!1;const ue=x(Q,de,z);l!==ue&&(l=ue,E(l.object)),_e=L(M,Q,de,fe),_e&&N(M,Q,de,fe),fe!==null&&n.update(fe,e.ELEMENT_ARRAY_BUFFER),(_e||f)&&(f=!1,P(M,z,de,Q),fe!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(fe).buffer))}function g(){return e.createVertexArray()}function E(M){return e.bindVertexArray(M)}function A(M){return e.deleteVertexArray(M)}function x(M,z,de){const Q=de.wireframe===!0;let fe=a[M.id];fe===void 0&&(fe={},a[M.id]=fe);let _e=fe[z.id];_e===void 0&&(_e={},fe[z.id]=_e);let ue=_e[Q];return ue===void 0&&(ue=y(g()),_e[Q]=ue),ue}function y(M){const z=[],de=[],Q=[];for(let fe=0;fe<i;fe++)z[fe]=0,de[fe]=0,Q[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:de,attributeDivisors:Q,object:M,attributes:{},index:null}}function L(M,z,de,Q){const fe=l.attributes,_e=z.attributes;let ue=0;const ge=de.getAttributes();for(const oe in ge)if(ge[oe].location>=0){const Ke=fe[oe];let it=_e[oe];if(it===void 0&&(oe==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),oe==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),Ke===void 0||Ke.attribute!==it||it&&Ke.data!==it.data)return!0;ue++}return l.attributesNum!==ue||l.index!==Q}function N(M,z,de,Q){const fe={},_e=z.attributes;let ue=0;const ge=de.getAttributes();for(const oe in ge)if(ge[oe].location>=0){let Ke=_e[oe];Ke===void 0&&(oe==="instanceMatrix"&&M.instanceMatrix&&(Ke=M.instanceMatrix),oe==="instanceColor"&&M.instanceColor&&(Ke=M.instanceColor));const it={};it.attribute=Ke,Ke&&Ke.data&&(it.data=Ke.data),fe[oe]=it,ue++}l.attributes=fe,l.attributesNum=ue,l.index=Q}function I(){const M=l.newAttributes;for(let z=0,de=M.length;z<de;z++)M[z]=0}function S(M){m(M,0)}function m(M,z){const de=l.newAttributes,Q=l.enabledAttributes,fe=l.attributeDivisors;de[M]=1,Q[M]===0&&(e.enableVertexAttribArray(M),Q[M]=1),fe[M]!==z&&(e.vertexAttribDivisor(M,z),fe[M]=z)}function k(){const M=l.newAttributes,z=l.enabledAttributes;for(let de=0,Q=z.length;de<Q;de++)z[de]!==M[de]&&(e.disableVertexAttribArray(de),z[de]=0)}function F(M,z,de,Q,fe,_e,ue){ue===!0?e.vertexAttribIPointer(M,z,de,fe,_e):e.vertexAttribPointer(M,z,de,Q,fe,_e)}function P(M,z,de,Q){I();const fe=Q.attributes,_e=de.getAttributes(),ue=z.defaultAttributeValues;for(const ge in _e){const oe=_e[ge];if(oe.location>=0){let Ue=fe[ge];if(Ue===void 0&&(ge==="instanceMatrix"&&M.instanceMatrix&&(Ue=M.instanceMatrix),ge==="instanceColor"&&M.instanceColor&&(Ue=M.instanceColor)),Ue!==void 0){const Ke=Ue.normalized,it=Ue.itemSize,xt=n.get(Ue);if(xt===void 0)continue;const Nt=xt.buffer,ce=xt.type,Ee=xt.bytesPerElement,Ne=ce===e.INT||ce===e.UNSIGNED_INT||Ue.gpuType===Mc;if(Ue.isInterleavedBufferAttribute){const Me=Ue.data,qe=Me.stride,Et=Ue.offset;if(Me.isInstancedInterleavedBuffer){for(let He=0;He<oe.locationSize;He++)m(oe.location+He,Me.meshPerAttribute);M.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<oe.locationSize;He++)S(oe.location+He);e.bindBuffer(e.ARRAY_BUFFER,Nt);for(let He=0;He<oe.locationSize;He++)F(oe.location+He,it/oe.locationSize,ce,Ke,qe*Ee,(Et+it/oe.locationSize*He)*Ee,Ne)}else{if(Ue.isInstancedBufferAttribute){for(let Me=0;Me<oe.locationSize;Me++)m(oe.location+Me,Ue.meshPerAttribute);M.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Me=0;Me<oe.locationSize;Me++)S(oe.location+Me);e.bindBuffer(e.ARRAY_BUFFER,Nt);for(let Me=0;Me<oe.locationSize;Me++)F(oe.location+Me,it/oe.locationSize,ce,Ke,it*Ee,it/oe.locationSize*Me*Ee,Ne)}}else if(ue!==void 0){const Ke=ue[ge];if(Ke!==void 0)switch(Ke.length){case 2:e.vertexAttrib2fv(oe.location,Ke);break;case 3:e.vertexAttrib3fv(oe.location,Ke);break;case 4:e.vertexAttrib4fv(oe.location,Ke);break;default:e.vertexAttrib1fv(oe.location,Ke)}}}}k()}function ne(){ie();for(const M in a){const z=a[M];for(const de in z){const Q=z[de];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete z[de]}delete a[M]}}function W(M){if(a[M.id]===void 0)return;const z=a[M.id];for(const de in z){const Q=z[de];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete z[de]}delete a[M.id]}function o(M){for(const z in a){const de=a[z];if(de[M.id]===void 0)continue;const Q=de[M.id];for(const fe in Q)A(Q[fe].object),delete Q[fe];delete de[M.id]}}function ie(){b(),f=!0,l!==c&&(l=c,E(l.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:ie,resetDefaultState:b,dispose:ne,releaseStatesOfGeometry:W,releaseStatesOfProgram:o,initAttributes:I,enableAttribute:S,disableUnusedAttributes:k}}function uh(e,n,i){let a;function c(E){a=E}function l(E,A){e.drawArrays(a,E,A),i.update(A,a,1)}function f(E,A,x){x!==0&&(e.drawArraysInstanced(a,E,A,x),i.update(A,a,x))}function d(E,A,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,E,0,A,0,x);let L=0;for(let N=0;N<x;N++)L+=A[N];i.update(L,a,1)}function g(E,A,x,y){if(x===0)return;const L=n.get("WEBGL_multi_draw");if(L===null)for(let N=0;N<E.length;N++)f(E[N],A[N],y[N]);else{L.multiDrawArraysInstancedWEBGL(a,E,0,A,0,y,0,x);let N=0;for(let I=0;I<x;I++)N+=A[I]*y[I];i.update(N,a,1)}}this.setMode=c,this.render=l,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function fh(e,n,i,a){let c;function l(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");c=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function f(o){return!(o!==Kn&&a.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(o){const ie=o===na&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==Ci&&a.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&o!==Ei&&!ie)}function g(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=i.precision!==void 0?i.precision:"highp";const A=g(E);A!==E&&(console.warn("THREE.WebGLRenderer:",E,"not supported, using",A,"instead."),E=A);const x=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),L=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_TEXTURE_SIZE),S=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),k=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),P=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),ne=N>0,W=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:g,textureFormatReadable:f,textureTypeReadable:d,precision:E,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:L,maxVertexTextures:N,maxTextureSize:I,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:k,maxVaryings:F,maxFragmentUniforms:P,vertexTextures:ne,maxSamples:W}}function dh(e){const n=this;let i=null,a=0,c=!1,l=!1;const f=new Ec,d=new bt,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const L=x.length!==0||y||a!==0||c;return c=y,a=x.length,L},this.beginShadows=function(){l=!0,A(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,y){i=A(x,y,0)},this.setState=function(x,y,L){const N=x.clippingPlanes,I=x.clipIntersection,S=x.clipShadows,m=e.get(x);if(!c||N===null||N.length===0||l&&!S)l?A(null):E();else{const k=l?0:a,F=k*4;let P=m.clippingState||null;g.value=P,P=A(N,y,F,L);for(let ne=0;ne!==F;++ne)P[ne]=i[ne];m.clippingState=P,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=k}};function E(){g.value!==i&&(g.value=i,g.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function A(x,y,L,N){const I=x!==null?x.length:0;let S=null;if(I!==0){if(S=g.value,N!==!0||S===null){const m=L+I*4,k=y.matrixWorldInverse;d.getNormalMatrix(k),(S===null||S.length<m)&&(S=new Float32Array(m));for(let F=0,P=L;F!==I;++F,P+=4)f.copy(x[F]).applyMatrix4(k,d),f.normal.toArray(S,P),S[P+3]=f.constant}g.value=S,g.needsUpdate=!0}return n.numPlanes=I,n.numIntersection=0,S}}function ph(e){let n=new WeakMap;function i(f,d){return d===Qa?f.mapping=Tr:d===Ja&&(f.mapping=Yi),f}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===Qa||d===Ja)if(n.has(f)){const g=n.get(f).texture;return i(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const E=new bu(g.height);return E.fromEquirectangularTexture(e,f),n.set(f,E),f.addEventListener("dispose",c),i(E.texture,f.mapping)}else return null}}return f}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function l(){n=new WeakMap}return{get:a,dispose:l}}const Vi=4,Ds=[.125,.215,.35,.446,.526,.582],_i=20,La=new Pc,Is=new yt;let Pa=null,Da=0,Ia=0,Na=!1;const gi=(1+Math.sqrt(5))/2,Hi=1/gi,Ns=[new nt(-gi,Hi,0),new nt(gi,Hi,0),new nt(-Hi,0,gi),new nt(Hi,0,gi),new nt(0,gi,-Hi),new nt(0,gi,Hi),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],hh=new nt;class Us{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,i=0,a=.1,c=100,l={}){const{size:f=256,position:d=hh}=l;Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,a,c,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,i=null){return this._fromTexture(n,i)}fromCubemap(n,i=null){return this._fromTexture(n,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Pa,Da,Ia),this._renderer.xr.enabled=Na,n.scissorTest=!1,Ir(n,0,0,n.width,n.height)}_fromTexture(n,i){n.mapping===Tr||n.mapping===Yi?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(n,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:na,format:Kn,colorSpace:mn,depthBuffer:!1},c=Os(n,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Os(n,i,a);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mh(l)),this._blurMaterial=gh(l,n,i)}return c}_compileMaterial(n){const i=new Rn(this._lodPlanes[0],n);this._renderer.compile(i,La)}_sceneToCubeUV(n,i,a,c,l){const g=new Wi(90,1,i,a),E=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],x=this._renderer,y=x.autoClear,L=x.toneMapping;x.getClearColor(Is),x.toneMapping=si,x.autoClear=!1;const N=new ai({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),I=new Rn(new Ao,N);let S=!1;const m=n.background;m?m.isColor&&(N.color.copy(m),n.background=null,S=!0):(N.color.copy(Is),S=!0);for(let k=0;k<6;k++){const F=k%3;F===0?(g.up.set(0,E[k],0),g.position.set(l.x,l.y,l.z),g.lookAt(l.x+A[k],l.y,l.z)):F===1?(g.up.set(0,0,E[k]),g.position.set(l.x,l.y,l.z),g.lookAt(l.x,l.y+A[k],l.z)):(g.up.set(0,E[k],0),g.position.set(l.x,l.y,l.z),g.lookAt(l.x,l.y,l.z+A[k]));const P=this._cubeSize;Ir(c,F*P,k>2?P:0,P,P),x.setRenderTarget(c),S&&x.render(I,g),x.render(n,g)}I.geometry.dispose(),I.material.dispose(),x.toneMapping=L,x.autoClear=y,n.background=m}_textureToCubeUV(n,i){const a=this._renderer,c=n.mapping===Tr||n.mapping===Yi;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hs()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fs());const l=c?this._cubemapMaterial:this._equirectMaterial,f=new Rn(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=n;const g=this._cubeSize;Ir(i,0,0,3*g,2*g),a.setRenderTarget(i),a.render(f,La)}_applyPMREM(n){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let l=1;l<c;l++){const f=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Ns[(c-l-1)%Ns.length];this._blur(n,l-1,l,f,d)}i.autoClear=a}_blur(n,i,a,c,l){const f=this._pingPongRenderTarget;this._halfBlur(n,f,i,a,c,"latitudinal",l),this._halfBlur(f,n,a,a,c,"longitudinal",l)}_halfBlur(n,i,a,c,l,f,d){const g=this._renderer,E=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,x=new Rn(this._lodPlanes[c],E),y=E.uniforms,L=this._sizeLods[a]-1,N=isFinite(l)?Math.PI/(2*L):2*Math.PI/(2*_i-1),I=l/N,S=isFinite(l)?1+Math.floor(A*I):_i;S>_i&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${_i}`);const m=[];let k=0;for(let o=0;o<_i;++o){const ie=o/I,b=Math.exp(-ie*ie/2);m.push(b),o===0?k+=b:o<S&&(k+=2*b)}for(let o=0;o<m.length;o++)m[o]=m[o]/k;y.envMap.value=n.texture,y.samples.value=S,y.weights.value=m,y.latitudinal.value=f==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:F}=this;y.dTheta.value=N,y.mipInt.value=F-a;const P=this._sizeLods[c],ne=3*P*(c>F-Vi?c-F+Vi:0),W=4*(this._cubeSize-P);Ir(i,ne,W,3*P,2*P),g.setRenderTarget(i),g.render(x,La)}}function mh(e){const n=[],i=[],a=[];let c=e;const l=e-Vi+1+Ds.length;for(let f=0;f<l;f++){const d=Math.pow(2,c);i.push(d);let g=1/d;f>e-Vi?g=Ds[f-e+Vi-1]:f===0&&(g=0),a.push(g);const E=1/(d-2),A=-E,x=1+E,y=[A,A,x,A,x,x,A,A,x,x,A,x],L=6,N=6,I=3,S=2,m=1,k=new Float32Array(I*N*L),F=new Float32Array(S*N*L),P=new Float32Array(m*N*L);for(let W=0;W<L;W++){const o=W%3*2/3-1,ie=W>2?0:-1,b=[o,ie,0,o+2/3,ie,0,o+2/3,ie+1,0,o,ie,0,o+2/3,ie+1,0,o,ie+1,0];k.set(b,I*N*W),F.set(y,S*N*W);const M=[W,W,W,W,W,W];P.set(M,m*N*W)}const ne=new xo;ne.setAttribute("position",new Mi(k,I)),ne.setAttribute("uv",new Mi(F,S)),ne.setAttribute("faceIndex",new Mi(P,m)),n.push(ne),c>Vi&&c--}return{lodPlanes:n,sizeLods:i,sigmas:a}}function Os(e,n,i){const a=new ji(e,n,i);return a.texture.mapping=ia,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Ir(e,n,i,a,c){e.viewport.set(n,i,a,c),e.scissor.set(n,i,a,c)}function gh(e,n,i){const a=new Float32Array(_i),c=new nt(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Fs(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Hs(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function _h(e){let n=new WeakMap,i=null;function a(d){if(d&&d.isTexture){const g=d.mapping,E=g===Qa||g===Ja,A=g===Tr||g===Yi;if(E||A){let x=n.get(d);const y=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new Us(e)),x=E?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{const L=d.image;return E&&L&&L.height>0||A&&L&&c(L)?(i===null&&(i=new Us(e)),x=E?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",l),x.texture):null}}}return d}function c(d){let g=0;const E=6;for(let A=0;A<E;A++)d[A]!==void 0&&g++;return g===E}function l(d){const g=d.target;g.removeEventListener("dispose",l);const E=n.get(g);E!==void 0&&(n.delete(g),E.dispose())}function f(){n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function vh(e){const n={};function i(a){if(n[a]!==void 0)return n[a];let c;switch(a){case"WEBGL_depth_texture":c=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=e.getExtension(a)}return n[a]=c,c}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const c=i(a);return c===null&&Fr("THREE.WebGLRenderer: "+a+" extension not supported."),c}}}function Eh(e,n,i,a){const c={},l=new WeakMap;function f(x){const y=x.target;y.index!==null&&n.remove(y.index);for(const N in y.attributes)n.remove(y.attributes[N]);y.removeEventListener("dispose",f),delete c[y.id];const L=l.get(y);L&&(n.remove(L),l.delete(y)),a.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(x,y){return c[y.id]===!0||(y.addEventListener("dispose",f),c[y.id]=!0,i.memory.geometries++),y}function g(x){const y=x.attributes;for(const L in y)n.update(y[L],e.ARRAY_BUFFER)}function E(x){const y=[],L=x.index,N=x.attributes.position;let I=0;if(L!==null){const k=L.array;I=L.version;for(let F=0,P=k.length;F<P;F+=3){const ne=k[F+0],W=k[F+1],o=k[F+2];y.push(ne,W,W,o,o,ne)}}else if(N!==void 0){const k=N.array;I=N.version;for(let F=0,P=k.length/3-1;F<P;F+=3){const ne=F+0,W=F+1,o=F+2;y.push(ne,W,W,o,o,ne)}}else return;const S=new(Pu(y)?wu:Lu)(y,1);S.version=I;const m=l.get(x);m&&n.remove(m),l.set(x,S)}function A(x){const y=l.get(x);if(y){const L=x.index;L!==null&&y.version<L.version&&E(x)}else E(x);return l.get(x)}return{get:d,update:g,getWireframeAttribute:A}}function Sh(e,n,i){let a;function c(y){a=y}let l,f;function d(y){l=y.type,f=y.bytesPerElement}function g(y,L){e.drawElements(a,L,l,y*f),i.update(L,a,1)}function E(y,L,N){N!==0&&(e.drawElementsInstanced(a,L,l,y*f,N),i.update(L,a,N))}function A(y,L,N){if(N===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,L,0,l,y,0,N);let S=0;for(let m=0;m<N;m++)S+=L[m];i.update(S,a,1)}function x(y,L,N,I){if(N===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<y.length;m++)E(y[m]/f,L[m],I[m]);else{S.multiDrawElementsInstancedWEBGL(a,L,0,l,y,0,I,0,N);let m=0;for(let k=0;k<N;k++)m+=L[k]*I[k];i.update(m,a,1)}}this.setMode=c,this.setIndex=d,this.render=g,this.renderInstances=E,this.renderMultiDraw=A,this.renderMultiDrawInstances=x}function Th(e){const n={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(l,f,d){switch(i.calls++,f){case e.TRIANGLES:i.triangles+=d*(l/3);break;case e.LINES:i.lines+=d*(l/2);break;case e.LINE_STRIP:i.lines+=d*(l-1);break;case e.LINE_LOOP:i.lines+=d*l;break;case e.POINTS:i.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:n,render:i,programs:null,autoReset:!0,reset:c,update:a}}function xh(e,n,i){const a=new WeakMap,c=new pn;function l(f,d,g){const E=f.morphTargetInfluences,A=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=A!==void 0?A.length:0;let y=a.get(d);if(y===void 0||y.count!==x){let b=function(){o.dispose(),a.delete(d),d.removeEventListener("dispose",b)};y!==void 0&&y.texture.dispose();const L=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,I=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],m=d.morphAttributes.normal||[],k=d.morphAttributes.color||[];let F=0;L===!0&&(F=1),N===!0&&(F=2),I===!0&&(F=3);let P=d.attributes.position.count*F,ne=1;P>n.maxTextureSize&&(ne=Math.ceil(P/n.maxTextureSize),P=n.maxTextureSize);const W=new Float32Array(P*ne*4*x),o=new yc(W,P,ne,x);o.type=Ei,o.needsUpdate=!0;const ie=F*4;for(let M=0;M<x;M++){const z=S[M],de=m[M],Q=k[M],fe=P*ne*4*M;for(let _e=0;_e<z.count;_e++){const ue=_e*ie;L===!0&&(c.fromBufferAttribute(z,_e),W[fe+ue+0]=c.x,W[fe+ue+1]=c.y,W[fe+ue+2]=c.z,W[fe+ue+3]=0),N===!0&&(c.fromBufferAttribute(de,_e),W[fe+ue+4]=c.x,W[fe+ue+5]=c.y,W[fe+ue+6]=c.z,W[fe+ue+7]=0),I===!0&&(c.fromBufferAttribute(Q,_e),W[fe+ue+8]=c.x,W[fe+ue+9]=c.y,W[fe+ue+10]=c.z,W[fe+ue+11]=Q.itemSize===4?c.w:1)}}y={count:x,texture:o,size:new It(P,ne)},a.set(d,y),d.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)g.getUniforms().setValue(e,"morphTexture",f.morphTexture,i);else{let L=0;for(let I=0;I<E.length;I++)L+=E[I];const N=d.morphTargetsRelative?1:1-L;g.getUniforms().setValue(e,"morphTargetBaseInfluence",N),g.getUniforms().setValue(e,"morphTargetInfluences",E)}g.getUniforms().setValue(e,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(e,"morphTargetsTextureSize",y.size)}return{update:l}}function Mh(e,n,i,a){let c=new WeakMap;function l(g){const E=a.render.frame,A=g.geometry,x=n.get(g,A);if(c.get(x)!==E&&(n.update(x),c.set(x,E)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),c.get(g)!==E&&(i.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,e.ARRAY_BUFFER),c.set(g,E))),g.isSkinnedMesh){const y=g.skeleton;c.get(y)!==E&&(y.update(),c.set(y,E))}return x}function f(){c=new WeakMap}function d(g){const E=g.target;E.removeEventListener("dispose",d),i.remove(E.instanceMatrix),E.instanceColor!==null&&i.remove(E.instanceColor)}return{update:l,dispose:f}}const Bc=new Yr,Bs=new hc(1,1),Gc=new yc,kc=new Vu,Vc=new ku,Gs=[],ks=[],Vs=new Float32Array(16),zs=new Float32Array(9),Ws=new Float32Array(4);function er(e,n,i){const a=e[0];if(a<=0||a>0)return e;const c=n*i;let l=Gs[c];if(l===void 0&&(l=new Float32Array(c),Gs[c]=l),n!==0){a.toArray(l,0);for(let f=1,d=0;f!==n;++f)d+=i,e[f].toArray(l,d)}return l}function Yt(e,n){if(e.length!==n.length)return!1;for(let i=0,a=e.length;i<a;i++)if(e[i]!==n[i])return!1;return!0}function $t(e,n){for(let i=0,a=n.length;i<a;i++)e[i]=n[i]}function ra(e,n){let i=ks[n];i===void 0&&(i=new Int32Array(n),ks[n]=i);for(let a=0;a!==n;++a)i[a]=e.allocateTextureUnit();return i}function Ah(e,n){const i=this.cache;i[0]!==n&&(e.uniform1f(this.addr,n),i[0]=n)}function bh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y);else{if(Yt(i,n))return;e.uniform2fv(this.addr,n),$t(i,n)}}function Rh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z);else if(n.r!==void 0)(i[0]!==n.r||i[1]!==n.g||i[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),i[0]=n.r,i[1]=n.g,i[2]=n.b);else{if(Yt(i,n))return;e.uniform3fv(this.addr,n),$t(i,n)}}function yh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w);else{if(Yt(i,n))return;e.uniform4fv(this.addr,n),$t(i,n)}}function Ch(e,n){const i=this.cache,a=n.elements;if(a===void 0){if(Yt(i,n))return;e.uniformMatrix2fv(this.addr,!1,n),$t(i,n)}else{if(Yt(i,a))return;Ws.set(a),e.uniformMatrix2fv(this.addr,!1,Ws),$t(i,a)}}function wh(e,n){const i=this.cache,a=n.elements;if(a===void 0){if(Yt(i,n))return;e.uniformMatrix3fv(this.addr,!1,n),$t(i,n)}else{if(Yt(i,a))return;zs.set(a),e.uniformMatrix3fv(this.addr,!1,zs),$t(i,a)}}function Lh(e,n){const i=this.cache,a=n.elements;if(a===void 0){if(Yt(i,n))return;e.uniformMatrix4fv(this.addr,!1,n),$t(i,n)}else{if(Yt(i,a))return;Vs.set(a),e.uniformMatrix4fv(this.addr,!1,Vs),$t(i,a)}}function Ph(e,n){const i=this.cache;i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n)}function Dh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y);else{if(Yt(i,n))return;e.uniform2iv(this.addr,n),$t(i,n)}}function Ih(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z);else{if(Yt(i,n))return;e.uniform3iv(this.addr,n),$t(i,n)}}function Nh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w);else{if(Yt(i,n))return;e.uniform4iv(this.addr,n),$t(i,n)}}function Uh(e,n){const i=this.cache;i[0]!==n&&(e.uniform1ui(this.addr,n),i[0]=n)}function Oh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y);else{if(Yt(i,n))return;e.uniform2uiv(this.addr,n),$t(i,n)}}function Fh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z);else{if(Yt(i,n))return;e.uniform3uiv(this.addr,n),$t(i,n)}}function Hh(e,n){const i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w);else{if(Yt(i,n))return;e.uniform4uiv(this.addr,n),$t(i,n)}}function Bh(e,n,i){const a=this.cache,c=i.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c);let l;this.type===e.SAMPLER_2D_SHADOW?(Bs.compareFunction=vc,l=Bs):l=Bc,i.setTexture2D(n||l,c)}function Gh(e,n,i){const a=this.cache,c=i.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),i.setTexture3D(n||kc,c)}function kh(e,n,i){const a=this.cache,c=i.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),i.setTextureCube(n||Vc,c)}function Vh(e,n,i){const a=this.cache,c=i.allocateTextureUnit();a[0]!==c&&(e.uniform1i(this.addr,c),a[0]=c),i.setTexture2DArray(n||Gc,c)}function zh(e){switch(e){case 5126:return Ah;case 35664:return bh;case 35665:return Rh;case 35666:return yh;case 35674:return Ch;case 35675:return wh;case 35676:return Lh;case 5124:case 35670:return Ph;case 35667:case 35671:return Dh;case 35668:case 35672:return Ih;case 35669:case 35673:return Nh;case 5125:return Uh;case 36294:return Oh;case 36295:return Fh;case 36296:return Hh;case 35678:case 36198:case 36298:case 36306:case 35682:return Bh;case 35679:case 36299:case 36307:return Gh;case 35680:case 36300:case 36308:case 36293:return kh;case 36289:case 36303:case 36311:case 36292:return Vh}}function Wh(e,n){e.uniform1fv(this.addr,n)}function Xh(e,n){const i=er(n,this.size,2);e.uniform2fv(this.addr,i)}function qh(e,n){const i=er(n,this.size,3);e.uniform3fv(this.addr,i)}function jh(e,n){const i=er(n,this.size,4);e.uniform4fv(this.addr,i)}function Kh(e,n){const i=er(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Yh(e,n){const i=er(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function $h(e,n){const i=er(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Zh(e,n){e.uniform1iv(this.addr,n)}function Qh(e,n){e.uniform2iv(this.addr,n)}function Jh(e,n){e.uniform3iv(this.addr,n)}function em(e,n){e.uniform4iv(this.addr,n)}function tm(e,n){e.uniform1uiv(this.addr,n)}function nm(e,n){e.uniform2uiv(this.addr,n)}function im(e,n){e.uniform3uiv(this.addr,n)}function rm(e,n){e.uniform4uiv(this.addr,n)}function am(e,n,i){const a=this.cache,c=n.length,l=ra(i,c);Yt(a,l)||(e.uniform1iv(this.addr,l),$t(a,l));for(let f=0;f!==c;++f)i.setTexture2D(n[f]||Bc,l[f])}function om(e,n,i){const a=this.cache,c=n.length,l=ra(i,c);Yt(a,l)||(e.uniform1iv(this.addr,l),$t(a,l));for(let f=0;f!==c;++f)i.setTexture3D(n[f]||kc,l[f])}function sm(e,n,i){const a=this.cache,c=n.length,l=ra(i,c);Yt(a,l)||(e.uniform1iv(this.addr,l),$t(a,l));for(let f=0;f!==c;++f)i.setTextureCube(n[f]||Vc,l[f])}function cm(e,n,i){const a=this.cache,c=n.length,l=ra(i,c);Yt(a,l)||(e.uniform1iv(this.addr,l),$t(a,l));for(let f=0;f!==c;++f)i.setTexture2DArray(n[f]||Gc,l[f])}function lm(e){switch(e){case 5126:return Wh;case 35664:return Xh;case 35665:return qh;case 35666:return jh;case 35674:return Kh;case 35675:return Yh;case 35676:return $h;case 5124:case 35670:return Zh;case 35667:case 35671:return Qh;case 35668:case 35672:return Jh;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return im;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return cm}}class um{constructor(n,i,a){this.id=n,this.addr=a,this.cache=[],this.type=i.type,this.setValue=zh(i.type)}}class fm{constructor(n,i,a){this.id=n,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=lm(i.type)}}class dm{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,i,a){const c=this.seq;for(let l=0,f=c.length;l!==f;++l){const d=c[l];d.setValue(n,i[d.id],a)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Xs(e,n){e.seq.push(n),e.map[n.id]=n}function pm(e,n,i){const a=e.name,c=a.length;for(Ua.lastIndex=0;;){const l=Ua.exec(a),f=Ua.lastIndex;let d=l[1];const g=l[2]==="]",E=l[3];if(g&&(d=d|0),E===void 0||E==="["&&f+2===c){Xs(i,E===void 0?new um(d,e,n):new fm(d,e,n));break}else{let x=i.map[d];x===void 0&&(x=new dm(d),Xs(i,x)),i=x}}}class Gr{constructor(n,i){this.seq=[],this.map={};const a=n.getProgramParameter(i,n.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const l=n.getActiveUniform(i,c),f=n.getUniformLocation(i,l.name);pm(l,f,this)}}setValue(n,i,a,c){const l=this.map[i];l!==void 0&&l.setValue(n,a,c)}setOptional(n,i,a){const c=i[a];c!==void 0&&this.setValue(n,a,c)}static upload(n,i,a,c){for(let l=0,f=i.length;l!==f;++l){const d=i[l],g=a[d.id];g.needsUpdate!==!1&&d.setValue(n,g.value,c)}}static seqWithValue(n,i){const a=[];for(let c=0,l=n.length;c!==l;++c){const f=n[c];f.id in i&&a.push(f)}return a}}function qs(e,n,i){const a=e.createShader(n);return e.shaderSource(a,i),e.compileShader(a),a}const hm=37297;let mm=0;function gm(e,n){const i=e.split(`
`),a=[],c=Math.max(n-6,0),l=Math.min(n+6,i.length);for(let f=c;f<l;f++){const d=f+1;a.push(`${d===n?">":" "} ${d}: ${i[f]}`)}return a.join(`
`)}const js=new bt;function _m(e){Vt._getMatrix(js,Vt.workingColorSpace,e);const n=`mat3( ${js.elements.map(i=>i.toFixed(4))} )`;switch(Vt.getTransfer(e)){case Lc:return[n,"LinearTransferOETF"];case Ft:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ks(e,n,i){const a=e.getShaderParameter(n,e.COMPILE_STATUS),c=e.getShaderInfoLog(n).trim();if(a&&c==="")return"";const l=/ERROR: 0:(\d+)/.exec(c);if(l){const f=parseInt(l[1]);return i.toUpperCase()+`

`+c+`

`+gm(e.getShaderSource(n),f)}else return c}function vm(e,n){const i=_m(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Em(e,n){let i;switch(n){case Gu:i="Linear";break;case Bu:i="Reinhard";break;case Hu:i="Cineon";break;case Fu:i="ACESFilmic";break;case Ou:i="AgX";break;case Uu:i="Neutral";break;case Nu:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nr=new nt;function Sm(){Vt.getLuminanceCoefficients(Nr);const e=Nr.x.toFixed(4),n=Nr.y.toFixed(4),i=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function xm(e){const n=[];for(const i in e){const a=e[i];a!==!1&&n.push("#define "+i+" "+a)}return n.join(`
`)}function Mm(e,n){const i={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let c=0;c<a;c++){const l=e.getActiveAttrib(n,c),f=l.name;let d=1;l.type===e.FLOAT_MAT2&&(d=2),l.type===e.FLOAT_MAT3&&(d=3),l.type===e.FLOAT_MAT4&&(d=4),i[f]={type:l.type,location:e.getAttribLocation(n,f),locationSize:d}}return i}function hr(e){return e!==""}function Ys(e,n){const i=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function $s(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function to(e){return e.replace(Am,Rm)}const bm=new Map;function Rm(e,n){let i=at[n];if(i===void 0){const a=bm.get(n);if(a!==void 0)i=at[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,a);else throw new Error("Can not resolve #include <"+n+">")}return to(i)}const ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zs(e){return e.replace(ym,Cm)}function Cm(e,n,i,a){let c="";for(let l=parseInt(n);l<parseInt(i);l++)c+=a.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return c}function Qs(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function wm(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Sc?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Iu?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Xn&&(n="SHADOWMAP_TYPE_VSM"),n}function Lm(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Tr:case Yi:n="ENVMAP_TYPE_CUBE";break;case ia:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Pm(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Yi:n="ENVMAP_MODE_REFRACTION";break}return n}function Dm(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case qu:n="ENVMAP_BLENDING_MULTIPLY";break;case Xu:n="ENVMAP_BLENDING_MIX";break;case Wu:n="ENVMAP_BLENDING_ADD";break}return n}function Im(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const i=Math.log2(n)-2,a=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:a,maxMip:i}}function Nm(e,n,i,a){const c=e.getContext(),l=i.defines;let f=i.vertexShader,d=i.fragmentShader;const g=wm(i),E=Lm(i),A=Pm(i),x=Dm(i),y=Im(i),L=Tm(i),N=xm(l),I=c.createProgram();let S,m,k=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,N].filter(hr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,N].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(S=[Qs(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,N,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+A:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[Qs(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,N,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+E:"",i.envMap?"#define "+A:"",i.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==si?"#define TONE_MAPPING":"",i.toneMapping!==si?at.tonemapping_pars_fragment:"",i.toneMapping!==si?Em("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,vm("linearToOutputTexel",i.outputColorSpace),Sm(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(hr).join(`
`)),f=to(f),f=Ys(f,i),f=$s(f,i),d=to(d),d=Ys(d,i),d=$s(d,i),f=Zs(f),d=Zs(d),i.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,S=[L,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",i.glslVersion===Rs?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Rs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const F=k+S+f,P=k+m+d,ne=qs(c,c.VERTEX_SHADER,F),W=qs(c,c.FRAGMENT_SHADER,P);c.attachShader(I,ne),c.attachShader(I,W),i.index0AttributeName!==void 0?c.bindAttribLocation(I,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(I,0,"position"),c.linkProgram(I);function o(z){if(e.debug.checkShaderErrors){const de=c.getProgramInfoLog(I).trim(),Q=c.getShaderInfoLog(ne).trim(),fe=c.getShaderInfoLog(W).trim();let _e=!0,ue=!0;if(c.getProgramParameter(I,c.LINK_STATUS)===!1)if(_e=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,I,ne,W);else{const ge=Ks(c,ne,"vertex"),oe=Ks(c,W,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(I,c.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+de+`
`+ge+`
`+oe)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(Q===""||fe==="")&&(ue=!1);ue&&(z.diagnostics={runnable:_e,programLog:de,vertexShader:{log:Q,prefix:S},fragmentShader:{log:fe,prefix:m}})}c.deleteShader(ne),c.deleteShader(W),ie=new Gr(c,I),b=Mm(c,I)}let ie;this.getUniforms=function(){return ie===void 0&&o(this),ie};let b;this.getAttributes=function(){return b===void 0&&o(this),b};let M=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=c.getProgramParameter(I,hm)),M},this.destroy=function(){a.releaseStatesOfProgram(this),c.deleteProgram(I),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=mm++,this.cacheKey=n,this.usedTimes=1,this.program=I,this.vertexShader=ne,this.fragmentShader=W,this}let Um=0;class Om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const i=n.vertexShader,a=n.fragmentShader,c=this._getShaderStage(i),l=this._getShaderStage(a),f=this._getShaderCacheForMaterial(n);return f.has(c)===!1&&(f.add(c),c.usedTimes++),f.has(l)===!1&&(f.add(l),l.usedTimes++),this}remove(n){const i=this.materialCache.get(n);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const i=this.materialCache;let a=i.get(n);return a===void 0&&(a=new Set,i.set(n,a)),a}_getShaderStage(n){const i=this.shaderCache;let a=i.get(n);return a===void 0&&(a=new Fm(n),i.set(n,a)),a}}class Fm{constructor(n){this.id=Um++,this.code=n,this.usedTimes=0}}function Hm(e,n,i,a,c,l,f){const d=new Du,g=new Om,E=new Set,A=[],x=c.logarithmicDepthBuffer,y=c.vertexTextures;let L=c.precision;const N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function I(b){return E.add(b),b===0?"uv":`uv${b}`}function S(b,M,z,de,Q){const fe=de.fog,_e=Q.geometry,ue=b.isMeshStandardMaterial?de.environment:null,ge=(b.isMeshStandardMaterial?i:n).get(b.envMap||ue),oe=ge&&ge.mapping===ia?ge.image.height:null,Ue=N[b.type];b.precision!==null&&(L=c.getMaxPrecision(b.precision),L!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",L,"instead."));const Ke=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,it=Ke!==void 0?Ke.length:0;let xt=0;_e.morphAttributes.position!==void 0&&(xt=1),_e.morphAttributes.normal!==void 0&&(xt=2),_e.morphAttributes.color!==void 0&&(xt=3);let Nt,ce,Ee,Ne;if(Ue){const Rt=In[Ue];Nt=Rt.vertexShader,ce=Rt.fragmentShader}else Nt=b.vertexShader,ce=b.fragmentShader,g.update(b),Ee=g.getVertexShaderID(b),Ne=g.getFragmentShaderID(b);const Me=e.getRenderTarget(),qe=e.state.buffers.depth.getReversed(),Et=Q.isInstancedMesh===!0,He=Q.isBatchedMesh===!0,Bt=!!b.map,Ct=!!b.matcap,ot=!!ge,U=!!b.aoMap,sn=!!b.lightMap,ut=!!b.bumpMap,st=!!b.normalMap,Ie=!!b.displacementMap,Dt=!!b.emissiveMap,Ge=!!b.metalnessMap,C=!!b.roughnessMap,v=b.anisotropy>0,q=b.clearcoat>0,se=b.dispersion>0,j=b.iridescence>0,te=b.sheen>0,Fe=b.transmission>0,Ae=v&&!!b.anisotropyMap,je=q&&!!b.clearcoatMap,Ye=q&&!!b.clearcoatNormalMap,he=q&&!!b.clearcoatRoughnessMap,Le=j&&!!b.iridescenceMap,Be=j&&!!b.iridescenceThicknessMap,We=te&&!!b.sheenColorMap,we=te&&!!b.sheenRoughnessMap,gt=!!b.specularMap,et=!!b.specularColorMap,wt=!!b.specularIntensityMap,B=Fe&&!!b.transmissionMap,be=Fe&&!!b.thicknessMap,ee=!!b.gradientMap,le=!!b.alphaMap,Re=b.alphaTest>0,xe=!!b.alphaHash,ze=!!b.extensions;let ft=si;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ft=e.toneMapping);const zt={shaderID:Ue,shaderType:b.type,shaderName:b.name,vertexShader:Nt,fragmentShader:ce,defines:b.defines,customVertexShaderID:Ee,customFragmentShaderID:Ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:L,batching:He,batchingColor:He&&Q._colorsTexture!==null,instancing:Et,instancingColor:Et&&Q.instanceColor!==null,instancingMorph:Et&&Q.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:mn,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:Ct,envMap:ot,envMapMode:ot&&ge.mapping,envMapCubeUVHeight:oe,aoMap:U,lightMap:sn,bumpMap:ut,normalMap:st,displacementMap:y&&Ie,emissiveMap:Dt,normalMapObjectSpace:st&&b.normalMapType===Cu,normalMapTangentSpace:st&&b.normalMapType===yu,metalnessMap:Ge,roughnessMap:C,anisotropy:v,anisotropyMap:Ae,clearcoat:q,clearcoatMap:je,clearcoatNormalMap:Ye,clearcoatRoughnessMap:he,dispersion:se,iridescence:j,iridescenceMap:Le,iridescenceThicknessMap:Be,sheen:te,sheenColorMap:We,sheenRoughnessMap:we,specularMap:gt,specularColorMap:et,specularIntensityMap:wt,transmission:Fe,transmissionMap:B,thicknessMap:be,gradientMap:ee,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Re,alphaHash:xe,combine:b.combine,mapUv:Bt&&I(b.map.channel),aoMapUv:U&&I(b.aoMap.channel),lightMapUv:sn&&I(b.lightMap.channel),bumpMapUv:ut&&I(b.bumpMap.channel),normalMapUv:st&&I(b.normalMap.channel),displacementMapUv:Ie&&I(b.displacementMap.channel),emissiveMapUv:Dt&&I(b.emissiveMap.channel),metalnessMapUv:Ge&&I(b.metalnessMap.channel),roughnessMapUv:C&&I(b.roughnessMap.channel),anisotropyMapUv:Ae&&I(b.anisotropyMap.channel),clearcoatMapUv:je&&I(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&I(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&I(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&I(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&I(b.iridescenceThicknessMap.channel),sheenColorMapUv:We&&I(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&I(b.sheenRoughnessMap.channel),specularMapUv:gt&&I(b.specularMap.channel),specularColorMapUv:et&&I(b.specularColorMap.channel),specularIntensityMapUv:wt&&I(b.specularIntensityMap.channel),transmissionMapUv:B&&I(b.transmissionMap.channel),thicknessMapUv:be&&I(b.thicknessMap.channel),alphaMapUv:le&&I(b.alphaMap.channel),vertexTangents:!!_e.attributes.tangent&&(st||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!_e.attributes.uv&&(Bt||le),fog:!!fe,useFog:b.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:qe,skinning:Q.isSkinnedMesh===!0,morphTargets:_e.morphAttributes.position!==void 0,morphNormals:_e.morphAttributes.normal!==void 0,morphColors:_e.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&Vt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bn,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||He)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return zt.vertexUv1s=E.has(1),zt.vertexUv2s=E.has(2),zt.vertexUv3s=E.has(3),E.clear(),zt}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)M.push(z),M.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(k(M,b),F(M,b),M.push(e.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function k(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function F(b,M){d.disableAll(),M.supportsVertexTextures&&d.enable(0),M.instancing&&d.enable(1),M.instancingColor&&d.enable(2),M.instancingMorph&&d.enable(3),M.matcap&&d.enable(4),M.envMap&&d.enable(5),M.normalMapObjectSpace&&d.enable(6),M.normalMapTangentSpace&&d.enable(7),M.clearcoat&&d.enable(8),M.iridescence&&d.enable(9),M.alphaTest&&d.enable(10),M.vertexColors&&d.enable(11),M.vertexAlphas&&d.enable(12),M.vertexUv1s&&d.enable(13),M.vertexUv2s&&d.enable(14),M.vertexUv3s&&d.enable(15),M.vertexTangents&&d.enable(16),M.anisotropy&&d.enable(17),M.alphaHash&&d.enable(18),M.batching&&d.enable(19),M.dispersion&&d.enable(20),M.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),M.fog&&d.enable(0),M.useFog&&d.enable(1),M.flatShading&&d.enable(2),M.logarithmicDepthBuffer&&d.enable(3),M.reverseDepthBuffer&&d.enable(4),M.skinning&&d.enable(5),M.morphTargets&&d.enable(6),M.morphNormals&&d.enable(7),M.morphColors&&d.enable(8),M.premultipliedAlpha&&d.enable(9),M.shadowMapEnabled&&d.enable(10),M.doubleSided&&d.enable(11),M.flipSided&&d.enable(12),M.useDepthPacking&&d.enable(13),M.dithering&&d.enable(14),M.transmission&&d.enable(15),M.sheen&&d.enable(16),M.opaque&&d.enable(17),M.pointsUvs&&d.enable(18),M.decodeVideoTexture&&d.enable(19),M.decodeVideoTextureEmissive&&d.enable(20),M.alphaToCoverage&&d.enable(21),b.push(d.mask)}function P(b){const M=N[b.type];let z;if(M){const de=In[M];z=Ru.clone(de.uniforms)}else z=b.uniforms;return z}function ne(b,M){let z;for(let de=0,Q=A.length;de<Q;de++){const fe=A[de];if(fe.cacheKey===M){z=fe,++z.usedTimes;break}}return z===void 0&&(z=new Nm(e,M,b,l),A.push(z)),z}function W(b){if(--b.usedTimes===0){const M=A.indexOf(b);A[M]=A[A.length-1],A.pop(),b.destroy()}}function o(b){g.remove(b)}function ie(){g.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:P,acquireProgram:ne,releaseProgram:W,releaseShaderCache:o,programs:A,dispose:ie}}function Bm(){let e=new WeakMap;function n(f){return e.has(f)}function i(f){let d=e.get(f);return d===void 0&&(d={},e.set(f,d)),d}function a(f){e.delete(f)}function c(f,d,g){e.get(f)[d]=g}function l(){e=new WeakMap}return{has:n,get:i,remove:a,update:c,dispose:l}}function Gm(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Js(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ec(){const e=[];let n=0;const i=[],a=[],c=[];function l(){n=0,i.length=0,a.length=0,c.length=0}function f(x,y,L,N,I,S){let m=e[n];return m===void 0?(m={id:x.id,object:x,geometry:y,material:L,groupOrder:N,renderOrder:x.renderOrder,z:I,group:S},e[n]=m):(m.id=x.id,m.object=x,m.geometry=y,m.material=L,m.groupOrder=N,m.renderOrder=x.renderOrder,m.z=I,m.group=S),n++,m}function d(x,y,L,N,I,S){const m=f(x,y,L,N,I,S);L.transmission>0?a.push(m):L.transparent===!0?c.push(m):i.push(m)}function g(x,y,L,N,I,S){const m=f(x,y,L,N,I,S);L.transmission>0?a.unshift(m):L.transparent===!0?c.unshift(m):i.unshift(m)}function E(x,y){i.length>1&&i.sort(x||Gm),a.length>1&&a.sort(y||Js),c.length>1&&c.sort(y||Js)}function A(){for(let x=n,y=e.length;x<y;x++){const L=e[x];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:i,transmissive:a,transparent:c,init:l,push:d,unshift:g,finish:A,sort:E}}function km(){let e=new WeakMap;function n(a,c){const l=e.get(a);let f;return l===void 0?(f=new ec,e.set(a,[f])):c>=l.length?(f=new ec,l.push(f)):f=l[c],f}function i(){e=new WeakMap}return{get:n,dispose:i}}function Vm(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let i;switch(n.type){case"DirectionalLight":i={direction:new nt,color:new yt};break;case"SpotLight":i={position:new nt,direction:new nt,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new yt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":i={color:new yt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return e[n.id]=i,i}}}function zm(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let i;switch(n.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=i,i}}}let Wm=0;function Xm(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function qm(e){const n=new Vm,i=zm(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)a.probe.push(new nt);const c=new nt,l=new Nn,f=new Nn;function d(E){let A=0,x=0,y=0;for(let b=0;b<9;b++)a.probe[b].set(0,0,0);let L=0,N=0,I=0,S=0,m=0,k=0,F=0,P=0,ne=0,W=0,o=0;E.sort(Xm);for(let b=0,M=E.length;b<M;b++){const z=E[b],de=z.color,Q=z.intensity,fe=z.distance,_e=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)A+=de.r*Q,x+=de.g*Q,y+=de.b*Q;else if(z.isLightProbe){for(let ue=0;ue<9;ue++)a.probe[ue].addScaledVector(z.sh.coefficients[ue],Q);o++}else if(z.isDirectionalLight){const ue=n.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ge=z.shadow,oe=i.get(z);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,a.directionalShadow[L]=oe,a.directionalShadowMap[L]=_e,a.directionalShadowMatrix[L]=z.shadow.matrix,k++}a.directional[L]=ue,L++}else if(z.isSpotLight){const ue=n.get(z);ue.position.setFromMatrixPosition(z.matrixWorld),ue.color.copy(de).multiplyScalar(Q),ue.distance=fe,ue.coneCos=Math.cos(z.angle),ue.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ue.decay=z.decay,a.spot[I]=ue;const ge=z.shadow;if(z.map&&(a.spotLightMap[ne]=z.map,ne++,ge.updateMatrices(z),z.castShadow&&W++),a.spotLightMatrix[I]=ge.matrix,z.castShadow){const oe=i.get(z);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,a.spotShadow[I]=oe,a.spotShadowMap[I]=_e,P++}I++}else if(z.isRectAreaLight){const ue=n.get(z);ue.color.copy(de).multiplyScalar(Q),ue.halfWidth.set(z.width*.5,0,0),ue.halfHeight.set(0,z.height*.5,0),a.rectArea[S]=ue,S++}else if(z.isPointLight){const ue=n.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),ue.distance=z.distance,ue.decay=z.decay,z.castShadow){const ge=z.shadow,oe=i.get(z);oe.shadowIntensity=ge.intensity,oe.shadowBias=ge.bias,oe.shadowNormalBias=ge.normalBias,oe.shadowRadius=ge.radius,oe.shadowMapSize=ge.mapSize,oe.shadowCameraNear=ge.camera.near,oe.shadowCameraFar=ge.camera.far,a.pointShadow[N]=oe,a.pointShadowMap[N]=_e,a.pointShadowMatrix[N]=z.shadow.matrix,F++}a.point[N]=ue,N++}else if(z.isHemisphereLight){const ue=n.get(z);ue.skyColor.copy(z.color).multiplyScalar(Q),ue.groundColor.copy(z.groundColor).multiplyScalar(Q),a.hemi[m]=ue,m++}}S>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Te.LTC_FLOAT_1,a.rectAreaLTC2=Te.LTC_FLOAT_2):(a.rectAreaLTC1=Te.LTC_HALF_1,a.rectAreaLTC2=Te.LTC_HALF_2)),a.ambient[0]=A,a.ambient[1]=x,a.ambient[2]=y;const ie=a.hash;(ie.directionalLength!==L||ie.pointLength!==N||ie.spotLength!==I||ie.rectAreaLength!==S||ie.hemiLength!==m||ie.numDirectionalShadows!==k||ie.numPointShadows!==F||ie.numSpotShadows!==P||ie.numSpotMaps!==ne||ie.numLightProbes!==o)&&(a.directional.length=L,a.spot.length=I,a.rectArea.length=S,a.point.length=N,a.hemi.length=m,a.directionalShadow.length=k,a.directionalShadowMap.length=k,a.pointShadow.length=F,a.pointShadowMap.length=F,a.spotShadow.length=P,a.spotShadowMap.length=P,a.directionalShadowMatrix.length=k,a.pointShadowMatrix.length=F,a.spotLightMatrix.length=P+ne-W,a.spotLightMap.length=ne,a.numSpotLightShadowsWithMaps=W,a.numLightProbes=o,ie.directionalLength=L,ie.pointLength=N,ie.spotLength=I,ie.rectAreaLength=S,ie.hemiLength=m,ie.numDirectionalShadows=k,ie.numPointShadows=F,ie.numSpotShadows=P,ie.numSpotMaps=ne,ie.numLightProbes=o,a.version=Wm++)}function g(E,A){let x=0,y=0,L=0,N=0,I=0;const S=A.matrixWorldInverse;for(let m=0,k=E.length;m<k;m++){const F=E[m];if(F.isDirectionalLight){const P=a.directional[x];P.direction.setFromMatrixPosition(F.matrixWorld),c.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(S),x++}else if(F.isSpotLight){const P=a.spot[L];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),P.direction.setFromMatrixPosition(F.matrixWorld),c.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(S),L++}else if(F.isRectAreaLight){const P=a.rectArea[N];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),f.identity(),l.copy(F.matrixWorld),l.premultiply(S),f.extractRotation(l),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),N++}else if(F.isPointLight){const P=a.point[y];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(S),y++}else if(F.isHemisphereLight){const P=a.hemi[I];P.direction.setFromMatrixPosition(F.matrixWorld),P.direction.transformDirection(S),I++}}}return{setup:d,setupView:g,state:a}}function tc(e){const n=new qm(e),i=[],a=[];function c(A){E.camera=A,i.length=0,a.length=0}function l(A){i.push(A)}function f(A){a.push(A)}function d(){n.setup(i)}function g(A){n.setupView(i,A)}const E={lightsArray:i,shadowsArray:a,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:E,setupLights:d,setupLightsView:g,pushLight:l,pushShadow:f}}function jm(e){let n=new WeakMap;function i(c,l=0){const f=n.get(c);let d;return f===void 0?(d=new tc(e),n.set(c,[d])):l>=f.length?(d=new tc(e),f.push(d)):d=f[l],d}function a(){n=new WeakMap}return{get:i,dispose:a}}const Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ym=`uniform sampler2D shadow_pass;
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
}`;function $m(e,n,i){let a=new pc;const c=new It,l=new It,f=new pn,d=new fu({depthPacking:du}),g=new pu,E={},A=i.maxTextureSize,x={[Ki]:xn,[xn]:Ki,[bn]:bn},y=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Km,fragmentShader:Ym}),L=y.clone();L.defines.HORIZONTAL_PASS=1;const N=new xo;N.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const I=new Rn(N,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let m=this.type;this.render=function(W,o,ie){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||W.length===0)return;const b=e.getRenderTarget(),M=e.getActiveCubeFace(),z=e.getActiveMipmapLevel(),de=e.state;de.setBlending(Ai),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);const Q=m!==Xn&&this.type===Xn,fe=m===Xn&&this.type!==Xn;for(let _e=0,ue=W.length;_e<ue;_e++){const ge=W[_e],oe=ge.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;c.copy(oe.mapSize);const Ue=oe.getFrameExtents();if(c.multiply(Ue),l.copy(oe.mapSize),(c.x>A||c.y>A)&&(c.x>A&&(l.x=Math.floor(A/Ue.x),c.x=l.x*Ue.x,oe.mapSize.x=l.x),c.y>A&&(l.y=Math.floor(A/Ue.y),c.y=l.y*Ue.y,oe.mapSize.y=l.y)),oe.map===null||Q===!0||fe===!0){const it=this.type!==Xn?{minFilter:xi,magFilter:xi}:{};oe.map!==null&&oe.map.dispose(),oe.map=new ji(c.x,c.y,it),oe.map.texture.name=ge.name+".shadowMap",oe.camera.updateProjectionMatrix()}e.setRenderTarget(oe.map),e.clear();const Ke=oe.getViewportCount();for(let it=0;it<Ke;it++){const xt=oe.getViewport(it);f.set(l.x*xt.x,l.y*xt.y,l.x*xt.z,l.y*xt.w),de.viewport(f),oe.updateMatrices(ge,it),a=oe.getFrustum(),P(o,ie,oe.camera,ge,this.type)}oe.isPointLightShadow!==!0&&this.type===Xn&&k(oe,ie),oe.needsUpdate=!1}m=this.type,S.needsUpdate=!1,e.setRenderTarget(b,M,z)};function k(W,o){const ie=n.update(I);y.defines.VSM_SAMPLES!==W.blurSamples&&(y.defines.VSM_SAMPLES=W.blurSamples,L.defines.VSM_SAMPLES=W.blurSamples,y.needsUpdate=!0,L.needsUpdate=!0),W.mapPass===null&&(W.mapPass=new ji(c.x,c.y)),y.uniforms.shadow_pass.value=W.map.texture,y.uniforms.resolution.value=W.mapSize,y.uniforms.radius.value=W.radius,e.setRenderTarget(W.mapPass),e.clear(),e.renderBufferDirect(o,null,ie,y,I,null),L.uniforms.shadow_pass.value=W.mapPass.texture,L.uniforms.resolution.value=W.mapSize,L.uniforms.radius.value=W.radius,e.setRenderTarget(W.map),e.clear(),e.renderBufferDirect(o,null,ie,L,I,null)}function F(W,o,ie,b){let M=null;const z=ie.isPointLight===!0?W.customDistanceMaterial:W.customDepthMaterial;if(z!==void 0)M=z;else if(M=ie.isPointLight===!0?g:d,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const de=M.uuid,Q=o.uuid;let fe=E[de];fe===void 0&&(fe={},E[de]=fe);let _e=fe[Q];_e===void 0&&(_e=M.clone(),fe[Q]=_e,o.addEventListener("dispose",ne)),M=_e}if(M.visible=o.visible,M.wireframe=o.wireframe,b===Xn?M.side=o.shadowSide!==null?o.shadowSide:o.side:M.side=o.shadowSide!==null?o.shadowSide:x[o.side],M.alphaMap=o.alphaMap,M.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,M.map=o.map,M.clipShadows=o.clipShadows,M.clippingPlanes=o.clippingPlanes,M.clipIntersection=o.clipIntersection,M.displacementMap=o.displacementMap,M.displacementScale=o.displacementScale,M.displacementBias=o.displacementBias,M.wireframeLinewidth=o.wireframeLinewidth,M.linewidth=o.linewidth,ie.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const de=e.properties.get(M);de.light=ie}return M}function P(W,o,ie,b,M){if(W.visible===!1)return;if(W.layers.test(o.layers)&&(W.isMesh||W.isLine||W.isPoints)&&(W.castShadow||W.receiveShadow&&M===Xn)&&(!W.frustumCulled||a.intersectsObject(W))){W.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,W.matrixWorld);const Q=n.update(W),fe=W.material;if(Array.isArray(fe)){const _e=Q.groups;for(let ue=0,ge=_e.length;ue<ge;ue++){const oe=_e[ue],Ue=fe[oe.materialIndex];if(Ue&&Ue.visible){const Ke=F(W,Ue,b,M);W.onBeforeShadow(e,W,o,ie,Q,Ke,oe),e.renderBufferDirect(ie,null,Q,Ke,W,oe),W.onAfterShadow(e,W,o,ie,Q,Ke,oe)}}}else if(fe.visible){const _e=F(W,fe,b,M);W.onBeforeShadow(e,W,o,ie,Q,_e,null),e.renderBufferDirect(ie,null,Q,_e,W,null),W.onAfterShadow(e,W,o,ie,Q,_e,null)}}const de=W.children;for(let Q=0,fe=de.length;Q<fe;Q++)P(de[Q],o,ie,b,M)}function ne(W){W.target.removeEventListener("dispose",ne);for(const ie in E){const b=E[ie],M=W.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Zm={[Za]:$a,[Ya]:qa,[Ka]:Xa,[qr]:ja,[$a]:Za,[qa]:Ya,[Xa]:Ka,[ja]:qr};function Qm(e,n){function i(){let B=!1;const be=new pn;let ee=null;const le=new pn(0,0,0,0);return{setMask:function(Re){ee!==Re&&!B&&(e.colorMask(Re,Re,Re,Re),ee=Re)},setLocked:function(Re){B=Re},setClear:function(Re,xe,ze,ft,zt){zt===!0&&(Re*=ft,xe*=ft,ze*=ft),be.set(Re,xe,ze,ft),le.equals(be)===!1&&(e.clearColor(Re,xe,ze,ft),le.copy(be))},reset:function(){B=!1,ee=null,le.set(-1,0,0,0)}}}function a(){let B=!1,be=!1,ee=null,le=null,Re=null;return{setReversed:function(xe){if(be!==xe){const ze=n.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),be=xe;const ft=Re;Re=null,this.setClear(ft)}},getReversed:function(){return be},setTest:function(xe){xe?Me(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!B&&(e.depthMask(xe),ee=xe)},setFunc:function(xe){if(be&&(xe=Zm[xe]),le!==xe){switch(xe){case Za:e.depthFunc(e.NEVER);break;case $a:e.depthFunc(e.ALWAYS);break;case Ya:e.depthFunc(e.LESS);break;case qr:e.depthFunc(e.LEQUAL);break;case Ka:e.depthFunc(e.EQUAL);break;case ja:e.depthFunc(e.GEQUAL);break;case qa:e.depthFunc(e.GREATER);break;case Xa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=xe}},setLocked:function(xe){B=xe},setClear:function(xe){Re!==xe&&(be&&(xe=1-xe),e.clearDepth(xe),Re=xe)},reset:function(){B=!1,ee=null,le=null,Re=null,be=!1}}}function c(){let B=!1,be=null,ee=null,le=null,Re=null,xe=null,ze=null,ft=null,zt=null;return{setTest:function(Rt){B||(Rt?Me(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(Rt){be!==Rt&&!B&&(e.stencilMask(Rt),be=Rt)},setFunc:function(Rt,cn,_n){(ee!==Rt||le!==cn||Re!==_n)&&(e.stencilFunc(Rt,cn,_n),ee=Rt,le=cn,Re=_n)},setOp:function(Rt,cn,_n){(xe!==Rt||ze!==cn||ft!==_n)&&(e.stencilOp(Rt,cn,_n),xe=Rt,ze=cn,ft=_n)},setLocked:function(Rt){B=Rt},setClear:function(Rt){zt!==Rt&&(e.clearStencil(Rt),zt=Rt)},reset:function(){B=!1,be=null,ee=null,le=null,Re=null,xe=null,ze=null,ft=null,zt=null}}}const l=new i,f=new a,d=new c,g=new WeakMap,E=new WeakMap;let A={},x={},y=new WeakMap,L=[],N=null,I=!1,S=null,m=null,k=null,F=null,P=null,ne=null,W=null,o=new yt(0,0,0),ie=0,b=!1,M=null,z=null,de=null,Q=null,fe=null;const _e=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,ge=0;const oe=e.getParameter(e.VERSION);oe.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ue=ge>=1):oe.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ue=ge>=2);let Ue=null,Ke={};const it=e.getParameter(e.SCISSOR_BOX),xt=e.getParameter(e.VIEWPORT),Nt=new pn().fromArray(it),ce=new pn().fromArray(xt);function Ee(B,be,ee,le){const Re=new Uint8Array(4),xe=e.createTexture();e.bindTexture(B,xe),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ze=0;ze<ee;ze++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(be,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(be+ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return xe}const Ne={};Ne[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),l.setClear(0,0,0,1),f.setClear(1),d.setClear(0),Me(e.DEPTH_TEST),f.setFunc(qr),ut(!1),st(Ss),Me(e.CULL_FACE),U(Ai);function Me(B){A[B]!==!0&&(e.enable(B),A[B]=!0)}function qe(B){A[B]!==!1&&(e.disable(B),A[B]=!1)}function Et(B,be){return x[B]!==be?(e.bindFramebuffer(B,be),x[B]=be,B===e.DRAW_FRAMEBUFFER&&(x[e.FRAMEBUFFER]=be),B===e.FRAMEBUFFER&&(x[e.DRAW_FRAMEBUFFER]=be),!0):!1}function He(B,be){let ee=L,le=!1;if(B){ee=y.get(be),ee===void 0&&(ee=[],y.set(be,ee));const Re=B.textures;if(ee.length!==Re.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let xe=0,ze=Re.length;xe<ze;xe++)ee[xe]=e.COLOR_ATTACHMENT0+xe;ee.length=Re.length,le=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,le=!0);le&&e.drawBuffers(ee)}function Bt(B){return N!==B?(e.useProgram(B),N=B,!0):!1}const Ct={[fr]:e.FUNC_ADD,[Vl]:e.FUNC_SUBTRACT,[kl]:e.FUNC_REVERSE_SUBTRACT};Ct[ju]=e.MIN,Ct[Ku]=e.MAX;const ot={[iu]:e.ZERO,[nu]:e.ONE,[tu]:e.SRC_COLOR,[eu]:e.SRC_ALPHA,[Jl]:e.SRC_ALPHA_SATURATE,[Ql]:e.DST_COLOR,[Zl]:e.DST_ALPHA,[$l]:e.ONE_MINUS_SRC_COLOR,[Yl]:e.ONE_MINUS_SRC_ALPHA,[Kl]:e.ONE_MINUS_DST_COLOR,[jl]:e.ONE_MINUS_DST_ALPHA,[ql]:e.CONSTANT_COLOR,[Xl]:e.ONE_MINUS_CONSTANT_COLOR,[Wl]:e.CONSTANT_ALPHA,[zl]:e.ONE_MINUS_CONSTANT_ALPHA};function U(B,be,ee,le,Re,xe,ze,ft,zt,Rt){if(B===Ai){I===!0&&(qe(e.BLEND),I=!1);return}if(I===!1&&(Me(e.BLEND),I=!0),B!==Au){if(B!==S||Rt!==b){if((m!==fr||P!==fr)&&(e.blendEquation(e.FUNC_ADD),m=fr,P=fr),Rt)switch(B){case Br:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ms:e.blendFunc(e.ONE,e.ONE);break;case xs:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ts:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Br:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ms:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case xs:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ts:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}k=null,F=null,ne=null,W=null,o.set(0,0,0),ie=0,S=B,b=Rt}return}Re=Re||be,xe=xe||ee,ze=ze||le,(be!==m||Re!==P)&&(e.blendEquationSeparate(Ct[be],Ct[Re]),m=be,P=Re),(ee!==k||le!==F||xe!==ne||ze!==W)&&(e.blendFuncSeparate(ot[ee],ot[le],ot[xe],ot[ze]),k=ee,F=le,ne=xe,W=ze),(ft.equals(o)===!1||zt!==ie)&&(e.blendColor(ft.r,ft.g,ft.b,zt),o.copy(ft),ie=zt),S=B,b=!1}function sn(B,be){B.side===bn?qe(e.CULL_FACE):Me(e.CULL_FACE);let ee=B.side===xn;be&&(ee=!ee),ut(ee),B.blending===Br&&B.transparent===!1?U(Ai):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),f.setFunc(B.depthFunc),f.setTest(B.depthTest),f.setMask(B.depthWrite),l.setMask(B.colorWrite);const le=B.stencilWrite;d.setTest(le),le&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Dt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ut(B){M!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),M=B)}function st(B){B!==xu?(Me(e.CULL_FACE),B!==z&&(B===Ss?e.cullFace(e.BACK):B===Mu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),z=B}function Ie(B){B!==de&&(ue&&e.lineWidth(B),de=B)}function Dt(B,be,ee){B?(Me(e.POLYGON_OFFSET_FILL),(Q!==be||fe!==ee)&&(e.polygonOffset(be,ee),Q=be,fe=ee)):qe(e.POLYGON_OFFSET_FILL)}function Ge(B){B?Me(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function C(B){B===void 0&&(B=e.TEXTURE0+_e-1),Ue!==B&&(e.activeTexture(B),Ue=B)}function v(B,be,ee){ee===void 0&&(Ue===null?ee=e.TEXTURE0+_e-1:ee=Ue);let le=Ke[ee];le===void 0&&(le={type:void 0,texture:void 0},Ke[ee]=le),(le.type!==B||le.texture!==be)&&(Ue!==ee&&(e.activeTexture(ee),Ue=ee),e.bindTexture(B,be||Ne[B]),le.type=B,le.texture=be)}function q(){const B=Ke[Ue];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function se(){try{e.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{e.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{e.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{e.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{e.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{e.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{e.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(B){Nt.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),Nt.copy(B))}function we(B){ce.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),ce.copy(B))}function gt(B,be){let ee=E.get(be);ee===void 0&&(ee=new WeakMap,E.set(be,ee));let le=ee.get(B);le===void 0&&(le=e.getUniformBlockIndex(be,B.name),ee.set(B,le))}function et(B,be){const le=E.get(be).get(B);g.get(be)!==le&&(e.uniformBlockBinding(be,le,B.__bindingPointIndex),g.set(be,le))}function wt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),A={},Ue=null,Ke={},x={},y=new WeakMap,L=[],N=null,I=!1,S=null,m=null,k=null,F=null,P=null,ne=null,W=null,o=new yt(0,0,0),ie=0,b=!1,M=null,z=null,de=null,Q=null,fe=null,Nt.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),l.reset(),f.reset(),d.reset()}return{buffers:{color:l,depth:f,stencil:d},enable:Me,disable:qe,bindFramebuffer:Et,drawBuffers:He,useProgram:Bt,setBlending:U,setMaterial:sn,setFlipSided:ut,setCullFace:st,setLineWidth:Ie,setPolygonOffset:Dt,setScissorTest:Ge,activeTexture:C,bindTexture:v,unbindTexture:q,compressedTexImage2D:se,compressedTexImage3D:j,texImage2D:Le,texImage3D:Be,updateUBOMapping:gt,uniformBlockBinding:et,texStorage2D:Ye,texStorage3D:he,texSubImage2D:te,texSubImage3D:Fe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:We,viewport:we,reset:wt}}function Jm(e,n,i,a,c,l,f){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new It,A=new WeakMap;let x;const y=new WeakMap;let L=!1;try{L=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(C,v){return L?new OffscreenCanvas(C,v):zu("canvas")}function I(C,v,q){let se=1;const j=Ge(C);if((j.width>q||j.height>q)&&(se=q/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(se*j.width),Fe=Math.floor(se*j.height);x===void 0&&(x=N(te,Fe));const Ae=v?N(te,Fe):x;return Ae.width=te,Ae.height=Fe,Ae.getContext("2d").drawImage(C,0,0,te,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+te+"x"+Fe+")."),Ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function S(C){return C.generateMipmaps}function m(C){e.generateMipmap(C)}function k(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function F(C,v,q,se,j=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=v;if(v===e.RED&&(q===e.FLOAT&&(te=e.R32F),q===e.HALF_FLOAT&&(te=e.R16F),q===e.UNSIGNED_BYTE&&(te=e.R8)),v===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.R8UI),q===e.UNSIGNED_SHORT&&(te=e.R16UI),q===e.UNSIGNED_INT&&(te=e.R32UI),q===e.BYTE&&(te=e.R8I),q===e.SHORT&&(te=e.R16I),q===e.INT&&(te=e.R32I)),v===e.RG&&(q===e.FLOAT&&(te=e.RG32F),q===e.HALF_FLOAT&&(te=e.RG16F),q===e.UNSIGNED_BYTE&&(te=e.RG8)),v===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RG8UI),q===e.UNSIGNED_SHORT&&(te=e.RG16UI),q===e.UNSIGNED_INT&&(te=e.RG32UI),q===e.BYTE&&(te=e.RG8I),q===e.SHORT&&(te=e.RG16I),q===e.INT&&(te=e.RG32I)),v===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RGB8UI),q===e.UNSIGNED_SHORT&&(te=e.RGB16UI),q===e.UNSIGNED_INT&&(te=e.RGB32UI),q===e.BYTE&&(te=e.RGB8I),q===e.SHORT&&(te=e.RGB16I),q===e.INT&&(te=e.RGB32I)),v===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(te=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(te=e.RGBA16UI),q===e.UNSIGNED_INT&&(te=e.RGBA32UI),q===e.BYTE&&(te=e.RGBA8I),q===e.SHORT&&(te=e.RGBA16I),q===e.INT&&(te=e.RGBA32I)),v===e.RGB&&q===e.UNSIGNED_INT_5_9_9_9_REV&&(te=e.RGB9_E5),v===e.RGBA){const Fe=j?Lc:Vt.getTransfer(se);q===e.FLOAT&&(te=e.RGBA32F),q===e.HALF_FLOAT&&(te=e.RGBA16F),q===e.UNSIGNED_BYTE&&(te=Fe===Ft?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT_4_4_4_4&&(te=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(te=e.RGB5_A1)}return(te===e.R16F||te===e.R32F||te===e.RG16F||te===e.RG32F||te===e.RGBA16F||te===e.RGBA32F)&&n.get("EXT_color_buffer_float"),te}function P(C,v){let q;return C?v===null||v===Sr||v===Er?q=e.DEPTH24_STENCIL8:v===Ei?q=e.DEPTH32F_STENCIL8:v===Kr&&(q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Sr||v===Er?q=e.DEPTH_COMPONENT24:v===Ei?q=e.DEPTH_COMPONENT32F:v===Kr&&(q=e.DEPTH_COMPONENT16),q}function ne(C,v){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==xi&&C.minFilter!==Yn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function W(C){const v=C.target;v.removeEventListener("dispose",W),ie(v),v.isVideoTexture&&A.delete(v)}function o(C){const v=C.target;v.removeEventListener("dispose",o),M(v)}function ie(C){const v=a.get(C);if(v.__webglInit===void 0)return;const q=C.source,se=y.get(q);if(se){const j=se[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(C),Object.keys(se).length===0&&y.delete(q)}a.remove(C)}function b(C){const v=a.get(C);e.deleteTexture(v.__webglTexture);const q=C.source,se=y.get(q);delete se[v.__cacheKey],f.memory.textures--}function M(C){const v=a.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),a.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let j=0;j<v.__webglFramebuffer[se].length;j++)e.deleteFramebuffer(v.__webglFramebuffer[se][j]);else e.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)e.deleteFramebuffer(v.__webglFramebuffer[se]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const q=C.textures;for(let se=0,j=q.length;se<j;se++){const te=a.get(q[se]);te.__webglTexture&&(e.deleteTexture(te.__webglTexture),f.memory.textures--),a.remove(q[se])}a.remove(C)}let z=0;function de(){z=0}function Q(){const C=z;return C>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+c.maxTextures),z+=1,C}function fe(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function _e(C,v){const q=a.get(C);if(C.isVideoTexture&&Ie(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){const se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(q,C,v);return}}i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+v)}function ue(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){ce(q,C,v);return}i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+v)}function ge(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){ce(q,C,v);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+v)}function oe(C,v){const q=a.get(C);if(C.version>0&&q.__version!==C.version){Ee(q,C,v);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+v)}const Ue={[jr]:e.REPEAT,[gc]:e.CLAMP_TO_EDGE,[mc]:e.MIRRORED_REPEAT},Ke={[xi]:e.NEAREST,[_c]:e.NEAREST_MIPMAP_NEAREST,[pr]:e.NEAREST_MIPMAP_LINEAR,[Yn]:e.LINEAR,[Hr]:e.LINEAR_MIPMAP_NEAREST,[vi]:e.LINEAR_MIPMAP_LINEAR},it={[uu]:e.NEVER,[lu]:e.ALWAYS,[cu]:e.LESS,[vc]:e.LEQUAL,[su]:e.EQUAL,[ou]:e.GEQUAL,[au]:e.GREATER,[ru]:e.NOTEQUAL};function xt(C,v){if(v.type===Ei&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===Yn||v.magFilter===Hr||v.magFilter===pr||v.magFilter===vi||v.minFilter===Yn||v.minFilter===Hr||v.minFilter===pr||v.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,Ue[v.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ue[v.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ue[v.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ke[v.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ke[v.minFilter]),v.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xi||v.minFilter!==pr&&v.minFilter!==vi||v.type===Ei&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||a.get(v).__currentAnisotropy){const q=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,c.getMaxAnisotropy())),a.get(v).__currentAnisotropy=v.anisotropy}}}function Nt(C,v){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",W));const se=v.source;let j=y.get(se);j===void 0&&(j={},y.set(se,j));const te=fe(v);if(te!==C.__cacheKey){j[te]===void 0&&(j[te]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,q=!0),j[te].usedTimes++;const Fe=j[C.__cacheKey];Fe!==void 0&&(j[C.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(v)),C.__cacheKey=te,C.__webglTexture=j[te].texture}return q}function ce(C,v,q){let se=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=e.TEXTURE_3D);const j=Nt(C,v),te=v.source;i.bindTexture(se,C.__webglTexture,e.TEXTURE0+q);const Fe=a.get(te);if(te.version!==Fe.__version||j===!0){i.activeTexture(e.TEXTURE0+q);const Ae=Vt.getPrimaries(Vt.workingColorSpace),je=v.colorSpace===Gi?null:Vt.getPrimaries(v.colorSpace),Ye=v.colorSpace===Gi||Ae===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let he=I(v.image,!1,c.maxTextureSize);he=Dt(v,he);const Le=l.convert(v.format,v.colorSpace),Be=l.convert(v.type);let We=F(v.internalFormat,Le,Be,v.colorSpace,v.isVideoTexture);xt(se,v);let we;const gt=v.mipmaps,et=v.isVideoTexture!==!0,wt=Fe.__version===void 0||j===!0,B=te.dataReady,be=ne(v,he);if(v.isDepthTexture)We=P(v.format===Xr,v.type),wt&&(et?i.texStorage2D(e.TEXTURE_2D,1,We,he.width,he.height):i.texImage2D(e.TEXTURE_2D,0,We,he.width,he.height,0,Le,Be,null));else if(v.isDataTexture)if(gt.length>0){et&&wt&&i.texStorage2D(e.TEXTURE_2D,be,We,gt[0].width,gt[0].height);for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],et?B&&i.texSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,Be,we.data):i.texImage2D(e.TEXTURE_2D,ee,We,we.width,we.height,0,Le,Be,we.data);v.generateMipmaps=!1}else et?(wt&&i.texStorage2D(e.TEXTURE_2D,be,We,he.width,he.height),B&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,he.width,he.height,Le,Be,he.data)):i.texImage2D(e.TEXTURE_2D,0,We,he.width,he.height,0,Le,Be,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&wt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,We,gt[0].width,gt[0].height,he.depth);for(let ee=0,le=gt.length;ee<le;ee++)if(we=gt[ee],v.format!==Kn)if(Le!==null)if(et){if(B)if(v.layerUpdates.size>0){const Re=bs(we.width,we.height,v.format,v.type);for(const xe of v.layerUpdates){const ze=we.data.subarray(xe*Re/we.data.BYTES_PER_ELEMENT,(xe+1)*Re/we.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,xe,we.width,we.height,1,Le,ze)}v.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,he.depth,Le,we.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,We,we.width,we.height,he.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?B&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,he.depth,Le,Be,we.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ee,We,we.width,we.height,he.depth,0,Le,Be,we.data)}else{et&&wt&&i.texStorage2D(e.TEXTURE_2D,be,We,gt[0].width,gt[0].height);for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],v.format!==Kn?Le!==null?et?B&&i.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,we.data):i.compressedTexImage2D(e.TEXTURE_2D,ee,We,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?B&&i.texSubImage2D(e.TEXTURE_2D,ee,0,0,we.width,we.height,Le,Be,we.data):i.texImage2D(e.TEXTURE_2D,ee,We,we.width,we.height,0,Le,Be,we.data)}else if(v.isDataArrayTexture)if(et){if(wt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,We,he.width,he.height,he.depth),B)if(v.layerUpdates.size>0){const ee=bs(he.width,he.height,v.format,v.type);for(const le of v.layerUpdates){const Re=he.data.subarray(le*ee/he.data.BYTES_PER_ELEMENT,(le+1)*ee/he.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,le,he.width,he.height,1,Le,Be,Re)}v.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,Be,he.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,We,he.width,he.height,he.depth,0,Le,Be,he.data);else if(v.isData3DTexture)et?(wt&&i.texStorage3D(e.TEXTURE_3D,be,We,he.width,he.height,he.depth),B&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,Be,he.data)):i.texImage3D(e.TEXTURE_3D,0,We,he.width,he.height,he.depth,0,Le,Be,he.data);else if(v.isFramebufferTexture){if(wt)if(et)i.texStorage2D(e.TEXTURE_2D,be,We,he.width,he.height);else{let ee=he.width,le=he.height;for(let Re=0;Re<be;Re++)i.texImage2D(e.TEXTURE_2D,Re,We,ee,le,0,Le,Be,null),ee>>=1,le>>=1}}else if(gt.length>0){if(et&&wt){const ee=Ge(gt[0]);i.texStorage2D(e.TEXTURE_2D,be,We,ee.width,ee.height)}for(let ee=0,le=gt.length;ee<le;ee++)we=gt[ee],et?B&&i.texSubImage2D(e.TEXTURE_2D,ee,0,0,Le,Be,we):i.texImage2D(e.TEXTURE_2D,ee,We,Le,Be,we);v.generateMipmaps=!1}else if(et){if(wt){const ee=Ge(he);i.texStorage2D(e.TEXTURE_2D,be,We,ee.width,ee.height)}B&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Le,Be,he)}else i.texImage2D(e.TEXTURE_2D,0,We,Le,Be,he);S(v)&&m(se),Fe.__version=te.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ee(C,v,q){if(v.image.length!==6)return;const se=Nt(C,v),j=v.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+q);const te=a.get(j);if(j.version!==te.__version||se===!0){i.activeTexture(e.TEXTURE0+q);const Fe=Vt.getPrimaries(Vt.workingColorSpace),Ae=v.colorSpace===Gi?null:Vt.getPrimaries(v.colorSpace),je=v.colorSpace===Gi||Fe===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,he=v.image[0]&&v.image[0].isDataTexture,Le=[];for(let le=0;le<6;le++)!Ye&&!he?Le[le]=I(v.image[le],!0,c.maxCubemapSize):Le[le]=he?v.image[le].image:v.image[le],Le[le]=Dt(v,Le[le]);const Be=Le[0],We=l.convert(v.format,v.colorSpace),we=l.convert(v.type),gt=F(v.internalFormat,We,we,v.colorSpace),et=v.isVideoTexture!==!0,wt=te.__version===void 0||se===!0,B=j.dataReady;let be=ne(v,Be);xt(e.TEXTURE_CUBE_MAP,v);let ee;if(Ye){et&&wt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,be,gt,Be.width,Be.height);for(let le=0;le<6;le++){ee=Le[le].mipmaps;for(let Re=0;Re<ee.length;Re++){const xe=ee[Re];v.format!==Kn?We!==null?et?B&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,xe.width,xe.height,We,xe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,gt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,xe.width,xe.height,We,we,xe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,gt,xe.width,xe.height,0,We,we,xe.data)}}}else{if(ee=v.mipmaps,et&&wt){ee.length>0&&be++;const le=Ge(Le[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,be,gt,le.width,le.height)}for(let le=0;le<6;le++)if(he){et?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Le[le].width,Le[le].height,We,we,Le[le].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,Le[le].width,Le[le].height,0,We,we,Le[le].data);for(let Re=0;Re<ee.length;Re++){const ze=ee[Re].image[le].image;et?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,ze.width,ze.height,We,we,ze.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,gt,ze.width,ze.height,0,We,we,ze.data)}}else{et?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,We,we,Le[le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,We,we,Le[le]);for(let Re=0;Re<ee.length;Re++){const xe=ee[Re];et?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,We,we,xe.image[le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,gt,We,we,xe.image[le])}}}S(v)&&m(e.TEXTURE_CUBE_MAP),te.__version=j.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ne(C,v,q,se,j,te){const Fe=l.convert(q.format,q.colorSpace),Ae=l.convert(q.type),je=F(q.internalFormat,Fe,Ae,q.colorSpace),Ye=a.get(v),he=a.get(q);if(he.__renderTarget=v,!Ye.__hasExternalTextures){const Le=Math.max(1,v.width>>te),Be=Math.max(1,v.height>>te);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?i.texImage3D(j,te,je,Le,Be,v.depth,0,Fe,Ae,null):i.texImage2D(j,te,je,Le,Be,0,Fe,Ae,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,j,he.__webglTexture,0,ut(v)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,se,j,he.__webglTexture,te),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(C,v,q){if(e.bindRenderbuffer(e.RENDERBUFFER,C),v.depthBuffer){const se=v.depthTexture,j=se&&se.isDepthTexture?se.type:null,te=P(v.stencilBuffer,j),Fe=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=ut(v);st(v)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae,te,v.width,v.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,te,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,te,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Fe,e.RENDERBUFFER,C)}else{const se=v.textures;for(let j=0;j<se.length;j++){const te=se[j],Fe=l.convert(te.format,te.colorSpace),Ae=l.convert(te.type),je=F(te.internalFormat,Fe,Ae,te.colorSpace),Ye=ut(v);q&&st(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ye,je,v.width,v.height):st(v)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ye,je,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,je,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qe(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=a.get(v.depthTexture);se.__renderTarget=v,(!se.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),_e(v.depthTexture,0);const j=se.__webglTexture,te=ut(v);if(v.depthTexture.format===To)st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(v.depthTexture.format===Xr)st(v)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Et(C){const v=a.get(C),q=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=se}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const se=C.texture.mipmaps;se&&se.length>0?qe(v.__webglFramebuffer[0],C):qe(v.__webglFramebuffer,C)}else if(q){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=e.createRenderbuffer(),Me(v.__webglDepthbuffer[se],C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,te)}}else{const se=C.texture.mipmaps;if(se&&se.length>0?i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Me(v.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,te)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function He(C,v,q){const se=a.get(C);v!==void 0&&Ne(se.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&Et(C)}function Bt(C){const v=C.texture,q=a.get(C),se=a.get(v);C.addEventListener("dispose",o);const j=C.textures,te=C.isWebGLCubeRenderTarget===!0,Fe=j.length>1;if(Fe||(se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture()),se.__version=v.version,f.memory.textures++),te){q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer[Ae]=[];for(let je=0;je<v.mipmaps.length;je++)q.__webglFramebuffer[Ae][je]=e.createFramebuffer()}else q.__webglFramebuffer[Ae]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)q.__webglFramebuffer[Ae]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Fe)for(let Ae=0,je=j.length;Ae<je;Ae++){const Ye=a.get(j[Ae]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=e.createTexture(),f.memory.textures++)}if(C.samples>0&&st(C)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<j.length;Ae++){const je=j[Ae];q.__webglColorRenderbuffer[Ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[Ae]);const Ye=l.convert(je.format,je.colorSpace),he=l.convert(je.type),Le=F(je.internalFormat,Ye,he,je.colorSpace,C.isXRRenderTarget===!0),Be=ut(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Be,Le,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.RENDERBUFFER,q.__webglColorRenderbuffer[Ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(q.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){i.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),xt(e.TEXTURE_CUBE_MAP,v);for(let Ae=0;Ae<6;Ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let je=0;je<v.mipmaps.length;je++)Ne(q.__webglFramebuffer[Ae][je],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je);else Ne(q.__webglFramebuffer[Ae],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);S(v)&&m(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Fe){for(let Ae=0,je=j.length;Ae<je;Ae++){const Ye=j[Ae],he=a.get(Ye);i.bindTexture(e.TEXTURE_2D,he.__webglTexture),xt(e.TEXTURE_2D,Ye),Ne(q.__webglFramebuffer,C,Ye,e.COLOR_ATTACHMENT0+Ae,e.TEXTURE_2D,0),S(Ye)&&m(e.TEXTURE_2D)}i.unbindTexture()}else{let Ae=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Ae,se.__webglTexture),xt(Ae,v),v.mipmaps&&v.mipmaps.length>0)for(let je=0;je<v.mipmaps.length;je++)Ne(q.__webglFramebuffer[je],C,v,e.COLOR_ATTACHMENT0,Ae,je);else Ne(q.__webglFramebuffer,C,v,e.COLOR_ATTACHMENT0,Ae,0);S(v)&&m(Ae),i.unbindTexture()}C.depthBuffer&&Et(C)}function Ct(C){const v=C.textures;for(let q=0,se=v.length;q<se;q++){const j=v[q];if(S(j)){const te=k(C),Fe=a.get(j).__webglTexture;i.bindTexture(te,Fe),m(te),i.unbindTexture()}}}const ot=[],U=[];function sn(C){if(C.samples>0){if(st(C)===!1){const v=C.textures,q=C.width,se=C.height;let j=e.COLOR_BUFFER_BIT;const te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Fe=a.get(C),Ae=v.length>1;if(Ae)for(let Ye=0;Ye<v.length;Ye++)i.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const je=C.texture.mipmaps;je&&je.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ye=0;Ye<v.length;Ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),Ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ye]);const he=a.get(v[Ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he,0)}e.blitFramebuffer(0,0,q,se,0,0,q,se,j,e.NEAREST),g===!0&&(ot.length=0,U.length=0,ot.push(e.COLOR_ATTACHMENT0+Ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ot.push(te),U.push(te),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,U)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ae)for(let Ye=0;Ye<v.length;Ye++){i.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ye]);const he=a.get(v[Ye]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ye,e.TEXTURE_2D,he,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&g){const v=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ut(C){return Math.min(c.maxSamples,C.samples)}function st(C){const v=a.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(C){const v=f.render.frame;A.get(C)!==v&&(A.set(C,v),C.update())}function Dt(C,v){const q=C.colorSpace,se=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==mn&&q!==Gi&&(Vt.getTransfer(q)===Ft?(se!==Kn||j!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),v}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(E.width=C.naturalWidth||C.width,E.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(E.width=C.displayWidth,E.height=C.displayHeight):(E.width=C.width,E.height=C.height),E}this.allocateTextureUnit=Q,this.resetTextureUnits=de,this.setTexture2D=_e,this.setTexture2DArray=ue,this.setTexture3D=ge,this.setTextureCube=oe,this.rebindTextures=He,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=st}function eg(e,n){function i(a,c=Gi){let l;const f=Vt.getTransfer(c);if(a===Ci)return e.UNSIGNED_BYTE;if(a===Tc)return e.UNSIGNED_SHORT_4_4_4_4;if(a===xc)return e.UNSIGNED_SHORT_5_5_5_1;if(a===hu)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===mu)return e.BYTE;if(a===gu)return e.SHORT;if(a===Kr)return e.UNSIGNED_SHORT;if(a===Mc)return e.INT;if(a===Sr)return e.UNSIGNED_INT;if(a===Ei)return e.FLOAT;if(a===na)return e.HALF_FLOAT;if(a===_u)return e.ALPHA;if(a===vu)return e.RGB;if(a===Kn)return e.RGBA;if(a===To)return e.DEPTH_COMPONENT;if(a===Xr)return e.DEPTH_STENCIL;if(a===Eu)return e.RED;if(a===Ac)return e.RED_INTEGER;if(a===Su)return e.RG;if(a===bc)return e.RG_INTEGER;if(a===Rc)return e.RGBA_INTEGER;if(a===Ma||a===Aa||a===ba||a===Ra)if(f===Ft)if(l=n.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(a===Ma)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Aa)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===ba)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Ra)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=n.get("WEBGL_compressed_texture_s3tc"),l!==null){if(a===Ma)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Aa)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===ba)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Ra)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Ko||a===Yo||a===$o||a===Zo)if(l=n.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(a===Ko)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Yo)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===$o)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Zo)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Qo||a===Jo||a===es)if(l=n.get("WEBGL_compressed_texture_etc"),l!==null){if(a===Qo||a===Jo)return f===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(a===es)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===ts||a===ns||a===is||a===rs||a===as||a===os||a===ss||a===cs||a===ls||a===us||a===fs||a===ds||a===ps||a===hs)if(l=n.get("WEBGL_compressed_texture_astc"),l!==null){if(a===ts)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ns)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===is)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===rs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===as)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===os)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===ss)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===cs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===ls)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===us)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===fs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===ds)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===ps)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===hs)return f===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===ya||a===ms||a===gs)if(l=n.get("EXT_texture_compression_bptc"),l!==null){if(a===ya)return f===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===ms)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===gs)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Tu||a===_s||a===vs||a===Es)if(l=n.get("EXT_texture_compression_rgtc"),l!==null){if(a===ya)return l.COMPRESSED_RED_RGTC1_EXT;if(a===_s)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===vs)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Es)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Er?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:i}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,i,a){if(this.texture===null){const c=new Yr,l=n.properties.get(c);l.__webglTexture=i.texture,(i.depthNear!==a.depthNear||i.depthFar!==a.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=c}}getMesh(n){if(this.texture!==null&&this.mesh===null){const i=n.cameras[0].viewport,a=new wi({vertexShader:tg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Rn(new Mo(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rg extends Hl{constructor(n,i){super();const a=this;let c=null,l=1,f=null,d="local-floor",g=1,E=null,A=null,x=null,y=null,L=null,N=null;const I=new ig,S=i.getContextAttributes();let m=null,k=null;const F=[],P=[],ne=new It;let W=null;const o=new Wi;o.viewport=new pn;const ie=new Wi;ie.viewport=new pn;const b=[o,ie],M=new Bl;let z=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new xa,F[ce]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new xa,F[ce]=Ee),Ee.getGripSpace()},this.getHand=function(ce){let Ee=F[ce];return Ee===void 0&&(Ee=new xa,F[ce]=Ee),Ee.getHandSpace()};function Q(ce){const Ee=P.indexOf(ce.inputSource);if(Ee===-1)return;const Ne=F[Ee];Ne!==void 0&&(Ne.update(ce.inputSource,ce.frame,E||f),Ne.dispatchEvent({type:ce.type,data:ce.inputSource}))}function fe(){c.removeEventListener("select",Q),c.removeEventListener("selectstart",Q),c.removeEventListener("selectend",Q),c.removeEventListener("squeeze",Q),c.removeEventListener("squeezestart",Q),c.removeEventListener("squeezeend",Q),c.removeEventListener("end",fe),c.removeEventListener("inputsourceschange",_e);for(let ce=0;ce<F.length;ce++){const Ee=P[ce];Ee!==null&&(P[ce]=null,F[ce].disconnect(Ee))}z=null,de=null,I.reset(),n.setRenderTarget(m),L=null,y=null,x=null,c=null,k=null,Nt.stop(),a.isPresenting=!1,n.setPixelRatio(W),n.setSize(ne.width,ne.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){l=ce,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){d=ce,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||f},this.setReferenceSpace=function(ce){E=ce},this.getBaseLayer=function(){return y!==null?y:L},this.getBinding=function(){return x},this.getFrame=function(){return N},this.getSession=function(){return c},this.setSession=async function(ce){if(c=ce,c!==null){if(m=n.getRenderTarget(),c.addEventListener("select",Q),c.addEventListener("selectstart",Q),c.addEventListener("selectend",Q),c.addEventListener("squeeze",Q),c.addEventListener("squeezestart",Q),c.addEventListener("squeezeend",Q),c.addEventListener("end",fe),c.addEventListener("inputsourceschange",_e),S.xrCompatible!==!0&&await i.makeXRCompatible(),W=n.getPixelRatio(),n.getSize(ne),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Me=null,qe=null;S.depth&&(qe=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ne=S.stencil?Xr:To,Me=S.stencil?Er:Sr);const Et={colorFormat:i.RGBA8,depthFormat:qe,scaleFactor:l};x=new XRWebGLBinding(c,i),y=x.createProjectionLayer(Et),c.updateRenderState({layers:[y]}),n.setPixelRatio(1),n.setSize(y.textureWidth,y.textureHeight,!1),k=new ji(y.textureWidth,y.textureHeight,{format:Kn,type:Ci,depthTexture:new hc(y.textureWidth,y.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};L=new XRWebGLLayer(c,i,Ne),c.updateRenderState({baseLayer:L}),n.setPixelRatio(1),n.setSize(L.framebufferWidth,L.framebufferHeight,!1),k=new ji(L.framebufferWidth,L.framebufferHeight,{format:Kn,type:Ci,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(g),E=null,f=await c.requestReferenceSpace(d),Nt.setContext(c),Nt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function _e(ce){for(let Ee=0;Ee<ce.removed.length;Ee++){const Ne=ce.removed[Ee],Me=P.indexOf(Ne);Me>=0&&(P[Me]=null,F[Me].disconnect(Ne))}for(let Ee=0;Ee<ce.added.length;Ee++){const Ne=ce.added[Ee];let Me=P.indexOf(Ne);if(Me===-1){for(let Et=0;Et<F.length;Et++)if(Et>=P.length){P.push(Ne),Me=Et;break}else if(P[Et]===null){P[Et]=Ne,Me=Et;break}if(Me===-1)break}const qe=F[Me];qe&&qe.connect(Ne)}}const ue=new nt,ge=new nt;function oe(ce,Ee,Ne){ue.setFromMatrixPosition(Ee.matrixWorld),ge.setFromMatrixPosition(Ne.matrixWorld);const Me=ue.distanceTo(ge),qe=Ee.projectionMatrix.elements,Et=Ne.projectionMatrix.elements,He=qe[14]/(qe[10]-1),Bt=qe[14]/(qe[10]+1),Ct=(qe[9]+1)/qe[5],ot=(qe[9]-1)/qe[5],U=(qe[8]-1)/qe[0],sn=(Et[8]+1)/Et[0],ut=He*U,st=He*sn,Ie=Me/(-U+sn),Dt=Ie*-U;if(Ee.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Dt),ce.translateZ(Ie),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),qe[10]===-1)ce.projectionMatrix.copy(Ee.projectionMatrix),ce.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const Ge=He+Ie,C=Bt+Ie,v=ut-Dt,q=st+(Me-Dt),se=Ct*Bt/C*Ge,j=ot*Bt/C*Ge;ce.projectionMatrix.makePerspective(v,q,se,j,Ge,C),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Ue(ce,Ee){Ee===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Ee.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(c===null)return;let Ee=ce.near,Ne=ce.far;I.texture!==null&&(I.depthNear>0&&(Ee=I.depthNear),I.depthFar>0&&(Ne=I.depthFar)),M.near=ie.near=o.near=Ee,M.far=ie.far=o.far=Ne,(z!==M.near||de!==M.far)&&(c.updateRenderState({depthNear:M.near,depthFar:M.far}),z=M.near,de=M.far),o.layers.mask=ce.layers.mask|2,ie.layers.mask=ce.layers.mask|4,M.layers.mask=o.layers.mask|ie.layers.mask;const Me=ce.parent,qe=M.cameras;Ue(M,Me);for(let Et=0;Et<qe.length;Et++)Ue(qe[Et],Me);qe.length===2?oe(M,o,ie):M.projectionMatrix.copy(o.projectionMatrix),Ke(ce,M,Me)};function Ke(ce,Ee,Ne){Ne===null?ce.matrix.copy(Ee.matrixWorld):(ce.matrix.copy(Ne.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Ee.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Ee.projectionMatrix),ce.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Gl*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(y===null&&L===null))return g},this.setFoveation=function(ce){g=ce,y!==null&&(y.fixedFoveation=ce),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=ce)},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(M)};let it=null;function xt(ce,Ee){if(A=Ee.getViewerPose(E||f),N=Ee,A!==null){const Ne=A.views;L!==null&&(n.setRenderTargetFramebuffer(k,L.framebuffer),n.setRenderTarget(k));let Me=!1;Ne.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let He=0;He<Ne.length;He++){const Bt=Ne[He];let Ct=null;if(L!==null)Ct=L.getViewport(Bt);else{const U=x.getViewSubImage(y,Bt);Ct=U.viewport,He===0&&(n.setRenderTargetTextures(k,U.colorTexture,U.depthStencilTexture),n.setRenderTarget(k))}let ot=b[He];ot===void 0&&(ot=new Wi,ot.layers.enable(He),ot.viewport=new pn,b[He]=ot),ot.matrix.fromArray(Bt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Bt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),He===0&&(M.matrix.copy(ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(ot)}const qe=c.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&x){const He=x.getDepthInformation(Ne[0]);He&&He.isValid&&He.texture&&I.init(n,He,c.renderState)}}for(let Ne=0;Ne<F.length;Ne++){const Me=P[Ne],qe=F[Ne];Me!==null&&qe!==void 0&&qe.update(Me,Ee,E||f)}it&&it(ce,Ee),Ee.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:Ee}),N=null}const Nt=new Hc;Nt.setAnimationLoop(xt),this.setAnimationLoop=function(ce){it=ce},this.dispose=function(){}}}const hi=new wc,ag=new Nn;function og(e,n){function i(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function a(S,m){m.color.getRGB(S.fogColor.value,Cc(e)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function c(S,m,k,F,P){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(S,m):m.isMeshToonMaterial?(l(S,m),x(S,m)):m.isMeshPhongMaterial?(l(S,m),A(S,m)):m.isMeshStandardMaterial?(l(S,m),y(S,m),m.isMeshPhysicalMaterial&&L(S,m,P)):m.isMeshMatcapMaterial?(l(S,m),N(S,m)):m.isMeshDepthMaterial?l(S,m):m.isMeshDistanceMaterial?(l(S,m),I(S,m)):m.isMeshNormalMaterial?l(S,m):m.isLineBasicMaterial?(f(S,m),m.isLineDashedMaterial&&d(S,m)):m.isPointsMaterial?g(S,m,k,F):m.isSpriteMaterial?E(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,i(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,i(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,i(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===xn&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,i(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===xn&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,i(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,i(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const k=n.get(m),F=k.envMap,P=k.envMapRotation;F&&(S.envMap.value=F,hi.copy(P),hi.x*=-1,hi.y*=-1,hi.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),S.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(hi)),S.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,S.aoMapTransform))}function f(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,i(m.map,S.mapTransform))}function d(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function g(S,m,k,F){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*k,S.scale.value=F*.5,m.map&&(S.map.value=m.map,i(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,i(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function E(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,i(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,i(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function A(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function x(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function y(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function L(S,m,k){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=k.texture,S.transmissionSamplerSize.value.set(k.width,k.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,S.specularIntensityMapTransform))}function N(S,m){m.matcap&&(S.matcap.value=m.matcap)}function I(S,m){const k=n.get(m).light;S.referencePosition.value.setFromMatrixPosition(k.matrixWorld),S.nearDistance.value=k.shadow.camera.near,S.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:c}}function sg(e,n,i,a){let c={},l={},f=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function g(k,F){const P=F.program;a.uniformBlockBinding(k,P)}function E(k,F){let P=c[k.id];P===void 0&&(N(k),P=A(k),c[k.id]=P,k.addEventListener("dispose",S));const ne=F.program;a.updateUBOMapping(k,ne);const W=n.render.frame;l[k.id]!==W&&(y(k),l[k.id]=W)}function A(k){const F=x();k.__bindingPointIndex=F;const P=e.createBuffer(),ne=k.__size,W=k.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,ne,W),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,F,P),P}function x(){for(let k=0;k<d;k++)if(f.indexOf(k)===-1)return f.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(k){const F=c[k.id],P=k.uniforms,ne=k.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let W=0,o=P.length;W<o;W++){const ie=Array.isArray(P[W])?P[W]:[P[W]];for(let b=0,M=ie.length;b<M;b++){const z=ie[b];if(L(z,W,b,ne)===!0){const de=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value];let fe=0;for(let _e=0;_e<Q.length;_e++){const ue=Q[_e],ge=I(ue);typeof ue=="number"||typeof ue=="boolean"?(z.__data[0]=ue,e.bufferSubData(e.UNIFORM_BUFFER,de+fe,z.__data)):ue.isMatrix3?(z.__data[0]=ue.elements[0],z.__data[1]=ue.elements[1],z.__data[2]=ue.elements[2],z.__data[3]=0,z.__data[4]=ue.elements[3],z.__data[5]=ue.elements[4],z.__data[6]=ue.elements[5],z.__data[7]=0,z.__data[8]=ue.elements[6],z.__data[9]=ue.elements[7],z.__data[10]=ue.elements[8],z.__data[11]=0):(ue.toArray(z.__data,fe),fe+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,de,z.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function L(k,F,P,ne){const W=k.value,o=F+"_"+P;if(ne[o]===void 0)return typeof W=="number"||typeof W=="boolean"?ne[o]=W:ne[o]=W.clone(),!0;{const ie=ne[o];if(typeof W=="number"||typeof W=="boolean"){if(ie!==W)return ne[o]=W,!0}else if(ie.equals(W)===!1)return ie.copy(W),!0}return!1}function N(k){const F=k.uniforms;let P=0;const ne=16;for(let o=0,ie=F.length;o<ie;o++){const b=Array.isArray(F[o])?F[o]:[F[o]];for(let M=0,z=b.length;M<z;M++){const de=b[M],Q=Array.isArray(de.value)?de.value:[de.value];for(let fe=0,_e=Q.length;fe<_e;fe++){const ue=Q[fe],ge=I(ue),oe=P%ne,Ue=oe%ge.boundary,Ke=oe+Ue;P+=Ue,Ke!==0&&ne-Ke<ge.storage&&(P+=ne-Ke),de.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=P,P+=ge.storage}}}const W=P%ne;return W>0&&(P+=ne-W),k.__size=P,k.__cache={},this}function I(k){const F={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(F.boundary=4,F.storage=4):k.isVector2?(F.boundary=8,F.storage=8):k.isVector3||k.isColor?(F.boundary=16,F.storage=12):k.isVector4?(F.boundary=16,F.storage=16):k.isMatrix3?(F.boundary=48,F.storage=48):k.isMatrix4?(F.boundary=64,F.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),F}function S(k){const F=k.target;F.removeEventListener("dispose",S);const P=f.indexOf(F.__bindingPointIndex);f.splice(P,1),e.deleteBuffer(c[F.id]),delete c[F.id],delete l[F.id]}function m(){for(const k in c)e.deleteBuffer(c[k]);f=[],c={},l={}}return{bind:g,update:E,dispose:m}}class cg{constructor(n={}){const{canvas:i=Dl(),context:a=null,depth:c=!0,stencil:l=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:E=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=n;this.isWebGLRenderer=!0;let L;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");L=a.getContextAttributes().alpha}else L=f;const N=new Uint32Array(4),I=new Int32Array(4);let S=null,m=null;const k=[],F=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let ne=!1;this._outputColorSpace=yi;let W=0,o=0,ie=null,b=-1,M=null;const z=new pn,de=new pn;let Q=null;const fe=new yt(0);let _e=0,ue=i.width,ge=i.height,oe=1,Ue=null,Ke=null;const it=new pn(0,0,ue,ge),xt=new pn(0,0,ue,ge);let Nt=!1;const ce=new pc;let Ee=!1,Ne=!1;const Me=new Nn,qe=new Nn,Et=new nt,He=new pn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function ot(){return ie===null?oe:1}let U=a;function sn(T,G){return i.getContext(T,G)}try{const T={alpha:!0,depth:c,stencil:l,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:E,powerPreference:A,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Il}`),i.addEventListener("webglcontextlost",le,!1),i.addEventListener("webglcontextrestored",Re,!1),i.addEventListener("webglcontextcreationerror",xe,!1),U===null){const G="webgl2";if(U=sn(G,T),U===null)throw sn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,st,Ie,Dt,Ge,C,v,q,se,j,te,Fe,Ae,je,Ye,he,Le,Be,We,we,gt,et,wt,B;function be(){ut=new vh(U),ut.init(),et=new eg(U,ut),st=new fh(U,ut,n,et),Ie=new Qm(U,ut),st.reverseDepthBuffer&&y&&Ie.buffers.depth.setReversed(!0),Dt=new Th(U),Ge=new Bm,C=new Jm(U,ut,Ie,Ge,st,et,Dt),v=new ph(P),q=new _h(P),se=new yf(U),wt=new lh(U,se),j=new Eh(U,se,Dt,wt),te=new Mh(U,j,se,Dt),We=new xh(U,st,C),he=new dh(Ge),Fe=new Hm(P,v,q,ut,st,wt,he),Ae=new og(P,Ge),je=new km,Ye=new jm(ut),Be=new ch(P,v,q,Ie,te,L,g),Le=new $m(P,te,st),B=new sg(U,Dt,st,Ie),we=new uh(U,ut,Dt),gt=new Sh(U,ut,Dt),Dt.programs=Fe.programs,P.capabilities=st,P.extensions=ut,P.properties=Ge,P.renderLists=je,P.shadowMap=Le,P.state=Ie,P.info=Dt}be();const ee=new rg(P,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ue,ge,!1))},this.getSize=function(T){return T.set(ue,ge)},this.setSize=function(T,G,Y=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,ge=G,i.width=Math.floor(T*oe),i.height=Math.floor(G*oe),Y===!0&&(i.style.width=T+"px",i.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(ue*oe,ge*oe).floor()},this.setDrawingBufferSize=function(T,G,Y){ue=T,ge=G,oe=Y,i.width=Math.floor(T*Y),i.height=Math.floor(G*Y),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,G,Y,$){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,G,Y,$),Ie.viewport(z.copy(it).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,G,Y,$){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,G,Y,$),Ie.scissor(de.copy(xt).multiplyScalar(oe).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){Ie.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,Y=!0){let $=0;if(T){let V=!1;if(ie!==null){const me=ie.texture.format;V=me===Rc||me===bc||me===Ac}if(V){const me=ie.texture.type,Se=me===Ci||me===Sr||me===Kr||me===Er||me===Tc||me===xc,Pe=Be.getClearColor(),De=Be.getClearAlpha(),Qe=Pe.r,$e=Pe.g,Ve=Pe.b;Se?(N[0]=Qe,N[1]=$e,N[2]=Ve,N[3]=De,U.clearBufferuiv(U.COLOR,0,N)):(I[0]=Qe,I[1]=$e,I[2]=Ve,I[3]=De,U.clearBufferiv(U.COLOR,0,I))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),Y&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",le,!1),i.removeEventListener("webglcontextrestored",Re,!1),i.removeEventListener("webglcontextcreationerror",xe,!1),Be.dispose(),je.dispose(),Ye.dispose(),Ge.dispose(),v.dispose(),q.dispose(),te.dispose(),wt.dispose(),B.dispose(),Fe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Bn),ee.removeEventListener("sessionend",Gn),Mn.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ne=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),ne=!1;const T=Dt.autoReset,G=Le.enabled,Y=Le.autoUpdate,$=Le.needsUpdate,V=Le.type;be(),Dt.autoReset=T,Le.enabled=G,Le.autoUpdate=Y,Le.needsUpdate=$,Le.type=V}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){const G=T.target;G.removeEventListener("dispose",ze),ft(G)}function ft(T){zt(T),Ge.remove(T)}function zt(T){const G=Ge.get(T).programs;G!==void 0&&(G.forEach(function(Y){Fe.releaseProgram(Y)}),T.isShaderMaterial&&Fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Y,$,V,me){G===null&&(G=Bt);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Pe=sa(T,G,Y,$,V);Ie.setMaterial($,Se);let De=Y.index,Qe=1;if($.wireframe===!0){if(De=j.getWireframeAttribute(Y),De===void 0)return;Qe=2}const $e=Y.drawRange,Ve=Y.attributes.position;let _t=$e.start*Qe,St=($e.start+$e.count)*Qe;me!==null&&(_t=Math.max(_t,me.start*Qe),St=Math.min(St,(me.start+me.count)*Qe)),De!==null?(_t=Math.max(_t,0),St=Math.min(St,De.count)):Ve!=null&&(_t=Math.max(_t,0),St=Math.min(St,Ve.count));const Gt=St-_t;if(Gt<0||Gt===1/0)return;wt.setup(V,$,Pe,Y,De);let dt,ct=we;if(De!==null&&(dt=se.get(De),ct=gt,ct.setIndex(dt)),V.isMesh)$.wireframe===!0?(Ie.setLineWidth($.wireframeLinewidth*ot()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(V.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),Ie.setLineWidth(ke*ot()),V.isLineSegments?ct.setMode(U.LINES):V.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else V.isPoints?ct.setMode(U.POINTS):V.isSprite&&ct.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ke=V._multiDrawStarts,Xt=V._multiDrawCounts,At=V._multiDrawCount,an=De?se.get(De).bytesPerElement:1,kn=Ge.get($).currentProgram.getUniforms();for(let Zt=0;Zt<At;Zt++)kn.setValue(U,"_gl_DrawID",Zt),ct.render(ke[Zt]/an,Xt[Zt])}else if(V.isInstancedMesh)ct.renderInstances(_t,Gt,V.count);else if(Y.isInstancedBufferGeometry){const ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xt=Math.min(Y.instanceCount,ke);ct.renderInstances(_t,Gt,Xt)}else ct.render(_t,Gt)};function Rt(T,G,Y){T.transparent===!0&&T.side===bn&&T.forceSinglePass===!1?(T.side=xn,T.needsUpdate=!0,Ni(T,G,Y),T.side=Ki,T.needsUpdate=!0,Ni(T,G,Y),T.side=bn):Ni(T,G,Y)}this.compile=function(T,G,Y=null){Y===null&&(Y=T),m=Ye.get(Y),m.init(G),F.push(m),Y.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const $=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const me=V.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const Pe=me[Se];Rt(Pe,Y,V),$.add(Pe)}else Rt(me,Y,V),$.add(me)}),m=F.pop(),$},this.compileAsync=function(T,G,Y=null){const $=this.compile(T,G,Y);return new Promise(V=>{function me(){if($.forEach(function(Se){Ge.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(T);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let cn=null;function _n(T){cn&&cn(T)}function Bn(){Mn.stop()}function Gn(){Mn.start()}const Mn=new Hc;Mn.setAnimationLoop(_n),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(T){cn=T,ee.setAnimationLoop(T),T===null?Mn.stop():Mn.start()},ee.addEventListener("sessionstart",Bn),ee.addEventListener("sessionend",Gn),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ne===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(G),G=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,G,ie),m=Ye.get(T,F.length),m.init(G),F.push(m),qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ce.setFromProjectionMatrix(qe),Ne=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ne),S=je.get(T,k.length),S.init(),k.push(S),ee.enabled===!0&&ee.isPresenting===!0){const me=P.xr.getDepthSensingMesh();me!==null&&Zn(me,G,-1/0,P.sortObjects)}Zn(T,G,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort(Ue,Ke),Ct=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ct&&Be.addToRenderList(S,T),this.info.render.frame++,Ee===!0&&he.beginShadows();const Y=m.state.shadowsArray;Le.render(Y,T,G),Ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=S.opaque,V=S.transmissive;if(m.setupLights(),G.isArrayCamera){const me=G.cameras;if(V.length>0)for(let Se=0,Pe=me.length;Se<Pe;Se++){const De=me[Se];br($,V,T,De)}Ct&&Be.render(T);for(let Se=0,Pe=me.length;Se<Pe;Se++){const De=me[Se];Ar(S,T,De,De.viewport)}}else V.length>0&&br($,V,T,G),Ct&&Be.render(T),Ar(S,T,G);ie!==null&&o===0&&(C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie)),T.isScene===!0&&T.onAfterRender(P,T,G),wt.resetDefaultState(),b=-1,M=null,F.pop(),F.length>0?(m=F[F.length-1],Ee===!0&&he.setGlobalState(P.clippingPlanes,m.state.camera)):m=null,k.pop(),k.length>0?S=k[k.length-1]:S=null};function Zn(T,G,Y,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ce.intersectsSprite(T)){$&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);const Se=te.update(T),Pe=T.material;Pe.visible&&S.push(T,Se,Pe,Y,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ce.intersectsObject(T))){const Se=te.update(T),Pe=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Pe)){const De=Se.groups;for(let Qe=0,$e=De.length;Qe<$e;Qe++){const Ve=De[Qe],_t=Pe[Ve.materialIndex];_t&&_t.visible&&S.push(T,Se,_t,Y,He.z,Ve)}}else Pe.visible&&S.push(T,Se,Pe,Y,He.z,null)}}const me=T.children;for(let Se=0,Pe=me.length;Se<Pe;Se++)Zn(me[Se],G,Y,$)}function Ar(T,G,Y,$){const V=T.opaque,me=T.transmissive,Se=T.transparent;m.setupLightsView(Y),Ee===!0&&he.setGlobalState(P.clippingPlanes,Y),$&&Ie.viewport(z.copy($)),V.length>0&&Ii(V,G,Y),me.length>0&&Ii(me,G,Y),Se.length>0&&Ii(Se,G,Y),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function br(T,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new ji(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?na:Ci,minFilter:vi,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const me=m.state.transmissionRenderTarget[$.id],Se=$.viewport||z;me.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);const Pe=P.getRenderTarget();P.setRenderTarget(me),P.getClearColor(fe),_e=P.getClearAlpha(),_e<1&&P.setClearColor(16777215,.5),P.clear(),Ct&&Be.render(Y);const De=P.toneMapping;P.toneMapping=si;const Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Ee===!0&&he.setGlobalState(P.clippingPlanes,$),Ii(T,Y,$),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ve=0,_t=G.length;Ve<_t;Ve++){const St=G[Ve],Gt=St.object,dt=St.geometry,ct=St.material,ke=St.group;if(ct.side===bn&&Gt.layers.test($.layers)){const Xt=ct.side;ct.side=xn,ct.needsUpdate=!0,tr(Gt,Y,$,dt,ct,ke),ct.side=Xt,ct.needsUpdate=!0,$e=!0}}$e===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}P.setRenderTarget(Pe),P.setClearColor(fe,_e),Qe!==void 0&&($.viewport=Qe),P.toneMapping=De}function Ii(T,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,me=T.length;V<me;V++){const Se=T[V],Pe=Se.object,De=Se.geometry,Qe=Se.group;let $e=Se.material;$e.allowOverride===!0&&$!==null&&($e=$),Pe.layers.test(Y.layers)&&tr(Pe,G,Y,De,$e,Qe)}}function tr(T,G,Y,$,V,me){T.onBeforeRender(P,G,Y,$,V,me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(P,G,Y,$,T,me),V.transparent===!0&&V.side===bn&&V.forceSinglePass===!1?(V.side=xn,V.needsUpdate=!0,P.renderBufferDirect(Y,G,$,V,T,me),V.side=Ki,V.needsUpdate=!0,P.renderBufferDirect(Y,G,$,V,T,me),V.side=bn):P.renderBufferDirect(Y,G,$,V,T,me),T.onAfterRender(P,G,Y,$,V,me)}function Ni(T,G,Y){G.isScene!==!0&&(G=Bt);const $=Ge.get(T),V=m.state.lights,me=m.state.shadowsArray,Se=V.state.version,Pe=Fe.getParameters(T,V.state,me,G,Y),De=Fe.getProgramCacheKey(Pe);let Qe=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?q:v).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",ze),Qe=new Map,$.programs=Qe);let $e=Qe.get(De);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Se)return nr(T,Pe),$e}else Pe.uniforms=Fe.getUniforms(T),T.onBeforeCompile(Pe,P),$e=Fe.acquireProgram(Pe,De),Qe.set(De,$e),$.uniforms=Pe.uniforms;const Ve=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=he.uniform),nr(T,Pe),$.needsLights=yr(T),$.lightsStateVersion=Se,$.needsLights&&(Ve.ambientLightColor.value=V.state.ambient,Ve.lightProbe.value=V.state.probe,Ve.directionalLights.value=V.state.directional,Ve.directionalLightShadows.value=V.state.directionalShadow,Ve.spotLights.value=V.state.spot,Ve.spotLightShadows.value=V.state.spotShadow,Ve.rectAreaLights.value=V.state.rectArea,Ve.ltc_1.value=V.state.rectAreaLTC1,Ve.ltc_2.value=V.state.rectAreaLTC2,Ve.pointLights.value=V.state.point,Ve.pointLightShadows.value=V.state.pointShadow,Ve.hemisphereLights.value=V.state.hemi,Ve.directionalShadowMap.value=V.state.directionalShadowMap,Ve.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ve.spotShadowMap.value=V.state.spotShadowMap,Ve.spotLightMatrix.value=V.state.spotLightMatrix,Ve.spotLightMap.value=V.state.spotLightMap,Ve.pointShadowMap.value=V.state.pointShadowMap,Ve.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function Rr(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Gr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function nr(T,G){const Y=Ge.get(T);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function sa(T,G,Y,$,V){G.isScene!==!0&&(G=Bt),C.resetTextureUnits();const me=G.fog,Se=$.isMeshStandardMaterial?G.environment:null,Pe=ie===null?P.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mn,De=($.isMeshStandardMaterial?q:v).get($.envMap||Se),Qe=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color;let Gt=si;$.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Gt=P.toneMapping);const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=dt!==void 0?dt.length:0,ke=Ge.get($),Xt=m.state.lights;if(Ee===!0&&(Ne===!0||T!==M)){const Qt=T===M&&$.id===b;he.setState($,T,Qt)}let At=!1;$.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Xt.state.version||ke.outputColorSpace!==Pe||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==De||$.fog===!0&&ke.fog!==me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==he.numPlanes||ke.numIntersection!==he.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==$e||ke.morphTargets!==Ve||ke.morphNormals!==_t||ke.morphColors!==St||ke.toneMapping!==Gt||ke.morphTargetsCount!==ct)&&(At=!0):(At=!0,ke.__version=$.version);let an=ke.currentProgram;At===!0&&(an=Ni($,G,V));let kn=!1,Zt=!1,Jn=!1;const Ut=an.getUniforms(),ln=ke.uniforms;if(Ie.useProgram(an.program)&&(kn=!0,Zt=!0,Jn=!0),$.id!==b&&(b=$.id,Zt=!0),kn||M!==T){Ie.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),Nl(Me),Ul(Me),Ut.setValue(U,"projectionMatrix",Me)):Ut.setValue(U,"projectionMatrix",T.projectionMatrix),Ut.setValue(U,"viewMatrix",T.matrixWorldInverse);const Wt=Ut.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,Et.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Zt=!0,Jn=!0)}if(V.isSkinnedMesh){Ut.setOptional(U,V,"bindMatrix"),Ut.setOptional(U,V,"bindMatrixInverse");const Qt=V.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ut.setValue(U,"boneTexture",Qt.boneTexture,C))}V.isBatchedMesh&&(Ut.setOptional(U,V,"batchingTexture"),Ut.setValue(U,"batchingTexture",V._matricesTexture,C),Ut.setOptional(U,V,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",V._indirectTexture,C),Ut.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",V._colorsTexture,C));const Ht=Y.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&We.update(V,Y,an),(Zt||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,Ut.setValue(U,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ln.envMap.value=De,ln.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(ln.envMapIntensity.value=G.environmentIntensity),Zt&&(Ut.setValue(U,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&Qn(ln,Jn),me&&$.fog===!0&&Ae.refreshFogUniforms(ln,me),Ae.refreshMaterialUniforms(ln,$,oe,ge,m.state.transmissionRenderTarget[T.id]),Gr.upload(U,Rr(ke),ln,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Gr.upload(U,Rr(ke),ln,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ut.setValue(U,"center",V.center),Ut.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ut.setValue(U,"normalMatrix",V.normalMatrix),Ut.setValue(U,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Qt=$.uniformsGroups;for(let Wt=0,ar=Qt.length;Wt<ar;Wt++){const Vn=Qt[Wt];B.update(Vn,an),B.bind(Vn,an)}}return an}function Qn(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function yr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return o},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(T,G,Y){const $=Ge.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=G,Ge.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const Y=Ge.get(T);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const ir=U.createFramebuffer();this.setRenderTarget=function(T,G=0,Y=0){ie=T,W=G,o=Y;let $=!0,V=null,me=!1,Se=!1;if(T){const De=Ge.get(T);if(De.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(De.__hasExternalTextures)C.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&Ge.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Se=!0);const $e=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[G])?V=$e[G][Y]:V=$e[G],me=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[Y]:V=$e,z.copy(T.viewport),de.copy(T.scissor),Q=T.scissorTest}else z.copy(it).multiplyScalar(oe).floor(),de.copy(xt).multiplyScalar(oe).floor(),Q=Nt;if(Y!==0&&(V=ir),Ie.bindFramebuffer(U.FRAMEBUFFER,V)&&$&&Ie.drawBuffers(T,V),Ie.viewport(z),Ie.scissor(de),Ie.setScissorTest(Q),me){const De=Ge.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,Y)}else if(Se){const De=Ge.get(T.texture),Qe=G;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,Y,Qe)}else if(T!==null&&Y!==0){const De=Ge.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,G,Y,$,V,me,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){Ie.bindFramebuffer(U.FRAMEBUFFER,Pe);try{const De=T.texture,Qe=De.format,$e=De.type;if(!st.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&Y>=0&&Y<=T.height-V&&U.readPixels(G,Y,$,V,et.convert(Qe),et.convert($e),me)}finally{const De=ie!==null?Ge.get(ie).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,G,Y,$,V,me,Se){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe)if(G>=0&&G<=T.width-$&&Y>=0&&Y<=T.height-V){Ie.bindFramebuffer(U.FRAMEBUFFER,Pe);const De=T.texture,Qe=De.format,$e=De.type;if(!st.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(G,Y,$,V,et.convert(Qe),et.convert($e),0);const _t=ie!==null?Ge.get(ie).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,_t);const St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ol(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(Ve),U.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,Y=0){const $=Math.pow(2,-Y),V=Math.floor(T.image.width*$),me=Math.floor(T.image.height*$),Se=G!==null?G.x:0,Pe=G!==null?G.y:0;C.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Se,Pe,V,me),Ie.unbindTexture()};const rr=U.createFramebuffer(),Ui=U.createFramebuffer();this.copyTextureToTexture=function(T,G,Y=null,$=null,V=0,me=null){me===null&&(V!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=V,V=0):me=0);let Se,Pe,De,Qe,$e,Ve,_t,St,Gt;const dt=T.isCompressedTexture?T.mipmaps[me]:T.image;if(Y!==null)Se=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,Qe=Y.min.x,$e=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const Ht=Math.pow(2,-V);Se=Math.floor(dt.width*Ht),Pe=Math.floor(dt.height*Ht),T.isDataArrayTexture?De=dt.depth:T.isData3DTexture?De=Math.floor(dt.depth*Ht):De=1,Qe=0,$e=0,Ve=0}$!==null?(_t=$.x,St=$.y,Gt=$.z):(_t=0,St=0,Gt=0);const ct=et.convert(G.format),ke=et.convert(G.type);let Xt;G.isData3DTexture?(C.setTexture3D(G,0),Xt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),Xt=U.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),Xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const At=U.getParameter(U.UNPACK_ROW_LENGTH),an=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zt=U.getParameter(U.UNPACK_SKIP_ROWS),Jn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,dt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const Ut=T.isDataArrayTexture||T.isData3DTexture,ln=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const Ht=Ge.get(T),Qt=Ge.get(G),Wt=Ge.get(Ht.__renderTarget),ar=Ge.get(Qt.__renderTarget);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,ar.__webglFramebuffer);for(let Vn=0;Vn<De;Vn++)Ut&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,V,Ve+Vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(G).__webglTexture,me,Gt+Vn)),U.blitFramebuffer(Qe,$e,Se,Pe,_t,St,Se,Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ge.has(T)){const Ht=Ge.get(T),Qt=Ge.get(G);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,rr),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ui);for(let Wt=0;Wt<De;Wt++)Ut?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,V,Ve+Wt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,V),ln?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,me,Gt+Wt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,me),V!==0?U.blitFramebuffer(Qe,$e,Se,Pe,_t,St,Se,Pe,U.COLOR_BUFFER_BIT,U.NEAREST):ln?U.copyTexSubImage3D(Xt,me,_t,St,Gt+Wt,Qe,$e,Se,Pe):U.copyTexSubImage2D(Xt,me,_t,St,Qe,$e,Se,Pe);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Xt,me,_t,St,Gt,Se,Pe,De,ct,ke,dt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Xt,me,_t,St,Gt,Se,Pe,De,ct,dt.data):U.texSubImage3D(Xt,me,_t,St,Gt,Se,Pe,De,ct,ke,dt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,_t,St,Se,Pe,ct,ke,dt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,_t,St,dt.width,dt.height,ct,dt.data):U.texSubImage2D(U.TEXTURE_2D,me,_t,St,Se,Pe,ct,ke,dt);U.pixelStorei(U.UNPACK_ROW_LENGTH,At),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,an),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jn),me===0&&G.generateMipmaps&&U.generateMipmap(Xt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Y=null,$=null,V=0){return Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,Y,$,V)},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){W=0,o=0,ie=null,Ie.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const i=this.getContext();i.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(n),i.unpackColorSpace=Vt._getUnpackColorSpace()}}const nc={type:"change"},Ro={type:"start"},zc={type:"end"},Ur=new $u,ic=new Ec,lg=Math.cos(70*bi.DEG2RAD),jt=new nt,fn=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oa=1e-6;class ug extends Yu{constructor(n,i=null){super(n,i),this.state=Pt.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new $r,this._lastTargetPosition=new nt,this._quat=new $r().setFromUnitVectors(n.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ys,this._sphericalDelta=new ys,this._scale=1,this._panOffset=new nt,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new nt,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dg.bind(this),this._onPointerDown=fg.bind(this),this._onPointerUp=pg.bind(this),this._onContextMenu=Sg.bind(this),this._onMouseWheel=gg.bind(this),this._onKeyDown=_g.bind(this),this._onTouchStart=vg.bind(this),this._onTouchMove=Eg.bind(this),this._onMouseDown=hg.bind(this),this._onMouseMove=mg.bind(this),this._interceptControlDown=Tg.bind(this),this._interceptControlUp=xg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nc),this.update(),this.state=Pt.NONE}update(n=null){const i=this.object.position;jt.copy(i).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(a)&&isFinite(c)&&(a<-Math.PI?a+=fn:a>Math.PI&&(a-=fn),c<-Math.PI?c+=fn:c>Math.PI&&(c-=fn),a<=c?this._spherical.theta=Math.max(a,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+c)/2?Math.max(a,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=f!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),i.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const d=jt.length();f=this._clampDistance(d*this._scale);const g=d-f;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),l=!!g}else if(this.object.isOrthographicCamera){const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=g!==this.object.zoom;const E=new nt(this._mouse.x,this._mouse.y,0);E.unproject(this.object),this.object.position.sub(E).add(d),this.object.updateMatrixWorld(),f=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Ur.origin.copy(this.object.position),Ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ur.direction))<lg?this.object.lookAt(this.target):(ic.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ur.intersectPlane(ic,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Oa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oa||this._lastTargetPosition.distanceToSquared(this.target)>Oa?(this.dispatchEvent(nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?fn/60*this.autoRotateSpeed*n:fn/60/60*this.autoRotateSpeed}_getZoomScale(n){const i=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,i){jt.setFromMatrixColumn(i,0),jt.multiplyScalar(-n),this._panOffset.add(jt)}_panUp(n,i){this.screenSpacePanning===!0?jt.setFromMatrixColumn(i,1):(jt.setFromMatrixColumn(i,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(n),this._panOffset.add(jt)}_pan(n,i){const a=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;jt.copy(c).sub(this.target);let l=jt.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*l/a.clientHeight,this.object.matrix),this._panUp(2*i*l/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),c=n-a.left,l=i-a.top,f=a.width,d=a.height;this._mouse.x=c/f*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/i.clientHeight),this._rotateUp(fn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let i=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),a=.5*(n.pageX+i.x),c=.5*(n.pageY+i.y);this._rotateStart.set(a,c)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),a=.5*(n.pageX+i.x),c=.5*(n.pageY+i.y);this._panStart.set(a,c)}}_handleTouchStartDolly(n){const i=this._getSecondPointerPosition(n),a=n.pageX-i.x,c=n.pageY-i.y,l=Math.sqrt(a*a+c*c);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const a=this._getSecondPointerPosition(n),c=.5*(n.pageX+a.x),l=.5*(n.pageY+a.y);this._rotateEnd.set(c,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/i.clientHeight),this._rotateUp(fn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),a=.5*(n.pageX+i.x),c=.5*(n.pageY+i.y);this._panEnd.set(a,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const i=this._getSecondPointerPosition(n),a=n.pageX-i.x,c=n.pageY-i.y,l=Math.sqrt(a*a+c*c);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(n.pageX+i.x)*.5,d=(n.pageY+i.y)*.5;this._updateZoomParameters(f,d)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==n.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(n){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==n.pointerId)return!0;return!1}_trackPointer(n){let i=this._pointerPositions[n.pointerId];i===void 0&&(i=new It,this._pointerPositions[n.pointerId]=i),i.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const i=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(n){const i=n.deltaMode,a={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(i){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function fg(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function dg(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function pg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zc),this.state=Pt.NONE;break;case 1:const n=this._pointers[0],i=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:i.x,pageY:i.y});break}}function hg(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Pt.DOLLY;break;case Xi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Pt.ROTATE}break;case Xi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Ro)}function mg(e){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function gg(e){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(e.preventDefault(),this.dispatchEvent(Ro),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(zc))}function _g(e){this.enabled!==!1&&this._handleKeyDown(e)}function vg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Pt.TOUCH_ROTATE;break;case ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Pt.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Ro)}function Eg(e){switch(this._trackPointer(e),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Pt.NONE}}function Sg(e){this.enabled!==!1&&e.preventDefault()}function Tg(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xg(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rc(e,n){if(n===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===eo||n===Dc){let i=e.getIndex();if(i===null){const f=[],d=e.getAttribute("position");if(d!==void 0){for(let g=0;g<d.count;g++)f.push(g);e.setIndex(f),i=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const a=i.count-2,c=[];if(n===eo)for(let f=1;f<=a;f++)c.push(i.getX(0)),c.push(i.getX(f)),c.push(i.getX(f+1));else for(let f=0;f<a;f++)f%2===0?(c.push(i.getX(f)),c.push(i.getX(f+1)),c.push(i.getX(f+2))):(c.push(i.getX(f+2)),c.push(i.getX(f+1)),c.push(i.getX(f)));c.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const l=e.clone();return l.setIndex(c),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}class Mg extends Qu{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new Cg(i)}),this.register(function(i){return new wg(i)}),this.register(function(i){return new Hg(i)}),this.register(function(i){return new Bg(i)}),this.register(function(i){return new Gg(i)}),this.register(function(i){return new Pg(i)}),this.register(function(i){return new Dg(i)}),this.register(function(i){return new Ig(i)}),this.register(function(i){return new Ng(i)}),this.register(function(i){return new yg(i)}),this.register(function(i){return new Ug(i)}),this.register(function(i){return new Lg(i)}),this.register(function(i){return new Fg(i)}),this.register(function(i){return new Og(i)}),this.register(function(i){return new bg(i)}),this.register(function(i){return new kg(i)}),this.register(function(i){return new Vg(i)})}load(n,i,a,c){const l=this;let f;if(this.resourcePath!=="")f=this.resourcePath;else if(this.path!==""){const E=mr.extractUrlBase(n);f=mr.resolveURL(E,this.path)}else f=mr.extractUrlBase(n);this.manager.itemStart(n);const d=function(E){c?c(E):console.error(E),l.manager.itemError(n),l.manager.itemEnd(n)},g=new Ic(this.manager);g.setPath(this.path),g.setResponseType("arraybuffer"),g.setRequestHeader(this.requestHeader),g.setWithCredentials(this.withCredentials),g.load(n,function(E){try{l.parse(E,f,function(A){i(A),l.manager.itemEnd(n)},d)}catch(A){d(A)}},a,d)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,i,a,c){let l;const f={},d={},g=new TextDecoder;if(typeof n=="string")l=JSON.parse(n);else if(n instanceof ArrayBuffer)if(g.decode(new Uint8Array(n,0,4))===Wc){try{f[mt.KHR_BINARY_GLTF]=new zg(n)}catch(x){c&&c(x);return}l=JSON.parse(f[mt.KHR_BINARY_GLTF].content)}else l=JSON.parse(g.decode(n));else l=n;if(l.asset===void 0||l.asset.version[0]<2){c&&c(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const E=new n_(l,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});E.fileLoader.setRequestHeader(this.requestHeader);for(let A=0;A<this.pluginCallbacks.length;A++){const x=this.pluginCallbacks[A](E);x.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),d[x.name]=x,f[x.name]=!0}if(l.extensionsUsed)for(let A=0;A<l.extensionsUsed.length;++A){const x=l.extensionsUsed[A],y=l.extensionsRequired||[];switch(x){case mt.KHR_MATERIALS_UNLIT:f[x]=new Rg;break;case mt.KHR_DRACO_MESH_COMPRESSION:f[x]=new Wg(l,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:f[x]=new Xg;break;case mt.KHR_MESH_QUANTIZATION:f[x]=new qg;break;default:y.indexOf(x)>=0&&d[x]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+x+'".')}}E.setExtensions(f),E.setPlugins(d),E.parse(a,c)}parseAsync(n,i){const a=this;return new Promise(function(c,l){a.parse(n,i,c,l)})}}function Ag(){let e={};return{get:function(n){return e[n]},add:function(n,i){e[n]=i},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bg{constructor(n){this.parser=n,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,i=this.parser.json.nodes||[];for(let a=0,c=i.length;a<c;a++){const l=i[a];l.extensions&&l.extensions[this.name]&&l.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,l.extensions[this.name].light)}}_loadLight(n){const i=this.parser,a="light:"+n;let c=i.cache.get(a);if(c)return c;const l=i.json,g=((l.extensions&&l.extensions[this.name]||{}).lights||[])[n];let E;const A=new yt(16777215);g.color!==void 0&&A.setRGB(g.color[0],g.color[1],g.color[2],mn);const x=g.range!==void 0?g.range:0;switch(g.type){case"directional":E=new tf(A),E.target.position.set(0,0,-1),E.add(E.target);break;case"point":E=new ef(A),E.distance=x;break;case"spot":E=new Ju(A),E.distance=x,g.spot=g.spot||{},g.spot.innerConeAngle=g.spot.innerConeAngle!==void 0?g.spot.innerConeAngle:0,g.spot.outerConeAngle=g.spot.outerConeAngle!==void 0?g.spot.outerConeAngle:Math.PI/4,E.angle=g.spot.outerConeAngle,E.penumbra=1-g.spot.innerConeAngle/g.spot.outerConeAngle,E.target.position.set(0,0,-1),E.add(E.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+g.type)}return E.position.set(0,0,0),qn(E,g),g.intensity!==void 0&&(E.intensity=g.intensity),E.name=i.createUniqueName(g.name||"light_"+n),c=Promise.resolve(E),i.cache.add(a,c),c}getDependency(n,i){if(n==="light")return this._loadLight(i)}createNodeAttachment(n){const i=this,a=this.parser,l=a.json.nodes[n],d=(l.extensions&&l.extensions[this.name]||{}).light;return d===void 0?null:this._loadLight(d).then(function(g){return a._getNodeRef(i.cache,d,g)})}}class Rg{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ai}extendParams(n,i,a){const c=[];n.color=new yt(1,1,1),n.opacity=1;const l=i.pbrMetallicRoughness;if(l){if(Array.isArray(l.baseColorFactor)){const f=l.baseColorFactor;n.color.setRGB(f[0],f[1],f[2],mn),n.opacity=f[3]}l.baseColorTexture!==void 0&&c.push(a.assignTexture(n,"map",l.baseColorTexture,yi))}return Promise.all(c)}}class yg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,i){const c=this.parser.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name].emissiveStrength;return l!==void 0&&(i.emissiveIntensity=l),Promise.resolve()}}class Cg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];if(f.clearcoatFactor!==void 0&&(i.clearcoat=f.clearcoatFactor),f.clearcoatTexture!==void 0&&l.push(a.assignTexture(i,"clearcoatMap",f.clearcoatTexture)),f.clearcoatRoughnessFactor!==void 0&&(i.clearcoatRoughness=f.clearcoatRoughnessFactor),f.clearcoatRoughnessTexture!==void 0&&l.push(a.assignTexture(i,"clearcoatRoughnessMap",f.clearcoatRoughnessTexture)),f.clearcoatNormalTexture!==void 0&&(l.push(a.assignTexture(i,"clearcoatNormalMap",f.clearcoatNormalTexture)),f.clearcoatNormalTexture.scale!==void 0)){const d=f.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new It(d,d)}return Promise.all(l)}}class wg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const c=this.parser.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name];return i.dispersion=l.dispersion!==void 0?l.dispersion:0,Promise.resolve()}}class Lg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.iridescenceFactor!==void 0&&(i.iridescence=f.iridescenceFactor),f.iridescenceTexture!==void 0&&l.push(a.assignTexture(i,"iridescenceMap",f.iridescenceTexture)),f.iridescenceIor!==void 0&&(i.iridescenceIOR=f.iridescenceIor),i.iridescenceThicknessRange===void 0&&(i.iridescenceThicknessRange=[100,400]),f.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessRange[0]=f.iridescenceThicknessMinimum),f.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessRange[1]=f.iridescenceThicknessMaximum),f.iridescenceThicknessTexture!==void 0&&l.push(a.assignTexture(i,"iridescenceThicknessMap",f.iridescenceThicknessTexture)),Promise.all(l)}}class Pg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[];i.sheenColor=new yt(0,0,0),i.sheenRoughness=0,i.sheen=1;const f=c.extensions[this.name];if(f.sheenColorFactor!==void 0){const d=f.sheenColorFactor;i.sheenColor.setRGB(d[0],d[1],d[2],mn)}return f.sheenRoughnessFactor!==void 0&&(i.sheenRoughness=f.sheenRoughnessFactor),f.sheenColorTexture!==void 0&&l.push(a.assignTexture(i,"sheenColorMap",f.sheenColorTexture,yi)),f.sheenRoughnessTexture!==void 0&&l.push(a.assignTexture(i,"sheenRoughnessMap",f.sheenRoughnessTexture)),Promise.all(l)}}class Dg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.transmissionFactor!==void 0&&(i.transmission=f.transmissionFactor),f.transmissionTexture!==void 0&&l.push(a.assignTexture(i,"transmissionMap",f.transmissionTexture)),Promise.all(l)}}class Ig{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];i.thickness=f.thicknessFactor!==void 0?f.thicknessFactor:0,f.thicknessTexture!==void 0&&l.push(a.assignTexture(i,"thicknessMap",f.thicknessTexture)),i.attenuationDistance=f.attenuationDistance||1/0;const d=f.attenuationColor||[1,1,1];return i.attenuationColor=new yt().setRGB(d[0],d[1],d[2],mn),Promise.all(l)}}class Ng{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const c=this.parser.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=c.extensions[this.name];return i.ior=l.ior!==void 0?l.ior:1.5,Promise.resolve()}}class Ug{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];i.specularIntensity=f.specularFactor!==void 0?f.specularFactor:1,f.specularTexture!==void 0&&l.push(a.assignTexture(i,"specularIntensityMap",f.specularTexture));const d=f.specularColorFactor||[1,1,1];return i.specularColor=new yt().setRGB(d[0],d[1],d[2],mn),f.specularColorTexture!==void 0&&l.push(a.assignTexture(i,"specularColorMap",f.specularColorTexture,yi)),Promise.all(l)}}class Og{constructor(n){this.parser=n,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return i.bumpScale=f.bumpFactor!==void 0?f.bumpFactor:1,f.bumpTexture!==void 0&&l.push(a.assignTexture(i,"bumpMap",f.bumpTexture)),Promise.all(l)}}class Fg{constructor(n){this.parser=n,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const a=this.parser.json.materials[n];return!a.extensions||!a.extensions[this.name]?null:Hn}extendMaterialParams(n,i){const a=this.parser,c=a.json.materials[n];if(!c.extensions||!c.extensions[this.name])return Promise.resolve();const l=[],f=c.extensions[this.name];return f.anisotropyStrength!==void 0&&(i.anisotropy=f.anisotropyStrength),f.anisotropyRotation!==void 0&&(i.anisotropyRotation=f.anisotropyRotation),f.anisotropyTexture!==void 0&&l.push(a.assignTexture(i,"anisotropyMap",f.anisotropyTexture)),Promise.all(l)}}class Hg{constructor(n){this.parser=n,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(n){const i=this.parser,a=i.json,c=a.textures[n];if(!c.extensions||!c.extensions[this.name])return null;const l=c.extensions[this.name],f=i.options.ktx2Loader;if(!f){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return i.loadTextureImage(n,l.source,f)}}class Bg{constructor(n){this.parser=n,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(n){const i=this.name,a=this.parser,c=a.json,l=c.textures[n];if(!l.extensions||!l.extensions[i])return null;const f=l.extensions[i],d=c.images[f.source];let g=a.textureLoader;if(d.uri){const E=a.options.manager.getHandler(d.uri);E!==null&&(g=E)}return a.loadTextureImage(n,f.source,g)}}class Gg{constructor(n){this.parser=n,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(n){const i=this.name,a=this.parser,c=a.json,l=c.textures[n];if(!l.extensions||!l.extensions[i])return null;const f=l.extensions[i],d=c.images[f.source];let g=a.textureLoader;if(d.uri){const E=a.options.manager.getHandler(d.uri);E!==null&&(g=E)}return a.loadTextureImage(n,f.source,g)}}class kg{constructor(n){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const i=this.parser.json,a=i.bufferViews[n];if(a.extensions&&a.extensions[this.name]){const c=a.extensions[this.name],l=this.parser.getDependency("buffer",c.buffer),f=this.parser.options.meshoptDecoder;if(!f||!f.supported){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return l.then(function(d){const g=c.byteOffset||0,E=c.byteLength||0,A=c.count,x=c.byteStride,y=new Uint8Array(d,g,E);return f.decodeGltfBufferAsync?f.decodeGltfBufferAsync(A,x,y,c.mode,c.filter).then(function(L){return L.buffer}):f.ready.then(function(){const L=new ArrayBuffer(A*x);return f.decodeGltfBuffer(new Uint8Array(L),A,x,y,c.mode,c.filter),L})})}else return null}}class Vg{constructor(n){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const i=this.parser.json,a=i.nodes[n];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const c=i.meshes[a.mesh];for(const E of c.primitives)if(E.mode!==Tn.TRIANGLES&&E.mode!==Tn.TRIANGLE_STRIP&&E.mode!==Tn.TRIANGLE_FAN&&E.mode!==void 0)return null;const f=a.extensions[this.name].attributes,d=[],g={};for(const E in f)d.push(this.parser.getDependency("accessor",f[E]).then(A=>(g[E]=A,g[E])));return d.length<1?null:(d.push(this.parser.createNodeMesh(n)),Promise.all(d).then(E=>{const A=E.pop(),x=A.isGroup?A.children:[A],y=E[0].count,L=[];for(const N of x){const I=new Nn,S=new nt,m=new $r,k=new nt(1,1,1),F=new nf(N.geometry,N.material,y);for(let P=0;P<y;P++)g.TRANSLATION&&S.fromBufferAttribute(g.TRANSLATION,P),g.ROTATION&&m.fromBufferAttribute(g.ROTATION,P),g.SCALE&&k.fromBufferAttribute(g.SCALE,P),F.setMatrixAt(P,I.compose(S,m,k));for(const P in g)if(P==="_COLOR_0"){const ne=g[P];F.instanceColor=new rf(ne.array,ne.itemSize,ne.normalized)}else P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"&&N.geometry.setAttribute(P,g[P]);Nc.prototype.copy.call(F,N),this.parser.assignFinalMaterial(F),L.push(F)}return A.isGroup?(A.clear(),A.add(...L),A):L[0]}))}}const Wc="glTF",dr=12,ac={JSON:1313821514,BIN:5130562};class zg{constructor(n){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const i=new DataView(n,0,dr),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(n.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==Wc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const c=this.header.length-dr,l=new DataView(n,dr);let f=0;for(;f<c;){const d=l.getUint32(f,!0);f+=4;const g=l.getUint32(f,!0);if(f+=4,g===ac.JSON){const E=new Uint8Array(n,dr+f,d);this.content=a.decode(E)}else if(g===ac.BIN){const E=dr+f;this.body=n.slice(E,E+d)}f+=d}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Wg{constructor(n,i){if(!i)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(n,i){const a=this.json,c=this.dracoLoader,l=n.extensions[this.name].bufferView,f=n.extensions[this.name].attributes,d={},g={},E={};for(const A in f){const x=no[A]||A.toLowerCase();d[x]=f[A]}for(const A in n.attributes){const x=no[A]||A.toLowerCase();if(f[A]!==void 0){const y=a.accessors[n.attributes[A]],L=qi[y.componentType];E[x]=L.name,g[x]=y.normalized===!0}}return i.getDependency("bufferView",l).then(function(A){return new Promise(function(x,y){c.decodeDracoFile(A,function(L){for(const N in L.attributes){const I=L.attributes[N],S=g[N];S!==void 0&&(I.normalized=S)}x(L)},d,E,mn,y)})})}}class Xg{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(n,i){return(i.texCoord===void 0||i.texCoord===n.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0||(n=n.clone(),i.texCoord!==void 0&&(n.channel=i.texCoord),i.offset!==void 0&&n.offset.fromArray(i.offset),i.rotation!==void 0&&(n.rotation=i.rotation),i.scale!==void 0&&n.repeat.fromArray(i.scale),n.needsUpdate=!0),n}}class qg{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class Xc extends Sf{constructor(n,i,a,c){super(n,i,a,c)}copySampleValue_(n){const i=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=n*c*3+c;for(let f=0;f!==c;f++)i[f]=a[l+f];return i}interpolate_(n,i,a,c){const l=this.resultBuffer,f=this.sampleValues,d=this.valueSize,g=d*2,E=d*3,A=c-i,x=(a-i)/A,y=x*x,L=y*x,N=n*E,I=N-E,S=-2*L+3*y,m=L-y,k=1-S,F=m-y+x;for(let P=0;P!==d;P++){const ne=f[I+P+d],W=f[I+P+g]*A,o=f[N+P+d],ie=f[N+P]*A;l[P]=k*ne+F*W+S*o+m*ie}return l}}const jg=new $r;class Kg extends Xc{interpolate_(n,i,a,c){const l=super.interpolate_(n,i,a,c);return jg.fromArray(l).normalize().toArray(l),l}}const Tn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},qi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},oc={9728:xi,9729:Yn,9984:_c,9985:Hr,9986:pr,9987:vi},sc={33071:gc,33648:mc,10497:jr},Fa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},no={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yg={CUBICSPLINE:void 0,LINEAR:Fc,STEP:vf},Ha={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $g(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Oc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),e.DefaultMaterial}function mi(e,n,i){for(const a in i.extensions)e[a]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[a]=i.extensions[a])}function qn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Zg(e,n,i){let a=!1,c=!1,l=!1;for(let E=0,A=n.length;E<A;E++){const x=n[E];if(x.POSITION!==void 0&&(a=!0),x.NORMAL!==void 0&&(c=!0),x.COLOR_0!==void 0&&(l=!0),a&&c&&l)break}if(!a&&!c&&!l)return Promise.resolve(e);const f=[],d=[],g=[];for(let E=0,A=n.length;E<A;E++){const x=n[E];if(a){const y=x.POSITION!==void 0?i.getDependency("accessor",x.POSITION):e.attributes.position;f.push(y)}if(c){const y=x.NORMAL!==void 0?i.getDependency("accessor",x.NORMAL):e.attributes.normal;d.push(y)}if(l){const y=x.COLOR_0!==void 0?i.getDependency("accessor",x.COLOR_0):e.attributes.color;g.push(y)}}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(g)]).then(function(E){const A=E[0],x=E[1],y=E[2];return a&&(e.morphAttributes.position=A),c&&(e.morphAttributes.normal=x),l&&(e.morphAttributes.color=y),e.morphTargetsRelative=!0,e})}function Qg(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let i=0,a=n.weights.length;i<a;i++)e.morphTargetInfluences[i]=n.weights[i];if(n.extras&&Array.isArray(n.extras.targetNames)){const i=n.extras.targetNames;if(e.morphTargetInfluences.length===i.length){e.morphTargetDictionary={};for(let a=0,c=i.length;a<c;a++)e.morphTargetDictionary[i[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jg(e){let n;const i=e.extensions&&e.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(i?n="draco:"+i.bufferView+":"+i.indices+":"+Ba(i.attributes):n=e.indices+":"+Ba(e.attributes)+":"+e.mode,e.targets!==void 0)for(let a=0,c=e.targets.length;a<c;a++)n+=":"+Ba(e.targets[a]);return n}function Ba(e){let n="";const i=Object.keys(e).sort();for(let a=0,c=i.length;a<c;a++)n+=i[a]+":"+e[i[a]]+";";return n}function io(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function e_(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const t_=new Nn;class n_{constructor(n={},i={}){this.json=n,this.extensions={},this.plugins={},this.options=i,this.cache=new Ag,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,c=-1,l=!1,f=-1;if(typeof navigator<"u"){const d=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(d)===!0;const g=d.match(/Version\/(\d+)/);c=a&&g?parseInt(g[1],10):-1,l=d.indexOf("Firefox")>-1,f=l?d.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&c<17||l&&f<98?this.textureLoader=new Uc(this.options.manager):this.textureLoader=new af(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ic(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,i){const a=this,c=this.json,l=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(f){return f._markDefs&&f._markDefs()}),Promise.all(this._invokeAll(function(f){return f.beforeRoot&&f.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(f){const d={scene:f[0][c.scene||0],scenes:f[0],animations:f[1],cameras:f[2],asset:c.asset,parser:a,userData:{}};return mi(l,d,c),qn(d,c),Promise.all(a._invokeAll(function(g){return g.afterRoot&&g.afterRoot(d)})).then(function(){for(const g of d.scenes)g.updateMatrixWorld();n(d)})}).catch(i)}_markDefs(){const n=this.json.nodes||[],i=this.json.skins||[],a=this.json.meshes||[];for(let c=0,l=i.length;c<l;c++){const f=i[c].joints;for(let d=0,g=f.length;d<g;d++)n[f[d]].isBone=!0}for(let c=0,l=n.length;c<l;c++){const f=n[c];f.mesh!==void 0&&(this._addNodeRef(this.meshCache,f.mesh),f.skin!==void 0&&(a[f.mesh].isSkinnedMesh=!0)),f.camera!==void 0&&this._addNodeRef(this.cameraCache,f.camera)}}_addNodeRef(n,i){i!==void 0&&(n.refs[i]===void 0&&(n.refs[i]=n.uses[i]=0),n.refs[i]++)}_getNodeRef(n,i,a){if(n.refs[i]<=1)return a;const c=a.clone(),l=(f,d)=>{const g=this.associations.get(f);g!=null&&this.associations.set(d,g);for(const[E,A]of f.children.entries())l(A,d.children[E])};return l(a,c),c.name+="_instance_"+n.uses[i]++,c}_invokeOne(n){const i=Object.values(this.plugins);i.push(this);for(let a=0;a<i.length;a++){const c=n(i[a]);if(c)return c}return null}_invokeAll(n){const i=Object.values(this.plugins);i.unshift(this);const a=[];for(let c=0;c<i.length;c++){const l=n(i[c]);l&&a.push(l)}return a}getDependency(n,i){const a=n+":"+i;let c=this.cache.get(a);if(!c){switch(n){case"scene":c=this.loadScene(i);break;case"node":c=this._invokeOne(function(l){return l.loadNode&&l.loadNode(i)});break;case"mesh":c=this._invokeOne(function(l){return l.loadMesh&&l.loadMesh(i)});break;case"accessor":c=this.loadAccessor(i);break;case"bufferView":c=this._invokeOne(function(l){return l.loadBufferView&&l.loadBufferView(i)});break;case"buffer":c=this.loadBuffer(i);break;case"material":c=this._invokeOne(function(l){return l.loadMaterial&&l.loadMaterial(i)});break;case"texture":c=this._invokeOne(function(l){return l.loadTexture&&l.loadTexture(i)});break;case"skin":c=this.loadSkin(i);break;case"animation":c=this._invokeOne(function(l){return l.loadAnimation&&l.loadAnimation(i)});break;case"camera":c=this.loadCamera(i);break;default:if(c=this._invokeOne(function(l){return l!=this&&l.getDependency&&l.getDependency(n,i)}),!c)throw new Error("Unknown type: "+n);break}this.cache.add(a,c)}return c}getDependencies(n){let i=this.cache.get(n);if(!i){const a=this,c=this.json[n+(n==="mesh"?"es":"s")]||[];i=Promise.all(c.map(function(l,f){return a.getDependency(n,f)})),this.cache.add(n,i)}return i}loadBuffer(n){const i=this.json.buffers[n],a=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&n===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);const c=this.options;return new Promise(function(l,f){a.load(mr.resolveURL(i.uri,c.path),l,void 0,function(){f(new Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(n){const i=this.json.bufferViews[n];return this.getDependency("buffer",i.buffer).then(function(a){const c=i.byteLength||0,l=i.byteOffset||0;return a.slice(l,l+c)})}loadAccessor(n){const i=this,a=this.json,c=this.json.accessors[n];if(c.bufferView===void 0&&c.sparse===void 0){const f=Fa[c.type],d=qi[c.componentType],g=c.normalized===!0,E=new d(c.count*f);return Promise.resolve(new Mi(E,f,g))}const l=[];return c.bufferView!==void 0?l.push(this.getDependency("bufferView",c.bufferView)):l.push(null),c.sparse!==void 0&&(l.push(this.getDependency("bufferView",c.sparse.indices.bufferView)),l.push(this.getDependency("bufferView",c.sparse.values.bufferView))),Promise.all(l).then(function(f){const d=f[0],g=Fa[c.type],E=qi[c.componentType],A=E.BYTES_PER_ELEMENT,x=A*g,y=c.byteOffset||0,L=c.bufferView!==void 0?a.bufferViews[c.bufferView].byteStride:void 0,N=c.normalized===!0;let I,S;if(L&&L!==x){const m=Math.floor(y/L),k="InterleavedBuffer:"+c.bufferView+":"+c.componentType+":"+m+":"+c.count;let F=i.cache.get(k);F||(I=new E(d,m*L,c.count*L/A),F=new of(I,L/A),i.cache.add(k,F)),S=new Ef(F,g,y%L/A,N)}else d===null?I=new E(c.count*g):I=new E(d,y,c.count*g),S=new Mi(I,g,N);if(c.sparse!==void 0){const m=Fa.SCALAR,k=qi[c.sparse.indices.componentType],F=c.sparse.indices.byteOffset||0,P=c.sparse.values.byteOffset||0,ne=new k(f[1],F,c.sparse.count*m),W=new E(f[2],P,c.sparse.count*g);d!==null&&(S=new Mi(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let o=0,ie=ne.length;o<ie;o++){const b=ne[o];if(S.setX(b,W[o*g]),g>=2&&S.setY(b,W[o*g+1]),g>=3&&S.setZ(b,W[o*g+2]),g>=4&&S.setW(b,W[o*g+3]),g>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=N}return S})}loadTexture(n){const i=this.json,a=this.options,l=i.textures[n].source,f=i.images[l];let d=this.textureLoader;if(f.uri){const g=a.manager.getHandler(f.uri);g!==null&&(d=g)}return this.loadTextureImage(n,l,d)}loadTextureImage(n,i,a){const c=this,l=this.json,f=l.textures[n],d=l.images[i],g=(d.uri||d.bufferView)+":"+f.sampler;if(this.textureCache[g])return this.textureCache[g];const E=this.loadImageSource(i,a).then(function(A){A.flipY=!1,A.name=f.name||d.name||"",A.name===""&&typeof d.uri=="string"&&d.uri.startsWith("data:image/")===!1&&(A.name=d.uri);const y=(l.samplers||{})[f.sampler]||{};return A.magFilter=oc[y.magFilter]||Yn,A.minFilter=oc[y.minFilter]||vi,A.wrapS=sc[y.wrapS]||jr,A.wrapT=sc[y.wrapT]||jr,A.generateMipmaps=!A.isCompressedTexture&&A.minFilter!==xi&&A.minFilter!==Yn,c.associations.set(A,{textures:n}),A}).catch(function(){return null});return this.textureCache[g]=E,E}loadImageSource(n,i){const a=this,c=this.json,l=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(x=>x.clone());const f=c.images[n],d=self.URL||self.webkitURL;let g=f.uri||"",E=!1;if(f.bufferView!==void 0)g=a.getDependency("bufferView",f.bufferView).then(function(x){E=!0;const y=new Blob([x],{type:f.mimeType});return g=d.createObjectURL(y),g});else if(f.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const A=Promise.resolve(g).then(function(x){return new Promise(function(y,L){let N=y;i.isImageBitmapLoader===!0&&(N=function(I){const S=new Yr(I);S.needsUpdate=!0,y(S)}),i.load(mr.resolveURL(x,l.path),N,void 0,L)})}).then(function(x){return E===!0&&d.revokeObjectURL(g),qn(x,f),x.userData.mimeType=f.mimeType||e_(f.uri),x}).catch(function(x){throw console.error("THREE.GLTFLoader: Couldn't load texture",g),x});return this.sourceCache[n]=A,A}assignTexture(n,i,a,c){const l=this;return this.getDependency("texture",a.index).then(function(f){if(!f)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(f=f.clone(),f.channel=a.texCoord),l.extensions[mt.KHR_TEXTURE_TRANSFORM]){const d=a.extensions!==void 0?a.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(d){const g=l.associations.get(f);f=l.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(f,d),l.associations.set(f,g)}}return c!==void 0&&(f.colorSpace=c),n[i]=f,f})}assignFinalMaterial(n){const i=n.geometry;let a=n.material;const c=i.attributes.tangent===void 0,l=i.attributes.color!==void 0,f=i.attributes.normal===void 0;if(n.isPoints){const d="PointsMaterial:"+a.uuid;let g=this.cache.get(d);g||(g=new sf,Ca.prototype.copy.call(g,a),g.color.copy(a.color),g.map=a.map,g.sizeAttenuation=!1,this.cache.add(d,g)),a=g}else if(n.isLine){const d="LineBasicMaterial:"+a.uuid;let g=this.cache.get(d);g||(g=new cf,Ca.prototype.copy.call(g,a),g.color.copy(a.color),g.map=a.map,this.cache.add(d,g)),a=g}if(c||l||f){let d="ClonedMaterial:"+a.uuid+":";c&&(d+="derivative-tangents:"),l&&(d+="vertex-colors:"),f&&(d+="flat-shading:");let g=this.cache.get(d);g||(g=a.clone(),l&&(g.vertexColors=!0),f&&(g.flatShading=!0),c&&(g.normalScale&&(g.normalScale.y*=-1),g.clearcoatNormalScale&&(g.clearcoatNormalScale.y*=-1)),this.cache.add(d,g),this.associations.set(g,this.associations.get(a))),a=g}n.material=a}getMaterialType(){return Oc}loadMaterial(n){const i=this,a=this.json,c=this.extensions,l=a.materials[n];let f;const d={},g=l.extensions||{},E=[];if(g[mt.KHR_MATERIALS_UNLIT]){const x=c[mt.KHR_MATERIALS_UNLIT];f=x.getMaterialType(),E.push(x.extendParams(d,l,i))}else{const x=l.pbrMetallicRoughness||{};if(d.color=new yt(1,1,1),d.opacity=1,Array.isArray(x.baseColorFactor)){const y=x.baseColorFactor;d.color.setRGB(y[0],y[1],y[2],mn),d.opacity=y[3]}x.baseColorTexture!==void 0&&E.push(i.assignTexture(d,"map",x.baseColorTexture,yi)),d.metalness=x.metallicFactor!==void 0?x.metallicFactor:1,d.roughness=x.roughnessFactor!==void 0?x.roughnessFactor:1,x.metallicRoughnessTexture!==void 0&&(E.push(i.assignTexture(d,"metalnessMap",x.metallicRoughnessTexture)),E.push(i.assignTexture(d,"roughnessMap",x.metallicRoughnessTexture))),f=this._invokeOne(function(y){return y.getMaterialType&&y.getMaterialType(n)}),E.push(Promise.all(this._invokeAll(function(y){return y.extendMaterialParams&&y.extendMaterialParams(n,d)})))}l.doubleSided===!0&&(d.side=bn);const A=l.alphaMode||Ha.OPAQUE;if(A===Ha.BLEND?(d.transparent=!0,d.depthWrite=!1):(d.transparent=!1,A===Ha.MASK&&(d.alphaTest=l.alphaCutoff!==void 0?l.alphaCutoff:.5)),l.normalTexture!==void 0&&f!==ai&&(E.push(i.assignTexture(d,"normalMap",l.normalTexture)),d.normalScale=new It(1,1),l.normalTexture.scale!==void 0)){const x=l.normalTexture.scale;d.normalScale.set(x,x)}if(l.occlusionTexture!==void 0&&f!==ai&&(E.push(i.assignTexture(d,"aoMap",l.occlusionTexture)),l.occlusionTexture.strength!==void 0&&(d.aoMapIntensity=l.occlusionTexture.strength)),l.emissiveFactor!==void 0&&f!==ai){const x=l.emissiveFactor;d.emissive=new yt().setRGB(x[0],x[1],x[2],mn)}return l.emissiveTexture!==void 0&&f!==ai&&E.push(i.assignTexture(d,"emissiveMap",l.emissiveTexture,yi)),Promise.all(E).then(function(){const x=new f(d);return l.name&&(x.name=l.name),qn(x,l),i.associations.set(x,{materials:n}),l.extensions&&mi(c,x,l),x})}createUniqueName(n){const i=lf.sanitizeNodeName(n||"");return i in this.nodeNamesUsed?i+"_"+ ++this.nodeNamesUsed[i]:(this.nodeNamesUsed[i]=0,i)}loadGeometries(n){const i=this,a=this.extensions,c=this.primitiveCache;function l(d){return a[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(d,i).then(function(g){return cc(g,d,i)})}const f=[];for(let d=0,g=n.length;d<g;d++){const E=n[d],A=Jg(E),x=c[A];if(x)f.push(x.promise);else{let y;E.extensions&&E.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?y=l(E):y=cc(new xo,E,i),c[A]={primitive:E,promise:y},f.push(y)}}return Promise.all(f)}loadMesh(n){const i=this,a=this.json,c=this.extensions,l=a.meshes[n],f=l.primitives,d=[];for(let g=0,E=f.length;g<E;g++){const A=f[g].material===void 0?$g(this.cache):this.getDependency("material",f[g].material);d.push(A)}return d.push(i.loadGeometries(f)),Promise.all(d).then(function(g){const E=g.slice(0,g.length-1),A=g[g.length-1],x=[];for(let L=0,N=A.length;L<N;L++){const I=A[L],S=f[L];let m;const k=E[L];if(S.mode===Tn.TRIANGLES||S.mode===Tn.TRIANGLE_STRIP||S.mode===Tn.TRIANGLE_FAN||S.mode===void 0)m=l.isSkinnedMesh===!0?new uf(I,k):new Rn(I,k),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),S.mode===Tn.TRIANGLE_STRIP?m.geometry=rc(m.geometry,Dc):S.mode===Tn.TRIANGLE_FAN&&(m.geometry=rc(m.geometry,eo));else if(S.mode===Tn.LINES)m=new ff(I,k);else if(S.mode===Tn.LINE_STRIP)m=new df(I,k);else if(S.mode===Tn.LINE_LOOP)m=new pf(I,k);else if(S.mode===Tn.POINTS)m=new hf(I,k);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(m.geometry.morphAttributes).length>0&&Qg(m,l),m.name=i.createUniqueName(l.name||"mesh_"+n),qn(m,l),S.extensions&&mi(c,m,S),i.assignFinalMaterial(m),x.push(m)}for(let L=0,N=x.length;L<N;L++)i.associations.set(x[L],{meshes:n,primitives:L});if(x.length===1)return l.extensions&&mi(c,x[0],l),x[0];const y=new wa;l.extensions&&mi(c,y,l),i.associations.set(y,{meshes:n});for(let L=0,N=x.length;L<N;L++)y.add(x[L]);return y})}loadCamera(n){let i;const a=this.json.cameras[n],c=a[a.type];if(!c){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?i=new Wi(bi.radToDeg(c.yfov),c.aspectRatio||1,c.znear||1,c.zfar||2e6):a.type==="orthographic"&&(i=new Pc(-c.xmag,c.xmag,c.ymag,-c.ymag,c.znear,c.zfar)),a.name&&(i.name=this.createUniqueName(a.name)),qn(i,a),Promise.resolve(i)}loadSkin(n){const i=this.json.skins[n],a=[];for(let c=0,l=i.joints.length;c<l;c++)a.push(this._loadNodeShallow(i.joints[c]));return i.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",i.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(c){const l=c.pop(),f=c,d=[],g=[];for(let E=0,A=f.length;E<A;E++){const x=f[E];if(x){d.push(x);const y=new Nn;l!==null&&y.fromArray(l.array,E*16),g.push(y)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[E])}return new mf(d,g)})}loadAnimation(n){const i=this.json,a=this,c=i.animations[n],l=c.name?c.name:"animation_"+n,f=[],d=[],g=[],E=[],A=[];for(let x=0,y=c.channels.length;x<y;x++){const L=c.channels[x],N=c.samplers[L.sampler],I=L.target,S=I.node,m=c.parameters!==void 0?c.parameters[N.input]:N.input,k=c.parameters!==void 0?c.parameters[N.output]:N.output;I.node!==void 0&&(f.push(this.getDependency("node",S)),d.push(this.getDependency("accessor",m)),g.push(this.getDependency("accessor",k)),E.push(N),A.push(I))}return Promise.all([Promise.all(f),Promise.all(d),Promise.all(g),Promise.all(E),Promise.all(A)]).then(function(x){const y=x[0],L=x[1],N=x[2],I=x[3],S=x[4],m=[];for(let k=0,F=y.length;k<F;k++){const P=y[k],ne=L[k],W=N[k],o=I[k],ie=S[k];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const b=a._createAnimationTracks(P,ne,W,o,ie);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new gf(l,void 0,m)})}createNodeMesh(n){const i=this.json,a=this,c=i.nodes[n];return c.mesh===void 0?null:a.getDependency("mesh",c.mesh).then(function(l){const f=a._getNodeRef(a.meshCache,c.mesh,l);return c.weights!==void 0&&f.traverse(function(d){if(d.isMesh)for(let g=0,E=c.weights.length;g<E;g++)d.morphTargetInfluences[g]=c.weights[g]}),f})}loadNode(n){const i=this.json,a=this,c=i.nodes[n],l=a._loadNodeShallow(n),f=[],d=c.children||[];for(let E=0,A=d.length;E<A;E++)f.push(a.getDependency("node",d[E]));const g=c.skin===void 0?Promise.resolve(null):a.getDependency("skin",c.skin);return Promise.all([l,Promise.all(f),g]).then(function(E){const A=E[0],x=E[1],y=E[2];y!==null&&A.traverse(function(L){L.isSkinnedMesh&&L.bind(y,t_)});for(let L=0,N=x.length;L<N;L++)A.add(x[L]);return A})}_loadNodeShallow(n){const i=this.json,a=this.extensions,c=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const l=i.nodes[n],f=l.name?c.createUniqueName(l.name):"",d=[],g=c._invokeOne(function(E){return E.createNodeMesh&&E.createNodeMesh(n)});return g&&d.push(g),l.camera!==void 0&&d.push(c.getDependency("camera",l.camera).then(function(E){return c._getNodeRef(c.cameraCache,l.camera,E)})),c._invokeAll(function(E){return E.createNodeAttachment&&E.createNodeAttachment(n)}).forEach(function(E){d.push(E)}),this.nodeCache[n]=Promise.all(d).then(function(E){let A;if(l.isBone===!0?A=new _f:E.length>1?A=new wa:E.length===1?A=E[0]:A=new Nc,A!==E[0])for(let x=0,y=E.length;x<y;x++)A.add(E[x]);if(l.name&&(A.userData.name=l.name,A.name=f),qn(A,l),l.extensions&&mi(a,A,l),l.matrix!==void 0){const x=new Nn;x.fromArray(l.matrix),A.applyMatrix4(x)}else l.translation!==void 0&&A.position.fromArray(l.translation),l.rotation!==void 0&&A.quaternion.fromArray(l.rotation),l.scale!==void 0&&A.scale.fromArray(l.scale);return c.associations.has(A)||c.associations.set(A,{}),c.associations.get(A).nodes=n,A}),this.nodeCache[n]}loadScene(n){const i=this.extensions,a=this.json.scenes[n],c=this,l=new wa;a.name&&(l.name=c.createUniqueName(a.name)),qn(l,a),a.extensions&&mi(i,l,a);const f=a.nodes||[],d=[];for(let g=0,E=f.length;g<E;g++)d.push(c.getDependency("node",f[g]));return Promise.all(d).then(function(g){for(let A=0,x=g.length;A<x;A++)l.add(g[A]);const E=A=>{const x=new Map;for(const[y,L]of c.associations)(y instanceof Ca||y instanceof Yr)&&x.set(y,L);return A.traverse(y=>{const L=c.associations.get(y);L!=null&&x.set(y,L)}),x};return c.associations=E(l),l})}_createAnimationTracks(n,i,a,c,l){const f=[],d=n.name?n.name:n.uuid,g=[];ii[l.path]===ii.weights?n.traverse(function(y){y.morphTargetInfluences&&g.push(y.name?y.name:y.uuid)}):g.push(d);let E;switch(ii[l.path]){case ii.weights:E=ws;break;case ii.rotation:E=Ls;break;case ii.translation:case ii.scale:E=Cs;break;default:switch(a.itemSize){case 1:E=ws;break;case 2:case 3:default:E=Cs;break}break}const A=c.interpolation!==void 0?Yg[c.interpolation]:Fc,x=this._getArrayFromAccessor(a);for(let y=0,L=g.length;y<L;y++){const N=new E(g[y]+"."+ii[l.path],i.array,x,A);c.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(N),f.push(N)}return f}_getArrayFromAccessor(n){let i=n.array;if(n.normalized){const a=io(i.constructor),c=new Float32Array(i.length);for(let l=0,f=i.length;l<f;l++)c[l]=i[l]*a;i=c}return i}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(a){const c=this instanceof Ls?Kg:Xc;return new c(this.times,this.values,this.getValueSize()/3,a)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function i_(e,n,i){const a=n.attributes,c=new Tf;if(a.POSITION!==void 0){const d=i.json.accessors[a.POSITION],g=d.min,E=d.max;if(g!==void 0&&E!==void 0){if(c.set(new nt(g[0],g[1],g[2]),new nt(E[0],E[1],E[2])),d.normalized){const A=io(qi[d.componentType]);c.min.multiplyScalar(A),c.max.multiplyScalar(A)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const l=n.targets;if(l!==void 0){const d=new nt,g=new nt;for(let E=0,A=l.length;E<A;E++){const x=l[E];if(x.POSITION!==void 0){const y=i.json.accessors[x.POSITION],L=y.min,N=y.max;if(L!==void 0&&N!==void 0){if(g.setX(Math.max(Math.abs(L[0]),Math.abs(N[0]))),g.setY(Math.max(Math.abs(L[1]),Math.abs(N[1]))),g.setZ(Math.max(Math.abs(L[2]),Math.abs(N[2]))),y.normalized){const I=io(qi[y.componentType]);g.multiplyScalar(I)}d.max(g)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}c.expandByVector(d)}e.boundingBox=c;const f=new xf;c.getCenter(f.center),f.radius=c.min.distanceTo(c.max)/2,e.boundingSphere=f}function cc(e,n,i){const a=n.attributes,c=[];function l(f,d){return i.getDependency("accessor",f).then(function(g){e.setAttribute(d,g)})}for(const f in a){const d=no[f]||f.toLowerCase();d in e.attributes||c.push(l(a[f],d))}if(n.indices!==void 0&&!e.index){const f=i.getDependency("accessor",n.indices).then(function(d){e.setIndex(d)});c.push(f)}return Vt.workingColorSpace!==mn&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),qn(e,n),i_(e,n,i),Promise.all(c).then(function(){return n.targets!==void 0?Zg(e,n.targets,i):e})}function r_(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var kr={exports:{}};/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */var a_=kr.exports,lc;function o_(){return lc||(lc=1,function(e){(function(n,i){e.exports=n.document?i(n,!0):function(a){if(!a.document)throw new Error("jQuery requires a window with a document");return i(a)}})(typeof window<"u"?window:a_,function(n,i){var a=[],c=Object.getPrototypeOf,l=a.slice,f=a.flat?function(t){return a.flat.call(t)}:function(t){return a.concat.apply([],t)},d=a.push,g=a.indexOf,E={},A=E.toString,x=E.hasOwnProperty,y=x.toString,L=y.call(Object),N={},I=function(r){return typeof r=="function"&&typeof r.nodeType!="number"&&typeof r.item!="function"},S=function(r){return r!=null&&r===r.window},m=n.document,k={type:!0,src:!0,nonce:!0,noModule:!0};function F(t,r,s){s=s||m;var u,p,h=s.createElement("script");if(h.text=t,r)for(u in k)p=r[u]||r.getAttribute&&r.getAttribute(u),p&&h.setAttribute(u,p);s.head.appendChild(h).parentNode.removeChild(h)}function P(t){return t==null?t+"":typeof t=="object"||typeof t=="function"?E[A.call(t)]||"object":typeof t}var ne="3.7.1",W=/HTML$/i,o=function(t,r){return new o.fn.init(t,r)};o.fn=o.prototype={jquery:ne,constructor:o,length:0,toArray:function(){return l.call(this)},get:function(t){return t==null?l.call(this):t<0?this[t+this.length]:this[t]},pushStack:function(t){var r=o.merge(this.constructor(),t);return r.prevObject=this,r},each:function(t){return o.each(this,t)},map:function(t){return this.pushStack(o.map(this,function(r,s){return t.call(r,s,r)}))},slice:function(){return this.pushStack(l.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(o.grep(this,function(t,r){return(r+1)%2}))},odd:function(){return this.pushStack(o.grep(this,function(t,r){return r%2}))},eq:function(t){var r=this.length,s=+t+(t<0?r:0);return this.pushStack(s>=0&&s<r?[this[s]]:[])},end:function(){return this.prevObject||this.constructor()},push:d,sort:a.sort,splice:a.splice},o.extend=o.fn.extend=function(){var t,r,s,u,p,h,_=arguments[0]||{},D=1,w=arguments.length,H=!1;for(typeof _=="boolean"&&(H=_,_=arguments[D]||{},D++),typeof _!="object"&&!I(_)&&(_={}),D===w&&(_=this,D--);D<w;D++)if((t=arguments[D])!=null)for(r in t)u=t[r],!(r==="__proto__"||_===u)&&(H&&u&&(o.isPlainObject(u)||(p=Array.isArray(u)))?(s=_[r],p&&!Array.isArray(s)?h=[]:!p&&!o.isPlainObject(s)?h={}:h=s,p=!1,_[r]=o.extend(H,h,u)):u!==void 0&&(_[r]=u));return _},o.extend({expando:"jQuery"+(ne+Math.random()).replace(/\D/g,""),isReady:!0,error:function(t){throw new Error(t)},noop:function(){},isPlainObject:function(t){var r,s;return!t||A.call(t)!=="[object Object]"?!1:(r=c(t),r?(s=x.call(r,"constructor")&&r.constructor,typeof s=="function"&&y.call(s)===L):!0)},isEmptyObject:function(t){var r;for(r in t)return!1;return!0},globalEval:function(t,r,s){F(t,{nonce:r&&r.nonce},s)},each:function(t,r){var s,u=0;if(ie(t))for(s=t.length;u<s&&r.call(t[u],u,t[u])!==!1;u++);else for(u in t)if(r.call(t[u],u,t[u])===!1)break;return t},text:function(t){var r,s="",u=0,p=t.nodeType;if(!p)for(;r=t[u++];)s+=o.text(r);return p===1||p===11?t.textContent:p===9?t.documentElement.textContent:p===3||p===4?t.nodeValue:s},makeArray:function(t,r){var s=r||[];return t!=null&&(ie(Object(t))?o.merge(s,typeof t=="string"?[t]:t):d.call(s,t)),s},inArray:function(t,r,s){return r==null?-1:g.call(r,t,s)},isXMLDoc:function(t){var r=t&&t.namespaceURI,s=t&&(t.ownerDocument||t).documentElement;return!W.test(r||s&&s.nodeName||"HTML")},merge:function(t,r){for(var s=+r.length,u=0,p=t.length;u<s;u++)t[p++]=r[u];return t.length=p,t},grep:function(t,r,s){for(var u,p=[],h=0,_=t.length,D=!s;h<_;h++)u=!r(t[h],h),u!==D&&p.push(t[h]);return p},map:function(t,r,s){var u,p,h=0,_=[];if(ie(t))for(u=t.length;h<u;h++)p=r(t[h],h,s),p!=null&&_.push(p);else for(h in t)p=r(t[h],h,s),p!=null&&_.push(p);return f(_)},guid:1,support:N}),typeof Symbol=="function"&&(o.fn[Symbol.iterator]=a[Symbol.iterator]),o.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(t,r){E["[object "+r+"]"]=r.toLowerCase()});function ie(t){var r=!!t&&"length"in t&&t.length,s=P(t);return I(t)||S(t)?!1:s==="array"||r===0||typeof r=="number"&&r>0&&r-1 in t}function b(t,r){return t.nodeName&&t.nodeName.toLowerCase()===r.toLowerCase()}var M=a.pop,z=a.sort,de=a.splice,Q="[\\x20\\t\\r\\n\\f]",fe=new RegExp("^"+Q+"+|((?:^|[^\\\\])(?:\\\\.)*)"+Q+"+$","g");o.contains=function(t,r){var s=r&&r.parentNode;return t===s||!!(s&&s.nodeType===1&&(t.contains?t.contains(s):t.compareDocumentPosition&&t.compareDocumentPosition(s)&16))};var _e=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;function ue(t,r){return r?t==="\0"?"�":t.slice(0,-1)+"\\"+t.charCodeAt(t.length-1).toString(16)+" ":"\\"+t}o.escapeSelector=function(t){return(t+"").replace(_e,ue)};var ge=m,oe=d;(function(){var t,r,s,u,p,h=oe,_,D,w,H,J,ae=o.expando,K=0,pe=0,Je=Cr(),Tt=Cr(),rt=Cr(),en=Cr(),qt=function(R,O){return R===O&&(p=!0),0},Cn="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",wn="(?:\\\\[\\da-fA-F]{1,6}"+Q+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",vt="\\["+Q+"*("+wn+")(?:"+Q+"*([*^$|!~]?=)"+Q+`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(`+wn+"))|)"+Q+"*\\]",fi=":("+wn+`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|`+vt+")*)|.*)\\)|)",Mt=new RegExp(Q+"+","g"),kt=new RegExp("^"+Q+"*,"+Q+"*"),cr=new RegExp("^"+Q+"*([>+~]|"+Q+")"+Q+"*"),ma=new RegExp(Q+"|>"),Ln=new RegExp(fi),lr=new RegExp("^"+wn+"$"),Pn={ID:new RegExp("^#("+wn+")"),CLASS:new RegExp("^\\.("+wn+")"),TAG:new RegExp("^("+wn+"|[*])"),ATTR:new RegExp("^"+vt),PSEUDO:new RegExp("^"+fi),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+Q+"*(even|odd|(([+-]|)(\\d*)n|)"+Q+"*(?:([+-]|)"+Q+"*(\\d+)|))"+Q+"*\\)|)","i"),bool:new RegExp("^(?:"+Cn+")$","i"),needsContext:new RegExp("^"+Q+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+Q+"*((?:-\\d)?\\d*)"+Q+"*\\)|)(?=[^-]|$)","i")},ei=/^(?:input|select|textarea|button)$/i,ti=/^h\d$/i,vn=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,ga=/[+~]/,zn=new RegExp("\\\\[\\da-fA-F]{1,6}"+Q+"?|\\\\([^\\r\\n\\f])","g"),Wn=function(R,O){var X="0x"+R.slice(1)-65536;return O||(X<0?String.fromCharCode(X+65536):String.fromCharCode(X>>10|55296,X&1023|56320))},bl=function(){ni()},Rl=Lr(function(R){return R.disabled===!0&&b(R,"fieldset")},{dir:"parentNode",next:"legend"});function yl(){try{return _.activeElement}catch{}}try{h.apply(a=l.call(ge.childNodes),ge.childNodes),a[ge.childNodes.length].nodeType}catch{h={apply:function(O,X){oe.apply(O,l.call(X))},call:function(O){oe.apply(O,l.call(arguments,1))}}}function Lt(R,O,X,Z){var re,ve,ye,Oe,Ce,pt,Ze,tt=O&&O.ownerDocument,ht=O?O.nodeType:9;if(X=X||[],typeof R!="string"||!R||ht!==1&&ht!==9&&ht!==11)return X;if(!Z&&(ni(O),O=O||_,w)){if(ht!==11&&(Ce=vn.exec(R)))if(re=Ce[1]){if(ht===9)if(ye=O.getElementById(re)){if(ye.id===re)return h.call(X,ye),X}else return X;else if(tt&&(ye=tt.getElementById(re))&&Lt.contains(O,ye)&&ye.id===re)return h.call(X,ye),X}else{if(Ce[2])return h.apply(X,O.getElementsByTagName(R)),X;if((re=Ce[3])&&O.getElementsByClassName)return h.apply(X,O.getElementsByClassName(re)),X}if(!en[R+" "]&&(!H||!H.test(R))){if(Ze=R,tt=O,ht===1&&(ma.test(R)||cr.test(R))){for(tt=ga.test(R)&&_a(O.parentNode)||O,(tt!=O||!N.scope)&&((Oe=O.getAttribute("id"))?Oe=o.escapeSelector(Oe):O.setAttribute("id",Oe=ae)),pt=ur(R),ve=pt.length;ve--;)pt[ve]=(Oe?"#"+Oe:":scope")+" "+wr(pt[ve]);Ze=pt.join(",")}try{return h.apply(X,tt.querySelectorAll(Ze)),X}catch{en(R,!0)}finally{Oe===ae&&O.removeAttribute("id")}}}return jo(R.replace(fe,"$1"),O,X,Z)}function Cr(){var R=[];function O(X,Z){return R.push(X+" ")>r.cacheLength&&delete O[R.shift()],O[X+" "]=Z}return O}function An(R){return R[ae]=!0,R}function Oi(R){var O=_.createElement("fieldset");try{return!!R(O)}catch{return!1}finally{O.parentNode&&O.parentNode.removeChild(O),O=null}}function Cl(R){return function(O){return b(O,"input")&&O.type===R}}function wl(R){return function(O){return(b(O,"input")||b(O,"button"))&&O.type===R}}function Xo(R){return function(O){return"form"in O?O.parentNode&&O.disabled===!1?"label"in O?"label"in O.parentNode?O.parentNode.disabled===R:O.disabled===R:O.isDisabled===R||O.isDisabled!==!R&&Rl(O)===R:O.disabled===R:"label"in O?O.disabled===R:!1}}function di(R){return An(function(O){return O=+O,An(function(X,Z){for(var re,ve=R([],X.length,O),ye=ve.length;ye--;)X[re=ve[ye]]&&(X[re]=!(Z[re]=X[re]))})})}function _a(R){return R&&typeof R.getElementsByTagName<"u"&&R}function ni(R){var O,X=R?R.ownerDocument||R:ge;return X==_||X.nodeType!==9||!X.documentElement||(_=X,D=_.documentElement,w=!o.isXMLDoc(_),J=D.matches||D.webkitMatchesSelector||D.msMatchesSelector,D.msMatchesSelector&&ge!=_&&(O=_.defaultView)&&O.top!==O&&O.addEventListener("unload",bl),N.getById=Oi(function(Z){return D.appendChild(Z).id=o.expando,!_.getElementsByName||!_.getElementsByName(o.expando).length}),N.disconnectedMatch=Oi(function(Z){return J.call(Z,"*")}),N.scope=Oi(function(){return _.querySelectorAll(":scope")}),N.cssHas=Oi(function(){try{return _.querySelector(":has(*,:jqfake)"),!1}catch{return!0}}),N.getById?(r.filter.ID=function(Z){var re=Z.replace(zn,Wn);return function(ve){return ve.getAttribute("id")===re}},r.find.ID=function(Z,re){if(typeof re.getElementById<"u"&&w){var ve=re.getElementById(Z);return ve?[ve]:[]}}):(r.filter.ID=function(Z){var re=Z.replace(zn,Wn);return function(ve){var ye=typeof ve.getAttributeNode<"u"&&ve.getAttributeNode("id");return ye&&ye.value===re}},r.find.ID=function(Z,re){if(typeof re.getElementById<"u"&&w){var ve,ye,Oe,Ce=re.getElementById(Z);if(Ce){if(ve=Ce.getAttributeNode("id"),ve&&ve.value===Z)return[Ce];for(Oe=re.getElementsByName(Z),ye=0;Ce=Oe[ye++];)if(ve=Ce.getAttributeNode("id"),ve&&ve.value===Z)return[Ce]}return[]}}),r.find.TAG=function(Z,re){return typeof re.getElementsByTagName<"u"?re.getElementsByTagName(Z):re.querySelectorAll(Z)},r.find.CLASS=function(Z,re){if(typeof re.getElementsByClassName<"u"&&w)return re.getElementsByClassName(Z)},H=[],Oi(function(Z){var re;D.appendChild(Z).innerHTML="<a id='"+ae+"' href='' disabled='disabled'></a><select id='"+ae+"-\r\\' disabled='disabled'><option selected=''></option></select>",Z.querySelectorAll("[selected]").length||H.push("\\["+Q+"*(?:value|"+Cn+")"),Z.querySelectorAll("[id~="+ae+"-]").length||H.push("~="),Z.querySelectorAll("a#"+ae+"+*").length||H.push(".#.+[+~]"),Z.querySelectorAll(":checked").length||H.push(":checked"),re=_.createElement("input"),re.setAttribute("type","hidden"),Z.appendChild(re).setAttribute("name","D"),D.appendChild(Z).disabled=!0,Z.querySelectorAll(":disabled").length!==2&&H.push(":enabled",":disabled"),re=_.createElement("input"),re.setAttribute("name",""),Z.appendChild(re),Z.querySelectorAll("[name='']").length||H.push("\\["+Q+"*name"+Q+"*="+Q+`*(?:''|"")`)}),N.cssHas||H.push(":has"),H=H.length&&new RegExp(H.join("|")),qt=function(Z,re){if(Z===re)return p=!0,0;var ve=!Z.compareDocumentPosition-!re.compareDocumentPosition;return ve||(ve=(Z.ownerDocument||Z)==(re.ownerDocument||re)?Z.compareDocumentPosition(re):1,ve&1||!N.sortDetached&&re.compareDocumentPosition(Z)===ve?Z===_||Z.ownerDocument==ge&&Lt.contains(ge,Z)?-1:re===_||re.ownerDocument==ge&&Lt.contains(ge,re)?1:u?g.call(u,Z)-g.call(u,re):0:ve&4?-1:1)}),_}Lt.matches=function(R,O){return Lt(R,null,null,O)},Lt.matchesSelector=function(R,O){if(ni(R),w&&!en[O+" "]&&(!H||!H.test(O)))try{var X=J.call(R,O);if(X||N.disconnectedMatch||R.document&&R.document.nodeType!==11)return X}catch{en(O,!0)}return Lt(O,_,null,[R]).length>0},Lt.contains=function(R,O){return(R.ownerDocument||R)!=_&&ni(R),o.contains(R,O)},Lt.attr=function(R,O){(R.ownerDocument||R)!=_&&ni(R);var X=r.attrHandle[O.toLowerCase()],Z=X&&x.call(r.attrHandle,O.toLowerCase())?X(R,O,!w):void 0;return Z!==void 0?Z:R.getAttribute(O)},Lt.error=function(R){throw new Error("Syntax error, unrecognized expression: "+R)},o.uniqueSort=function(R){var O,X=[],Z=0,re=0;if(p=!N.sortStable,u=!N.sortStable&&l.call(R,0),z.call(R,qt),p){for(;O=R[re++];)O===R[re]&&(Z=X.push(re));for(;Z--;)de.call(R,X[Z],1)}return u=null,R},o.fn.uniqueSort=function(){return this.pushStack(o.uniqueSort(l.apply(this)))},r=o.expr={cacheLength:50,createPseudo:An,match:Pn,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(R){return R[1]=R[1].replace(zn,Wn),R[3]=(R[3]||R[4]||R[5]||"").replace(zn,Wn),R[2]==="~="&&(R[3]=" "+R[3]+" "),R.slice(0,4)},CHILD:function(R){return R[1]=R[1].toLowerCase(),R[1].slice(0,3)==="nth"?(R[3]||Lt.error(R[0]),R[4]=+(R[4]?R[5]+(R[6]||1):2*(R[3]==="even"||R[3]==="odd")),R[5]=+(R[7]+R[8]||R[3]==="odd")):R[3]&&Lt.error(R[0]),R},PSEUDO:function(R){var O,X=!R[6]&&R[2];return Pn.CHILD.test(R[0])?null:(R[3]?R[2]=R[4]||R[5]||"":X&&Ln.test(X)&&(O=ur(X,!0))&&(O=X.indexOf(")",X.length-O)-X.length)&&(R[0]=R[0].slice(0,O),R[2]=X.slice(0,O)),R.slice(0,3))}},filter:{TAG:function(R){var O=R.replace(zn,Wn).toLowerCase();return R==="*"?function(){return!0}:function(X){return b(X,O)}},CLASS:function(R){var O=Je[R+" "];return O||(O=new RegExp("(^|"+Q+")"+R+"("+Q+"|$)"))&&Je(R,function(X){return O.test(typeof X.className=="string"&&X.className||typeof X.getAttribute<"u"&&X.getAttribute("class")||"")})},ATTR:function(R,O,X){return function(Z){var re=Lt.attr(Z,R);return re==null?O==="!=":O?(re+="",O==="="?re===X:O==="!="?re!==X:O==="^="?X&&re.indexOf(X)===0:O==="*="?X&&re.indexOf(X)>-1:O==="$="?X&&re.slice(-X.length)===X:O==="~="?(" "+re.replace(Mt," ")+" ").indexOf(X)>-1:O==="|="?re===X||re.slice(0,X.length+1)===X+"-":!1):!0}},CHILD:function(R,O,X,Z,re){var ve=R.slice(0,3)!=="nth",ye=R.slice(-4)!=="last",Oe=O==="of-type";return Z===1&&re===0?function(Ce){return!!Ce.parentNode}:function(Ce,pt,Ze){var tt,ht,Xe,Ot,un,nn=ve!==ye?"nextSibling":"previousSibling",En=Ce.parentNode,Dn=Oe&&Ce.nodeName.toLowerCase(),Fi=!Ze&&!Oe,on=!1;if(En){if(ve){for(;nn;){for(Xe=Ce;Xe=Xe[nn];)if(Oe?b(Xe,Dn):Xe.nodeType===1)return!1;un=nn=R==="only"&&!un&&"nextSibling"}return!0}if(un=[ye?En.firstChild:En.lastChild],ye&&Fi){for(ht=En[ae]||(En[ae]={}),tt=ht[R]||[],Ot=tt[0]===K&&tt[1],on=Ot&&tt[2],Xe=Ot&&En.childNodes[Ot];Xe=++Ot&&Xe&&Xe[nn]||(on=Ot=0)||un.pop();)if(Xe.nodeType===1&&++on&&Xe===Ce){ht[R]=[K,Ot,on];break}}else if(Fi&&(ht=Ce[ae]||(Ce[ae]={}),tt=ht[R]||[],Ot=tt[0]===K&&tt[1],on=Ot),on===!1)for(;(Xe=++Ot&&Xe&&Xe[nn]||(on=Ot=0)||un.pop())&&!((Oe?b(Xe,Dn):Xe.nodeType===1)&&++on&&(Fi&&(ht=Xe[ae]||(Xe[ae]={}),ht[R]=[K,on]),Xe===Ce)););return on-=re,on===Z||on%Z===0&&on/Z>=0}}},PSEUDO:function(R,O){var X,Z=r.pseudos[R]||r.setFilters[R.toLowerCase()]||Lt.error("unsupported pseudo: "+R);return Z[ae]?Z(O):Z.length>1?(X=[R,R,"",O],r.setFilters.hasOwnProperty(R.toLowerCase())?An(function(re,ve){for(var ye,Oe=Z(re,O),Ce=Oe.length;Ce--;)ye=g.call(re,Oe[Ce]),re[ye]=!(ve[ye]=Oe[Ce])}):function(re){return Z(re,0,X)}):Z}},pseudos:{not:An(function(R){var O=[],X=[],Z=Ta(R.replace(fe,"$1"));return Z[ae]?An(function(re,ve,ye,Oe){for(var Ce,pt=Z(re,null,Oe,[]),Ze=re.length;Ze--;)(Ce=pt[Ze])&&(re[Ze]=!(ve[Ze]=Ce))}):function(re,ve,ye){return O[0]=re,Z(O,null,ye,X),O[0]=null,!X.pop()}}),has:An(function(R){return function(O){return Lt(R,O).length>0}}),contains:An(function(R){return R=R.replace(zn,Wn),function(O){return(O.textContent||o.text(O)).indexOf(R)>-1}}),lang:An(function(R){return lr.test(R||"")||Lt.error("unsupported lang: "+R),R=R.replace(zn,Wn).toLowerCase(),function(O){var X;do if(X=w?O.lang:O.getAttribute("xml:lang")||O.getAttribute("lang"))return X=X.toLowerCase(),X===R||X.indexOf(R+"-")===0;while((O=O.parentNode)&&O.nodeType===1);return!1}}),target:function(R){var O=n.location&&n.location.hash;return O&&O.slice(1)===R.id},root:function(R){return R===D},focus:function(R){return R===yl()&&_.hasFocus()&&!!(R.type||R.href||~R.tabIndex)},enabled:Xo(!1),disabled:Xo(!0),checked:function(R){return b(R,"input")&&!!R.checked||b(R,"option")&&!!R.selected},selected:function(R){return R.parentNode&&R.parentNode.selectedIndex,R.selected===!0},empty:function(R){for(R=R.firstChild;R;R=R.nextSibling)if(R.nodeType<6)return!1;return!0},parent:function(R){return!r.pseudos.empty(R)},header:function(R){return ti.test(R.nodeName)},input:function(R){return ei.test(R.nodeName)},button:function(R){return b(R,"input")&&R.type==="button"||b(R,"button")},text:function(R){var O;return b(R,"input")&&R.type==="text"&&((O=R.getAttribute("type"))==null||O.toLowerCase()==="text")},first:di(function(){return[0]}),last:di(function(R,O){return[O-1]}),eq:di(function(R,O,X){return[X<0?X+O:X]}),even:di(function(R,O){for(var X=0;X<O;X+=2)R.push(X);return R}),odd:di(function(R,O){for(var X=1;X<O;X+=2)R.push(X);return R}),lt:di(function(R,O,X){var Z;for(X<0?Z=X+O:X>O?Z=O:Z=X;--Z>=0;)R.push(Z);return R}),gt:di(function(R,O,X){for(var Z=X<0?X+O:X;++Z<O;)R.push(Z);return R})}},r.pseudos.nth=r.pseudos.eq;for(t in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})r.pseudos[t]=Cl(t);for(t in{submit:!0,reset:!0})r.pseudos[t]=wl(t);function qo(){}qo.prototype=r.filters=r.pseudos,r.setFilters=new qo;function ur(R,O){var X,Z,re,ve,ye,Oe,Ce,pt=Tt[R+" "];if(pt)return O?0:pt.slice(0);for(ye=R,Oe=[],Ce=r.preFilter;ye;){(!X||(Z=kt.exec(ye)))&&(Z&&(ye=ye.slice(Z[0].length)||ye),Oe.push(re=[])),X=!1,(Z=cr.exec(ye))&&(X=Z.shift(),re.push({value:X,type:Z[0].replace(fe," ")}),ye=ye.slice(X.length));for(ve in r.filter)(Z=Pn[ve].exec(ye))&&(!Ce[ve]||(Z=Ce[ve](Z)))&&(X=Z.shift(),re.push({value:X,type:ve,matches:Z}),ye=ye.slice(X.length));if(!X)break}return O?ye.length:ye?Lt.error(R):Tt(R,Oe).slice(0)}function wr(R){for(var O=0,X=R.length,Z="";O<X;O++)Z+=R[O].value;return Z}function Lr(R,O,X){var Z=O.dir,re=O.next,ve=re||Z,ye=X&&ve==="parentNode",Oe=pe++;return O.first?function(Ce,pt,Ze){for(;Ce=Ce[Z];)if(Ce.nodeType===1||ye)return R(Ce,pt,Ze);return!1}:function(Ce,pt,Ze){var tt,ht,Xe=[K,Oe];if(Ze){for(;Ce=Ce[Z];)if((Ce.nodeType===1||ye)&&R(Ce,pt,Ze))return!0}else for(;Ce=Ce[Z];)if(Ce.nodeType===1||ye)if(ht=Ce[ae]||(Ce[ae]={}),re&&b(Ce,re))Ce=Ce[Z]||Ce;else{if((tt=ht[ve])&&tt[0]===K&&tt[1]===Oe)return Xe[2]=tt[2];if(ht[ve]=Xe,Xe[2]=R(Ce,pt,Ze))return!0}return!1}}function va(R){return R.length>1?function(O,X,Z){for(var re=R.length;re--;)if(!R[re](O,X,Z))return!1;return!0}:R[0]}function Ll(R,O,X){for(var Z=0,re=O.length;Z<re;Z++)Lt(R,O[Z],X);return X}function Pr(R,O,X,Z,re){for(var ve,ye=[],Oe=0,Ce=R.length,pt=O!=null;Oe<Ce;Oe++)(ve=R[Oe])&&(!X||X(ve,Z,re))&&(ye.push(ve),pt&&O.push(Oe));return ye}function Ea(R,O,X,Z,re,ve){return Z&&!Z[ae]&&(Z=Ea(Z)),re&&!re[ae]&&(re=Ea(re,ve)),An(function(ye,Oe,Ce,pt){var Ze,tt,ht,Xe,Ot=[],un=[],nn=Oe.length,En=ye||Ll(O||"*",Ce.nodeType?[Ce]:Ce,[]),Dn=R&&(ye||!O)?Pr(En,Ot,R,Ce,pt):En;if(X?(Xe=re||(ye?R:nn||Z)?[]:Oe,X(Dn,Xe,Ce,pt)):Xe=Dn,Z)for(Ze=Pr(Xe,un),Z(Ze,[],Ce,pt),tt=Ze.length;tt--;)(ht=Ze[tt])&&(Xe[un[tt]]=!(Dn[un[tt]]=ht));if(ye){if(re||R){if(re){for(Ze=[],tt=Xe.length;tt--;)(ht=Xe[tt])&&Ze.push(Dn[tt]=ht);re(null,Xe=[],Ze,pt)}for(tt=Xe.length;tt--;)(ht=Xe[tt])&&(Ze=re?g.call(ye,ht):Ot[tt])>-1&&(ye[Ze]=!(Oe[Ze]=ht))}}else Xe=Pr(Xe===Oe?Xe.splice(nn,Xe.length):Xe),re?re(null,Oe,Xe,pt):h.apply(Oe,Xe)})}function Sa(R){for(var O,X,Z,re=R.length,ve=r.relative[R[0].type],ye=ve||r.relative[" "],Oe=ve?1:0,Ce=Lr(function(tt){return tt===O},ye,!0),pt=Lr(function(tt){return g.call(O,tt)>-1},ye,!0),Ze=[function(tt,ht,Xe){var Ot=!ve&&(Xe||ht!=s)||((O=ht).nodeType?Ce(tt,ht,Xe):pt(tt,ht,Xe));return O=null,Ot}];Oe<re;Oe++)if(X=r.relative[R[Oe].type])Ze=[Lr(va(Ze),X)];else{if(X=r.filter[R[Oe].type].apply(null,R[Oe].matches),X[ae]){for(Z=++Oe;Z<re&&!r.relative[R[Z].type];Z++);return Ea(Oe>1&&va(Ze),Oe>1&&wr(R.slice(0,Oe-1).concat({value:R[Oe-2].type===" "?"*":""})).replace(fe,"$1"),X,Oe<Z&&Sa(R.slice(Oe,Z)),Z<re&&Sa(R=R.slice(Z)),Z<re&&wr(R))}Ze.push(X)}return va(Ze)}function Pl(R,O){var X=O.length>0,Z=R.length>0,re=function(ve,ye,Oe,Ce,pt){var Ze,tt,ht,Xe=0,Ot="0",un=ve&&[],nn=[],En=s,Dn=ve||Z&&r.find.TAG("*",pt),Fi=K+=En==null?1:Math.random()||.1,on=Dn.length;for(pt&&(s=ye==_||ye||pt);Ot!==on&&(Ze=Dn[Ot])!=null;Ot++){if(Z&&Ze){for(tt=0,!ye&&Ze.ownerDocument!=_&&(ni(Ze),Oe=!w);ht=R[tt++];)if(ht(Ze,ye||_,Oe)){h.call(Ce,Ze);break}pt&&(K=Fi)}X&&((Ze=!ht&&Ze)&&Xe--,ve&&un.push(Ze))}if(Xe+=Ot,X&&Ot!==Xe){for(tt=0;ht=O[tt++];)ht(un,nn,ye,Oe);if(ve){if(Xe>0)for(;Ot--;)un[Ot]||nn[Ot]||(nn[Ot]=M.call(Ce));nn=Pr(nn)}h.apply(Ce,nn),pt&&!ve&&nn.length>0&&Xe+O.length>1&&o.uniqueSort(Ce)}return pt&&(K=Fi,s=En),un};return X?An(re):re}function Ta(R,O){var X,Z=[],re=[],ve=rt[R+" "];if(!ve){for(O||(O=ur(R)),X=O.length;X--;)ve=Sa(O[X]),ve[ae]?Z.push(ve):re.push(ve);ve=rt(R,Pl(re,Z)),ve.selector=R}return ve}function jo(R,O,X,Z){var re,ve,ye,Oe,Ce,pt=typeof R=="function"&&R,Ze=!Z&&ur(R=pt.selector||R);if(X=X||[],Ze.length===1){if(ve=Ze[0]=Ze[0].slice(0),ve.length>2&&(ye=ve[0]).type==="ID"&&O.nodeType===9&&w&&r.relative[ve[1].type]){if(O=(r.find.ID(ye.matches[0].replace(zn,Wn),O)||[])[0],O)pt&&(O=O.parentNode);else return X;R=R.slice(ve.shift().value.length)}for(re=Pn.needsContext.test(R)?0:ve.length;re--&&(ye=ve[re],!r.relative[Oe=ye.type]);)if((Ce=r.find[Oe])&&(Z=Ce(ye.matches[0].replace(zn,Wn),ga.test(ve[0].type)&&_a(O.parentNode)||O))){if(ve.splice(re,1),R=Z.length&&wr(ve),!R)return h.apply(X,Z),X;break}}return(pt||Ta(R,Ze))(Z,O,!w,X,!O||ga.test(R)&&_a(O.parentNode)||O),X}N.sortStable=ae.split("").sort(qt).join("")===ae,ni(),N.sortDetached=Oi(function(R){return R.compareDocumentPosition(_.createElement("fieldset"))&1}),o.find=Lt,o.expr[":"]=o.expr.pseudos,o.unique=o.uniqueSort,Lt.compile=Ta,Lt.select=jo,Lt.setDocument=ni,Lt.tokenize=ur,Lt.escape=o.escapeSelector,Lt.getText=o.text,Lt.isXML=o.isXMLDoc,Lt.selectors=o.expr,Lt.support=o.support,Lt.uniqueSort=o.uniqueSort})();var Ue=function(t,r,s){for(var u=[],p=s!==void 0;(t=t[r])&&t.nodeType!==9;)if(t.nodeType===1){if(p&&o(t).is(s))break;u.push(t)}return u},Ke=function(t,r){for(var s=[];t;t=t.nextSibling)t.nodeType===1&&t!==r&&s.push(t);return s},it=o.expr.match.needsContext,xt=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function Nt(t,r,s){return I(r)?o.grep(t,function(u,p){return!!r.call(u,p,u)!==s}):r.nodeType?o.grep(t,function(u){return u===r!==s}):typeof r!="string"?o.grep(t,function(u){return g.call(r,u)>-1!==s}):o.filter(r,t,s)}o.filter=function(t,r,s){var u=r[0];return s&&(t=":not("+t+")"),r.length===1&&u.nodeType===1?o.find.matchesSelector(u,t)?[u]:[]:o.find.matches(t,o.grep(r,function(p){return p.nodeType===1}))},o.fn.extend({find:function(t){var r,s,u=this.length,p=this;if(typeof t!="string")return this.pushStack(o(t).filter(function(){for(r=0;r<u;r++)if(o.contains(p[r],this))return!0}));for(s=this.pushStack([]),r=0;r<u;r++)o.find(t,p[r],s);return u>1?o.uniqueSort(s):s},filter:function(t){return this.pushStack(Nt(this,t||[],!1))},not:function(t){return this.pushStack(Nt(this,t||[],!0))},is:function(t){return!!Nt(this,typeof t=="string"&&it.test(t)?o(t):t||[],!1).length}});var ce,Ee=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,Ne=o.fn.init=function(t,r,s){var u,p;if(!t)return this;if(s=s||ce,typeof t=="string")if(t[0]==="<"&&t[t.length-1]===">"&&t.length>=3?u=[null,t,null]:u=Ee.exec(t),u&&(u[1]||!r))if(u[1]){if(r=r instanceof o?r[0]:r,o.merge(this,o.parseHTML(u[1],r&&r.nodeType?r.ownerDocument||r:m,!0)),xt.test(u[1])&&o.isPlainObject(r))for(u in r)I(this[u])?this[u](r[u]):this.attr(u,r[u]);return this}else return p=m.getElementById(u[2]),p&&(this[0]=p,this.length=1),this;else return!r||r.jquery?(r||s).find(t):this.constructor(r).find(t);else{if(t.nodeType)return this[0]=t,this.length=1,this;if(I(t))return s.ready!==void 0?s.ready(t):t(o)}return o.makeArray(t,this)};Ne.prototype=o.fn,ce=o(m);var Me=/^(?:parents|prev(?:Until|All))/,qe={children:!0,contents:!0,next:!0,prev:!0};o.fn.extend({has:function(t){var r=o(t,this),s=r.length;return this.filter(function(){for(var u=0;u<s;u++)if(o.contains(this,r[u]))return!0})},closest:function(t,r){var s,u=0,p=this.length,h=[],_=typeof t!="string"&&o(t);if(!it.test(t)){for(;u<p;u++)for(s=this[u];s&&s!==r;s=s.parentNode)if(s.nodeType<11&&(_?_.index(s)>-1:s.nodeType===1&&o.find.matchesSelector(s,t))){h.push(s);break}}return this.pushStack(h.length>1?o.uniqueSort(h):h)},index:function(t){return t?typeof t=="string"?g.call(o(t),this[0]):g.call(this,t.jquery?t[0]:t):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(t,r){return this.pushStack(o.uniqueSort(o.merge(this.get(),o(t,r))))},addBack:function(t){return this.add(t==null?this.prevObject:this.prevObject.filter(t))}});function Et(t,r){for(;(t=t[r])&&t.nodeType!==1;);return t}o.each({parent:function(t){var r=t.parentNode;return r&&r.nodeType!==11?r:null},parents:function(t){return Ue(t,"parentNode")},parentsUntil:function(t,r,s){return Ue(t,"parentNode",s)},next:function(t){return Et(t,"nextSibling")},prev:function(t){return Et(t,"previousSibling")},nextAll:function(t){return Ue(t,"nextSibling")},prevAll:function(t){return Ue(t,"previousSibling")},nextUntil:function(t,r,s){return Ue(t,"nextSibling",s)},prevUntil:function(t,r,s){return Ue(t,"previousSibling",s)},siblings:function(t){return Ke((t.parentNode||{}).firstChild,t)},children:function(t){return Ke(t.firstChild)},contents:function(t){return t.contentDocument!=null&&c(t.contentDocument)?t.contentDocument:(b(t,"template")&&(t=t.content||t),o.merge([],t.childNodes))}},function(t,r){o.fn[t]=function(s,u){var p=o.map(this,r,s);return t.slice(-5)!=="Until"&&(u=s),u&&typeof u=="string"&&(p=o.filter(u,p)),this.length>1&&(qe[t]||o.uniqueSort(p),Me.test(t)&&p.reverse()),this.pushStack(p)}});var He=/[^\x20\t\r\n\f]+/g;function Bt(t){var r={};return o.each(t.match(He)||[],function(s,u){r[u]=!0}),r}o.Callbacks=function(t){t=typeof t=="string"?Bt(t):o.extend({},t);var r,s,u,p,h=[],_=[],D=-1,w=function(){for(p=p||t.once,u=r=!0;_.length;D=-1)for(s=_.shift();++D<h.length;)h[D].apply(s[0],s[1])===!1&&t.stopOnFalse&&(D=h.length,s=!1);t.memory||(s=!1),r=!1,p&&(s?h=[]:h="")},H={add:function(){return h&&(s&&!r&&(D=h.length-1,_.push(s)),function J(ae){o.each(ae,function(K,pe){I(pe)?(!t.unique||!H.has(pe))&&h.push(pe):pe&&pe.length&&P(pe)!=="string"&&J(pe)})}(arguments),s&&!r&&w()),this},remove:function(){return o.each(arguments,function(J,ae){for(var K;(K=o.inArray(ae,h,K))>-1;)h.splice(K,1),K<=D&&D--}),this},has:function(J){return J?o.inArray(J,h)>-1:h.length>0},empty:function(){return h&&(h=[]),this},disable:function(){return p=_=[],h=s="",this},disabled:function(){return!h},lock:function(){return p=_=[],!s&&!r&&(h=s=""),this},locked:function(){return!!p},fireWith:function(J,ae){return p||(ae=ae||[],ae=[J,ae.slice?ae.slice():ae],_.push(ae),r||w()),this},fire:function(){return H.fireWith(this,arguments),this},fired:function(){return!!u}};return H};function Ct(t){return t}function ot(t){throw t}function U(t,r,s,u){var p;try{t&&I(p=t.promise)?p.call(t).done(r).fail(s):t&&I(p=t.then)?p.call(t,r,s):r.apply(void 0,[t].slice(u))}catch(h){s.apply(void 0,[h])}}o.extend({Deferred:function(t){var r=[["notify","progress",o.Callbacks("memory"),o.Callbacks("memory"),2],["resolve","done",o.Callbacks("once memory"),o.Callbacks("once memory"),0,"resolved"],["reject","fail",o.Callbacks("once memory"),o.Callbacks("once memory"),1,"rejected"]],s="pending",u={state:function(){return s},always:function(){return p.done(arguments).fail(arguments),this},catch:function(h){return u.then(null,h)},pipe:function(){var h=arguments;return o.Deferred(function(_){o.each(r,function(D,w){var H=I(h[w[4]])&&h[w[4]];p[w[1]](function(){var J=H&&H.apply(this,arguments);J&&I(J.promise)?J.promise().progress(_.notify).done(_.resolve).fail(_.reject):_[w[0]+"With"](this,H?[J]:arguments)})}),h=null}).promise()},then:function(h,_,D){var w=0;function H(J,ae,K,pe){return function(){var Je=this,Tt=arguments,rt=function(){var qt,Cn;if(!(J<w)){if(qt=K.apply(Je,Tt),qt===ae.promise())throw new TypeError("Thenable self-resolution");Cn=qt&&(typeof qt=="object"||typeof qt=="function")&&qt.then,I(Cn)?pe?Cn.call(qt,H(w,ae,Ct,pe),H(w,ae,ot,pe)):(w++,Cn.call(qt,H(w,ae,Ct,pe),H(w,ae,ot,pe),H(w,ae,Ct,ae.notifyWith))):(K!==Ct&&(Je=void 0,Tt=[qt]),(pe||ae.resolveWith)(Je,Tt))}},en=pe?rt:function(){try{rt()}catch(qt){o.Deferred.exceptionHook&&o.Deferred.exceptionHook(qt,en.error),J+1>=w&&(K!==ot&&(Je=void 0,Tt=[qt]),ae.rejectWith(Je,Tt))}};J?en():(o.Deferred.getErrorHook?en.error=o.Deferred.getErrorHook():o.Deferred.getStackHook&&(en.error=o.Deferred.getStackHook()),n.setTimeout(en))}}return o.Deferred(function(J){r[0][3].add(H(0,J,I(D)?D:Ct,J.notifyWith)),r[1][3].add(H(0,J,I(h)?h:Ct)),r[2][3].add(H(0,J,I(_)?_:ot))}).promise()},promise:function(h){return h!=null?o.extend(h,u):u}},p={};return o.each(r,function(h,_){var D=_[2],w=_[5];u[_[1]]=D.add,w&&D.add(function(){s=w},r[3-h][2].disable,r[3-h][3].disable,r[0][2].lock,r[0][3].lock),D.add(_[3].fire),p[_[0]]=function(){return p[_[0]+"With"](this===p?void 0:this,arguments),this},p[_[0]+"With"]=D.fireWith}),u.promise(p),t&&t.call(p,p),p},when:function(t){var r=arguments.length,s=r,u=Array(s),p=l.call(arguments),h=o.Deferred(),_=function(D){return function(w){u[D]=this,p[D]=arguments.length>1?l.call(arguments):w,--r||h.resolveWith(u,p)}};if(r<=1&&(U(t,h.done(_(s)).resolve,h.reject,!r),h.state()==="pending"||I(p[s]&&p[s].then)))return h.then();for(;s--;)U(p[s],_(s),h.reject);return h.promise()}});var sn=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;o.Deferred.exceptionHook=function(t,r){n.console&&n.console.warn&&t&&sn.test(t.name)&&n.console.warn("jQuery.Deferred exception: "+t.message,t.stack,r)},o.readyException=function(t){n.setTimeout(function(){throw t})};var ut=o.Deferred();o.fn.ready=function(t){return ut.then(t).catch(function(r){o.readyException(r)}),this},o.extend({isReady:!1,readyWait:1,ready:function(t){(t===!0?--o.readyWait:o.isReady)||(o.isReady=!0,!(t!==!0&&--o.readyWait>0)&&ut.resolveWith(m,[o]))}}),o.ready.then=ut.then;function st(){m.removeEventListener("DOMContentLoaded",st),n.removeEventListener("load",st),o.ready()}m.readyState==="complete"||m.readyState!=="loading"&&!m.documentElement.doScroll?n.setTimeout(o.ready):(m.addEventListener("DOMContentLoaded",st),n.addEventListener("load",st));var Ie=function(t,r,s,u,p,h,_){var D=0,w=t.length,H=s==null;if(P(s)==="object"){p=!0;for(D in s)Ie(t,r,D,s[D],!0,h,_)}else if(u!==void 0&&(p=!0,I(u)||(_=!0),H&&(_?(r.call(t,u),r=null):(H=r,r=function(J,ae,K){return H.call(o(J),K)})),r))for(;D<w;D++)r(t[D],s,_?u:u.call(t[D],D,r(t[D],s)));return p?t:H?r.call(t):w?r(t[0],s):h},Dt=/^-ms-/,Ge=/-([a-z])/g;function C(t,r){return r.toUpperCase()}function v(t){return t.replace(Dt,"ms-").replace(Ge,C)}var q=function(t){return t.nodeType===1||t.nodeType===9||!+t.nodeType};function se(){this.expando=o.expando+se.uid++}se.uid=1,se.prototype={cache:function(t){var r=t[this.expando];return r||(r={},q(t)&&(t.nodeType?t[this.expando]=r:Object.defineProperty(t,this.expando,{value:r,configurable:!0}))),r},set:function(t,r,s){var u,p=this.cache(t);if(typeof r=="string")p[v(r)]=s;else for(u in r)p[v(u)]=r[u];return p},get:function(t,r){return r===void 0?this.cache(t):t[this.expando]&&t[this.expando][v(r)]},access:function(t,r,s){return r===void 0||r&&typeof r=="string"&&s===void 0?this.get(t,r):(this.set(t,r,s),s!==void 0?s:r)},remove:function(t,r){var s,u=t[this.expando];if(u!==void 0){if(r!==void 0)for(Array.isArray(r)?r=r.map(v):(r=v(r),r=r in u?[r]:r.match(He)||[]),s=r.length;s--;)delete u[r[s]];(r===void 0||o.isEmptyObject(u))&&(t.nodeType?t[this.expando]=void 0:delete t[this.expando])}},hasData:function(t){var r=t[this.expando];return r!==void 0&&!o.isEmptyObject(r)}};var j=new se,te=new se,Fe=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Ae=/[A-Z]/g;function je(t){return t==="true"?!0:t==="false"?!1:t==="null"?null:t===+t+""?+t:Fe.test(t)?JSON.parse(t):t}function Ye(t,r,s){var u;if(s===void 0&&t.nodeType===1)if(u="data-"+r.replace(Ae,"-$&").toLowerCase(),s=t.getAttribute(u),typeof s=="string"){try{s=je(s)}catch{}te.set(t,r,s)}else s=void 0;return s}o.extend({hasData:function(t){return te.hasData(t)||j.hasData(t)},data:function(t,r,s){return te.access(t,r,s)},removeData:function(t,r){te.remove(t,r)},_data:function(t,r,s){return j.access(t,r,s)},_removeData:function(t,r){j.remove(t,r)}}),o.fn.extend({data:function(t,r){var s,u,p,h=this[0],_=h&&h.attributes;if(t===void 0){if(this.length&&(p=te.get(h),h.nodeType===1&&!j.get(h,"hasDataAttrs"))){for(s=_.length;s--;)_[s]&&(u=_[s].name,u.indexOf("data-")===0&&(u=v(u.slice(5)),Ye(h,u,p[u])));j.set(h,"hasDataAttrs",!0)}return p}return typeof t=="object"?this.each(function(){te.set(this,t)}):Ie(this,function(D){var w;if(h&&D===void 0)return w=te.get(h,t),w!==void 0||(w=Ye(h,t),w!==void 0)?w:void 0;this.each(function(){te.set(this,t,D)})},null,r,arguments.length>1,null,!0)},removeData:function(t){return this.each(function(){te.remove(this,t)})}}),o.extend({queue:function(t,r,s){var u;if(t)return r=(r||"fx")+"queue",u=j.get(t,r),s&&(!u||Array.isArray(s)?u=j.access(t,r,o.makeArray(s)):u.push(s)),u||[]},dequeue:function(t,r){r=r||"fx";var s=o.queue(t,r),u=s.length,p=s.shift(),h=o._queueHooks(t,r),_=function(){o.dequeue(t,r)};p==="inprogress"&&(p=s.shift(),u--),p&&(r==="fx"&&s.unshift("inprogress"),delete h.stop,p.call(t,_,h)),!u&&h&&h.empty.fire()},_queueHooks:function(t,r){var s=r+"queueHooks";return j.get(t,s)||j.access(t,s,{empty:o.Callbacks("once memory").add(function(){j.remove(t,[r+"queue",s])})})}}),o.fn.extend({queue:function(t,r){var s=2;return typeof t!="string"&&(r=t,t="fx",s--),arguments.length<s?o.queue(this[0],t):r===void 0?this:this.each(function(){var u=o.queue(this,t,r);o._queueHooks(this,t),t==="fx"&&u[0]!=="inprogress"&&o.dequeue(this,t)})},dequeue:function(t){return this.each(function(){o.dequeue(this,t)})},clearQueue:function(t){return this.queue(t||"fx",[])},promise:function(t,r){var s,u=1,p=o.Deferred(),h=this,_=this.length,D=function(){--u||p.resolveWith(h,[h])};for(typeof t!="string"&&(r=t,t=void 0),t=t||"fx";_--;)s=j.get(h[_],t+"queueHooks"),s&&s.empty&&(u++,s.empty.add(D));return D(),p.promise(r)}});var he=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Le=new RegExp("^(?:([+-])=|)("+he+")([a-z%]*)$","i"),Be=["Top","Right","Bottom","Left"],We=m.documentElement,we=function(t){return o.contains(t.ownerDocument,t)},gt={composed:!0};We.getRootNode&&(we=function(t){return o.contains(t.ownerDocument,t)||t.getRootNode(gt)===t.ownerDocument});var et=function(t,r){return t=r||t,t.style.display==="none"||t.style.display===""&&we(t)&&o.css(t,"display")==="none"};function wt(t,r,s,u){var p,h,_=20,D=u?function(){return u.cur()}:function(){return o.css(t,r,"")},w=D(),H=s&&s[3]||(o.cssNumber[r]?"":"px"),J=t.nodeType&&(o.cssNumber[r]||H!=="px"&&+w)&&Le.exec(o.css(t,r));if(J&&J[3]!==H){for(w=w/2,H=H||J[3],J=+w||1;_--;)o.style(t,r,J+H),(1-h)*(1-(h=D()/w||.5))<=0&&(_=0),J=J/h;J=J*2,o.style(t,r,J+H),s=s||[]}return s&&(J=+J||+w||0,p=s[1]?J+(s[1]+1)*s[2]:+s[2],u&&(u.unit=H,u.start=J,u.end=p)),p}var B={};function be(t){var r,s=t.ownerDocument,u=t.nodeName,p=B[u];return p||(r=s.body.appendChild(s.createElement(u)),p=o.css(r,"display"),r.parentNode.removeChild(r),p==="none"&&(p="block"),B[u]=p,p)}function ee(t,r){for(var s,u,p=[],h=0,_=t.length;h<_;h++)u=t[h],u.style&&(s=u.style.display,r?(s==="none"&&(p[h]=j.get(u,"display")||null,p[h]||(u.style.display="")),u.style.display===""&&et(u)&&(p[h]=be(u))):s!=="none"&&(p[h]="none",j.set(u,"display",s)));for(h=0;h<_;h++)p[h]!=null&&(t[h].style.display=p[h]);return t}o.fn.extend({show:function(){return ee(this,!0)},hide:function(){return ee(this)},toggle:function(t){return typeof t=="boolean"?t?this.show():this.hide():this.each(function(){et(this)?o(this).show():o(this).hide()})}});var le=/^(?:checkbox|radio)$/i,Re=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,xe=/^$|^module$|\/(?:java|ecma)script/i;(function(){var t=m.createDocumentFragment(),r=t.appendChild(m.createElement("div")),s=m.createElement("input");s.setAttribute("type","radio"),s.setAttribute("checked","checked"),s.setAttribute("name","t"),r.appendChild(s),N.checkClone=r.cloneNode(!0).cloneNode(!0).lastChild.checked,r.innerHTML="<textarea>x</textarea>",N.noCloneChecked=!!r.cloneNode(!0).lastChild.defaultValue,r.innerHTML="<option></option>",N.option=!!r.lastChild})();var ze={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};ze.tbody=ze.tfoot=ze.colgroup=ze.caption=ze.thead,ze.th=ze.td,N.option||(ze.optgroup=ze.option=[1,"<select multiple='multiple'>","</select>"]);function ft(t,r){var s;return typeof t.getElementsByTagName<"u"?s=t.getElementsByTagName(r||"*"):typeof t.querySelectorAll<"u"?s=t.querySelectorAll(r||"*"):s=[],r===void 0||r&&b(t,r)?o.merge([t],s):s}function zt(t,r){for(var s=0,u=t.length;s<u;s++)j.set(t[s],"globalEval",!r||j.get(r[s],"globalEval"))}var Rt=/<|&#?\w+;/;function cn(t,r,s,u,p){for(var h,_,D,w,H,J,ae=r.createDocumentFragment(),K=[],pe=0,Je=t.length;pe<Je;pe++)if(h=t[pe],h||h===0)if(P(h)==="object")o.merge(K,h.nodeType?[h]:h);else if(!Rt.test(h))K.push(r.createTextNode(h));else{for(_=_||ae.appendChild(r.createElement("div")),D=(Re.exec(h)||["",""])[1].toLowerCase(),w=ze[D]||ze._default,_.innerHTML=w[1]+o.htmlPrefilter(h)+w[2],J=w[0];J--;)_=_.lastChild;o.merge(K,_.childNodes),_=ae.firstChild,_.textContent=""}for(ae.textContent="",pe=0;h=K[pe++];){if(u&&o.inArray(h,u)>-1){p&&p.push(h);continue}if(H=we(h),_=ft(ae.appendChild(h),"script"),H&&zt(_),s)for(J=0;h=_[J++];)xe.test(h.type||"")&&s.push(h)}return ae}var _n=/^([^.]*)(?:\.(.+)|)/;function Bn(){return!0}function Gn(){return!1}function Mn(t,r,s,u,p,h){var _,D;if(typeof r=="object"){typeof s!="string"&&(u=u||s,s=void 0);for(D in r)Mn(t,D,s,u,r[D],h);return t}if(u==null&&p==null?(p=s,u=s=void 0):p==null&&(typeof s=="string"?(p=u,u=void 0):(p=u,u=s,s=void 0)),p===!1)p=Gn;else if(!p)return t;return h===1&&(_=p,p=function(w){return o().off(w),_.apply(this,arguments)},p.guid=_.guid||(_.guid=o.guid++)),t.each(function(){o.event.add(this,r,p,u,s)})}o.event={global:{},add:function(t,r,s,u,p){var h,_,D,w,H,J,ae,K,pe,Je,Tt,rt=j.get(t);if(q(t))for(s.handler&&(h=s,s=h.handler,p=h.selector),p&&o.find.matchesSelector(We,p),s.guid||(s.guid=o.guid++),(w=rt.events)||(w=rt.events=Object.create(null)),(_=rt.handle)||(_=rt.handle=function(en){return typeof o<"u"&&o.event.triggered!==en.type?o.event.dispatch.apply(t,arguments):void 0}),r=(r||"").match(He)||[""],H=r.length;H--;)D=_n.exec(r[H])||[],pe=Tt=D[1],Je=(D[2]||"").split(".").sort(),pe&&(ae=o.event.special[pe]||{},pe=(p?ae.delegateType:ae.bindType)||pe,ae=o.event.special[pe]||{},J=o.extend({type:pe,origType:Tt,data:u,handler:s,guid:s.guid,selector:p,needsContext:p&&o.expr.match.needsContext.test(p),namespace:Je.join(".")},h),(K=w[pe])||(K=w[pe]=[],K.delegateCount=0,(!ae.setup||ae.setup.call(t,u,Je,_)===!1)&&t.addEventListener&&t.addEventListener(pe,_)),ae.add&&(ae.add.call(t,J),J.handler.guid||(J.handler.guid=s.guid)),p?K.splice(K.delegateCount++,0,J):K.push(J),o.event.global[pe]=!0)},remove:function(t,r,s,u,p){var h,_,D,w,H,J,ae,K,pe,Je,Tt,rt=j.hasData(t)&&j.get(t);if(!(!rt||!(w=rt.events))){for(r=(r||"").match(He)||[""],H=r.length;H--;){if(D=_n.exec(r[H])||[],pe=Tt=D[1],Je=(D[2]||"").split(".").sort(),!pe){for(pe in w)o.event.remove(t,pe+r[H],s,u,!0);continue}for(ae=o.event.special[pe]||{},pe=(u?ae.delegateType:ae.bindType)||pe,K=w[pe]||[],D=D[2]&&new RegExp("(^|\\.)"+Je.join("\\.(?:.*\\.|)")+"(\\.|$)"),_=h=K.length;h--;)J=K[h],(p||Tt===J.origType)&&(!s||s.guid===J.guid)&&(!D||D.test(J.namespace))&&(!u||u===J.selector||u==="**"&&J.selector)&&(K.splice(h,1),J.selector&&K.delegateCount--,ae.remove&&ae.remove.call(t,J));_&&!K.length&&((!ae.teardown||ae.teardown.call(t,Je,rt.handle)===!1)&&o.removeEvent(t,pe,rt.handle),delete w[pe])}o.isEmptyObject(w)&&j.remove(t,"handle events")}},dispatch:function(t){var r,s,u,p,h,_,D=new Array(arguments.length),w=o.event.fix(t),H=(j.get(this,"events")||Object.create(null))[w.type]||[],J=o.event.special[w.type]||{};for(D[0]=w,r=1;r<arguments.length;r++)D[r]=arguments[r];if(w.delegateTarget=this,!(J.preDispatch&&J.preDispatch.call(this,w)===!1)){for(_=o.event.handlers.call(this,w,H),r=0;(p=_[r++])&&!w.isPropagationStopped();)for(w.currentTarget=p.elem,s=0;(h=p.handlers[s++])&&!w.isImmediatePropagationStopped();)(!w.rnamespace||h.namespace===!1||w.rnamespace.test(h.namespace))&&(w.handleObj=h,w.data=h.data,u=((o.event.special[h.origType]||{}).handle||h.handler).apply(p.elem,D),u!==void 0&&(w.result=u)===!1&&(w.preventDefault(),w.stopPropagation()));return J.postDispatch&&J.postDispatch.call(this,w),w.result}},handlers:function(t,r){var s,u,p,h,_,D=[],w=r.delegateCount,H=t.target;if(w&&H.nodeType&&!(t.type==="click"&&t.button>=1)){for(;H!==this;H=H.parentNode||this)if(H.nodeType===1&&!(t.type==="click"&&H.disabled===!0)){for(h=[],_={},s=0;s<w;s++)u=r[s],p=u.selector+" ",_[p]===void 0&&(_[p]=u.needsContext?o(p,this).index(H)>-1:o.find(p,this,null,[H]).length),_[p]&&h.push(u);h.length&&D.push({elem:H,handlers:h})}}return H=this,w<r.length&&D.push({elem:H,handlers:r.slice(w)}),D},addProp:function(t,r){Object.defineProperty(o.Event.prototype,t,{enumerable:!0,configurable:!0,get:I(r)?function(){if(this.originalEvent)return r(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[t]},set:function(s){Object.defineProperty(this,t,{enumerable:!0,configurable:!0,writable:!0,value:s})}})},fix:function(t){return t[o.expando]?t:new o.Event(t)},special:{load:{noBubble:!0},click:{setup:function(t){var r=this||t;return le.test(r.type)&&r.click&&b(r,"input")&&Zn(r,"click",!0),!1},trigger:function(t){var r=this||t;return le.test(r.type)&&r.click&&b(r,"input")&&Zn(r,"click"),!0},_default:function(t){var r=t.target;return le.test(r.type)&&r.click&&b(r,"input")&&j.get(r,"click")||b(r,"a")}},beforeunload:{postDispatch:function(t){t.result!==void 0&&t.originalEvent&&(t.originalEvent.returnValue=t.result)}}}};function Zn(t,r,s){if(!s){j.get(t,r)===void 0&&o.event.add(t,r,Bn);return}j.set(t,r,!1),o.event.add(t,r,{namespace:!1,handler:function(u){var p,h=j.get(this,r);if(u.isTrigger&1&&this[r]){if(h)(o.event.special[r]||{}).delegateType&&u.stopPropagation();else if(h=l.call(arguments),j.set(this,r,h),this[r](),p=j.get(this,r),j.set(this,r,!1),h!==p)return u.stopImmediatePropagation(),u.preventDefault(),p}else h&&(j.set(this,r,o.event.trigger(h[0],h.slice(1),this)),u.stopPropagation(),u.isImmediatePropagationStopped=Bn)}})}o.removeEvent=function(t,r,s){t.removeEventListener&&t.removeEventListener(r,s)},o.Event=function(t,r){if(!(this instanceof o.Event))return new o.Event(t,r);t&&t.type?(this.originalEvent=t,this.type=t.type,this.isDefaultPrevented=t.defaultPrevented||t.defaultPrevented===void 0&&t.returnValue===!1?Bn:Gn,this.target=t.target&&t.target.nodeType===3?t.target.parentNode:t.target,this.currentTarget=t.currentTarget,this.relatedTarget=t.relatedTarget):this.type=t,r&&o.extend(this,r),this.timeStamp=t&&t.timeStamp||Date.now(),this[o.expando]=!0},o.Event.prototype={constructor:o.Event,isDefaultPrevented:Gn,isPropagationStopped:Gn,isImmediatePropagationStopped:Gn,isSimulated:!1,preventDefault:function(){var t=this.originalEvent;this.isDefaultPrevented=Bn,t&&!this.isSimulated&&t.preventDefault()},stopPropagation:function(){var t=this.originalEvent;this.isPropagationStopped=Bn,t&&!this.isSimulated&&t.stopPropagation()},stopImmediatePropagation:function(){var t=this.originalEvent;this.isImmediatePropagationStopped=Bn,t&&!this.isSimulated&&t.stopImmediatePropagation(),this.stopPropagation()}},o.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,char:!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},o.event.addProp),o.each({focus:"focusin",blur:"focusout"},function(t,r){function s(u){if(m.documentMode){var p=j.get(this,"handle"),h=o.event.fix(u);h.type=u.type==="focusin"?"focus":"blur",h.isSimulated=!0,p(u),h.target===h.currentTarget&&p(h)}else o.event.simulate(r,u.target,o.event.fix(u))}o.event.special[t]={setup:function(){var u;if(Zn(this,t,!0),m.documentMode)u=j.get(this,r),u||this.addEventListener(r,s),j.set(this,r,(u||0)+1);else return!1},trigger:function(){return Zn(this,t),!0},teardown:function(){var u;if(m.documentMode)u=j.get(this,r)-1,u?j.set(this,r,u):(this.removeEventListener(r,s),j.remove(this,r));else return!1},_default:function(u){return j.get(u.target,t)},delegateType:r},o.event.special[r]={setup:function(){var u=this.ownerDocument||this.document||this,p=m.documentMode?this:u,h=j.get(p,r);h||(m.documentMode?this.addEventListener(r,s):u.addEventListener(t,s,!0)),j.set(p,r,(h||0)+1)},teardown:function(){var u=this.ownerDocument||this.document||this,p=m.documentMode?this:u,h=j.get(p,r)-1;h?j.set(p,r,h):(m.documentMode?this.removeEventListener(r,s):u.removeEventListener(t,s,!0),j.remove(p,r))}}}),o.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(t,r){o.event.special[t]={delegateType:r,bindType:r,handle:function(s){var u,p=this,h=s.relatedTarget,_=s.handleObj;return(!h||h!==p&&!o.contains(p,h))&&(s.type=_.origType,u=_.handler.apply(this,arguments),s.type=r),u}}}),o.fn.extend({on:function(t,r,s,u){return Mn(this,t,r,s,u)},one:function(t,r,s,u){return Mn(this,t,r,s,u,1)},off:function(t,r,s){var u,p;if(t&&t.preventDefault&&t.handleObj)return u=t.handleObj,o(t.delegateTarget).off(u.namespace?u.origType+"."+u.namespace:u.origType,u.selector,u.handler),this;if(typeof t=="object"){for(p in t)this.off(p,r,t[p]);return this}return(r===!1||typeof r=="function")&&(s=r,r=void 0),s===!1&&(s=Gn),this.each(function(){o.event.remove(this,t,s,r)})}});var Ar=/<script|<style|<link/i,br=/checked\s*(?:[^=]|=\s*.checked.)/i,Ii=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function tr(t,r){return b(t,"table")&&b(r.nodeType!==11?r:r.firstChild,"tr")&&o(t).children("tbody")[0]||t}function Ni(t){return t.type=(t.getAttribute("type")!==null)+"/"+t.type,t}function Rr(t){return(t.type||"").slice(0,5)==="true/"?t.type=t.type.slice(5):t.removeAttribute("type"),t}function nr(t,r){var s,u,p,h,_,D,w;if(r.nodeType===1){if(j.hasData(t)&&(h=j.get(t),w=h.events,w)){j.remove(r,"handle events");for(p in w)for(s=0,u=w[p].length;s<u;s++)o.event.add(r,p,w[p][s])}te.hasData(t)&&(_=te.access(t),D=o.extend({},_),te.set(r,D))}}function sa(t,r){var s=r.nodeName.toLowerCase();s==="input"&&le.test(t.type)?r.checked=t.checked:(s==="input"||s==="textarea")&&(r.defaultValue=t.defaultValue)}function Qn(t,r,s,u){r=f(r);var p,h,_,D,w,H,J=0,ae=t.length,K=ae-1,pe=r[0],Je=I(pe);if(Je||ae>1&&typeof pe=="string"&&!N.checkClone&&br.test(pe))return t.each(function(Tt){var rt=t.eq(Tt);Je&&(r[0]=pe.call(this,Tt,rt.html())),Qn(rt,r,s,u)});if(ae&&(p=cn(r,t[0].ownerDocument,!1,t,u),h=p.firstChild,p.childNodes.length===1&&(p=h),h||u)){for(_=o.map(ft(p,"script"),Ni),D=_.length;J<ae;J++)w=p,J!==K&&(w=o.clone(w,!0,!0),D&&o.merge(_,ft(w,"script"))),s.call(t[J],w,J);if(D)for(H=_[_.length-1].ownerDocument,o.map(_,Rr),J=0;J<D;J++)w=_[J],xe.test(w.type||"")&&!j.access(w,"globalEval")&&o.contains(H,w)&&(w.src&&(w.type||"").toLowerCase()!=="module"?o._evalUrl&&!w.noModule&&o._evalUrl(w.src,{nonce:w.nonce||w.getAttribute("nonce")},H):F(w.textContent.replace(Ii,""),w,H))}return t}function yr(t,r,s){for(var u,p=r?o.filter(r,t):t,h=0;(u=p[h])!=null;h++)!s&&u.nodeType===1&&o.cleanData(ft(u)),u.parentNode&&(s&&we(u)&&zt(ft(u,"script")),u.parentNode.removeChild(u));return t}o.extend({htmlPrefilter:function(t){return t},clone:function(t,r,s){var u,p,h,_,D=t.cloneNode(!0),w=we(t);if(!N.noCloneChecked&&(t.nodeType===1||t.nodeType===11)&&!o.isXMLDoc(t))for(_=ft(D),h=ft(t),u=0,p=h.length;u<p;u++)sa(h[u],_[u]);if(r)if(s)for(h=h||ft(t),_=_||ft(D),u=0,p=h.length;u<p;u++)nr(h[u],_[u]);else nr(t,D);return _=ft(D,"script"),_.length>0&&zt(_,!w&&ft(t,"script")),D},cleanData:function(t){for(var r,s,u,p=o.event.special,h=0;(s=t[h])!==void 0;h++)if(q(s)){if(r=s[j.expando]){if(r.events)for(u in r.events)p[u]?o.event.remove(s,u):o.removeEvent(s,u,r.handle);s[j.expando]=void 0}s[te.expando]&&(s[te.expando]=void 0)}}}),o.fn.extend({detach:function(t){return yr(this,t,!0)},remove:function(t){return yr(this,t)},text:function(t){return Ie(this,function(r){return r===void 0?o.text(this):this.empty().each(function(){(this.nodeType===1||this.nodeType===11||this.nodeType===9)&&(this.textContent=r)})},null,t,arguments.length)},append:function(){return Qn(this,arguments,function(t){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=tr(this,t);r.appendChild(t)}})},prepend:function(){return Qn(this,arguments,function(t){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=tr(this,t);r.insertBefore(t,r.firstChild)}})},before:function(){return Qn(this,arguments,function(t){this.parentNode&&this.parentNode.insertBefore(t,this)})},after:function(){return Qn(this,arguments,function(t){this.parentNode&&this.parentNode.insertBefore(t,this.nextSibling)})},empty:function(){for(var t,r=0;(t=this[r])!=null;r++)t.nodeType===1&&(o.cleanData(ft(t,!1)),t.textContent="");return this},clone:function(t,r){return t=t??!1,r=r??t,this.map(function(){return o.clone(this,t,r)})},html:function(t){return Ie(this,function(r){var s=this[0]||{},u=0,p=this.length;if(r===void 0&&s.nodeType===1)return s.innerHTML;if(typeof r=="string"&&!Ar.test(r)&&!ze[(Re.exec(r)||["",""])[1].toLowerCase()]){r=o.htmlPrefilter(r);try{for(;u<p;u++)s=this[u]||{},s.nodeType===1&&(o.cleanData(ft(s,!1)),s.innerHTML=r);s=0}catch{}}s&&this.empty().append(r)},null,t,arguments.length)},replaceWith:function(){var t=[];return Qn(this,arguments,function(r){var s=this.parentNode;o.inArray(this,t)<0&&(o.cleanData(ft(this)),s&&s.replaceChild(r,this))},t)}}),o.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(t,r){o.fn[t]=function(s){for(var u,p=[],h=o(s),_=h.length-1,D=0;D<=_;D++)u=D===_?this:this.clone(!0),o(h[D])[r](u),d.apply(p,u.get());return this.pushStack(p)}});var ir=new RegExp("^("+he+")(?!px)[a-z%]+$","i"),rr=/^--/,Ui=function(t){var r=t.ownerDocument.defaultView;return(!r||!r.opener)&&(r=n),r.getComputedStyle(t)},T=function(t,r,s){var u,p,h={};for(p in r)h[p]=t.style[p],t.style[p]=r[p];u=s.call(t);for(p in r)t.style[p]=h[p];return u},G=new RegExp(Be.join("|"),"i");(function(){function t(){if(H){w.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",H.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",We.appendChild(w).appendChild(H);var J=n.getComputedStyle(H);s=J.top!=="1%",D=r(J.marginLeft)===12,H.style.right="60%",h=r(J.right)===36,u=r(J.width)===36,H.style.position="absolute",p=r(H.offsetWidth/3)===12,We.removeChild(w),H=null}}function r(J){return Math.round(parseFloat(J))}var s,u,p,h,_,D,w=m.createElement("div"),H=m.createElement("div");H.style&&(H.style.backgroundClip="content-box",H.cloneNode(!0).style.backgroundClip="",N.clearCloneStyle=H.style.backgroundClip==="content-box",o.extend(N,{boxSizingReliable:function(){return t(),u},pixelBoxStyles:function(){return t(),h},pixelPosition:function(){return t(),s},reliableMarginLeft:function(){return t(),D},scrollboxSize:function(){return t(),p},reliableTrDimensions:function(){var J,ae,K,pe;return _==null&&(J=m.createElement("table"),ae=m.createElement("tr"),K=m.createElement("div"),J.style.cssText="position:absolute;left:-11111px;border-collapse:separate",ae.style.cssText="box-sizing:content-box;border:1px solid",ae.style.height="1px",K.style.height="9px",K.style.display="block",We.appendChild(J).appendChild(ae).appendChild(K),pe=n.getComputedStyle(ae),_=parseInt(pe.height,10)+parseInt(pe.borderTopWidth,10)+parseInt(pe.borderBottomWidth,10)===ae.offsetHeight,We.removeChild(J)),_}}))})();function Y(t,r,s){var u,p,h,_,D=rr.test(r),w=t.style;return s=s||Ui(t),s&&(_=s.getPropertyValue(r)||s[r],D&&_&&(_=_.replace(fe,"$1")||void 0),_===""&&!we(t)&&(_=o.style(t,r)),!N.pixelBoxStyles()&&ir.test(_)&&G.test(r)&&(u=w.width,p=w.minWidth,h=w.maxWidth,w.minWidth=w.maxWidth=w.width=_,_=s.width,w.width=u,w.minWidth=p,w.maxWidth=h)),_!==void 0?_+"":_}function $(t,r){return{get:function(){if(t()){delete this.get;return}return(this.get=r).apply(this,arguments)}}}var V=["Webkit","Moz","ms"],me=m.createElement("div").style,Se={};function Pe(t){for(var r=t[0].toUpperCase()+t.slice(1),s=V.length;s--;)if(t=V[s]+r,t in me)return t}function De(t){var r=o.cssProps[t]||Se[t];return r||(t in me?t:Se[t]=Pe(t)||t)}var Qe=/^(none|table(?!-c[ea]).+)/,$e={position:"absolute",visibility:"hidden",display:"block"},Ve={letterSpacing:"0",fontWeight:"400"};function _t(t,r,s){var u=Le.exec(r);return u?Math.max(0,u[2]-(s||0))+(u[3]||"px"):r}function St(t,r,s,u,p,h){var _=r==="width"?1:0,D=0,w=0,H=0;if(s===(u?"border":"content"))return 0;for(;_<4;_+=2)s==="margin"&&(H+=o.css(t,s+Be[_],!0,p)),u?(s==="content"&&(w-=o.css(t,"padding"+Be[_],!0,p)),s!=="margin"&&(w-=o.css(t,"border"+Be[_]+"Width",!0,p))):(w+=o.css(t,"padding"+Be[_],!0,p),s!=="padding"?w+=o.css(t,"border"+Be[_]+"Width",!0,p):D+=o.css(t,"border"+Be[_]+"Width",!0,p));return!u&&h>=0&&(w+=Math.max(0,Math.ceil(t["offset"+r[0].toUpperCase()+r.slice(1)]-h-w-D-.5))||0),w+H}function Gt(t,r,s){var u=Ui(t),p=!N.boxSizingReliable()||s,h=p&&o.css(t,"boxSizing",!1,u)==="border-box",_=h,D=Y(t,r,u),w="offset"+r[0].toUpperCase()+r.slice(1);if(ir.test(D)){if(!s)return D;D="auto"}return(!N.boxSizingReliable()&&h||!N.reliableTrDimensions()&&b(t,"tr")||D==="auto"||!parseFloat(D)&&o.css(t,"display",!1,u)==="inline")&&t.getClientRects().length&&(h=o.css(t,"boxSizing",!1,u)==="border-box",_=w in t,_&&(D=t[w])),D=parseFloat(D)||0,D+St(t,r,s||(h?"border":"content"),_,u,D)+"px"}o.extend({cssHooks:{opacity:{get:function(t,r){if(r){var s=Y(t,"opacity");return s===""?"1":s}}}},cssNumber:{animationIterationCount:!0,aspectRatio:!0,borderImageSlice:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,scale:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeMiterlimit:!0,strokeOpacity:!0},cssProps:{},style:function(t,r,s,u){if(!(!t||t.nodeType===3||t.nodeType===8||!t.style)){var p,h,_,D=v(r),w=rr.test(r),H=t.style;if(w||(r=De(D)),_=o.cssHooks[r]||o.cssHooks[D],s!==void 0){if(h=typeof s,h==="string"&&(p=Le.exec(s))&&p[1]&&(s=wt(t,r,p),h="number"),s==null||s!==s)return;h==="number"&&!w&&(s+=p&&p[3]||(o.cssNumber[D]?"":"px")),!N.clearCloneStyle&&s===""&&r.indexOf("background")===0&&(H[r]="inherit"),(!_||!("set"in _)||(s=_.set(t,s,u))!==void 0)&&(w?H.setProperty(r,s):H[r]=s)}else return _&&"get"in _&&(p=_.get(t,!1,u))!==void 0?p:H[r]}},css:function(t,r,s,u){var p,h,_,D=v(r),w=rr.test(r);return w||(r=De(D)),_=o.cssHooks[r]||o.cssHooks[D],_&&"get"in _&&(p=_.get(t,!0,s)),p===void 0&&(p=Y(t,r,u)),p==="normal"&&r in Ve&&(p=Ve[r]),s===""||s?(h=parseFloat(p),s===!0||isFinite(h)?h||0:p):p}}),o.each(["height","width"],function(t,r){o.cssHooks[r]={get:function(s,u,p){if(u)return Qe.test(o.css(s,"display"))&&(!s.getClientRects().length||!s.getBoundingClientRect().width)?T(s,$e,function(){return Gt(s,r,p)}):Gt(s,r,p)},set:function(s,u,p){var h,_=Ui(s),D=!N.scrollboxSize()&&_.position==="absolute",w=D||p,H=w&&o.css(s,"boxSizing",!1,_)==="border-box",J=p?St(s,r,p,H,_):0;return H&&D&&(J-=Math.ceil(s["offset"+r[0].toUpperCase()+r.slice(1)]-parseFloat(_[r])-St(s,r,"border",!1,_)-.5)),J&&(h=Le.exec(u))&&(h[3]||"px")!=="px"&&(s.style[r]=u,u=o.css(s,r)),_t(s,u,J)}}}),o.cssHooks.marginLeft=$(N.reliableMarginLeft,function(t,r){if(r)return(parseFloat(Y(t,"marginLeft"))||t.getBoundingClientRect().left-T(t,{marginLeft:0},function(){return t.getBoundingClientRect().left}))+"px"}),o.each({margin:"",padding:"",border:"Width"},function(t,r){o.cssHooks[t+r]={expand:function(s){for(var u=0,p={},h=typeof s=="string"?s.split(" "):[s];u<4;u++)p[t+Be[u]+r]=h[u]||h[u-2]||h[0];return p}},t!=="margin"&&(o.cssHooks[t+r].set=_t)}),o.fn.extend({css:function(t,r){return Ie(this,function(s,u,p){var h,_,D={},w=0;if(Array.isArray(u)){for(h=Ui(s),_=u.length;w<_;w++)D[u[w]]=o.css(s,u[w],!1,h);return D}return p!==void 0?o.style(s,u,p):o.css(s,u)},t,r,arguments.length>1)}});function dt(t,r,s,u,p){return new dt.prototype.init(t,r,s,u,p)}o.Tween=dt,dt.prototype={constructor:dt,init:function(t,r,s,u,p,h){this.elem=t,this.prop=s,this.easing=p||o.easing._default,this.options=r,this.start=this.now=this.cur(),this.end=u,this.unit=h||(o.cssNumber[s]?"":"px")},cur:function(){var t=dt.propHooks[this.prop];return t&&t.get?t.get(this):dt.propHooks._default.get(this)},run:function(t){var r,s=dt.propHooks[this.prop];return this.options.duration?this.pos=r=o.easing[this.easing](t,this.options.duration*t,0,1,this.options.duration):this.pos=r=t,this.now=(this.end-this.start)*r+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),s&&s.set?s.set(this):dt.propHooks._default.set(this),this}},dt.prototype.init.prototype=dt.prototype,dt.propHooks={_default:{get:function(t){var r;return t.elem.nodeType!==1||t.elem[t.prop]!=null&&t.elem.style[t.prop]==null?t.elem[t.prop]:(r=o.css(t.elem,t.prop,""),!r||r==="auto"?0:r)},set:function(t){o.fx.step[t.prop]?o.fx.step[t.prop](t):t.elem.nodeType===1&&(o.cssHooks[t.prop]||t.elem.style[De(t.prop)]!=null)?o.style(t.elem,t.prop,t.now+t.unit):t.elem[t.prop]=t.now}}},dt.propHooks.scrollTop=dt.propHooks.scrollLeft={set:function(t){t.elem.nodeType&&t.elem.parentNode&&(t.elem[t.prop]=t.now)}},o.easing={linear:function(t){return t},swing:function(t){return .5-Math.cos(t*Math.PI)/2},_default:"swing"},o.fx=dt.prototype.init,o.fx.step={};var ct,ke,Xt=/^(?:toggle|show|hide)$/,At=/queueHooks$/;function an(){ke&&(m.hidden===!1&&n.requestAnimationFrame?n.requestAnimationFrame(an):n.setTimeout(an,o.fx.interval),o.fx.tick())}function kn(){return n.setTimeout(function(){ct=void 0}),ct=Date.now()}function Zt(t,r){var s,u=0,p={height:t};for(r=r?1:0;u<4;u+=2-r)s=Be[u],p["margin"+s]=p["padding"+s]=t;return r&&(p.opacity=p.width=t),p}function Jn(t,r,s){for(var u,p=(Ht.tweeners[r]||[]).concat(Ht.tweeners["*"]),h=0,_=p.length;h<_;h++)if(u=p[h].call(s,r,t))return u}function Ut(t,r,s){var u,p,h,_,D,w,H,J,ae="width"in r||"height"in r,K=this,pe={},Je=t.style,Tt=t.nodeType&&et(t),rt=j.get(t,"fxshow");s.queue||(_=o._queueHooks(t,"fx"),_.unqueued==null&&(_.unqueued=0,D=_.empty.fire,_.empty.fire=function(){_.unqueued||D()}),_.unqueued++,K.always(function(){K.always(function(){_.unqueued--,o.queue(t,"fx").length||_.empty.fire()})}));for(u in r)if(p=r[u],Xt.test(p)){if(delete r[u],h=h||p==="toggle",p===(Tt?"hide":"show"))if(p==="show"&&rt&&rt[u]!==void 0)Tt=!0;else continue;pe[u]=rt&&rt[u]||o.style(t,u)}if(w=!o.isEmptyObject(r),!(!w&&o.isEmptyObject(pe))){ae&&t.nodeType===1&&(s.overflow=[Je.overflow,Je.overflowX,Je.overflowY],H=rt&&rt.display,H==null&&(H=j.get(t,"display")),J=o.css(t,"display"),J==="none"&&(H?J=H:(ee([t],!0),H=t.style.display||H,J=o.css(t,"display"),ee([t]))),(J==="inline"||J==="inline-block"&&H!=null)&&o.css(t,"float")==="none"&&(w||(K.done(function(){Je.display=H}),H==null&&(J=Je.display,H=J==="none"?"":J)),Je.display="inline-block")),s.overflow&&(Je.overflow="hidden",K.always(function(){Je.overflow=s.overflow[0],Je.overflowX=s.overflow[1],Je.overflowY=s.overflow[2]})),w=!1;for(u in pe)w||(rt?"hidden"in rt&&(Tt=rt.hidden):rt=j.access(t,"fxshow",{display:H}),h&&(rt.hidden=!Tt),Tt&&ee([t],!0),K.done(function(){Tt||ee([t]),j.remove(t,"fxshow");for(u in pe)o.style(t,u,pe[u])})),w=Jn(Tt?rt[u]:0,u,K),u in rt||(rt[u]=w.start,Tt&&(w.end=w.start,w.start=0))}}function ln(t,r){var s,u,p,h,_;for(s in t)if(u=v(s),p=r[u],h=t[s],Array.isArray(h)&&(p=h[1],h=t[s]=h[0]),s!==u&&(t[u]=h,delete t[s]),_=o.cssHooks[u],_&&"expand"in _){h=_.expand(h),delete t[u];for(s in h)s in t||(t[s]=h[s],r[s]=p)}else r[u]=p}function Ht(t,r,s){var u,p,h=0,_=Ht.prefilters.length,D=o.Deferred().always(function(){delete w.elem}),w=function(){if(p)return!1;for(var ae=ct||kn(),K=Math.max(0,H.startTime+H.duration-ae),pe=K/H.duration||0,Je=1-pe,Tt=0,rt=H.tweens.length;Tt<rt;Tt++)H.tweens[Tt].run(Je);return D.notifyWith(t,[H,Je,K]),Je<1&&rt?K:(rt||D.notifyWith(t,[H,1,0]),D.resolveWith(t,[H]),!1)},H=D.promise({elem:t,props:o.extend({},r),opts:o.extend(!0,{specialEasing:{},easing:o.easing._default},s),originalProperties:r,originalOptions:s,startTime:ct||kn(),duration:s.duration,tweens:[],createTween:function(ae,K){var pe=o.Tween(t,H.opts,ae,K,H.opts.specialEasing[ae]||H.opts.easing);return H.tweens.push(pe),pe},stop:function(ae){var K=0,pe=ae?H.tweens.length:0;if(p)return this;for(p=!0;K<pe;K++)H.tweens[K].run(1);return ae?(D.notifyWith(t,[H,1,0]),D.resolveWith(t,[H,ae])):D.rejectWith(t,[H,ae]),this}}),J=H.props;for(ln(J,H.opts.specialEasing);h<_;h++)if(u=Ht.prefilters[h].call(H,t,J,H.opts),u)return I(u.stop)&&(o._queueHooks(H.elem,H.opts.queue).stop=u.stop.bind(u)),u;return o.map(J,Jn,H),I(H.opts.start)&&H.opts.start.call(t,H),H.progress(H.opts.progress).done(H.opts.done,H.opts.complete).fail(H.opts.fail).always(H.opts.always),o.fx.timer(o.extend(w,{elem:t,anim:H,queue:H.opts.queue})),H}o.Animation=o.extend(Ht,{tweeners:{"*":[function(t,r){var s=this.createTween(t,r);return wt(s.elem,t,Le.exec(r),s),s}]},tweener:function(t,r){I(t)?(r=t,t=["*"]):t=t.match(He);for(var s,u=0,p=t.length;u<p;u++)s=t[u],Ht.tweeners[s]=Ht.tweeners[s]||[],Ht.tweeners[s].unshift(r)},prefilters:[Ut],prefilter:function(t,r){r?Ht.prefilters.unshift(t):Ht.prefilters.push(t)}}),o.speed=function(t,r,s){var u=t&&typeof t=="object"?o.extend({},t):{complete:s||!s&&r||I(t)&&t,duration:t,easing:s&&r||r&&!I(r)&&r};return o.fx.off?u.duration=0:typeof u.duration!="number"&&(u.duration in o.fx.speeds?u.duration=o.fx.speeds[u.duration]:u.duration=o.fx.speeds._default),(u.queue==null||u.queue===!0)&&(u.queue="fx"),u.old=u.complete,u.complete=function(){I(u.old)&&u.old.call(this),u.queue&&o.dequeue(this,u.queue)},u},o.fn.extend({fadeTo:function(t,r,s,u){return this.filter(et).css("opacity",0).show().end().animate({opacity:r},t,s,u)},animate:function(t,r,s,u){var p=o.isEmptyObject(t),h=o.speed(r,s,u),_=function(){var D=Ht(this,o.extend({},t),h);(p||j.get(this,"finish"))&&D.stop(!0)};return _.finish=_,p||h.queue===!1?this.each(_):this.queue(h.queue,_)},stop:function(t,r,s){var u=function(p){var h=p.stop;delete p.stop,h(s)};return typeof t!="string"&&(s=r,r=t,t=void 0),r&&this.queue(t||"fx",[]),this.each(function(){var p=!0,h=t!=null&&t+"queueHooks",_=o.timers,D=j.get(this);if(h)D[h]&&D[h].stop&&u(D[h]);else for(h in D)D[h]&&D[h].stop&&At.test(h)&&u(D[h]);for(h=_.length;h--;)_[h].elem===this&&(t==null||_[h].queue===t)&&(_[h].anim.stop(s),p=!1,_.splice(h,1));(p||!s)&&o.dequeue(this,t)})},finish:function(t){return t!==!1&&(t=t||"fx"),this.each(function(){var r,s=j.get(this),u=s[t+"queue"],p=s[t+"queueHooks"],h=o.timers,_=u?u.length:0;for(s.finish=!0,o.queue(this,t,[]),p&&p.stop&&p.stop.call(this,!0),r=h.length;r--;)h[r].elem===this&&h[r].queue===t&&(h[r].anim.stop(!0),h.splice(r,1));for(r=0;r<_;r++)u[r]&&u[r].finish&&u[r].finish.call(this);delete s.finish})}}),o.each(["toggle","show","hide"],function(t,r){var s=o.fn[r];o.fn[r]=function(u,p,h){return u==null||typeof u=="boolean"?s.apply(this,arguments):this.animate(Zt(r,!0),u,p,h)}}),o.each({slideDown:Zt("show"),slideUp:Zt("hide"),slideToggle:Zt("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(t,r){o.fn[t]=function(s,u,p){return this.animate(r,s,u,p)}}),o.timers=[],o.fx.tick=function(){var t,r=0,s=o.timers;for(ct=Date.now();r<s.length;r++)t=s[r],!t()&&s[r]===t&&s.splice(r--,1);s.length||o.fx.stop(),ct=void 0},o.fx.timer=function(t){o.timers.push(t),o.fx.start()},o.fx.interval=13,o.fx.start=function(){ke||(ke=!0,an())},o.fx.stop=function(){ke=null},o.fx.speeds={slow:600,fast:200,_default:400},o.fn.delay=function(t,r){return t=o.fx&&o.fx.speeds[t]||t,r=r||"fx",this.queue(r,function(s,u){var p=n.setTimeout(s,t);u.stop=function(){n.clearTimeout(p)}})},function(){var t=m.createElement("input"),r=m.createElement("select"),s=r.appendChild(m.createElement("option"));t.type="checkbox",N.checkOn=t.value!=="",N.optSelected=s.selected,t=m.createElement("input"),t.value="t",t.type="radio",N.radioValue=t.value==="t"}();var Qt,Wt=o.expr.attrHandle;o.fn.extend({attr:function(t,r){return Ie(this,o.attr,t,r,arguments.length>1)},removeAttr:function(t){return this.each(function(){o.removeAttr(this,t)})}}),o.extend({attr:function(t,r,s){var u,p,h=t.nodeType;if(!(h===3||h===8||h===2)){if(typeof t.getAttribute>"u")return o.prop(t,r,s);if((h!==1||!o.isXMLDoc(t))&&(p=o.attrHooks[r.toLowerCase()]||(o.expr.match.bool.test(r)?Qt:void 0)),s!==void 0){if(s===null){o.removeAttr(t,r);return}return p&&"set"in p&&(u=p.set(t,s,r))!==void 0?u:(t.setAttribute(r,s+""),s)}return p&&"get"in p&&(u=p.get(t,r))!==null?u:(u=o.find.attr(t,r),u??void 0)}},attrHooks:{type:{set:function(t,r){if(!N.radioValue&&r==="radio"&&b(t,"input")){var s=t.value;return t.setAttribute("type",r),s&&(t.value=s),r}}}},removeAttr:function(t,r){var s,u=0,p=r&&r.match(He);if(p&&t.nodeType===1)for(;s=p[u++];)t.removeAttribute(s)}}),Qt={set:function(t,r,s){return r===!1?o.removeAttr(t,s):t.setAttribute(s,s),s}},o.each(o.expr.match.bool.source.match(/\w+/g),function(t,r){var s=Wt[r]||o.find.attr;Wt[r]=function(u,p,h){var _,D,w=p.toLowerCase();return h||(D=Wt[w],Wt[w]=_,_=s(u,p,h)!=null?w:null,Wt[w]=D),_}});var ar=/^(?:input|select|textarea|button)$/i,Vn=/^(?:a|area)$/i;o.fn.extend({prop:function(t,r){return Ie(this,o.prop,t,r,arguments.length>1)},removeProp:function(t){return this.each(function(){delete this[o.propFix[t]||t]})}}),o.extend({prop:function(t,r,s){var u,p,h=t.nodeType;if(!(h===3||h===8||h===2))return(h!==1||!o.isXMLDoc(t))&&(r=o.propFix[r]||r,p=o.propHooks[r]),s!==void 0?p&&"set"in p&&(u=p.set(t,s,r))!==void 0?u:t[r]=s:p&&"get"in p&&(u=p.get(t,r))!==null?u:t[r]},propHooks:{tabIndex:{get:function(t){var r=o.find.attr(t,"tabindex");return r?parseInt(r,10):ar.test(t.nodeName)||Vn.test(t.nodeName)&&t.href?0:-1}}},propFix:{for:"htmlFor",class:"className"}}),N.optSelected||(o.propHooks.selected={get:function(t){var r=t.parentNode;return r&&r.parentNode&&r.parentNode.selectedIndex,null},set:function(t){var r=t.parentNode;r&&(r.selectedIndex,r.parentNode&&r.parentNode.selectedIndex)}}),o.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){o.propFix[this.toLowerCase()]=this});function li(t){var r=t.match(He)||[];return r.join(" ")}function ui(t){return t.getAttribute&&t.getAttribute("class")||""}function ca(t){return Array.isArray(t)?t:typeof t=="string"?t.match(He)||[]:[]}o.fn.extend({addClass:function(t){var r,s,u,p,h,_;return I(t)?this.each(function(D){o(this).addClass(t.call(this,D,ui(this)))}):(r=ca(t),r.length?this.each(function(){if(u=ui(this),s=this.nodeType===1&&" "+li(u)+" ",s){for(h=0;h<r.length;h++)p=r[h],s.indexOf(" "+p+" ")<0&&(s+=p+" ");_=li(s),u!==_&&this.setAttribute("class",_)}}):this)},removeClass:function(t){var r,s,u,p,h,_;return I(t)?this.each(function(D){o(this).removeClass(t.call(this,D,ui(this)))}):arguments.length?(r=ca(t),r.length?this.each(function(){if(u=ui(this),s=this.nodeType===1&&" "+li(u)+" ",s){for(h=0;h<r.length;h++)for(p=r[h];s.indexOf(" "+p+" ")>-1;)s=s.replace(" "+p+" "," ");_=li(s),u!==_&&this.setAttribute("class",_)}}):this):this.attr("class","")},toggleClass:function(t,r){var s,u,p,h,_=typeof t,D=_==="string"||Array.isArray(t);return I(t)?this.each(function(w){o(this).toggleClass(t.call(this,w,ui(this),r),r)}):typeof r=="boolean"&&D?r?this.addClass(t):this.removeClass(t):(s=ca(t),this.each(function(){if(D)for(h=o(this),p=0;p<s.length;p++)u=s[p],h.hasClass(u)?h.removeClass(u):h.addClass(u);else(t===void 0||_==="boolean")&&(u=ui(this),u&&j.set(this,"__className__",u),this.setAttribute&&this.setAttribute("class",u||t===!1?"":j.get(this,"__className__")||""))}))},hasClass:function(t){var r,s,u=0;for(r=" "+t+" ";s=this[u++];)if(s.nodeType===1&&(" "+li(ui(s))+" ").indexOf(r)>-1)return!0;return!1}});var cl=/\r/g;o.fn.extend({val:function(t){var r,s,u,p=this[0];return arguments.length?(u=I(t),this.each(function(h){var _;this.nodeType===1&&(u?_=t.call(this,h,o(this).val()):_=t,_==null?_="":typeof _=="number"?_+="":Array.isArray(_)&&(_=o.map(_,function(D){return D==null?"":D+""})),r=o.valHooks[this.type]||o.valHooks[this.nodeName.toLowerCase()],(!r||!("set"in r)||r.set(this,_,"value")===void 0)&&(this.value=_))})):p?(r=o.valHooks[p.type]||o.valHooks[p.nodeName.toLowerCase()],r&&"get"in r&&(s=r.get(p,"value"))!==void 0?s:(s=p.value,typeof s=="string"?s.replace(cl,""):s??"")):void 0}}),o.extend({valHooks:{option:{get:function(t){var r=o.find.attr(t,"value");return r??li(o.text(t))}},select:{get:function(t){var r,s,u,p=t.options,h=t.selectedIndex,_=t.type==="select-one",D=_?null:[],w=_?h+1:p.length;for(h<0?u=w:u=_?h:0;u<w;u++)if(s=p[u],(s.selected||u===h)&&!s.disabled&&(!s.parentNode.disabled||!b(s.parentNode,"optgroup"))){if(r=o(s).val(),_)return r;D.push(r)}return D},set:function(t,r){for(var s,u,p=t.options,h=o.makeArray(r),_=p.length;_--;)u=p[_],(u.selected=o.inArray(o.valHooks.option.get(u),h)>-1)&&(s=!0);return s||(t.selectedIndex=-1),h}}}}),o.each(["radio","checkbox"],function(){o.valHooks[this]={set:function(t,r){if(Array.isArray(r))return t.checked=o.inArray(o(t).val(),r)>-1}},N.checkOn||(o.valHooks[this].get=function(t){return t.getAttribute("value")===null?"on":t.value})});var or=n.location,Oo={guid:Date.now()},la=/\?/;o.parseXML=function(t){var r,s;if(!t||typeof t!="string")return null;try{r=new n.DOMParser().parseFromString(t,"text/xml")}catch{}return s=r&&r.getElementsByTagName("parsererror")[0],(!r||s)&&o.error("Invalid XML: "+(s?o.map(s.childNodes,function(u){return u.textContent}).join(`
`):t)),r};var Fo=/^(?:focusinfocus|focusoutblur)$/,Ho=function(t){t.stopPropagation()};o.extend(o.event,{trigger:function(t,r,s,u){var p,h,_,D,w,H,J,ae,K=[s||m],pe=x.call(t,"type")?t.type:t,Je=x.call(t,"namespace")?t.namespace.split("."):[];if(h=ae=_=s=s||m,!(s.nodeType===3||s.nodeType===8)&&!Fo.test(pe+o.event.triggered)&&(pe.indexOf(".")>-1&&(Je=pe.split("."),pe=Je.shift(),Je.sort()),w=pe.indexOf(":")<0&&"on"+pe,t=t[o.expando]?t:new o.Event(pe,typeof t=="object"&&t),t.isTrigger=u?2:3,t.namespace=Je.join("."),t.rnamespace=t.namespace?new RegExp("(^|\\.)"+Je.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,t.result=void 0,t.target||(t.target=s),r=r==null?[t]:o.makeArray(r,[t]),J=o.event.special[pe]||{},!(!u&&J.trigger&&J.trigger.apply(s,r)===!1))){if(!u&&!J.noBubble&&!S(s)){for(D=J.delegateType||pe,Fo.test(D+pe)||(h=h.parentNode);h;h=h.parentNode)K.push(h),_=h;_===(s.ownerDocument||m)&&K.push(_.defaultView||_.parentWindow||n)}for(p=0;(h=K[p++])&&!t.isPropagationStopped();)ae=h,t.type=p>1?D:J.bindType||pe,H=(j.get(h,"events")||Object.create(null))[t.type]&&j.get(h,"handle"),H&&H.apply(h,r),H=w&&h[w],H&&H.apply&&q(h)&&(t.result=H.apply(h,r),t.result===!1&&t.preventDefault());return t.type=pe,!u&&!t.isDefaultPrevented()&&(!J._default||J._default.apply(K.pop(),r)===!1)&&q(s)&&w&&I(s[pe])&&!S(s)&&(_=s[w],_&&(s[w]=null),o.event.triggered=pe,t.isPropagationStopped()&&ae.addEventListener(pe,Ho),s[pe](),t.isPropagationStopped()&&ae.removeEventListener(pe,Ho),o.event.triggered=void 0,_&&(s[w]=_)),t.result}},simulate:function(t,r,s){var u=o.extend(new o.Event,s,{type:t,isSimulated:!0});o.event.trigger(u,null,r)}}),o.fn.extend({trigger:function(t,r){return this.each(function(){o.event.trigger(t,r,this)})},triggerHandler:function(t,r){var s=this[0];if(s)return o.event.trigger(t,r,s,!0)}});var ll=/\[\]$/,Bo=/\r?\n/g,ul=/^(?:submit|button|image|reset|file)$/i,fl=/^(?:input|select|textarea|keygen)/i;function ua(t,r,s,u){var p;if(Array.isArray(r))o.each(r,function(h,_){s||ll.test(t)?u(t,_):ua(t+"["+(typeof _=="object"&&_!=null?h:"")+"]",_,s,u)});else if(!s&&P(r)==="object")for(p in r)ua(t+"["+p+"]",r[p],s,u);else u(t,r)}o.param=function(t,r){var s,u=[],p=function(h,_){var D=I(_)?_():_;u[u.length]=encodeURIComponent(h)+"="+encodeURIComponent(D??"")};if(t==null)return"";if(Array.isArray(t)||t.jquery&&!o.isPlainObject(t))o.each(t,function(){p(this.name,this.value)});else for(s in t)ua(s,t[s],r,p);return u.join("&")},o.fn.extend({serialize:function(){return o.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var t=o.prop(this,"elements");return t?o.makeArray(t):this}).filter(function(){var t=this.type;return this.name&&!o(this).is(":disabled")&&fl.test(this.nodeName)&&!ul.test(t)&&(this.checked||!le.test(t))}).map(function(t,r){var s=o(this).val();return s==null?null:Array.isArray(s)?o.map(s,function(u){return{name:r.name,value:u.replace(Bo,`\r
`)}}):{name:r.name,value:s.replace(Bo,`\r
`)}}).get()}});var dl=/%20/g,pl=/#.*$/,hl=/([?&])_=[^&]*/,ml=/^(.*?):[ \t]*([^\r\n]*)$/mg,gl=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,_l=/^(?:GET|HEAD)$/,vl=/^\/\//,Go={},fa={},ko="*/".concat("*"),da=m.createElement("a");da.href=or.href;function Vo(t){return function(r,s){typeof r!="string"&&(s=r,r="*");var u,p=0,h=r.toLowerCase().match(He)||[];if(I(s))for(;u=h[p++];)u[0]==="+"?(u=u.slice(1)||"*",(t[u]=t[u]||[]).unshift(s)):(t[u]=t[u]||[]).push(s)}}function zo(t,r,s,u){var p={},h=t===fa;function _(D){var w;return p[D]=!0,o.each(t[D]||[],function(H,J){var ae=J(r,s,u);if(typeof ae=="string"&&!h&&!p[ae])return r.dataTypes.unshift(ae),_(ae),!1;if(h)return!(w=ae)}),w}return _(r.dataTypes[0])||!p["*"]&&_("*")}function pa(t,r){var s,u,p=o.ajaxSettings.flatOptions||{};for(s in r)r[s]!==void 0&&((p[s]?t:u||(u={}))[s]=r[s]);return u&&o.extend(!0,t,u),t}function El(t,r,s){for(var u,p,h,_,D=t.contents,w=t.dataTypes;w[0]==="*";)w.shift(),u===void 0&&(u=t.mimeType||r.getResponseHeader("Content-Type"));if(u){for(p in D)if(D[p]&&D[p].test(u)){w.unshift(p);break}}if(w[0]in s)h=w[0];else{for(p in s){if(!w[0]||t.converters[p+" "+w[0]]){h=p;break}_||(_=p)}h=h||_}if(h)return h!==w[0]&&w.unshift(h),s[h]}function Sl(t,r,s,u){var p,h,_,D,w,H={},J=t.dataTypes.slice();if(J[1])for(_ in t.converters)H[_.toLowerCase()]=t.converters[_];for(h=J.shift();h;)if(t.responseFields[h]&&(s[t.responseFields[h]]=r),!w&&u&&t.dataFilter&&(r=t.dataFilter(r,t.dataType)),w=h,h=J.shift(),h){if(h==="*")h=w;else if(w!=="*"&&w!==h){if(_=H[w+" "+h]||H["* "+h],!_){for(p in H)if(D=p.split(" "),D[1]===h&&(_=H[w+" "+D[0]]||H["* "+D[0]],_)){_===!0?_=H[p]:H[p]!==!0&&(h=D[0],J.unshift(D[1]));break}}if(_!==!0)if(_&&t.throws)r=_(r);else try{r=_(r)}catch(ae){return{state:"parsererror",error:_?ae:"No conversion from "+w+" to "+h}}}}return{state:"success",data:r}}o.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:or.href,type:"GET",isLocal:gl.test(or.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":ko,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":o.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(t,r){return r?pa(pa(t,o.ajaxSettings),r):pa(o.ajaxSettings,t)},ajaxPrefilter:Vo(Go),ajaxTransport:Vo(fa),ajax:function(t,r){typeof t=="object"&&(r=t,t=void 0),r=r||{};var s,u,p,h,_,D,w,H,J,ae,K=o.ajaxSetup({},r),pe=K.context||K,Je=K.context&&(pe.nodeType||pe.jquery)?o(pe):o.event,Tt=o.Deferred(),rt=o.Callbacks("once memory"),en=K.statusCode||{},qt={},Cn={},wn="canceled",vt={readyState:0,getResponseHeader:function(Mt){var kt;if(w){if(!h)for(h={};kt=ml.exec(p);)h[kt[1].toLowerCase()+" "]=(h[kt[1].toLowerCase()+" "]||[]).concat(kt[2]);kt=h[Mt.toLowerCase()+" "]}return kt==null?null:kt.join(", ")},getAllResponseHeaders:function(){return w?p:null},setRequestHeader:function(Mt,kt){return w==null&&(Mt=Cn[Mt.toLowerCase()]=Cn[Mt.toLowerCase()]||Mt,qt[Mt]=kt),this},overrideMimeType:function(Mt){return w==null&&(K.mimeType=Mt),this},statusCode:function(Mt){var kt;if(Mt)if(w)vt.always(Mt[vt.status]);else for(kt in Mt)en[kt]=[en[kt],Mt[kt]];return this},abort:function(Mt){var kt=Mt||wn;return s&&s.abort(kt),fi(0,kt),this}};if(Tt.promise(vt),K.url=((t||K.url||or.href)+"").replace(vl,or.protocol+"//"),K.type=r.method||r.type||K.method||K.type,K.dataTypes=(K.dataType||"*").toLowerCase().match(He)||[""],K.crossDomain==null){D=m.createElement("a");try{D.href=K.url,D.href=D.href,K.crossDomain=da.protocol+"//"+da.host!=D.protocol+"//"+D.host}catch{K.crossDomain=!0}}if(K.data&&K.processData&&typeof K.data!="string"&&(K.data=o.param(K.data,K.traditional)),zo(Go,K,r,vt),w)return vt;H=o.event&&K.global,H&&o.active++===0&&o.event.trigger("ajaxStart"),K.type=K.type.toUpperCase(),K.hasContent=!_l.test(K.type),u=K.url.replace(pl,""),K.hasContent?K.data&&K.processData&&(K.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&(K.data=K.data.replace(dl,"+")):(ae=K.url.slice(u.length),K.data&&(K.processData||typeof K.data=="string")&&(u+=(la.test(u)?"&":"?")+K.data,delete K.data),K.cache===!1&&(u=u.replace(hl,"$1"),ae=(la.test(u)?"&":"?")+"_="+Oo.guid+++ae),K.url=u+ae),K.ifModified&&(o.lastModified[u]&&vt.setRequestHeader("If-Modified-Since",o.lastModified[u]),o.etag[u]&&vt.setRequestHeader("If-None-Match",o.etag[u])),(K.data&&K.hasContent&&K.contentType!==!1||r.contentType)&&vt.setRequestHeader("Content-Type",K.contentType),vt.setRequestHeader("Accept",K.dataTypes[0]&&K.accepts[K.dataTypes[0]]?K.accepts[K.dataTypes[0]]+(K.dataTypes[0]!=="*"?", "+ko+"; q=0.01":""):K.accepts["*"]);for(J in K.headers)vt.setRequestHeader(J,K.headers[J]);if(K.beforeSend&&(K.beforeSend.call(pe,vt,K)===!1||w))return vt.abort();if(wn="abort",rt.add(K.complete),vt.done(K.success),vt.fail(K.error),s=zo(fa,K,r,vt),!s)fi(-1,"No Transport");else{if(vt.readyState=1,H&&Je.trigger("ajaxSend",[vt,K]),w)return vt;K.async&&K.timeout>0&&(_=n.setTimeout(function(){vt.abort("timeout")},K.timeout));try{w=!1,s.send(qt,fi)}catch(Mt){if(w)throw Mt;fi(-1,Mt)}}function fi(Mt,kt,cr,ma){var Ln,lr,Pn,ei,ti,vn=kt;w||(w=!0,_&&n.clearTimeout(_),s=void 0,p=ma||"",vt.readyState=Mt>0?4:0,Ln=Mt>=200&&Mt<300||Mt===304,cr&&(ei=El(K,vt,cr)),!Ln&&o.inArray("script",K.dataTypes)>-1&&o.inArray("json",K.dataTypes)<0&&(K.converters["text script"]=function(){}),ei=Sl(K,ei,vt,Ln),Ln?(K.ifModified&&(ti=vt.getResponseHeader("Last-Modified"),ti&&(o.lastModified[u]=ti),ti=vt.getResponseHeader("etag"),ti&&(o.etag[u]=ti)),Mt===204||K.type==="HEAD"?vn="nocontent":Mt===304?vn="notmodified":(vn=ei.state,lr=ei.data,Pn=ei.error,Ln=!Pn)):(Pn=vn,(Mt||!vn)&&(vn="error",Mt<0&&(Mt=0))),vt.status=Mt,vt.statusText=(kt||vn)+"",Ln?Tt.resolveWith(pe,[lr,vn,vt]):Tt.rejectWith(pe,[vt,vn,Pn]),vt.statusCode(en),en=void 0,H&&Je.trigger(Ln?"ajaxSuccess":"ajaxError",[vt,K,Ln?lr:Pn]),rt.fireWith(pe,[vt,vn]),H&&(Je.trigger("ajaxComplete",[vt,K]),--o.active||o.event.trigger("ajaxStop")))}return vt},getJSON:function(t,r,s){return o.get(t,r,s,"json")},getScript:function(t,r){return o.get(t,void 0,r,"script")}}),o.each(["get","post"],function(t,r){o[r]=function(s,u,p,h){return I(u)&&(h=h||p,p=u,u=void 0),o.ajax(o.extend({url:s,type:r,dataType:h,data:u,success:p},o.isPlainObject(s)&&s))}}),o.ajaxPrefilter(function(t){var r;for(r in t.headers)r.toLowerCase()==="content-type"&&(t.contentType=t.headers[r]||"")}),o._evalUrl=function(t,r,s){return o.ajax({url:t,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(u){o.globalEval(u,r,s)}})},o.fn.extend({wrapAll:function(t){var r;return this[0]&&(I(t)&&(t=t.call(this[0])),r=o(t,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&r.insertBefore(this[0]),r.map(function(){for(var s=this;s.firstElementChild;)s=s.firstElementChild;return s}).append(this)),this},wrapInner:function(t){return I(t)?this.each(function(r){o(this).wrapInner(t.call(this,r))}):this.each(function(){var r=o(this),s=r.contents();s.length?s.wrapAll(t):r.append(t)})},wrap:function(t){var r=I(t);return this.each(function(s){o(this).wrapAll(r?t.call(this,s):t)})},unwrap:function(t){return this.parent(t).not("body").each(function(){o(this).replaceWith(this.childNodes)}),this}}),o.expr.pseudos.hidden=function(t){return!o.expr.pseudos.visible(t)},o.expr.pseudos.visible=function(t){return!!(t.offsetWidth||t.offsetHeight||t.getClientRects().length)},o.ajaxSettings.xhr=function(){try{return new n.XMLHttpRequest}catch{}};var Tl={0:200,1223:204},sr=o.ajaxSettings.xhr();N.cors=!!sr&&"withCredentials"in sr,N.ajax=sr=!!sr,o.ajaxTransport(function(t){var r,s;if(N.cors||sr&&!t.crossDomain)return{send:function(u,p){var h,_=t.xhr();if(_.open(t.type,t.url,t.async,t.username,t.password),t.xhrFields)for(h in t.xhrFields)_[h]=t.xhrFields[h];t.mimeType&&_.overrideMimeType&&_.overrideMimeType(t.mimeType),!t.crossDomain&&!u["X-Requested-With"]&&(u["X-Requested-With"]="XMLHttpRequest");for(h in u)_.setRequestHeader(h,u[h]);r=function(D){return function(){r&&(r=s=_.onload=_.onerror=_.onabort=_.ontimeout=_.onreadystatechange=null,D==="abort"?_.abort():D==="error"?typeof _.status!="number"?p(0,"error"):p(_.status,_.statusText):p(Tl[_.status]||_.status,_.statusText,(_.responseType||"text")!=="text"||typeof _.responseText!="string"?{binary:_.response}:{text:_.responseText},_.getAllResponseHeaders()))}},_.onload=r(),s=_.onerror=_.ontimeout=r("error"),_.onabort!==void 0?_.onabort=s:_.onreadystatechange=function(){_.readyState===4&&n.setTimeout(function(){r&&s()})},r=r("abort");try{_.send(t.hasContent&&t.data||null)}catch(D){if(r)throw D}},abort:function(){r&&r()}}}),o.ajaxPrefilter(function(t){t.crossDomain&&(t.contents.script=!1)}),o.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(t){return o.globalEval(t),t}}}),o.ajaxPrefilter("script",function(t){t.cache===void 0&&(t.cache=!1),t.crossDomain&&(t.type="GET")}),o.ajaxTransport("script",function(t){if(t.crossDomain||t.scriptAttrs){var r,s;return{send:function(u,p){r=o("<script>").attr(t.scriptAttrs||{}).prop({charset:t.scriptCharset,src:t.url}).on("load error",s=function(h){r.remove(),s=null,h&&p(h.type==="error"?404:200,h.type)}),m.head.appendChild(r[0])},abort:function(){s&&s()}}}});var Wo=[],ha=/(=)\?(?=&|$)|\?\?/;o.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var t=Wo.pop()||o.expando+"_"+Oo.guid++;return this[t]=!0,t}}),o.ajaxPrefilter("json jsonp",function(t,r,s){var u,p,h,_=t.jsonp!==!1&&(ha.test(t.url)?"url":typeof t.data=="string"&&(t.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&ha.test(t.data)&&"data");if(_||t.dataTypes[0]==="jsonp")return u=t.jsonpCallback=I(t.jsonpCallback)?t.jsonpCallback():t.jsonpCallback,_?t[_]=t[_].replace(ha,"$1"+u):t.jsonp!==!1&&(t.url+=(la.test(t.url)?"&":"?")+t.jsonp+"="+u),t.converters["script json"]=function(){return h||o.error(u+" was not called"),h[0]},t.dataTypes[0]="json",p=n[u],n[u]=function(){h=arguments},s.always(function(){p===void 0?o(n).removeProp(u):n[u]=p,t[u]&&(t.jsonpCallback=r.jsonpCallback,Wo.push(u)),h&&I(p)&&p(h[0]),h=p=void 0}),"script"}),N.createHTMLDocument=function(){var t=m.implementation.createHTMLDocument("").body;return t.innerHTML="<form></form><form></form>",t.childNodes.length===2}(),o.parseHTML=function(t,r,s){if(typeof t!="string")return[];typeof r=="boolean"&&(s=r,r=!1);var u,p,h;return r||(N.createHTMLDocument?(r=m.implementation.createHTMLDocument(""),u=r.createElement("base"),u.href=m.location.href,r.head.appendChild(u)):r=m),p=xt.exec(t),h=!s&&[],p?[r.createElement(p[1])]:(p=cn([t],r,h),h&&h.length&&o(h).remove(),o.merge([],p.childNodes))},o.fn.load=function(t,r,s){var u,p,h,_=this,D=t.indexOf(" ");return D>-1&&(u=li(t.slice(D)),t=t.slice(0,D)),I(r)?(s=r,r=void 0):r&&typeof r=="object"&&(p="POST"),_.length>0&&o.ajax({url:t,type:p||"GET",dataType:"html",data:r}).done(function(w){h=arguments,_.html(u?o("<div>").append(o.parseHTML(w)).find(u):w)}).always(s&&function(w,H){_.each(function(){s.apply(this,h||[w.responseText,H,w])})}),this},o.expr.pseudos.animated=function(t){return o.grep(o.timers,function(r){return t===r.elem}).length},o.offset={setOffset:function(t,r,s){var u,p,h,_,D,w,H,J=o.css(t,"position"),ae=o(t),K={};J==="static"&&(t.style.position="relative"),D=ae.offset(),h=o.css(t,"top"),w=o.css(t,"left"),H=(J==="absolute"||J==="fixed")&&(h+w).indexOf("auto")>-1,H?(u=ae.position(),_=u.top,p=u.left):(_=parseFloat(h)||0,p=parseFloat(w)||0),I(r)&&(r=r.call(t,s,o.extend({},D))),r.top!=null&&(K.top=r.top-D.top+_),r.left!=null&&(K.left=r.left-D.left+p),"using"in r?r.using.call(t,K):ae.css(K)}},o.fn.extend({offset:function(t){if(arguments.length)return t===void 0?this:this.each(function(p){o.offset.setOffset(this,t,p)});var r,s,u=this[0];if(u)return u.getClientRects().length?(r=u.getBoundingClientRect(),s=u.ownerDocument.defaultView,{top:r.top+s.pageYOffset,left:r.left+s.pageXOffset}):{top:0,left:0}},position:function(){if(this[0]){var t,r,s,u=this[0],p={top:0,left:0};if(o.css(u,"position")==="fixed")r=u.getBoundingClientRect();else{for(r=this.offset(),s=u.ownerDocument,t=u.offsetParent||s.documentElement;t&&(t===s.body||t===s.documentElement)&&o.css(t,"position")==="static";)t=t.parentNode;t&&t!==u&&t.nodeType===1&&(p=o(t).offset(),p.top+=o.css(t,"borderTopWidth",!0),p.left+=o.css(t,"borderLeftWidth",!0))}return{top:r.top-p.top-o.css(u,"marginTop",!0),left:r.left-p.left-o.css(u,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){for(var t=this.offsetParent;t&&o.css(t,"position")==="static";)t=t.offsetParent;return t||We})}}),o.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(t,r){var s=r==="pageYOffset";o.fn[t]=function(u){return Ie(this,function(p,h,_){var D;if(S(p)?D=p:p.nodeType===9&&(D=p.defaultView),_===void 0)return D?D[r]:p[h];D?D.scrollTo(s?D.pageXOffset:_,s?_:D.pageYOffset):p[h]=_},t,u,arguments.length)}}),o.each(["top","left"],function(t,r){o.cssHooks[r]=$(N.pixelPosition,function(s,u){if(u)return u=Y(s,r),ir.test(u)?o(s).position()[r]+"px":u})}),o.each({Height:"height",Width:"width"},function(t,r){o.each({padding:"inner"+t,content:r,"":"outer"+t},function(s,u){o.fn[u]=function(p,h){var _=arguments.length&&(s||typeof p!="boolean"),D=s||(p===!0||h===!0?"margin":"border");return Ie(this,function(w,H,J){var ae;return S(w)?u.indexOf("outer")===0?w["inner"+t]:w.document.documentElement["client"+t]:w.nodeType===9?(ae=w.documentElement,Math.max(w.body["scroll"+t],ae["scroll"+t],w.body["offset"+t],ae["offset"+t],ae["client"+t])):J===void 0?o.css(w,H,D):o.style(w,H,J,D)},r,_?p:void 0,_)}})}),o.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(t,r){o.fn[r]=function(s){return this.on(r,s)}}),o.fn.extend({bind:function(t,r,s){return this.on(t,null,r,s)},unbind:function(t,r){return this.off(t,null,r)},delegate:function(t,r,s,u){return this.on(r,t,s,u)},undelegate:function(t,r,s){return arguments.length===1?this.off(t,"**"):this.off(r,t||"**",s)},hover:function(t,r){return this.on("mouseenter",t).on("mouseleave",r||t)}}),o.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(t,r){o.fn[r]=function(s,u){return arguments.length>0?this.on(r,null,s,u):this.trigger(r)}});var xl=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;o.proxy=function(t,r){var s,u,p;if(typeof r=="string"&&(s=t[r],r=t,t=s),!!I(t))return u=l.call(arguments,2),p=function(){return t.apply(r||this,u.concat(l.call(arguments)))},p.guid=t.guid=t.guid||o.guid++,p},o.holdReady=function(t){t?o.readyWait++:o.ready(!0)},o.isArray=Array.isArray,o.parseJSON=JSON.parse,o.nodeName=b,o.isFunction=I,o.isWindow=S,o.camelCase=v,o.type=P,o.now=Date.now,o.isNumeric=function(t){var r=o.type(t);return(r==="number"||r==="string")&&!isNaN(t-parseFloat(t))},o.trim=function(t){return t==null?"":(t+"").replace(xl,"$1")};var Ml=n.jQuery,Al=n.$;return o.noConflict=function(t){return n.$===o&&(n.$=Al),t&&n.jQuery===o&&(n.jQuery=Ml),o},typeof i>"u"&&(n.jQuery=n.$=o),o})}(kr)),kr.exports}var s_=o_();const qc=r_(s_),ci=new Mf,Un=document.getElementById("game_view"),yo=document.getElementById("opening_screen"),yn=document.getElementById("play_button"),c_=document.getElementById("menu_actions"),xr=document.getElementById("help_button"),jc=document.getElementById("help_panel"),Kc=document.getElementById("help_back"),l_=document.getElementById("replay"),u_=document.getElementById("main_menu_button"),f_=document.getElementById("final_score"),Ga=document.getElementById("death_note"),d_=document.getElementById("version_label"),Kt=document.getElementById("record_button"),uc=document.getElementById("speech_transcript"),ro=document.getElementById("camera_tool"),p_=document.getElementById("camera_readout"),ao=document.getElementById("camera_adjustments"),oo=document.getElementById("camera_fov_slider"),h_=document.getElementById("camera_fov_value");let On=!1,Yc=!1;const so=document.getElementById("game_over"),co=document.getElementById("current_score"),m_=document.getElementById("console_text"),ka=document.getElementById("music_icon");document.getElementById("autoplayer");const gr=window.matchMedia("(any-pointer: coarse), (max-width: 760px)");let Zr="-999";performance.now();const $n=["red","orange","yellow","green","blue","purple","pink","black","white","gray"],Co=uo($n),$c=["red","orange","yellow","pink","white","gray"];yo.style.backgroundColor=Co;yn.style.backgroundColor=$c.includes(Co)?"black":"white";yn.style.color=$c.includes(Co)?"white":"black";d_.style.color=yn.style.backgroundColor;xr.style.backgroundColor=yn.style.backgroundColor;xr.style.color=yn.style.color;function wo(e){jc.hidden=!e,c_.inert=e,xr.setAttribute("aria-expanded",String(e)),e?Kc.focus():xr.focus()}xr.addEventListener("click",()=>wo(!0));Kc.addEventListener("click",()=>wo(!1));document.addEventListener("keydown",e=>{e.key==="Escape"&&!jc.hidden&&wo(!1)});let Sn=[];for(let e=0;e<$n.length;e++)Sn.push(new ai({color:$n[e],name:$n[e]}));const Mr=new Map([["red",Sn[0]],["orange",Sn[1]],["yellow",Sn[2]],["green",Sn[3]],["blue",Sn[4]],["purple",Sn[5]],["pink",Sn[6]],["black",Sn[7]],["white",Sn[8]],["gray",Sn[9]]]),g_=new Map([["LLL_Wall",-6],["LL_Wall",-4],["L_Wall",-2],["Wall",0],["R_Wall",2],["RR_Wall",4],["RRR_Wall",6]]),__=new Mg,lo=Array.from(g_.keys()),v_=lo.length,$i=[];let Va;for(let e=0;e<v_;e++)__.load("objs/"+lo[e]+".glb",function(n){Va=n.scene.children[0],Va.position.set(0,1,-10),$i.push(Va)},void 0,function(n){console.log("fail!"),console.error(n),console.log("objs/"+lo[e]+".glb")});console.log("all walls array:");console.log($i);const E_=new Uc;let Zc=E_.load("textures/pixel sky.jpg");Zc.colorSpace=yi;ci.background=Zc;const lt=new Wi(40,window.innerWidth/window.innerHeight,.01,1e3);lt.position.x=0;lt.position.y=6.6;lt.position.z=23;lt.rotation.x=-16;lt.rotation.x=0;lt.rotation.x=0;const Li=new cg;Un.appendChild(Li.domElement);const Si=new ug(lt,Li.domElement);Si.update();const S_=709/1216,T_=76,x_=.8061111333259299;function M_(e,n){const i=bi.degToRad(-15.4);lt.position.set(0,9,24.5),lt.rotation.set(i,0,0),Si.target.set(0,0,24.5-9/Math.tan(-i));const a=bi.degToRad(T_/2);lt.fov=bi.radToDeg(2*Math.atan(Math.tan(a)*S_/lt.aspect)),lt.zoom=1,lt.updateProjectionMatrix(),lt.updateMatrixWorld(!0);const c=(1-new nt(0,.5,10).project(lt).y)/2,l=-(x_-c)*n;lt.setViewOffset(e,n,0,l,e,n),Zi.scale.y=38/30,Zi.position.z=4}let za=!1;function aa(){const e=Math.max(1,Un.clientWidth),n=Math.max(1,Un.clientHeight);if(lt.aspect=e/n,Yc){Si.enabled=!1;const i=lt.view;i!=null&&i.enabled&&lt.setViewOffset(e,n,i.offsetX*e/i.fullWidth,i.offsetY*n/i.fullHeight,e,n),lt.updateProjectionMatrix(),Li.setSize(e,n);return}if(Si.enabled=!gr.matches,lt.clearViewOffset(),gr.matches&&lt.aspect<1)M_(e,n),za=!0;else{za&&(lt.position.set(0,6.6,23),Si.target.set(0,0,0),Si.update(),Zi.scale.y=1,Zi.position.z=0,za=!1),lt.fov=40;const i=gr.matches?16/9:4/3;lt.zoom=Math.min(1,lt.aspect/i)}lt.updateProjectionMatrix(),Li.setSize(e,n)}const A_=new Mo(16,30),b_=new ai({color:"#B6FE80",side:bn}),Zi=new Rn(A_,b_);Zi.rotation.x=-1.5708;ci.add(Zi);aa();window.addEventListener("resize",aa);gr.addEventListener("change",aa);window.ResizeObserver&&new ResizeObserver(aa).observe(Un);const R_=new Ao(1,1,1);let Qc=Mr.get("red");Qc.name="red";let Fn=new Rn(R_,Qc);Fn.position.set(0,.5,10);ci.add(Fn);function uo(e){if(e.length===0)return;const n=Math.floor(Math.random()*e.length);return e[n]}let Jt=[];function y_(){let e;e=uo($i).clone(),e.position.set(0,1,-10),e.material=uo(Sn),ci.add(e),Jt.push(e),console.log("Spawned wall: "+e.name+" | Wall color: "+e.material.name)}function fc(e){let n;return e.name=="LLL_Wall"?n=-6:e.name=="LL_Wall"?n=-4:e.name=="L_Wall"?n=-2:e.name=="Wall"?n=0:e.name=="R_Wall"?n=2:e.name=="RR_Wall"?n=4:e.name=="RRR_Wall"&&(n=6),n}let gn=!1,rn=!1;const oa=new Rf;let Qr=0,Vr=0;const Jc=3,C_=10,w_=.1,L_=6,Lo=1.8,P_=.005,D_=2.2;let Jr=Jc,zr=0,_r=0,Po=Lo,fo,ea=!0;function el(e){y_(),zr++,Po=Math.min(D_,Lo+(zr-1)*P_);const n=Math.max(L_,C_-(zr-1)*w_);Jr=e+n,ea=!0}function tl(){Jr=Jc,Po=Lo,zr=0,fo=void 0,ea=!0}function I_(){if(gn){if(rn==!1&&(Vr=Math.min(oa.getDelta(),.1),$i.length>0&&(Qr+=Vr),Qr>=Jr&&$i.length>0&&el(Jr),Jt.length>0)){ea==!0&&(fo=fc(Jt[0]),console.log(fo),ea=!1);for(let e=0;e<Jt.length;e++)Jt[e].position.z+=Po*Vr;!On&&Jt[0].position.z>10&&Jt[0].position.z<11.5&&(Fn.position.x!=fc(Jt[0])||Fn.material.name!=Jt[0].material.name)&&N_(Jt[0].material.name),Jt[0].position.z>12&&(console.log("Wall array length is: "),console.log(Jt.length),ci.remove(Jt[0]),Jt.shift(),On||(_r++,ri&&sl(vo)),co.innerHTML=_r)}co.innerHTML=_r,Li.render(ci,lt)}}Li.setAnimationLoop(I_);function N_(e){rn=!0,Un.inert=!0,Uo(),Di(),ri&&sl(Eo),so.style.backgroundColor=e,f_.textContent="Final score: "+_r,Ga.hidden=Zr==="-999",Ga.textContent=Ga.hidden?"":Zr,so.hidden=!1,qc("#game_over").stop(!0,!0).fadeIn("slow")}function nl(){Uo(),Di(),oi=null,Pi=!1;for(const e of Jt)ci.remove(e);Jt.length=0,Qr=0,Vr=0,tl(),_r=0,co.textContent="0",Zr="-999",hn("",""),Fn.position.set(0,.5,10),Fn.material=Mr.get("red"),Kt.style.setProperty("--ring-color","red"),rn=!1}function il(){qc("#game_over").stop(!0,!0).hide(),so.hidden=!0}l_.addEventListener("click",()=>{rn&&(nl(),il(),No())});u_.addEventListener("click",()=>{rn&&(gn=!1,nl(),il(),Qi=!1,yo.hidden=!1,Un.inert=!0,yn.disabled=!1,oa.stop(),Or!=null&&Or.isPlaying&&Or.pause(),yn.focus())});function po(e){!gn||rn||On||(Fn.position.x=Math.max(-6,Math.min(6,Fn.position.x+e)))}function U_(e){return!gn||rn||!Mr.has(e)?!1:(Fn.material=Mr.get(e),Kt.style.setProperty("--ring-color",e),!0)}let oi=null;Un.addEventListener("pointerdown",e=>{!gn||rn||On||!e.isPrimary||e.button!==0||e.target.closest("button, #camera_tool")||e.pointerType==="mouse"&&!gr.matches||(oi={id:e.pointerId,x:e.clientX,y:e.clientY})});Un.addEventListener("pointercancel",()=>{oi=null});Un.addEventListener("pointerup",e=>{if(!oi||oi.id!==e.pointerId)return;const n=oi;if(oi=null,Math.hypot(e.clientX-n.x,e.clientY-n.y)>12)return;const i=Li.domElement.getBoundingClientRect(),a=e.clientX<i.left+i.width/2?-1:1;po(a)});document.addEventListener("keyup",e=>{const n=e.key.toLowerCase();n==="a"||n==="arrowleft"?po(-1):(n==="d"||n==="arrowright")&&po(1)});const Do=window.SpeechRecognition||window.webkitSpeechRecognition,O_=`#JSGF V1.0; grammar colors; public <color> = ${$n.join(" | ")};`;console.log("grammar (disabled for MDN-style recognition)");console.log(O_);let Wr="";$n.forEach((e,n)=>{console.log(e,n),n!=$n.length-1?Wr+=`<span style="font-size: 1em;"> ${$n[n]}, </span>`:Wr+=`<span style="font-size: 1em;"> ${$n[n]} </span>`,console.log(Wr)});m_.innerHTML="Colors:"+Wr;const Io=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,F_=4500,Wa=Io?1e4:2500,H_=750;let tn=null,Qi=!1,jn=null,ho=null;function Ti(e){Kt.style.setProperty("--ring-color",Fn.material.name),Kt.classList.toggle("listening",e),Kt.classList.toggle("natural-listening",e&&Io),Kt.setAttribute("aria-pressed",String(e))}function Ri(e){Kt.classList.toggle("starting",e),Kt.setAttribute("aria-busy",String(e))}function mo(e){Qi=!1,yn.disabled=!1,window.alert(e)}function No(){gn=!0,Qi=!1,yo.hidden=!0,Un.inert=!1,yn.blur(),oa.start()}const B_=new Map([["grey","gray"],["read","red"]]);function G_(e){const n=e[0].transcript.toLowerCase().replace(/[^a-z]+/g," ").trim(),i=B_.get(n)??n;return Mr.has(i)?i:null}function hn(e,n){clearTimeout(ho),ho=null,uc.textContent=e,uc.dataset.state=n}function k_(e){return{"no-speech":"No speech detected — browser reported no-speech.",aborted:"Recording cancelled.","audio-capture":"Microphone audio could not be captured.","not-allowed":"Microphone access denied or blocked.","service-not-allowed":"Speech recognition service is not allowed.",network:"Speech recognition network error.","language-not-supported":"Recognition does not support English (US).","bad-grammar":"Speech grammar was rejected.","phrases-not-supported":"Speech recognition service rejected contextual phrases."}[e]||"Speech recognition error: "+e}function rl(e,n){if(e.feedback)return;const i=e.failure||(e.noSpeech?"No speech detected — browser reported no-speech.":e.speechDetected||e.undetermined?"Indeterminate — speech could not be recognized.":e.audioStartedAt===null&&e.captureEvidenceAt===null?"No result — microphone capture was not confirmed.":"No result — recognition ended without returning text.");hn(i,"error")}function V_(e,n){e.resultProcessed||!e.transcript||!gn||rn||(e.resultProcessed=!0,n&&U_(n)?(console.log("Player color: "+n),e.feedback={message:'Heard: "'+e.commandTranscript+'" · Color: '+n,state:"success"}):(console.log("Unknown word: "+e.transcript),e.feedback={message:'Heard: "'+e.commandTranscript+'" · Not a supported color',state:"error"}))}function z_(e,n){const i=e.commandTranscript||(e.noSpeech&&!e.speechDetected&&!e.undetermined?"no words said":"Indeterminate");console.log("Voice command: "+i)}function W_(e){const n=l=>l===null?null:Math.round(l-e.requestedAt),i=e.audioStartedAt!==null&&e.audioEndedAt!==null,a=e.audioStartedAt??e.readyAt,c=e.audioEndedAt??e.stopRequestedAt??e.finishedAt;console.log("Speech timing (ms):",{recognitionStartCallMs:n(e.startCalledAt),serviceStartMs:n(e.serviceStartedAt),microphoneStartupMs:n(e.audioStartedAt),microphoneStartupEstimateMs:e.audioStartedAt===null?n(e.readyAt):null,readySource:e.readySource,captureDurationMs:i?Math.max(0,Math.round(e.audioEndedAt-e.audioStartedAt)):null,captureDurationEstimateMs:!i&&a!==null?Math.max(0,Math.round(c-a)):null,speechDetectedMs:n(e.speechStartedAt),resultMs:n(e.resultAt),audioEndMs:n(e.audioEndedAt),stopRequestedMs:n(e.stopRequestedAt),sessionEndMs:n(e.finishedAt),browserError:e.browserError,outcome:e.commandTranscript||e.failure||(e.noSpeech?"no-speech":"no result")})}function Ji(e,{abort:n=!1}={}){if(tn===e){if(tn=null,e.finishedAt=performance.now(),clearTimeout(e.watchdog),clearTimeout(e.listenTimer),clearTimeout(e.audioStartFallback),Ri(!1),Ti(!1),e.mode==="record"&&(z_(e),W_(e),rl(e)),n&&e.recognition){jn===e.recognition&&(jn=null);try{e.recognition.abort()}catch(i){console.log("Could not stop speech recognition:",i)}}e.mode==="permission"&&Qi&&mo("Microphone access did not start. Check permissions and tap Play to retry.")}}function vr(e,n){clearTimeout(e.watchdog),e.watchdog=setTimeout(()=>{tn===e&&(e.failure||(e.failure=e.ready||e.captureEvidenceAt!==null?"Recognition timed out while processing.":"Microphone did not start in time."),Ji(e,{abort:!0}))},n)}function go(e){if(!(tn!==e||e.stopping||e.audioEndedAt!==null)){if(e.stopping=!0,e.stopRequestedAt=performance.now(),clearTimeout(e.audioStartFallback),clearTimeout(e.listenTimer),clearTimeout(e.watchdog),Ri(!1),Ti(!1),!e.recognition||!e.ready&&e.captureEvidenceAt===null){e.failure="Recording ended before the microphone was ready.",Ji(e,{abort:!0});return}!e.feedback&&e.mode==="record"&&hn("Processing speech…","processing");try{vr(e,1500),e.recognition.stop()}catch(n){e.failure="Could not finish recording"+(n!=null&&n.name?" ("+n.name+")":"")+".",Ji(e,{abort:!0})}}}function X_(e){if(!(tn!==e||rn))try{jn||(jn=new Do,jn.continuous=!1,jn.lang="en-US",jn.interimResults=!1,jn.maxAlternatives=1);const n=jn;e.recognition=n;const i=()=>tn===e,a=c=>{if(!i()||e.mode!=="record"||e.stopping||e.audioEndedAt!==null)return;const l=performance.now();c!=="service-start fallback"&&(e.captureEvidenceAt??(e.captureEvidenceAt=l));const f=e.ready&&c==="audiostart"&&e.readySource!=="audiostart";if(e.ready&&!f){e.readySource==="service-start fallback"&&c!=="service-start fallback"&&(e.readySource=c+" (after estimated start)",!e.feedback&&!e.speechEnded&&hn("Listening…","listening"));return}e.ready=!0,e.readyAt=l,e.readySource=c,clearTimeout(e.audioStartFallback),clearTimeout(e.watchdog),clearTimeout(e.listenTimer),Ri(!1),f&&(Ti(!1),Kt.offsetWidth),Ti(!0),!e.feedback&&!e.speechEnded&&hn(c==="service-start fallback"?"Listening… (audio start unconfirmed)":"Listening…","listening"),e.listenTimer=setTimeout(()=>go(e),Wa)};n.onstart=()=>{!i()||e.failure||(e.mode==="permission"?(No(),vr(e,1500),n.abort()):(e.serviceStartedAt??(e.serviceStartedAt=performance.now()),!e.ready&&e.audioEndedAt===null&&!e.stopping&&(!e.feedback&&!e.speechEnded&&hn("Starting microphone… waiting for audio","starting"),clearTimeout(e.audioStartFallback),e.audioStartFallback=setTimeout(()=>a("service-start fallback"),H_))))},n.onaudiostart=()=>{!i()||e.mode!=="record"||(e.audioStartedAt??(e.audioStartedAt=performance.now()),a("audiostart"))},n.onsoundstart=()=>{i()&&e.mode==="record"&&a("soundstart")},n.onspeechstart=()=>{i()&&e.mode==="record"&&(e.speechStartedAt??(e.speechStartedAt=performance.now()),e.speechDetected=!0,a("speechstart"),!e.feedback&&!e.stopping&&hn("Listening… speech detected","listening"))},n.onspeechend=()=>{i()&&e.mode==="record"&&(e.speechEnded=!0,e.captureEvidenceAt??(e.captureEvidenceAt=performance.now()),!e.feedback&&!e.failure&&hn("Processing speech…","processing"),go(e))},n.onnomatch=()=>{i()&&e.mode==="record"&&(e.undetermined=!0,e.feedback||hn("Indeterminate — speech could not be recognized.","error"))},n.onresult=c=>{if(!i()||e.mode!=="record"||!gn||rn)return;const l=c.results[0];if(!(l!=null&&l.length)||e.resultProcessed)return;e.resultAt??(e.resultAt=performance.now()),e.captureEvidenceAt??(e.captureEvidenceAt=e.resultAt),e.speechDetected=!0;const f=l[0].transcript.trim(),d=f;if(d&&(e.commandTranscript=d),f&&(e.transcript=f,Zr='🎙️ Your last words were: "'+f+'" ... 🪦'),!d){e.undetermined=!0;return}hn('Evaluating: "'+d+'"',"evaluating"),V_(e,G_(l)),e.feedback||(e.feedback={message:'Heard: "'+d+'" · No color recognized',state:"error"});const g=l[0].confidence;Number.isFinite(g)&&g>0&&g<=1&&(e.feedback.message+=" · Transcript confidence: "+Math.round(g*100)+"%"),ho=setTimeout(()=>{hn(e.feedback.message,e.feedback.state)},250)},n.onaudioend=()=>{if(i()&&e.mode==="record"&&e.audioEndedAt===null){e.audioEndedAt=performance.now(),e.captureEvidenceAt??(e.captureEvidenceAt=e.audioEndedAt),clearTimeout(e.audioStartFallback),clearTimeout(e.listenTimer),Ri(!1),Ti(!1),!e.feedback&&!e.undetermined&&!e.failure&&hn("Processing speech…","processing");const c=e.readyAt===null?Wa:Math.max(0,Wa-(e.audioEndedAt-e.readyAt));vr(e,e.failure?1500:c+1500)}},n.onend=()=>Ji(e),n.onerror=c=>{i()&&(console.log("Error occurred in recognition:",c.error),e.browserError=c.error,c.error==="no-speech"?e.noSpeech=!0:e.undetermined=!0,e.failure=k_(c.error),e.stopping=!0,clearTimeout(e.listenTimer),clearTimeout(e.audioStartFallback),Ri(!1),Ti(!1),e.mode==="record"&&rl(e,!0),vr(e,1500))},e.startCalledAt=performance.now(),n.start()}catch(n){console.log("Could not start speech recognition:",n),e.failure="Could not start speech recognition"+(n!=null&&n.name?" ("+n.name+")":"")+".",Ji(e,{abort:!0})}}function al(e){if(!Do||tn||rn)return;const n={mode:e,recognition:null,transcript:"",commandTranscript:"",speechDetected:!1,speechEnded:!1,undetermined:!1,noSpeech:!1,ready:!1,stopping:!1,resultProcessed:!1,feedback:null,failure:"",requestedAt:performance.now(),startCalledAt:null,serviceStartedAt:null,audioStartedAt:null,captureEvidenceAt:null,readyAt:null,readySource:null,speechStartedAt:null,resultAt:null,audioEndedAt:null,stopRequestedAt:null,finishedAt:null,browserError:null,audioStartFallback:null};tn=n,vr(n,F_),e==="record"&&(hn("Starting microphone…","starting"),Ri(!0)),X_(n)}function ol(){if(!(!gn||rn||On)){if((tn==null?void 0:tn.mode)==="record"){go(tn);return}tn||al("record")}}function Uo(){tn&&(tn.failure="Recording cancelled.",Ji(tn,{abort:!0})),Ri(!1),Ti(!1)}function ta(){const e=lt.position,n=lt.rotation,i=c=>bi.radToDeg(n[c]).toFixed(1),a=lt.getEffectiveFOV().toFixed(1);p_.textContent=`Position  X ${e.x.toFixed(2)}  Y ${e.y.toFixed(2)}  Z ${e.z.toFixed(2)}
Angle °   X ${i("x")}  Y ${i("y")}  Z ${i("z")}
FOV       ${a}°`,oo.value=a,h_.textContent=a+"°"}function q_(){for(const e of Jt)ci.remove(e);Jt.length=0,Qr=0,tl(),$i.length&&el(0),oa.start()}function j_(){!gn||rn||On||(Uo(),On=!0,Yc=!0,Si.enabled=!1,oi=null,q_(),ro.hidden=!1,ro.classList.add("editing"),ao.hidden=!1,ta())}ao.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||!On)return;if(n.id==="camera_done"){On=!1,ao.hidden=!0,ro.classList.remove("editing"),ta(),Kt.focus({preventScroll:!0});return}const{cameraKind:i,cameraAxis:a,cameraDelta:c}=n.dataset;if(!["x","y","z"].includes(a))return;const l=Number(c);i==="position"?lt.position[a]+=l:i==="rotation"&&(lt.rotation[a]+=bi.degToRad(l)),lt.updateMatrixWorld(!0),ta()});oo.addEventListener("input",()=>{if(!On)return;const e=Number(oo.value);!Number.isFinite(e)||e<10||e>150||(lt.fov=e,lt.zoom=1,lt.updateProjectionMatrix(),ta())});let _o=null,zi=null,Pi=!1;function Di(){clearTimeout(_o),_o=null,zi=null}Kt.addEventListener("pointerdown",e=>{var n;!gn||rn||!e.isPrimary||e.button!==0||(Di(),Pi=!1,zi={id:e.pointerId,x:e.clientX,y:e.clientY},(n=Kt.setPointerCapture)==null||n.call(Kt,e.pointerId),_o=setTimeout(()=>{Pi=!0,Di(),j_()},1500))});Kt.addEventListener("pointermove",e=>{!zi||zi.id!==e.pointerId||Math.hypot(e.clientX-zi.x,e.clientY-zi.y)>20&&(Pi=!0,Di())});Kt.addEventListener("pointerup",Di);Kt.addEventListener("pointercancel",()=>{Pi=!0,Di()});Kt.addEventListener("contextmenu",e=>e.preventDefault());Kt.addEventListener("click",()=>{if(Pi){Pi=!1;return}ol()});document.addEventListener("keydown",e=>{if(e.code==="Space"&&gn&&!rn){e.preventDefault(),e.repeat||ol();return}e.target instanceof HTMLButtonElement||(e.key==="ArrowLeft"||e.key==="ArrowRight")&&e.preventDefault()});yn.addEventListener("click",async()=>{var e;if(!(gn||Qi||tn)){if(!Do){mo("Speech recognition is not available in this browser. Open Coloral in a browser that supports speech recognition and try again.");return}if(Qi=!0,yn.disabled=!0,Io&&((e=navigator.mediaDevices)!=null&&e.getUserMedia)){try{navigator.audioSession&&(navigator.audioSession.type="play-and-record")}catch(n){console.info("Audio session configuration unavailable:",n)}So();try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(i=>i.stop()),No()}catch(n){console.log("Microphone permission failed:",n),mo("Microphone access is required. Allow microphone access in your browser and tap Play to retry.")}}else So(),al("permission")}});let Bi,Or,vo,Eo,ri=!0;const dc=new Af,K_=!1;function Y_(){}function So(){try{Bi||(Bi=new bf,lt.add(Bi),vo=new Ps(Bi),Eo=new Ps(Bi),dc.load("audio/23. OK_Button_Variation.wav",e=>vo.setBuffer(e)),dc.load("audio/Reject Sound.wav",e=>Eo.setBuffer(e))),Bi.context.resume().then(Y_).catch(console.warn)}catch(e){console.warn("Game audio unavailable:",e)}}function sl(e){if(!(!ri||!(e!=null&&e.buffer)))try{e.isPlaying&&e.stop(),e.play()}catch(n){console.warn("Could not play sound effect:",n)}}ka.addEventListener("click",()=>{ri=!ri,ka.textContent=ri?"🔊":"🔇",ka.setAttribute("aria-pressed",String(ri)),ri&&So()});
