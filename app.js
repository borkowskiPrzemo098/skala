var Cv=Object.defineProperty;var Tm=(s,t)=>{for(var e in t)Cv(s,e,{get:t[e],enumerable:!0})};var Vr={};Tm(Vr,{AU:()=>Pv,EPS:()=>po,G0:()=>nh,GAL_C:()=>Li,GAL_N:()=>Ji,GAL_Y:()=>Dv,GM:()=>go,LY:()=>Lv,MASY:()=>Ss,PC:()=>Iv,PLANETY:()=>ei,RAD:()=>Cn,RO:()=>mo,ROK:()=>Br,doThree:()=>pi,energia:()=>zv,interp:()=>Pm,jasnosc:()=>ef,kepler:()=>Rm,kierunek:()=>$i,kolumna:()=>of,krok:()=>sh,ksiezyc:()=>af,latOdJ2000:()=>xo,lej:()=>cf,nachylenie:()=>rf,objetosc:()=>Gr,orbita:()=>$s,plywy:()=>sf,predkoscFali:()=>Nv,profilFali:()=>Uv,promienWiatru:()=>vo,rownik:()=>Qs,skalaEF:()=>hf,spadekCisnienia:()=>lf,spadekW:()=>Ov,stanDnia:()=>ih,temperatura:()=>nf,wiatr:()=>Fv,zElementow:()=>Cm});var Pv=149597870700,Iv=0x6da012f95c9e88,Lv=9460730472580800,go=4*Math.PI**2,Br=365.25,Cn=Math.PI/180,po=23.43928*Cn,Em={merkury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,149472.67411175,.16047689,-.12534081],wenus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,58517.81538729,.00268329,-.27769418],ziemia:[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,19140.30268499,.44441088,-.29257343],jowisz:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,1222.49362201,-.41897216,-.28867794],uran:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,428.48202785,.40805281,.04240589],neptun:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,218.45945325,-.32241464,-.00508664]},ei=Object.keys(Em),Ss=[16601e-11,24478e-10,30404e-10,32272e-11,95479e-8,28589e-8,43662e-9,51514e-9],Rm=(s,t)=>{let e=s+t*Math.sin(s);for(let n=0;n<12;n++){let i=(e-t*Math.sin(e)-s)/(1-t*Math.cos(e));if(e-=i,Math.abs(i)<1e-13)break}return e};function Cm(s,t,e,n,i,r,a){let o=Rm(r,t),l=Math.cos(o),c=Math.sin(o),h=Math.sqrt(1-t*t),d=Math.sqrt(a/s**3),u=1-t*l,f=s*(l-t),p=s*h*c,v=-s*d*c/u,g=s*d*h*l/u,m=Math.cos(n),_=Math.sin(n),M=Math.cos(i),y=Math.sin(i),A=Math.cos(e),b=Math.sin(e),x=[M*m-y*_*A,M*_+y*m*A,y*b],S=[-y*m-M*_*A,-y*_+M*m*A,M*b];return{p:x.map((I,E)=>I*f+S[E]*p),v:x.map((I,E)=>I*v+S[E]*g)}}function ih(s){let t=s/100,e=new Float64Array(54);return ei.forEach((n,i)=>{let[r,a,o,l,c,h,d,u,f]=Em[n],p=(c+u*t)*Cn,v=(h+f*t)*Cn,g=(l+d*t)*Cn,m=Cm(r,a,o*Cn,v,p-v,(g-p)%(2*Math.PI),go*(1+Ss[i]));e.set([...m.p,...m.v],(i+1)*6)}),e}var Ki=new Float64Array(27);function Am(s,t){Ki.fill(0);for(let e=0;e<9;e++)for(let n=e+1;n<9;n++){let i=e*6,r=n*6,a=s[r]-s[i],o=s[r+1]-s[i+1],l=s[r+2]-s[i+2],c=a*a+o*o+l*l,h=go/(c*Math.sqrt(c)),d=h*(n?Ss[n-1]:t),u=h*(e?Ss[e-1]:t);Ki[e*3]+=a*d,Ki[e*3+1]+=o*d,Ki[e*3+2]+=l*d,Ki[n*3]-=a*u,Ki[n*3+1]-=o*u,Ki[n*3+2]-=l*u}}function sh(s,t,e){let n=0,i=Math.sign(e),r=Math.abs(e),a=0;for(;n<r-1e-15&&a++<4e3;){let o=.02;for(let c=1;c<9;c++){let h=c*6,d=Math.hypot(s[h]-s[0],s[h+1]-s[1],s[h+2]-s[2]);o=Math.min(o,.012*Math.sqrt(d**3/Math.max(t,.05)))}o=Math.min(o,r-n);let l=o*i;Am(s,t);for(let c=0;c<9;c++)for(let h=0;h<3;h++)s[c*6+3+h]+=Ki[c*3+h]*l/2,s[c*6+h]+=s[c*6+3+h]*l;Am(s,t);for(let c=0;c<9;c++)for(let h=0;h<3;h++)s[c*6+3+h]+=Ki[c*3+h]*l/2;n+=o}return s}function zv(s,t){let e=0;for(let n=0;n<9;n++){let i=n?Ss[n-1]:t,r=n*6;e+=.5*i*(s[r+3]**2+s[r+4]**2+s[r+5]**2);for(let a=n+1;a<9;a++){let o=a*6;e-=go*i*Ss[a-1]/Math.hypot(s[r]-s[o],s[r+1]-s[o+1],s[r+2]-s[o+2])}}return e}function $s(s,t,e){let n=(t+1)*6,i=[0,1,2].map(y=>s[n+y]-s[y]),r=[3,4,5].map(y=>s[n+y]-s[y]),a=Math.hypot(...i),o=r[0]**2+r[1]**2+r[2]**2,l=go*(e+Ss[t]),c=[i[1]*r[2]-i[2]*r[1],i[2]*r[0]-i[0]*r[2],i[0]*r[1]-i[1]*r[0]],h=Math.hypot(...c),d=c.map(y=>y/h);if(e<.001)return{wolna:!0,r:i,v:r,R:a,e:1/0};let u=[0,1,2].map(y=>((o-l/a)*i[y]-(i[0]*r[0]+i[1]*r[1]+i[2]*r[2])*r[y])/l),f=Math.hypot(...u),p=f>1e-6?u.map(y=>y/f):i.map(y=>y/a),v=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]],g=o/2-l/a,m=h*h/l,_=-l/(2*g),M=Math.atan2(i[0]*v[0]+i[1]*v[1]+i[2]*v[2],i[0]*p[0]+i[1]*p[1]+i[2]*p[2]);return{wolna:f>=1,a:_,e:f,p:m,P:p,Q:v,nu:M,R:a,r:i,v:r,rok:f<1?Math.sqrt(_**3/(e+Ss[t])):1/0,min:m/(1+f),max:f<1?m/(1-f):1/0}}var ef=s=>s<=0?0:s<.43?.23*s**2.3:s<2?s**4:1.4*s**3.5,nf=(s,t,e)=>254.8*(s/(t*t*Math.sqrt(1-e*e)))**.25+33-273.15,sf=s=>({ksiezyc:.535*s,slonce:.246,razem:.535*s+.246});function rf(s,t){let e=23.44+1.2*Math.sin(s*2*Math.PI/.041)*Math.min(1,s/.02),n=s/100,i=23.44+17*(1-Math.cos(n*7.1))*.5+11*Math.sin(n*15.3)*n**.5+5*Math.sin(n*41)*n**.5,r=Math.max(0,1-t/.5);return(s>3?23.44:e)*(1-r)+i*r}function af(s){let t=s*Br,e=(218.316+13.176396*t)*Cn,n=(134.963+13.064993*t)*Cn,i=(93.272+13.22935*t)*Cn,r=e+6.289*Cn*Math.sin(n),a=5.128*Cn*Math.sin(i),o=385001e3-20905e3*Math.cos(n);return[o*Math.cos(a)*Math.cos(r),o*Math.cos(a)*Math.sin(r),o*Math.sin(a)]}var Qs=([s,t,e])=>[s,t*Math.cos(po)+e*Math.sin(po),-t*Math.sin(po)+e*Math.cos(po)],$i=(s,t)=>Qs([Math.cos(t*Cn)*Math.cos(s*Cn),Math.cos(t*Cn)*Math.sin(s*Cn),Math.sin(t*Cn)]),Li=$i(266.405,-28.936),Ji=$i(192.8595,27.1283),Dv=[Ji[1]*Li[2]-Ji[2]*Li[1],Ji[2]*Li[0]-Ji[0]*Li[2],Ji[0]*Li[1]-Ji[1]*Li[0]],pi=([s,t,e])=>[s,e,-t],xo=s=>(s-Date.UTC(2e3,0,1,12))/(Br*864e5),nh=9.81,Pm=(s,t)=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){let[n,i]=s[e-1],[r,a]=s[e];return i+(a-i)*(t-n)/(r-n)}return s.at(-1)[1]},Nv=s=>Math.sqrt(nh*s),Uv=s=>{if(s<=0)return 0;let t=760,e=s/t,n=Math.exp(-Math.max(0,e-.9)*.9)*Math.min(1,e*4);return e<.42?-.38*Math.sin(Math.PI*e/.42):n*Math.sin(2*Math.PI*(e-.42)/1.1)*(e>.97?.7:1)},of=s=>Pm([[0,.6],[1,1],[2,3.5],[3,9],[4,17],[5,30],[6,38],[7,45]],s),Gr=s=>s<1?1e-5:10**(s-5)*1.6,mo=1.12,lf=s=>mo*s*s/100,Fv=(s,t,e)=>s<t?e*s/t:e*t/s,Ov=(s,t,e)=>mo*e*e*(s<t?1-.5*(s/t)**2:.5*(t/s)**2),cf=(s,t,e,n)=>{let i=mo*nh*Math.max(t-s,1),r=mo*n*n;return i>=r?0:i>r/2?e*Math.sqrt(2*(1-i/r)):e*n/Math.sqrt(2*nh*Math.max(t-s,1))},hf=s=>{let t=s*3.6;return t<105?null:t<138?0:t<178?1:t<218?2:t<267?3:t<322?4:5},vo=s=>35+Math.max(0,s-28)*1.35;var kc={};Tm(kc,{ACESFilmicToneMapping:()=>fd,AddEquation:()=>Vs,AddOperation:()=>Rp,AdditiveAnimationBlendMode:()=>wd,AdditiveBlending:()=>Bs,AgXToneMapping:()=>md,AlphaFormat:()=>Sd,AlwaysCompare:()=>Ed,AlwaysDepth:()=>Oo,AlwaysStencilFunc:()=>Np,AmbientLight:()=>Fl,AnimationAction:()=>Yl,AnimationClip:()=>Fs,AnimationLoader:()=>yu,AnimationMixer:()=>zu,AnimationObjectGroup:()=>Lu,AnimationUtils:()=>_u,ArcCurve:()=>rl,ArrayCamera:()=>Hl,ArrowHelper:()=>ed,AttachedBindMode:()=>Qh,Audio:()=>Xl,AudioAnalyser:()=>Iu,AudioContext:()=>Ya,AudioListener:()=>Cu,AudioLoader:()=>Eu,AxesHelper:()=>nd,BackSide:()=>ln,BasicDepthPacking:()=>zp,BasicShadowMap:()=>Qg,BatchedMesh:()=>$o,BezierInterpolant:()=>Il,Bone:()=>ba,BooleanKeyframeTrack:()=>Gi,Box2:()=>Zl,Box3:()=>dn,Box3Helper:()=>Qu,BoxGeometry:()=>Bi,BoxHelper:()=>$u,BufferAttribute:()=>he,BufferGeometry:()=>se,BufferGeometryLoader:()=>Vl,ByteType:()=>vd,Cache:()=>yi,Camera:()=>fs,CameraHelper:()=>Ju,CanvasTexture:()=>gu,CapsuleGeometry:()=>el,CatmullRomCurve3:()=>al,CineonToneMapping:()=>dd,CircleGeometry:()=>nl,ClampToEdgeWrapping:()=>bn,Clock:()=>ku,Color:()=>kt,ColorKeyframeTrack:()=>Va,ColorManagement:()=>_e,Compatibility:()=>G0,CompressedArrayTexture:()=>pu,CompressedCubeTexture:()=>mu,CompressedTexture:()=>_r,CompressedTextureLoader:()=>Mu,ConeGeometry:()=>Ca,ConstantAlphaFactor:()=>Tp,ConstantColorFactor:()=>bp,Controls:()=>sd,CubeCamera:()=>ps,CubeDepthTexture:()=>Aa,CubeReflectionMapping:()=>ci,CubeRefractionMapping:()=>Hi,CubeTexture:()=>Ds,CubeTextureLoader:()=>Su,CubicBezierCurve:()=>Pa,CubicBezierCurve3:()=>ol,CubicInterpolant:()=>Cl,CullFaceBack:()=>ad,CullFaceFront:()=>cp,CullFaceFrontBack:()=>$g,CullFaceNone:()=>lp,Curve:()=>Xn,CurvePath:()=>cl,CustomBlending:()=>Gs,CustomToneMapping:()=>pd,CylinderGeometry:()=>Ra,Cylindrical:()=>Gu,Data3DTexture:()=>ls,DataArrayTexture:()=>pr,DataTexture:()=>tn,DataTextureLoader:()=>bu,DataUtils:()=>ks,DecrementStencilOp:()=>v0,DecrementWrapStencilOp:()=>y0,DefaultLoadingManager:()=>Zp,DepthFormat:()=>Mi,DepthStencilFormat:()=>Ai,DepthTexture:()=>oi,DetachedBindMode:()=>Cp,DirectionalLight:()=>Ul,DirectionalLightHelper:()=>Ku,DiscreteInterpolant:()=>Pl,DodecahedronGeometry:()=>il,DoubleSide:()=>_n,DstAlphaFactor:()=>vp,DstColorFactor:()=>yp,DynamicCopyUsage:()=>N0,DynamicDrawUsage:()=>C0,DynamicReadUsage:()=>L0,EdgesGeometry:()=>sl,EllipseCurve:()=>yr,EqualCompare:()=>Op,EqualDepth:()=>Bo,EqualStencilFunc:()=>w0,EquirectangularReflectionMapping:()=>Lr,EquirectangularRefractionMapping:()=>zr,Euler:()=>ri,EventDispatcher:()=>Wn,ExternalTexture:()=>Ea,ExtrudeGeometry:()=>fl,FileLoader:()=>li,Float16BufferAttribute:()=>cu,Float32BufferAttribute:()=>Xt,FloatType:()=>rn,Fog:()=>Yo,FogExp2:()=>qo,FramebufferTexture:()=>fu,FrontSide:()=>wi,Frustum:()=>ki,FrustumArray:()=>wa,GLBufferAttribute:()=>Fu,GLSL1:()=>F0,GLSL3:()=>Rd,GreaterCompare:()=>kp,GreaterDepth:()=>Vo,GreaterEqualCompare:()=>Ad,GreaterEqualDepth:()=>Go,GreaterEqualStencilFunc:()=>R0,GreaterStencilFunc:()=>A0,GridHelper:()=>Zu,Group:()=>as,HTMLTexture:()=>xu,HalfFloatType:()=>yn,HemisphereLight:()=>zl,HemisphereLightHelper:()=>Yu,IcosahedronGeometry:()=>Sr,ImageBitmapLoader:()=>Au,ImageLoader:()=>Os,ImageUtils:()=>Xo,IncrementStencilOp:()=>x0,IncrementWrapStencilOp:()=>_0,InstancedBufferAttribute:()=>Un,InstancedBufferGeometry:()=>Rr,InstancedInterleavedBuffer:()=>Gl,InstancedMesh:()=>vr,Int16BufferAttribute:()=>ou,Int32BufferAttribute:()=>lu,Int8BufferAttribute:()=>su,IntType:()=>Jl,InterleavedBuffer:()=>xr,InterleavedBufferAttribute:()=>zs,Interpolant:()=>ds,InterpolateBezier:()=>tu,InterpolateDiscrete:()=>fa,InterpolateLinear:()=>Wo,InterpolateSmooth:()=>Lo,InterpolationSamplingMode:()=>B0,InterpolationSamplingType:()=>k0,InvertStencilOp:()=>M0,KeepStencilOp:()=>zo,KeyframeTrack:()=>Fn,LOD:()=>jo,LatheGeometry:()=>pl,Layers:()=>mr,LessCompare:()=>Fp,LessDepth:()=>ko,LessEqualCompare:()=>Td,LessEqualDepth:()=>dr,LessEqualStencilFunc:()=>T0,LessStencilFunc:()=>b0,Light:()=>bi,LightProbe:()=>kl,LightShadow:()=>Ar,Line:()=>Si,Line3:()=>Hu,LineBasicMaterial:()=>vn,LineCurve:()=>Ia,LineCurve3:()=>ll,LineDashedMaterial:()=>Rl,LineLoop:()=>Qo,LineSegments:()=>$n,LinearFilter:()=>Ue,LinearInterpolant:()=>Ga,LinearMipMapLinearFilter:()=>s0,LinearMipMapNearestFilter:()=>i0,LinearMipmapLinearFilter:()=>On,LinearMipmapNearestFilter:()=>xd,LinearSRGBColorSpace:()=>ma,LinearToneMapping:()=>hd,LinearTransfer:()=>ga,Loader:()=>An,LoaderUtils:()=>qa,LoadingManager:()=>Wa,LoopOnce:()=>Pp,LoopPingPong:()=>Lp,LoopRepeat:()=>Ip,MOUSE:()=>Kg,Material:()=>an,MaterialBlending:()=>t0,MaterialLoader:()=>Bl,MathUtils:()=>K0,Matrix2:()=>Vu,Matrix3:()=>ae,Matrix4:()=>ne,MaxEquation:()=>pp,Mesh:()=>xe,MeshBasicMaterial:()=>Oi,MeshDepthMaterial:()=>ka,MeshDistanceMaterial:()=>Ba,MeshLambertMaterial:()=>Al,MeshMatcapMaterial:()=>El,MeshNormalMaterial:()=>Tl,MeshPhongMaterial:()=>bl,MeshPhysicalMaterial:()=>Sl,MeshStandardMaterial:()=>Oa,MeshToonMaterial:()=>wl,MinEquation:()=>fp,MirroredRepeatWrapping:()=>da,MixOperation:()=>Ep,MultiplyBlending:()=>ld,MultiplyOperation:()=>ja,NearestFilter:()=>Fe,NearestMipMapLinearFilter:()=>n0,NearestMipMapNearestFilter:()=>e0,NearestMipmapLinearFilter:()=>Kl,NearestMipmapNearestFilter:()=>Ka,NeutralToneMapping:()=>gd,NeverCompare:()=>Up,NeverDepth:()=>Fo,NeverStencilFunc:()=>S0,NoBlending:()=>qn,NoColorSpace:()=>hi,NoNormalPacking:()=>d0,NoToneMapping:()=>Ti,NormalAnimationBlendMode:()=>Lc,NormalBlending:()=>Pr,NormalGAPacking:()=>p0,NormalRGPacking:()=>f0,NotEqualCompare:()=>Bp,NotEqualDepth:()=>Ho,NotEqualStencilFunc:()=>E0,NumberKeyframeTrack:()=>wr,Object3D:()=>Re,ObjectLoader:()=>Tu,ObjectSpaceNormalMap:()=>Dp,OctahedronGeometry:()=>Ua,OneFactor:()=>Ir,OneMinusConstantAlphaFactor:()=>Ap,OneMinusConstantColorFactor:()=>wp,OneMinusDstAlphaFactor:()=>_p,OneMinusDstColorFactor:()=>Mp,OneMinusSrcAlphaFactor:()=>Hs,OneMinusSrcColorFactor:()=>xp,OrthographicCamera:()=>Er,PCFShadowMap:()=>Za,PCFSoftShadowMap:()=>hp,PMREMGenerator:()=>Fc,Path:()=>Ns,PerspectiveCamera:()=>je,Plane:()=>ii,PlaneGeometry:()=>Tn,PlaneHelper:()=>td,PointLight:()=>Nl,PointLightHelper:()=>qu,Points:()=>ai,PointsMaterial:()=>Ta,PolarGridHelper:()=>ju,PolyhedronGeometry:()=>hs,PositionalAudio:()=>Pu,PropertyBinding:()=>Ne,PropertyMixer:()=>ql,QuadraticBezierCurve:()=>La,QuadraticBezierCurve3:()=>za,Quaternion:()=>Oe,QuaternionKeyframeTrack:()=>Tr,QuaternionLinearInterpolant:()=>Ll,R11_EAC_Format:()=>cc,RED_GREEN_RGTC2_Format:()=>io,RED_RGTC1_Format:()=>Cc,REVISION:()=>op,RG11_EAC_Format:()=>no,RGBADepthPacking:()=>c0,RGBAFormat:()=>xn,RGBAIntegerFormat:()=>ec,RGBA_ASTC_10x10_Format:()=>bc,RGBA_ASTC_10x5_Format:()=>yc,RGBA_ASTC_10x6_Format:()=>Mc,RGBA_ASTC_10x8_Format:()=>Sc,RGBA_ASTC_12x10_Format:()=>wc,RGBA_ASTC_12x12_Format:()=>Tc,RGBA_ASTC_4x4_Format:()=>dc,RGBA_ASTC_5x4_Format:()=>fc,RGBA_ASTC_5x5_Format:()=>pc,RGBA_ASTC_6x5_Format:()=>mc,RGBA_ASTC_6x6_Format:()=>gc,RGBA_ASTC_8x5_Format:()=>xc,RGBA_ASTC_8x6_Format:()=>vc,RGBA_ASTC_8x8_Format:()=>_c,RGBA_BPTC_Format:()=>Ac,RGBA_ETC2_EAC_Format:()=>lc,RGBA_PVRTC_2BPPV1_Format:()=>rc,RGBA_PVRTC_4BPPV1_Format:()=>sc,RGBA_S3TC_DXT1_Format:()=>Qa,RGBA_S3TC_DXT3_Format:()=>to,RGBA_S3TC_DXT5_Format:()=>eo,RGBDepthPacking:()=>h0,RGBFormat:()=>bd,RGBIntegerFormat:()=>r0,RGB_BPTC_SIGNED_Format:()=>Ec,RGB_BPTC_UNSIGNED_Format:()=>Rc,RGB_ETC1_Format:()=>ac,RGB_ETC2_Format:()=>oc,RGB_PVRTC_2BPPV1_Format:()=>ic,RGB_PVRTC_4BPPV1_Format:()=>nc,RGB_S3TC_DXT1_Format:()=>$a,RGDepthPacking:()=>u0,RGFormat:()=>ms,RGIntegerFormat:()=>tc,RawShaderMaterial:()=>Fa,Ray:()=>cs,Raycaster:()=>Ou,RectAreaLight:()=>Ol,RedFormat:()=>Xs,RedIntegerFormat:()=>Ja,ReinhardToneMapping:()=>ud,RenderObjectRefreshType:()=>V0,RenderTarget:()=>_a,RenderTarget3D:()=>Du,RepeatWrapping:()=>Fi,ReplaceStencilOp:()=>g0,ReverseSubtractEquation:()=>dp,RingGeometry:()=>br,SIGNED_R11_EAC_Format:()=>hc,SIGNED_RED_GREEN_RGTC2_Format:()=>Ic,SIGNED_RED_RGTC1_Format:()=>Pc,SIGNED_RG11_EAC_Format:()=>uc,SRGBColorSpace:()=>un,SRGBTransfer:()=>Ce,Scene:()=>Ze,ShaderChunk:()=>ve,ShaderLib:()=>Ei,ShaderMaterial:()=>on,ShadowMaterial:()=>Ml,Shape:()=>Us,ShapeGeometry:()=>ml,ShapePath:()=>id,ShapeUtils:()=>si,ShortType:()=>_d,Skeleton:()=>Jo,SkeletonHelper:()=>Xu,SkinnedMesh:()=>Ko,Source:()=>eu,Sphere:()=>sn,SphereGeometry:()=>us,Spherical:()=>Bu,SphericalHarmonics3:()=>Xa,SplineCurve:()=>Da,SpotLight:()=>Dl,SpotLightHelper:()=>Wu,Sprite:()=>Zo,SpriteMaterial:()=>Sa,SrcAlphaFactor:()=>cd,SrcAlphaSaturateFactor:()=>Sp,SrcColorFactor:()=>gp,StaticCopyUsage:()=>D0,StaticDrawUsage:()=>zc,StaticReadUsage:()=>I0,StereoCamera:()=>Ru,StreamCopyUsage:()=>U0,StreamDrawUsage:()=>P0,StreamReadUsage:()=>z0,StringKeyframeTrack:()=>Vi,SubtractEquation:()=>up,SubtractiveBlending:()=>od,TOUCH:()=>Jg,TangentSpaceNormalMap:()=>Wi,TetrahedronGeometry:()=>gl,Texture:()=>Ve,TextureLoader:()=>wu,TextureSource:()=>Jn,TextureUtils:()=>rd,Timer:()=>Wl,TimestampQuery:()=>O0,TorusGeometry:()=>xl,TorusKnotGeometry:()=>vl,Triangle:()=>Ls,TriangleFanDrawMode:()=>l0,TriangleStripDrawMode:()=>o0,TrianglesDrawMode:()=>a0,TubeGeometry:()=>_l,UVMapping:()=>jl,Uint16BufferAttribute:()=>ya,Uint32BufferAttribute:()=>Ma,Uint8BufferAttribute:()=>ru,Uint8ClampedBufferAttribute:()=>au,Uniform:()=>Nu,UniformsGroup:()=>Uu,UniformsLib:()=>Ft,UniformsUtils:()=>Yp,UnsignedByteType:()=>kn,UnsignedInt101111Type:()=>Md,UnsignedInt248Type:()=>Ws,UnsignedInt5999Type:()=>yd,UnsignedIntType:()=>Bn,UnsignedShort4444Type:()=>$l,UnsignedShort5551Type:()=>Ql,UnsignedShortType:()=>Dr,VSMShadowMap:()=>Cr,Vector2:()=>ot,Vector3:()=>P,Vector4:()=>ge,VectorKeyframeTrack:()=>Ha,VideoFrameTexture:()=>du,VideoTexture:()=>tl,WebGL3DRenderTarget:()=>iu,WebGLArrayRenderTarget:()=>nu,WebGLCoordinateSystem:()=>Hn,WebGLCubeRenderTarget:()=>qs,WebGLRenderTarget:()=>We,WebGLRenderer:()=>Oc,WebGLUtils:()=>Ox,WebGPUCoordinateSystem:()=>Ps,WebXRController:()=>gr,WireframeGeometry:()=>yl,WrapAroundEnding:()=>pa,ZeroCurvatureEnding:()=>Rs,ZeroFactor:()=>mp,ZeroSlopeEnding:()=>Cs,ZeroStencilOp:()=>m0,createCanvasElement:()=>Gp,error:()=>Kt,getConsoleFunction:()=>q0,log:()=>va,setConsoleFunction:()=>X0,warn:()=>zt,warnOnce:()=>wn});var op="188",Kg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Jg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lp=0,ad=1,cp=2,$g=3,Qg=0,Za=1,hp=2,Cr=3,wi=0,ln=1,_n=2,qn=0,Pr=1,Bs=2,od=3,ld=4,Gs=5,t0=6,Vs=100,up=101,dp=102,fp=103,pp=104,mp=200,Ir=201,gp=202,xp=203,cd=204,Hs=205,vp=206,_p=207,yp=208,Mp=209,Sp=210,bp=211,wp=212,Tp=213,Ap=214,Fo=0,Oo=1,ko=2,dr=3,Bo=4,Go=5,Vo=6,Ho=7,ja=0,Ep=1,Rp=2,Ti=0,hd=1,ud=2,dd=3,fd=4,pd=5,md=6,gd=7,Qh="attached",Cp="detached",jl=300,ci=301,Hi=302,Lr=303,zr=304,Fi=1e3,bn=1001,da=1002,Fe=1003,Ka=1004,e0=1004,Kl=1005,n0=1005,Ue=1006,xd=1007,i0=1007,On=1008,s0=1008,kn=1009,vd=1010,_d=1011,Dr=1012,Jl=1013,Bn=1014,rn=1015,yn=1016,$l=1017,Ql=1018,Ws=1020,yd=35902,Md=35899,Sd=1021,bd=1022,xn=1023,Mi=1026,Ai=1027,Xs=1028,Ja=1029,ms=1030,tc=1031,r0=1032,ec=1033,$a=33776,Qa=33777,to=33778,eo=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,hc=37489,no=37490,uc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,vc=37814,_c=37815,yc=37816,Mc=37817,Sc=37818,bc=37819,wc=37820,Tc=37821,Ac=36492,Ec=36494,Rc=36495,Cc=36283,Pc=36284,io=36285,Ic=36286,Pp=2200,Ip=2201,Lp=2202,fa=2300,Wo=2301,Lo=2302,tu=2303,Rs=2400,Cs=2401,pa=2402,Lc=2500,wd=2501,a0=0,o0=1,l0=2,zp=3200,c0=3201,h0=3202,u0=3203,Wi=0,Dp=1,hi="",un="srgb",ma="srgb-linear",ga="linear",Ce="srgb",d0="",f0="rg",p0="ga",m0=0,zo=7680,g0=7681,x0=7682,v0=7683,_0=34055,y0=34056,M0=5386,S0=512,b0=513,w0=514,T0=515,A0=516,E0=517,R0=518,Np=519,Up=512,Fp=513,Op=514,Td=515,kp=516,Bp=517,Ad=518,Ed=519,zc=35044,C0=35048,P0=35040,I0=35045,L0=35049,z0=35041,D0=35046,N0=35050,U0=35042,F0="100",Rd="300 es",Hn=2e3,Ps=2001,O0={COMPUTE:"compute",RENDER:"render"},k0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},B0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},G0={TEXTURE_COMPARE:"depthTextureCompare"},V0={NONE:0,SHARED:1,FULL:2};function kv(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Im(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Lm(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var H0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H0.Float16Array=Float16Array);function ca(s,t){return new H0[s](t)}function W0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gp(){let s=xa("canvas");return s.style.display="block",s}var zm={},Is=null;function X0(s){Is=s}function q0(){return Is}function va(...s){let t="THREE."+s.shift();Is?Is("log",t,...s):console.log(t,...s)}function Y0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Y0(s);let t="THREE."+s.shift();if(Is)Is("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Kt(...s){s=Y0(s);let t="THREE."+s.shift();if(Is)Is("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function wn(...s){let t=s.join(" ");t in zm||(zm[t]=!0,zt(...s))}function Z0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var j0={[Fo]:Fo,[ko]:Vo,[Bo]:Bo,[dr]:Go,[Oo]:Oo,[Vo]:ko,[Ho]:Ho,[Go]:dr},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dm=1234567,ur=Math.PI/180,fr=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function Vp(s,t){return(s%t+t)%t}function Bv(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Gv(s,t,e){return s!==t?(e-s)/(t-s):0}function Do(s,t,e){return(1-e)*s+e*t}function Vv(s,t,e,n){return Do(s,t,1-Math.exp(-e*n))}function Hv(s,t=1){return t-Math.abs(Vp(s,t*2)-t)}function Wv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Xv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qv(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Yv(s,t){return s+Math.random()*(t-s)}function Zv(s){return s*(.5-Math.random())}function jv(s){s!==void 0&&(Dm=s);let t=Dm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kv(s){return s*ur}function Jv(s){return s*fr}function $v(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Qv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Dc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function t_(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Wp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var K0={DEG2RAD:ur,RAD2DEG:fr,generateUUID:ui,clamp:re,euclideanModulo:Vp,mapLinear:Bv,inverseLerp:Gv,lerp:Do,damp:Vv,pingpong:Hv,smoothstep:Wv,smootherstep:Xv,randInt:qv,randFloat:Yv,randFloatSpread:Zv,seededRandom:jv,degToRad:Kv,radToDeg:Jv,isPowerOfTwo:$v,ceilPowerOfTwo:Qv,floorPowerOfTwo:Dc,setQuaternionFromProperEuler:t_,normalize:Wp,denormalize:Hp},ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uf=new P,Nm=new Oe,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],M=i[4],y=i[7],A=i[2],b=i[5],x=i[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*M+l*b,r[6]=a*m+o*y+l*x,r[1]=c*v+h*_+d*A,r[4]=c*g+h*M+d*b,r[7]=c*m+h*y+d*x,r[2]=u*v+f*_+p*A,r[5]=u*g+f*M+p*b,r[8]=u*m+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(df.makeScale(t,e)),this}rotate(t){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(df.makeRotation(-t)),this}translate(t,e){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(df.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},df=new ae,Um=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fm=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e_(){let s={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(i.r=ua(i.r),i.g=ua(i.g),i.b=ua(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ma]:{primaries:t,whitePoint:n,transfer:ga,toXYZ:Um,fromXYZ:Fm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Um,fromXYZ:Fm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var _e=e_();function os(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ua(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hr,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=xa("canvas")),Hr.width=t.width,Hr.height=t.height;let i=Hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n_=0,Jn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ff(i[a].image)):r.push(ff(i[a]))}else r=ff(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ff(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var eu=class extends Jn{constructor(t=null){wn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},i_=0,pf=new P,Ve=class s extends Wn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bn,i=bn,r=Ue,a=On,o=xn,l=kn,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ui(),this.name="",this.source=new Jn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pf).x}get height(){return this.source.getSize(pf).y}get depth(){return this.source.getSize(pf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=jl;Ve.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,A=(m+1)/2,b=(h+u)/4,x=(d+v)/4,S=(p+g)/4;return M>y&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=x/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Jn(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends _a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},nu=class extends We{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new pr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ls=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},iu=class extends We{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ls(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ne=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,p,v,g)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),a=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s_,t,r_)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),bs.crossVectors(n,jn),bs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),bs.crossVectors(n,jn)),bs.normalize(),rh.crossVectors(jn,bs),i[0]=bs.x,i[4]=rh.x,i[8]=jn.x,i[1]=bs.y,i[5]=rh.y,i[9]=jn.y,i[2]=bs.z,i[6]=rh.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],M=n[7],y=n[11],A=n[15],b=i[0],x=i[4],S=i[8],I=i[12],E=i[1],z=i[5],k=i[9],F=i[13],G=i[2],X=i[6],Q=i[10],q=i[14],C=i[3],D=i[7],Y=i[11],it=i[15];return r[0]=a*b+o*E+l*G+c*C,r[4]=a*x+o*z+l*X+c*D,r[8]=a*S+o*k+l*Q+c*Y,r[12]=a*I+o*F+l*q+c*it,r[1]=h*b+d*E+u*G+f*C,r[5]=h*x+d*z+u*X+f*D,r[9]=h*S+d*k+u*Q+f*Y,r[13]=h*I+d*F+u*q+f*it,r[2]=p*b+v*E+g*G+m*C,r[6]=p*x+v*z+g*X+m*D,r[10]=p*S+v*k+g*Q+m*Y,r[14]=p*I+v*F+g*q+m*it,r[3]=_*b+M*E+y*G+A*C,r[7]=_*x+M*z+y*X+A*D,r[11]=_*S+M*k+y*Q+A*Y,r[15]=_*I+M*F+y*q+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*f-c*u,M=o*f-c*d,y=o*u-l*d,A=a*f-c*h,b=a*u-l*h,x=a*d-o*h;return e*(v*_-g*M+m*y)-n*(p*_-g*A+m*b)+i*(p*M-v*A+m*x)-r*(p*y-v*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,M=e*l-i*a,y=e*c-r*a,A=n*l-i*o,b=n*c-r*o,x=i*c-r*l,S=h*v-d*p,I=h*g-u*p,E=h*m-f*p,z=d*g-u*v,k=d*m-f*v,F=u*m-f*g,G=_*F-M*k+y*z+A*E-b*I+x*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return t[0]=(o*F-l*k+c*z)*X,t[1]=(i*k-n*F-r*z)*X,t[2]=(v*x-g*b+m*A)*X,t[3]=(u*b-d*x-f*A)*X,t[4]=(l*E-a*F-c*I)*X,t[5]=(e*F-i*E+r*I)*X,t[6]=(g*y-p*x-m*M)*X,t[7]=(h*x-u*y+f*M)*X,t[8]=(a*k-o*E+c*S)*X,t[9]=(n*E-e*k-r*S)*X,t[10]=(p*b-v*y+m*_)*X,t[11]=(d*y-h*b-f*_)*X,t[12]=(o*I-a*z-l*S)*X,t[13]=(e*z-n*I+i*S)*X,t[14]=(v*M-p*A-g*_)*X,t[15]=(h*A-d*M+u*_)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,g=a*d,m=o*d,_=l*c,M=l*h,y=l*d,A=n.x,b=n.y,x=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+y)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(u+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+M)*x,i[9]=(g-_)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wr.set(i[0],i[1],i[2]).length(),o=Wr.set(i[4],i[5],i[6]).length(),l=Wr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,d=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,e.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Hn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Hn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wr=new P,mi=new ne,s_=new P(0,0,0),r_=new P(1,1,1),bs=new P,rh=new P,jn=new P,Om=new ne,km=new Oe,ri=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Om.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Om,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return km.setFromEuler(this),this.setFromQuaternion(km,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a_=0,Bm=new P,Xr=new Oe,Qi=new ne,ah=new P,_o=new P,o_=new P,l_=new Oe,Gm=new P(1,0,0),Vm=new P(0,1,0),Hm=new P(0,0,1),Wm={type:"added"},c_={type:"removed"},qr={type:"childadded",child:null},mf={type:"childremoved",child:null},gf=!0,xf=!0,Re=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new ri,n=new Oe,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new ae}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=gf,this.matrixWorldAutoUpdate=xf,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(Gm,t)}rotateY(t){return this.rotateOnAxis(Vm,t)}rotateZ(t){return this.rotateOnAxis(Hm,t)}translateOnAxis(t,e){return Bm.copy(t).applyQuaternion(this.quaternion),this.position.add(Bm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gm,t)}translateY(t){return this.translateOnAxis(Vm,t)}translateZ(t){return this.translateOnAxis(Hm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ah.copy(t):ah.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(_o,ah,this.up):Qi.lookAt(ah,_o,this.up),this.quaternion.setFromRotationMatrix(Qi),i&&(Qi.extractRotation(i.matrixWorld),Xr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wm),qr.child=t,this.dispatchEvent(qr),qr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c_),mf.child=t,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wm),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,o_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,l_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xf=t}};Re.DEFAULT_UP=new P(0,1,0);var as=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},h_={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new as;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},tr={h:0,s:0,l:0};function vf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=Vp(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vf(a,r,t+1/3),this.g=vf(a,r,t),this.b=vf(a,r,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=J0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return _e.workingToColorSpace(In.copy(this),t),Math.round(re(In.r*255,0,255))*65536+Math.round(re(In.g*255,0,255))*256+Math.round(re(In.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,r=In.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=un){_e.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,i=In.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(tr),gi.s===0&&(gi.h=tr.h),tr.s===0&&(tr.h=gi.h);let n=Do(gi.h,tr.h,e),i=Do(gi.s,tr.s,e),r=Do(gi.l,tr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new kt;kt.NAMES=J0;var qo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Yo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ze=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new P,ts=new P,_f=new P,es=new P,Yr=new P,Zr=new P,Xm=new P,yf=new P,Mf=new P,Sf=new P,bf=new ge,wf=new ge,Tf=new ge,Ls=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xi.subVectors(t,e),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xi.subVectors(i,e),ts.subVectors(n,e),_f.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(ts),l=xi.dot(_f),c=ts.dot(ts),h=ts.dot(_f),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return bf.setScalar(0),wf.setScalar(0),Tf.setScalar(0),bf.fromBufferAttribute(t,e),wf.fromBufferAttribute(t,n),Tf.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(bf,r.x),a.addScaledVector(wf,r.y),a.addScaledVector(Tf,r.z),a}static isFrontFacing(t,e,n,i){return xi.subVectors(n,e),ts.subVectors(t,e),xi.cross(ts).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),xi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Yr.subVectors(i,n),Zr.subVectors(r,n),yf.subVectors(t,n);let l=Yr.dot(yf),c=Zr.dot(yf);if(l<=0&&c<=0)return e.copy(n);Mf.subVectors(t,i);let h=Yr.dot(Mf),d=Zr.dot(Mf);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Yr,a);Sf.subVectors(t,r);let f=Yr.dot(Sf),p=Zr.dot(Sf);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Zr,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Xm.subVectors(r,i),o=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Xm,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(Yr,a).addScaledVector(Zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oh.copy(n.boundingBox)),oh.applyMatrix4(t.matrixWorld),this.union(oh)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yo),lh.subVectors(this.max,yo),jr.subVectors(t.a,yo),Kr.subVectors(t.b,yo),Jr.subVectors(t.c,yo),!Af(u_,jr,Kr,Jr,lh)))return!1;ws.subVectors(Kr,jr),Ts.subVectors(Jr,Kr),er.subVectors(jr,Jr);let e=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-er.z,er.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];return Af(e,jr,Kr,Jr,lh)?(ch.crossVectors(ws,Ts),e=[ch.x,ch.y,ch.z],Af(e,jr,Kr,Jr,lh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new P,new P,new P,new P,new P,new P,new P,new P],vi=new P,oh=new dn,jr=new P,Kr=new P,Jr=new P,ws=new P,Ts=new P,er=new P,yo=new P,lh=new P,ch=new P,nr=new P,u_=[1,0,0,0,1,0,0,0,1];function Af(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){nr.fromArray(s,r);let o=i.x*Math.abs(nr.x)+i.y*Math.abs(nr.y)+i.z*Math.abs(nr.z),l=t.dot(nr),c=e.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new P,hh=new ot,d_=0,he=class extends Wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Cd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hh.fromBufferAttribute(this,e),hh.applyMatrix3(t),this.setXY(e,hh.x,hh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.array)}},su=class extends he{constructor(t,e,n){super(new Int8Array(t),e,n)}},ru=class extends he{constructor(t,e,n){super(new Uint8Array(t),e,n)}},au=class extends he{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},ou=class extends he{constructor(t,e,n){super(new Int16Array(t),e,n)}},ya=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}},lu=class extends he{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ma=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}},cu=class extends he{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(wn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Xt=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},f_=new dn,Mo=new P,Ef=new P,sn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ef.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(Ef)),this.expandByPoint(Mo.copy(t.center).sub(Ef))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p_=0,ni=new ne,Rf=new Re,$r=new P,Kn=new dn,So=new dn,zi=new P,uh=new P,dh=new P,se=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kv(t)?Ma:ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Rf.lookAt(t),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(uh.addVectors(this.boundingBox.min,Kn.min),dh.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(uh),this.boundingBox.expandByPoint(dh)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];So.setFromBufferAttribute(o),this.morphTargetsRelative?(uh.addVectors(Kn.min,So.min),dh.addVectors(Kn.max,So.max),Kn.expandByPoint(uh),Kn.expandByPoint(dh)):(Kn.expandByPoint(So.min),Kn.expandByPoint(So.max))}Kn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)zi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(zi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zi.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(t,c),zi.add($r)),i=Math.max(i,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let h=new P,d=new P,u=new P,f=new ot,p=new ot,v=new ot,g=new P,m=new P;function _(I,E,z){c[I]=c[E]=c[z]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,z),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,z),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[I].add(g),o[E].add(g),o[z].add(g),l[I].add(m),l[E].add(m),l[z].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,E=M.length;I<E;++I){let z=M[I],k=z.start,F=z.count;for(let G=k,X=Math.min(t.count,k+F);G<X;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new P,A=new P,b=new P,x=new P;function S(I){b.fromBufferAttribute(i,I),x.copy(b);let E=o[I];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,E);let k=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,k)}for(let I=0,E=n.count;I<E;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new he(u,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new P,zs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Cd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.data.array)}},Cf=new P,m_=new P,g_=new ae,ii=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cf.subVectors(n,e).cross(m_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g_.getNormalMatrix(t),i=this.coplanarPoint(Cf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x_=0,an=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Pr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=Hs,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sa=class extends an{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qr,bo=new P,ta=new P,ea=new P,na=new ot,wo=new ot,$0=new ne,fh=new P,To=new P,ph=new P,Ym=new ot,Pf=new ot,Zm=new ot,Zo=class extends Re{constructor(t=new Sa){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(e,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new zs(n,3,0,!1)),Qr.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=Qr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),$0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-ea.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;mh(fh.set(-.5,-.5,0),ea,a,ta,i,r),mh(To.set(.5,-.5,0),ea,a,ta,i,r),mh(ph.set(.5,.5,0),ea,a,ta,i,r),Ym.set(0,0),Pf.set(1,0),Zm.set(1,1);let o=t.ray.intersectTriangle(fh,To,ph,!1,bo);if(o===null&&(mh(To.set(-.5,.5,0),ea,a,ta,i,r),Pf.set(0,1),o=t.ray.intersectTriangle(fh,ph,To,!1,bo),o===null))return;let l=t.ray.origin.distanceTo(bo);l<t.near||l>t.far||e.push({distance:l,point:bo.clone(),uv:Ls.getInterpolation(bo,fh,To,ph,Ym,Pf,Zm,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function mh(s,t,e,n,i,r){na.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(wo.x=r*na.x-i*na.y,wo.y=i*na.x+r*na.y):wo.copy(na),s.copy(t),s.x+=wo.x,s.y+=wo.y,s.applyMatrix4($0)}var gh=new P,jm=new P,jo=class extends Re{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){gh.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(gh);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){gh.setFromMatrixPosition(t.matrixWorld),jm.setFromMatrixPosition(this.matrixWorld);let n=gh.distanceTo(jm)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},is=new P,If=new P,xh=new P,vh=new P,cs=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){If.copy(t).add(e).multiplyScalar(.5),xh.copy(e).sub(t).normalize(),vh.copy(this.origin).sub(If);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xh),o=vh.dot(this.direction),l=-vh.dot(xh),c=vh.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(If).addScaledVector(xh,u),f}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),i=is.dot(is)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(h),x,S,I,E,z,k,F,G,X,Q,q,C;if(y>=A&&y>=b?(I=l,k=d,X=p,C=m,l>=0?(x=c,S=h,E=u,z=f,F=v,G=g,Q=_,q=M):(x=h,S=c,E=f,z=u,F=g,G=v,Q=M,q=_)):A>=b?(I=c,k=u,X=v,C=_,c>=0?(x=h,S=l,E=f,z=d,F=g,G=p,Q=M,q=m):(x=l,S=h,E=d,z=f,F=p,G=g,Q=m,q=M)):(I=h,k=f,X=g,C=M,h>=0?(x=l,S=c,E=d,z=u,F=p,G=v,Q=m,q=_):(x=c,S=l,E=u,z=d,F=v,G=p,Q=_,q=m)),I===0)return null;let D=x/I,Y=S/I,it=1/I,rt=E-D*k,Et=z-Y*k,B=F-D*X,lt=G-Y*X,xt=Q-D*C,_t=q-Y*C,st=xt*lt-_t*B,yt=rt*_t-Et*xt,ee=B*Et-lt*rt;if(i){if(st<0||yt<0||ee<0)return null}else if((st<0||yt<0||ee<0)&&(st>0||yt>0||ee>0))return null;let Tt=st+yt+ee;if(Tt===0)return null;let Ct=it*(st*k+yt*X+ee*C);return(Tt>0?Ct<0:Ct>0)?null:this.at(Ct/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oi=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Km=new ne,ir=new cs,_h=new sn,Jm=new P,yh=new P,Mh=new P,Sh=new P,$m=new P,Qm=new P,tg=new P,bh=new ot,wh=new ot,Th=new ot,Lf=new ge,Ah=new ge,eg=new P,Eh=new P,xe=class extends Re{constructor(t=new se,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ah.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Lf.fromBufferAttribute(a[c],e),o?Ah.addScaledVector(Lf,d):Ah.addScaledVector(Lf.sub(n),d))}n.add(Ah)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_h.copy(n.boundingSphere),_h.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(_h.containsPoint(ir.origin)===!1&&(ir.intersectSphere(_h,Jm)===null||ir.origin.distanceToSquared(Jm)>(t.far-t.near)**2))&&(Km.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Km),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,A=M;y<A;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=Rh(this,m,t,n,c,h,d,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=Rh(this,a,t,n,c,h,d,_,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,A=M;y<A;y+=3){let b=y,x=y+1,S=y+2;i=Rh(this,m,t,n,c,h,d,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,M=g+1,y=g+2;i=Rh(this,a,t,n,c,h,d,_,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function v_(s,t,e,n,i,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===wi,o),l===null)return null;Eh.copy(o),Eh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Eh);return c<e.near||c>e.far?null:{distance:c,point:Eh.clone(),object:s}}function Rh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,yh),s.getVertexAttribute("position",l,Mh),s.getVertexAttribute("position",c,Sh);let h=v_(s,t,e,n,yh,Mh,Sh,eg);if(h){let d=new P;Ls.getBarycoord(eg,yh,Mh,Sh,d),i&&(s.getVertexAttribute("uv",o,bh),s.getVertexAttribute("uv",l,wh),s.getVertexAttribute("uv",c,Th),h.uv=new ot().addScaledVector(bh,d.x).addScaledVector(wh,d.y).addScaledVector(Th,d.z)),r&&(s.getVertexAttribute("uv1",o,bh),s.getVertexAttribute("uv1",l,wh),s.getVertexAttribute("uv1",c,Th),h.uv1=new ot().addScaledVector(bh,d.x).addScaledVector(wh,d.y).addScaledVector(Th,d.z)),a&&(s.getVertexAttribute("normal",o,$m),s.getVertexAttribute("normal",l,Qm),s.getVertexAttribute("normal",c,tg),h.normal=new P().addScaledVector($m,d.x).addScaledVector(Qm,d.y).addScaledVector(tg,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Ls.getNormal(yh,Mh,Sh,u.normal),h.face=u,h.barycoord=d}return h}var Ao=new ge,ng=new ge,ig=new ge,sg=new ge,Eo=new ge,Ch=new P,zf=new sn,rg=new ne,Df=new cs,Ko=class extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ch),this.boundingBox.expandByPoint(Ch)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ch),this.boundingSphere.expandByPoint(Ch)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zf.copy(this.boundingSphere),zf.applyMatrix4(i),t.ray.intersectsSphere(zf)!==!1&&(rg.copy(i).invert(),Df.copy(t.ray).applyMatrix4(rg),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Df)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Eo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Eo),n.x=Eo.x,n.y=Eo.y,n.z=Eo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ng.fromBufferAttribute(i.attributes.skinIndex,t),ig.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ao.copy(e),e.set(0,0,0,0)):(Ao.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ig.getComponent(r);if(a!==0){let o=ng.getComponent(r);sg.copy(Ao).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(sg,a)}}return e.isVector4&&(e.w=Ao.w),e.applyMatrix4(this.bindMatrixInverse)}},ba=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},tn=class extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Fe,h=Fe,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ag=new ne,__=new ne,Jo=class s{constructor(t=[],e=[]){this.uuid=ui(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:__;ag.multiplyMatrices(o,e[r]),ag.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new tn(e,t,t,xn,rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(zt("Skeleton: No bone found with UUID:",r),a=new ba),this.bones.push(a),this.boneInverses.push(new ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},Un=class extends he{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ia=new ne,og=new ne,Ph=[],lg=new dn,y_=new ne,Ro=new xe,Co=new sn,vr=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,y_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ia),lg.copy(t.boundingBox).applyMatrix4(ia),this.boundingBox.union(lg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ia),Co.copy(t.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ia),og.multiplyMatrices(n,ia),Ro.matrixWorld=og,Ro.raycast(t,Ph);for(let a=0,o=Ph.length;a<o;a++){let l=Ph[a];l.instanceId=r,l.object=this,e.push(l)}Ph.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tn(new Float32Array(i*this.count),i,this.count,Xs,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new sn,M_=new ot(.5,.5),Ih=new P,ki=class{constructor(t=new ii,e=new ii,n=new ii,i=new ii,r=new ii,a=new ii){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],M=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,m-p,A-_).normalize(),i[1].setComponents(c+a,f+h,m+p,A+_).normalize(),i[2].setComponents(c+o,f+d,m+v,A+M).normalize(),i[3].setComponents(c-o,f-d,m-v,A-M).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,f-u,m-g,A-y).normalize();else if(i[4].setComponents(c-l,f-u,m-g,A-y).normalize(),e===Hn)i[5].setComponents(c+l,f+u,m+g,A+y).normalize();else if(e===Ps)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=M_.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ih.x=i.normal.x>0?t.max.x:t.min.x,Ih.y=i.normal.y>0?t.max.y:t.min.y,Ih.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ih)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cg=new ne,wa=class s{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ki),n[i].setFromProjectionMatrix(cg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ki),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function S_(s,t){return s-t}function b_(s,t){return s.z-t.z}function w_(s,t){return t.z-s.z}var jf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Vn=new ne,T_=new kt(1,1,1),A_=new ki,E_=new wa,Lh=new dn,Di=new sn,Nf=new P,hg=new P,ug=new P,R_=new P,Uf=new jf,Ln=new xe,zh=[];function C_(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Ni(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var $o=class extends xe{constructor(t,e,n=e*2,i){super(new se,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new tn(e,t,t,Ja,Bn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new tn(e,t,t,xn,rn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new tn(e,t,t,xn,rn);n.colorSpace=_e.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),d=new he(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new he(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Vn),this.getBoundingBoxAt(r,Lh).applyMatrix4(Vn),t.union(Lh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Vn),this.getBoundingSphereAt(r,Di).applyMatrix4(Vn),t.union(Di)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Lm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Vn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(T_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Lm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);C_(d,u,l);let f=d.itemSize;for(let p=d.count,v=c;p<v;p++){let g=l+p;for(let m=0;m<f;m++)u.setComponent(g,m,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,d=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Im(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Im(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,p=f.array,v=t-d;for(let g=h;g<h+u;g++)p[g]=p[g]+v;f.array.copyWithin(e,h,h+u),f.addUpdateRange(e,u),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let p=u[f],{array:v,itemSize:g}=p;v.copyWithin(t*g,h*g,(h+d)*g),p.addUpdateRange(t*g,d*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new dn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Nf.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new sn;this.getBoundingBoxAt(t,Lh),Lh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;a&&(d=a.getX(d)),Nf.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(Nf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(S_);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Ni(this._multiDrawCounts,i),Ni(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Ni(this._mergedDrawCounts,a),Ni(this._mergedDrawStarts,o),Ni(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Ni(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Ni(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Ni(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new se,this._initializeGeometry(r));let a=this.geometry;r.index&&Ni(r.index.array,a.index.array);for(let o in r.attributes)Ni(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(r),t.ray.intersectsSphere(Di)!==!1){Ln.material=this.material,Ln.geometry.index=a.index,Ln.geometry.attributes=a.attributes,Ln.geometry.boundingBox===null&&(Ln.geometry.boundingBox=new dn),Ln.geometry.boundingSphere===null&&(Ln.geometry.boundingSphere=new sn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Ln.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Ln.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Ln.geometry.boundingBox),this.getBoundingSphereAt(c,Ln.geometry.boundingSphere),Ln.raycast(t,zh);for(let d=0,u=zh.length;d<u;d++){let f=zh[d];f.object=this,f.batchId=o,e.push(f)}zh.length=0}Ln.material=null,Ln.geometry.index=null,Ln.geometry.attributes={},Ln.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,d=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=t.isArrayCamera?E_:A_;g&&(t.isArrayCamera?_.setFromArrayCamera(t):(Vn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Vn,t.coordinateSystem,t.reversedDepth)));let M=0,y=0;if(this.sortObjects){Vn.copy(this.matrixWorld).invert(),hg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Vn),ug.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Vn);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let I=c[x].geometryIndex;this.getMatrixAt(x,Vn),this.getBoundingSphereAt(I,Di).applyMatrix4(Vn);let E=!1;if(g&&(E=!_.intersectsSphere(Di)),!E){let z=v[I],k=R_.subVectors(Di.center,hg).dot(ug);Uf.push(z.start,z.count,k,x)}}let A=Uf.list,b=this.customSort;b===null?A.sort(n.transparent?w_:b_):b.call(this,A,t);for(let x=0,S=A.length;x<S;x++){let I=A[x],E=I.start*o*l,z=I.count*l;i==="merged"?y>0&&u[y-1]===E&&f[y-1]===z?p[y-1]++:(u[y]=E,f[y]=z,p[y]=1,y++):(h[M]=E,d[M]=z),m[M]=I.index,M++}Uf.reset()}else for(let A=0,b=c.length;A<b;A++)if(c[A].visible&&c[A].active){let x=c[A].geometryIndex,S=!1;if(g&&(this.getMatrixAt(A,Vn),this.getBoundingSphereAt(x,Di).applyMatrix4(Vn),S=!_.intersectsSphere(Di)),!S){let I=v[x],E=I.start*o*l,z=I.count*l;i==="merged"?y>0&&u[y-1]===E&&f[y-1]===z?p[y-1]++:(u[y]=E,f[y]=z,p[y]=1,y++):(h[M]=E,d[M]=z),m[M]=A,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},vn=class extends an{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hu=new P,uu=new P,dg=new ne,Po=new cs,Dh=new sn,Ff=new P,fg=new P,Si=class extends Re{constructor(t=new se,e=new vn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)hu.fromBufferAttribute(e,i-1),uu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=hu.distanceTo(uu);t.setAttribute("lineDistance",new Xt(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dh.copy(n.boundingSphere),Dh.applyMatrix4(i),Dh.radius+=r,t.ray.intersectsSphere(Dh)===!1)return;dg.copy(i).invert(),Po.copy(t.ray).applyMatrix4(dg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),_=h.getX(v+1),M=Nh(this,t,Po,l,m,_,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=Nh(this,t,Po,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=Nh(this,t,Po,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Nh(this,t,Po,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(hu.fromBufferAttribute(o,i),uu.fromBufferAttribute(o,r),e.distanceSqToSegment(hu,uu,Ff,fg)>n)return;Ff.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ff);if(!(c<t.near||c>t.far))return{distance:c,point:fg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var pg=new P,mg=new P,$n=class extends Si{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)pg.fromBufferAttribute(e,i),mg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pg.distanceTo(mg);t.setAttribute("lineDistance",new Xt(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends Si{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ta=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gg=new ne,Kf=new cs,Uh=new sn,Fh=new P,ai=class extends Re{constructor(t=new se,e=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uh.copy(n.boundingSphere),Uh.applyMatrix4(i),Uh.radius+=r,t.ray.intersectsSphere(Uh)===!1)return;gg.copy(i).invert(),Kf.copy(t.ray).applyMatrix4(gg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let g=c.getX(p);Fh.fromBufferAttribute(d,g),xg(Fh,g,l,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Fh.fromBufferAttribute(d,p),xg(Fh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xg(s,t,e,n,i,r,a){let o=Kf.distanceSqToPoint(s);if(o<e){let l=new P;Kf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var tl=class extends Ve{constructor(t,e,n,i,r=Ue,a=Ue,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},du=class extends tl{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},fu=class extends Ve{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Fe,this.minFilter=Fe,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Jn(Object.assign({},t.image)),this}},_r=class extends Ve{constructor(t=[],e,n,i,r,a,o,l,c,h,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},pu=class extends _r{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=bn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},mu=class extends _r{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,ci),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ds=class extends Ve{constructor(t=[],e=ci,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gu=class extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xu=class extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},oi=class extends Ve{constructor(t,e,n=Bn,i,r,a,o=Fe,l=Fe,c,h=Mi,d=1){if(h!==Mi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Aa=class extends oi{constructor(t,e=Bn,n=ci,i,r,a=Fe,o=Fe,l,c=Mi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class s extends se{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function p(v,g,m,_,M,y,A,b,x,S,I){let E=y/x,z=A/S,k=y/2,F=A/2,G=b/2,X=x+1,Q=S+1,q=0,C=0,D=new P;for(let Y=0;Y<Q;Y++){let it=Y*z-F;for(let rt=0;rt<X;rt++){let Et=rt*E-k;D[v]=Et*_,D[g]=it*M,D[m]=G,c.push(D.x,D.y,D.z),D[v]=0,D[g]=0,D[m]=b>0?1:-1,h.push(D.x,D.y,D.z),d.push(rt/x),d.push(1-Y/S),q+=1}}for(let Y=0;Y<S;Y++)for(let it=0;it<x;it++){let rt=u+it+X*Y,Et=u+it+X*(Y+1),B=u+(it+1)+X*(Y+1),lt=u+(it+1)+X*Y;l.push(rt,Et,lt),l.push(Et,B,lt),C+=6}o.addGroup(f,C,I),f+=C,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},el=class s extends se{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,v=i+1,g=new P,m=new P;for(let _=0;_<=p;_++){let M=0,y=0,A=0,b=0;if(_<=n){let I=_/n,E=I*Math.PI/2;y=-h-t*Math.cos(E),A=t*Math.sin(E),b=-t*Math.cos(E),M=I*d}else if(_<=n+r){let I=(_-n)/r;y=-h+I*e,A=t,b=0,M=d+I*u}else{let I=(_-n-r)/n,E=I*Math.PI/2;y=h+t*Math.sin(E),A=t*Math.cos(E),b=t*Math.sin(E),M=d+u+I*d}let x=Math.max(0,Math.min(1,M/f)),S=0;_===0?S=-.5/i:_===p&&(S=.5/i);for(let I=0;I<=i;I++){let E=I/i,z=E*Math.PI*2,k=Math.sin(z),F=Math.cos(z);m.x=-A*F,m.y=y,m.z=A*k,o.push(m.x,m.y,m.z),g.set(-A*F,b,A*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+S,x)}if(_>0){let I=(_-1)*v;for(let E=0;E<i;E++){let z=I+E,k=I+E+1,F=_*v+E,G=_*v+E+1;a.push(z,k,F),a.push(k,G,F)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},nl=class s extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ra=class s extends se{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function _(){let y=new P,A=new P,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let I=[],E=S/r,z=E*(e-t)+t;for(let k=0;k<=i;k++){let F=k/i,G=F*l+o,X=Math.sin(G),Q=Math.cos(G);A.x=z*X,A.y=-E*n+g,A.z=z*Q,d.push(A.x,A.y,A.z),y.set(X,x,Q).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-E),I.push(p++)}v.push(I)}for(let S=0;S<i;S++)for(let I=0;I<r;I++){let E=v[I][S],z=v[I+1][S],k=v[I+1][S+1],F=v[I][S+1];(t>0||I!==0)&&(h.push(E,z,F),b+=3),(e>0||I!==r-1)&&(h.push(z,k,F),b+=3)}c.addGroup(m,b,0),m+=b}function M(y){let A=p,b=new ot,x=new P,S=0,I=y===!0?t:e,E=y===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,g*E,0),u.push(0,E,0),f.push(.5,.5),p++;let z=p;for(let k=0;k<=i;k++){let G=k/i*l+o,X=Math.cos(G),Q=Math.sin(G);x.x=I*Q,x.y=g*E,x.z=I*X,d.push(x.x,x.y,x.z),u.push(0,E,0),b.x=X*.5+.5,b.y=Q*.5*E+.5,f.push(b.x,b.y),p++}for(let k=0;k<i;k++){let F=A+k,G=z+k;y===!0?h.push(G,G+1,F):h.push(G+1,G,F),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class s extends Ra{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hs=class s extends se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new P,y=new P,A=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],y),f(e[b+2],A),l(M,y,A,_)}function l(_,M,y,A){let b=A+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let I=_.clone().lerp(y,S/b),E=M.clone().lerp(y,S/b),z=b-S;for(let k=0;k<=z;k++)k===0&&S===b?x[S][k]=I:x[S][k]=I.clone().lerp(E,k/z)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){let E=Math.floor(I/2);I%2===0?(u(x[S][E+1]),u(x[S+1][E]),u(x[S][E])):(u(x[S][E+1]),u(x[S+1][E+1]),u(x[S+1][E]))}}function c(_){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(y,1-A)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],A=a[_+4],b=Math.max(M,y,A),x=Math.min(M,y,A);b>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new P,M=new P,y=new P,A=new P,b=new ot,x=new ot,S=new ot;for(let I=0,E=0;I<r.length;I+=9,E+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),b.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),A.copy(_).add(M).add(y).divideScalar(3);let z=g(A);v(b,E+0,_,z),v(x,E+2,M,z),v(S,E+4,y,z)}}function v(_,M,y,A){A<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},il=class s extends hs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Oh=new P,kh=new P,Of=new P,Bh=new Ls,sl=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ur*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=Bh;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Bh.getNormal(Of),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=d[_],A=d[M],b=Bh[h[_]],x=Bh[h[M]],S=`${y}_${A}`,I=`${A}_${y}`,E=u.get(I);E?(Of.dot(E.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),u.set(I,null)):u.has(S)||u.set(S,{index0:c[_],index1:c[M],normal:Of.clone()})}}for(let p of u.values())if(p){let{index0:v,index1:g}=p;Oh.fromBufferAttribute(o,v),kh.fromBufferAttribute(o,g),f.push(Oh.x,Oh.y,Oh.z),f.push(kh.x,kh.y,kh.z)}this.setAttribute("position",new Xt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ot:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new ne;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(re(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Xn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends yr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var vg=new P,_g=new P,kf=new Xp,Bf=new Xp,Gf=new Xp,al=class extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(_g.subVectors(i[0],i[1]).add(i[0]),c=_g);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(vg.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=vg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),kf.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),Bf.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),Gf.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Bf.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Gf.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(kf.calc(l),Bf.calc(l),Gf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yg(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function P_(s,t){let e=1-s;return e*e*t}function I_(s,t){return 2*(1-s)*s*t}function L_(s,t){return s*s*t}function No(s,t,e,n){return P_(s,t)+I_(s,e)+L_(s,n)}function z_(s,t){let e=1-s;return e*e*e*t}function D_(s,t){let e=1-s;return 3*e*e*s*t}function N_(s,t){return 3*(1-s)*s*s*t}function U_(s,t){return s*s*s*t}function Uo(s,t,e,n,i){return z_(s,t)+D_(s,e)+N_(s,n)+U_(s,i)}var Pa=class extends Xn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Uo(t,i.x,r.x,a.x,o.x),Uo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Xn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Uo(t,i.x,r.x,a.x,o.x),Uo(t,i.y,r.y,a.y,o.y),Uo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends Xn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Xn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(No(t,i.x,r.x,a.x),No(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(No(t,i.x,r.x,a.x),No(t,i.y,r.y,a.y),No(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(yg(o,l.x,c.x,h.x,d.x),yg(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:al,CubicBezierCurve:Pa,CubicBezierCurve3:ol,EllipseCurve:yr,LineCurve:Ia,LineCurve3:ll,QuadraticBezierCurve:La,QuadraticBezierCurve3:za,SplineCurve:Da}),cl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new vu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ns=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ia(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new La(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Pa(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new yr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Us=class extends Ns{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ns().fromJSON(i))}return this}};function F_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Q0(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=V_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<i;u+=e){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return hl(r,a,e,o,l,c,0),a}function Q0(s,t,e,n,i){let r;if(i===Q_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mg(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mg(a/n|0,s[a],s[a+1],r);return r&&Na(r,r.next)&&(dl(r),r=r.next),r}function Mr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Na(e,e.next)||Ke(e.prev,e,e.next)===0)){if(dl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Y_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?k_(s,n,i,r):O_(s)){t.push(l.i,s.i,c.i),dl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=B_(Mr(s),t),hl(s,t,e,n,i,r,2)):a===2&&G_(s,t,e,n,i,r):hl(Mr(s),t,e,n,i,r,1);break}}}function O_(s){let t=s.prev,e=s,n=s.next;if(Ke(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Io(i,o,r,l,a,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function k_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ke(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),m=Jf(f,p,t,e,n),_=Jf(v,g,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Io(o,h,l,d,c,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Io(o,h,l,d,c,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Io(o,h,l,d,c,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Io(o,h,l,d,c,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function B_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Na(n,i)&&ex(n,e,e.next,i)&&ul(n,i)&&ul(i,n)&&(t.push(n.i,e.i,i.i),dl(e),dl(e.next),e=s=i),e=e.next}while(e!==s);return Mr(e)}function G_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K_(a,o)){let l=nx(a,o);a=Mr(a,a.next),l=Mr(l,l.next),hl(a,t,e,n,i,r,0),hl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function V_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Q0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(j_(c))}i.sort(H_);for(let r=0;r<i.length;r++)e=W_(i[r],e);return e}function H_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function W_(s,t){let e=X_(s,t);if(!e)return t;let n=nx(e,s);return Mr(n,n.next),Mr(e,e.next)}function X_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Na(s,e))return e;do{if(Na(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&tx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);ul(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&q_(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function q_(s,t){return Ke(s.prev,s,t.prev)<0&&Ke(t.next,s,s.next)<0}function Y_(s,t,e,n){let i=s;do i.z===0&&(i.z=Jf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Z_(i)}function Z_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Jf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function j_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function tx(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Io(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&tx(s,t,e,n,i,r,a,o)}function K_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!J_(s,t)&&(ul(s,t)&&ul(t,s)&&$_(s,t)&&(Ke(s.prev,s,t.prev)||Ke(s,t.prev,t))||Na(s,t)&&Ke(s.prev,s,s.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Na(s,t){return s.x===t.x&&s.y===t.y}function ex(s,t,e,n){let i=Vh(Ke(s,t,e)),r=Vh(Ke(s,t,n)),a=Vh(Ke(e,n,s)),o=Vh(Ke(e,n,t));return!!(i!==r&&a!==o||i===0&&Gh(s,e,t)||r===0&&Gh(s,n,t)||a===0&&Gh(e,s,n)||o===0&&Gh(e,t,n))}function Gh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Vh(s){return s>0?1:s<0?-1:0}function J_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ex(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ul(s,t){return Ke(s.prev,s,s.next)<0?Ke(s,t,s.next)>=0&&Ke(s,s.prev,t)>=0:Ke(s,t,s.prev)<0||Ke(s,s.next,t)<0}function $_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function nx(s,t){let e=$f(s.i,s.x,s.y),n=$f(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mg(s,t,e,n){let i=$f(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function dl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $f(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Qf=class{static triangulate(t,e,n=2){return F_(t,e,n)}},si=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Sg(t),bg(n,t);let a=t.length;e.forEach(Sg);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,bg(n,e[l]);let o=Qf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sg(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function bg(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var fl=class s extends se{constructor(t=new Us([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ty,M,y=!1,A,b,x,S;if(m){M=m.getSpacedPoints(h),y=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,K),b=new P,x=new P,S=new P}u||(g=0,f=0,p=0,v=0);let I=o.extractPoints(c),E=I.shape,z=I.holes;!si.isClockWise(E)&&(E=E.reverse());for(let K=0,at=z.length;K<at;K++){let ut=z[K];si.isClockWise(ut)&&(z[K]=ut.reverse())}function F(K){let ut=10000000000000001e-36,wt=K[0];for(let pt=1;pt<=K.length;pt++){let qt=pt%K.length,Ht=K[qt],te=Ht.x-wt.x,oe=Ht.y-wt.y,ue=te*te+oe*oe,N=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(wt.x),Math.abs(wt.y)),ze=ut*N*N;if(ue<=ze){K.splice(qt,1),pt--;continue}wt=Ht}}F(E),z.forEach(F);let G=z.length,X=E;for(let K=0;K<G;K++){let at=z[K];E=E.concat(at)}function Q(K,at,ut){return at||Kt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(at,ut)}let q=E.length;function C(K,at,ut){let wt,pt,qt,Ht=K.x-at.x,te=K.y-at.y,oe=ut.x-K.x,ue=ut.y-K.y,N=Ht*Ht+te*te,ze=Ht*ue-te*oe;if(Math.abs(ze)>Number.EPSILON){let le=Math.sqrt(N),Te=Math.sqrt(oe*oe+ue*ue),Mt=at.x-te/le,De=at.y+Ht/le,Ot=ut.x-ue/Te,Jt=ut.y+oe/Te,R=((Ot-Mt)*ue-(Jt-De)*oe)/(Ht*ue-te*oe);wt=Mt+Ht*R-K.x,pt=De+te*R-K.y;let w=wt*wt+pt*pt;if(w<=2)return new ot(wt,pt);qt=Math.sqrt(w/2)}else{let le=!1;Ht>Number.EPSILON?oe>Number.EPSILON&&(le=!0):Ht<-Number.EPSILON?oe<-Number.EPSILON&&(le=!0):Math.sign(te)===Math.sign(ue)&&(le=!0),le?(wt=-te,pt=Ht,qt=Math.sqrt(N)):(wt=Ht,pt=te,qt=Math.sqrt(N/2))}return new ot(wt/qt,pt/qt)}let D=[];for(let K=0,at=X.length,ut=at-1,wt=K+1;K<at;K++,ut++,wt++)ut===at&&(ut=0),wt===at&&(wt=0),D[K]=C(X[K],X[ut],X[wt]);let Y=[],it,rt=D.concat();for(let K=0,at=G;K<at;K++){let ut=z[K];it=[];for(let wt=0,pt=ut.length,qt=pt-1,Ht=wt+1;wt<pt;wt++,qt++,Ht++)qt===pt&&(qt=0),Ht===pt&&(Ht=0),it[wt]=C(ut[wt],ut[qt],ut[Ht]);Y.push(it),rt=rt.concat(it)}let Et;if(g===0)Et=si.triangulateShape(X,z);else{let K=[],at=[];for(let ut=0;ut<g;ut++){let wt=ut/g,pt=f*Math.cos(wt*Math.PI/2),qt=p*Math.sin(wt*Math.PI/2)+v;for(let Ht=0,te=X.length;Ht<te;Ht++){let oe=Q(X[Ht],D[Ht],qt);yt(oe.x,oe.y,-pt),wt===0&&K.push(oe)}for(let Ht=0,te=G;Ht<te;Ht++){let oe=z[Ht];it=Y[Ht];let ue=[];for(let N=0,ze=oe.length;N<ze;N++){let le=Q(oe[N],it[N],qt);yt(le.x,le.y,-pt),wt===0&&ue.push(le)}wt===0&&at.push(ue)}}Et=si.triangulateShape(K,at)}let B=Et.length,lt=p+v;for(let K=0;K<q;K++){let at=u?Q(E[K],rt[K],lt):E[K];y?(x.copy(A.normals[0]).multiplyScalar(at.x),b.copy(A.binormals[0]).multiplyScalar(at.y),S.copy(M[0]).add(x).add(b),yt(S.x,S.y,S.z)):yt(at.x,at.y,0)}for(let K=1;K<=h;K++)for(let at=0;at<q;at++){let ut=u?Q(E[at],rt[at],lt):E[at];y?(x.copy(A.normals[K]).multiplyScalar(ut.x),b.copy(A.binormals[K]).multiplyScalar(ut.y),S.copy(M[K]).add(x).add(b),yt(S.x,S.y,S.z)):yt(ut.x,ut.y,d/h*K)}for(let K=g-1;K>=0;K--){let at=K/g,ut=f*Math.cos(at*Math.PI/2),wt=p*Math.sin(at*Math.PI/2)+v;for(let pt=0,qt=X.length;pt<qt;pt++){let Ht=Q(X[pt],D[pt],wt);yt(Ht.x,Ht.y,d+ut)}for(let pt=0,qt=z.length;pt<qt;pt++){let Ht=z[pt];it=Y[pt];for(let te=0,oe=Ht.length;te<oe;te++){let ue=Q(Ht[te],it[te],wt);y?yt(ue.x,ue.y+M[h-1].y,M[h-1].x+ut):yt(ue.x,ue.y,d+ut)}}}xt(),_t();function xt(){let K=i.length/3;if(u){let at=0,ut=q*at;for(let wt=0;wt<B;wt++){let pt=Et[wt];ee(pt[2]+ut,pt[1]+ut,pt[0]+ut)}at=h+g*2,ut=q*at;for(let wt=0;wt<B;wt++){let pt=Et[wt];ee(pt[0]+ut,pt[1]+ut,pt[2]+ut)}}else{for(let at=0;at<B;at++){let ut=Et[at];ee(ut[2],ut[1],ut[0])}for(let at=0;at<B;at++){let ut=Et[at];ee(ut[0]+q*h,ut[1]+q*h,ut[2]+q*h)}}n.addGroup(K,i.length/3-K,0)}function _t(){let K=i.length/3,at=0;st(X,at),at+=X.length;for(let ut=0,wt=z.length;ut<wt;ut++){let pt=z[ut];st(pt,at),at+=pt.length}n.addGroup(K,i.length/3-K,1)}function st(K,at){let ut=K.length;for(;--ut>=0;){let wt=ut,pt=ut-1;pt<0&&(pt=K.length-1);for(let qt=0,Ht=h+g*2;qt<Ht;qt++){let te=q*qt,oe=q*(qt+1),ue=at+wt+te,N=at+pt+te,ze=at+pt+oe,le=at+wt+oe;Tt(ue,N,ze,le)}}}function yt(K,at,ut){l.push(K),l.push(at),l.push(ut)}function ee(K,at,ut){Ct(K),Ct(at),Ct(ut);let wt=i.length/3,pt=_.generateTopUV(n,i,wt-3,wt-2,wt-1);Qt(pt[0]),Qt(pt[1]),Qt(pt[2])}function Tt(K,at,ut,wt){Ct(K),Ct(at),Ct(wt),Ct(at),Ct(ut),Ct(wt);let pt=i.length/3,qt=_.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);Qt(qt[0]),Qt(qt[1]),Qt(qt[3]),Qt(qt[1]),Qt(qt[2]),Qt(qt[3])}function Ct(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function Qt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ey(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vu[i.type]().fromJSON(i)),new s(n,t.options)}},ty={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(u,1-p),new ot(v,1-m)]:[new ot(o,1-l),new ot(h,1-d),new ot(f,1-p),new ot(g,1-m)]}};function ey(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sr=class s extends hs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},pl=class s extends se{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=re(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new P,u=new ot,f=new P,p=new P,v=new P,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=e;_++){let M=n+_*h*i,y=Math.sin(M),A=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*A,a.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),o.push(u.x,u.y);let x=l[3*b+0]*y,S=l[3*b+1],I=l[3*b+0]*A;c.push(x,S,I)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,A=y,b=y+t.length,x=y+t.length+1,S=y+1;r.push(A,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ua=class s extends hs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Tn=class s extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,y=_+c*(m+1),A=_+1+c*(m+1),b=_+1+c*m;f.push(M,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},br=class s extends se{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new P,p=new ot;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,y=_+n+1,A=_+n+2,b=_+1;o.push(M,y,b),o.push(y,A,b)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ml=class s extends se{constructor(t=new Us([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2));function c(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;si.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];si.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=si.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],M=_[0]+d,y=_[1]+d,A=_[2]+d;n.push(M,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ny(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function ny(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var us=class s extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=a+M*o,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let I=S/e,E=i+I*r;d.x=-b*Math.cos(E),d.y=A,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(I+x,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=h[m][_+1],y=h[m][_],A=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&f.push(M,y,b),(m!==n-1||l<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gl=class s extends hs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},xl=class s extends se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new P,f=new P,p=new P;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let _=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,M=(i+1)*(v-1)+g,y=(i+1)*v+g;l.push(m,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},vl=class s extends se{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new P,u=new P,f=new P,p=new P,v=new P,g=new P,m=new P;for(let M=0;M<=n;++M){let y=M/n*r*Math.PI*2;_(y,r,a,t,f),_(y+.01,r,a,t,p),g.subVectors(p,f),m.addVectors(p,f),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let A=0;A<=i;++A){let b=A/i*Math.PI*2,x=-e*Math.cos(b),S=e*Math.sin(b);d.x=f.x+(x*m.x+S*v.x),d.y=f.y+(x*m.y+S*v.y),d.z=f.z+(x*m.z+S*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(M/n),h.push(A/i)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;o.push(A,b,S),o.push(b,x,S)}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2));function _(M,y,A,b,x){let S=Math.cos(M),I=Math.sin(M),E=A/y*M,z=Math.cos(E);x.x=b*(2+z)*.5*S,x.y=b*(2+z)*I*.5,x.z=b*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},_l=class s extends se{constructor(t=new za(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ot,h=new P,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),_(),m()}function g(M){h=t.getPointAt(M/e,h);let y=a.normals[M],A=a.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+S*A.x,l.y=I*y.y+S*A.y,l.z=I*y.z+S*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;p.push(A,b,S),p.push(b,x,S)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new vu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},yl=class extends se{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new P,r=new P;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let p=u,v=Math.min(o.count,u+f);p<v;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),wg(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),wg(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Xt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function wg(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Tg=Object.freeze({__proto__:null,BoxGeometry:Bi,CapsuleGeometry:el,CircleGeometry:nl,ConeGeometry:Ca,CylinderGeometry:Ra,DodecahedronGeometry:il,EdgesGeometry:sl,ExtrudeGeometry:fl,IcosahedronGeometry:Sr,LatheGeometry:pl,OctahedronGeometry:Ua,PlaneGeometry:Tn,PolyhedronGeometry:hs,RingGeometry:br,ShapeGeometry:ml,SphereGeometry:us,TetrahedronGeometry:gl,TorusGeometry:xl,TorusKnotGeometry:vl,TubeGeometry:_l,WireframeGeometry:yl}),Ml=class extends an{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Nr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Ag(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ag(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function zn(s){let t={};for(let e=0;e<s.length;e++){let n=Nr(s[e]);for(let i in n)t[i]=n[i]}return t}function Ag(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function iy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function qp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Yp={clone:Nr,merge:zn},sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sy,this.fragmentShader=ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=iy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fa=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oa=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends Oa{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},bl=class extends an{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wl=class extends an{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new kt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tl=class extends an{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Al=class extends an{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},El=class extends an{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new kt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends vn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function _i(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ix(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function tp(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function sx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function ay(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){d.push(c.times[f]);for(let v=0;v<h;++v)u.push(c.values[f*h+v])}}d.length!==0&&(c.times=_i(d,c.times.constructor),c.values=_i(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function oy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let p=o.times.length-1,v;if(r<=o.times[0]){let m=h,_=d-h;v=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*d+h,_=m+d-h;v=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),v=m.resultBuffer.slice()}l==="quaternion"&&new Oe().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let _=0;_<f;_+=4){let M=m*f+_;Oe.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let _=m*f+u,M=f-u*2;for(let y=0;y<M;++y)c.values[_+y]-=v[y]}}return s.blendMode=wd,s}var _u=class{static convertArray(t,e){return _i(t,e)}static isTypedArray(t){return W0(t)}static hasTangents(t){return ha(t)}static getKeyframeOrder(t){return ix(t)}static sortedArray(t,e,n){return tp(t,e,n)}static flattenJSON(t,e,n,i){sx(t,e,n,i)}static subclip(t,e,n,i,r=30){return ay(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return oy(t,e,n,i)}},ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rs,endingEnd:Rs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cs:r=t,o=2*e-n;break;case pa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cs:a=t,l=2*n-e;break;case pa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+_*a[c+A]+M*a[l+A]+y*a[d+A];return r}},Ga=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Pl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends ds{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*u+p*2,_=d[m],M=d[m+1],y=t*u+p*2,A=h[y],b=h[y+1],x=cy(n,e,_,A,i);r[p]=rx(x,v,M,b,g)}return r}};function rx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ly(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function cy(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=rx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=ly(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_i(e,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_i(t.times,Array),values:_i(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ha(t.settings)&&(n.settings={inTangents:_i(t.settings.inTangents,Array),outTangents:_i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ha(this.settings)&&(Eg(this.settings.inTangents,t),Eg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ha(this.settings)&&(Rg(this.settings.inTangents,t),Rg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&W0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ha(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Eg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Rg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Wo;var Gi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=fa;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Va.prototype.ValueTypeName="color";var wr=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};wr.prototype.ValueTypeName="number";var Ll=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=fa;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Ha.prototype.ValueTypeName="vector";var Fs=class{constructor(t="",e=-1,n=[],i=Lc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(uy(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=ix(l);l=tp(l,1,h),c=tp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new wr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function hy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wr;case"vector":case"vector2":case"vector3":case"vector4":return Ha;case"color":return Va;case"quaternion":return Tr;case"bool":case"boolean":return Gi;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function uy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=hy(s.type);if(s.times===void 0){let n=[],i=[];sx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ha(s.settings)&&(e.settings={inTangents:_i(s.settings.inTangents,Float32Array),outTangents:_i(s.settings.outTangents,Float32Array)}),e}var yi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Cg(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Cg(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Cg(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new Wa,An=class{constructor(t){this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},ep=class extends Error{constructor(t,e){super(t),this.response=e}},li=class extends An{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=yi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ss[t]!==void 0){ss[t].push({onLoad:e,onProgress:n,onError:i});return}ss[t]=[],ss[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ss[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,v=0,g=new ReadableStream({start(m){_();function _(){d.read().then(({done:M,value:y})=>{if(M)m.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let b=0,x=h.length;b<x;b++){let S=h[b];S.onProgress&&S.onProgress(A)}m.enqueue(y),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new ep(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yi.add(`file:${t}`,c);let h=ss[t];delete ss[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ss[t];if(h===void 0)throw this.manager.itemError(t),c;delete ss[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yu=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new li(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):Kt(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Fs.parse(t[n]);e.push(i)}return e}},Mu=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new _r,l=new li(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(t[d],function(u){let f=r.parse(u,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Ue),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let d=0,u=t.length;d<u;++d)h(d);else l.load(t,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Ue),o.format=u.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},sa=new WeakMap,Os=class extends An{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=sa.get(a);d===void 0&&(d=[],sa.set(a,d)),d.push({onLoad:e,onError:i})}return a}let o=xa("img");function l(){h(),e&&e(this);let d=sa.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}sa.delete(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),yi.remove(`image:${t}`);let u=sa.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}sa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Su=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=new Ds;r.colorSpace=un;let a=new Os(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},bu=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new tn,o=new li(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Kt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new tn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:bn,t.wrapT=e.wrapT!==void 0?e.wrapT:bn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ue,t.minFilter=e.minFilter!==void 0?e.minFilter:Ue,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=On),e.mipmapCount===1&&(t.minFilter=Ue),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},wu=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=new Ve,a=new Os(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},bi=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zl=class extends bi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vf=new ne,Pg=new P,Ig=new P,Ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pg),Ig.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ig),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hh=new P,Wh=new Oe,Ui=new P,fs=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hh,Wh,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hh,Wh,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hh,Wh,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hh,Wh,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},As=new P,Lg=new ot,zg=new ot,je=class extends fs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Lg,zg),e.subVectors(zg,Lg)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},np=class extends Ar{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Dl=class extends bi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new np}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ip=class extends Ar{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0}},Nl=class extends bi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ip}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Er=class extends fs{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sp=class extends Ar{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ul=class extends bi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new sp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Fl=class extends bi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Ol=class extends bi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Xa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},kl=class extends bi{constructor(t=new Xa,e=1){super(void 0,e),wn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Dg={},Bl=class s extends An{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new li(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):Kt(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Ml,SpriteMaterial:Sa,RawShaderMaterial:Fa,ShaderMaterial:on,PointsMaterial:Ta,MeshPhysicalMaterial:Sl,MeshStandardMaterial:Oa,MeshPhongMaterial:bl,MeshToonMaterial:wl,MeshNormalMaterial:Tl,MeshLambertMaterial:Al,MeshDepthMaterial:ka,MeshDistanceMaterial:Ba,MeshBasicMaterial:Oi,MeshMatcapMaterial:El,LineDashedMaterial:Rl,LineBasicMaterial:vn,Material:an,...Dg}[t],i;return n===void 0?(wn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new an):i=new n,i}static registerMaterial(t,e){Dg[t]=e}},qa=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Rr=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Gl=class extends xr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Vl=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new li(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):Kt(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),_=ca(g.type,m),M;return g.isInstancedInterleavedBuffer?M=new Gl(_,g.stride,g.meshPerAttribute):M=new xr(_,g.stride),M.uuid=g.uuid,g.usage!==void 0&&M.setUsage(g.usage),e[p]=M,M}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=t.isInstancedBufferGeometry?new Rr:new se;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let f=ca(o.type,o.array);a.setIndex(new he(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],v;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);v=new zs(g,p.itemSize,p.offset,p.normalized)}else{let g=ca(p.type,p.array);p.isInstancedBufferAttribute?v=new Un(g,p.itemSize,p.normalized,p.meshPerAttribute):v=new he(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(f,v)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],v=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],M;if(_.isInterleavedBufferAttribute){let y=i(t.data,_.data);M=new zs(y,_.itemSize,_.offset,_.normalized)}else{let y=ca(_.type,_.array);M=new he(y,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),_.gpuType!==void 0&&(M.gpuType=_.gpuType),v.push(M)}a.morphAttributes[f]=v}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let v=d[f],g=v.count===null?1/0:v.count;a.addGroup(v.start,g,v.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new sn().fromJSON(u)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Hf={},Tu=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?qa.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new li(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),Kt("ObjectLoader: Can't parse "+t+".",d.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),Kt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?qa.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new li(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let d=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Hf[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Us().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Jo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Vl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Tg?o=Tg[l.type].fromJSON(l,e):l.type in Hf?o=Hf[l.type].fromJSON(l,e):zt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Bl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Fs.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:ca(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Wa(e);r=new Os(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let d=t[c],u=d.url;if(Array.isArray(u)){let f=[];for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new tn(m.data,m.width,m.height)))}i[d.uuid]=new Jn(f)}else{let f=o(d.url);i[d.uuid]=new Jn(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:ca(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Os(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new tn(p.data,p.width,p.height)))}n[l.uuid]=new Jn(h)}else{let h=await r(l.url);n[l.uuid]=new Jn(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(zt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&zt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&zt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Ds,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new tn:h=new Ve,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,dy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Ng),h.wrapT=n(o.wrap[1],Ng)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Ug)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Ug)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(u){return e[u]===void 0&&zt("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let p=0,v=u.length;p<v;p++){let g=u[p];n[g]===void 0&&zt("ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[u]===void 0&&zt("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&zt("ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(t.type){case"Scene":a=new Ze,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new kt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Yo(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new qo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new je(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Er(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Fl(t.color,t.intensity);break;case"DirectionalLight":a=new Ul(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Nl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Ol(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Dl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new zl(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new Xa().fromArray(t.sh);a=new kl(u,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),d=l(t.material),a=new Ko(h,d),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),d=l(t.material),a=new xe(h,d);break;case"InstancedMesh":h=o(t.geometry),d=l(t.material);let f=t.count,p=t.instanceMatrix,v=t.instanceColor;a=new vr(h,d,f),a.instanceMatrix=new Un(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new Un(new Float32Array(v.array),v.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),d=l(t.material),a=new $o(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new dn().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new sn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=t.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new sn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new dn().fromJSON(t.boundingBox));break;case"LOD":a=new jo;break;case"Line":a=new Si(o(t.geometry),l(t.material));break;case"LineLoop":a=new Qo(o(t.geometry),l(t.material));break;case"LineSegments":a=new $n(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new ai(o(t.geometry),l(t.material));break;case"Sprite":a=new Zo(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new as;break;case"Bone":a=new ba;break;default:a=new Re}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new P().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let f=0;f<u.length;f++)a.add(this.parseObject(u[f],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let f=0;f<u.length;f++){let p=u[f];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let u=t.levels;for(let f=0;f<u.length;f++){let p=u[f],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?zt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Re}})}},dy={UVMapping:jl,CubeReflectionMapping:ci,CubeRefractionMapping:Hi,EquirectangularReflectionMapping:Lr,EquirectangularRefractionMapping:zr},Ng={RepeatWrapping:Fi,ClampToEdgeWrapping:bn,MirroredRepeatWrapping:da},Ug={NearestFilter:Fe,NearestMipmapNearestFilter:Ka,NearestMipmapLinearFilter:Kl,LinearFilter:Ue,LinearMipmapNearestFilter:xd,LinearMipmapLinearFilter:On},Wf=new WeakMap,Au=class extends An{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Wf.has(a)===!0?(i&&i(Wf.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Wf.set(l,c),yi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});yi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xh,Ya=class{static getContext(){return Xh===void 0&&(Xh=new(window.AudioContext||window.webkitAudioContext)),Xh}static setContext(t){Xh=t}},Eu=class extends An{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new li(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Ya.getContext(),d=t+"#decode";r.manager.itemStart(d),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(d)}).catch(function(u){o(u),r.manager.itemEnd(d)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Kt(l),r.manager.itemError(t)}}},Fg=new ne,Og=new ne,rr=new ne,Ru=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new je,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new je,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,rr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(ur*e.fov*.5)/e.zoom,o,l;Og.elements[12]=-i,Fg.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,rr.elements[0]=2*e.near/(l-o),rr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(rr),o=-a*e.aspect-r,l=a*e.aspect-r,rr.elements[0]=2*e.near/(l-o),rr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(rr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Og),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Fg),this.cameraR.matrixWorldNeedsUpdate=!0}},ra=-90,aa=1,ps=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new je(ra,aa,t,e);i.layers=this.layers,this.add(i);let r=new je(ra,aa,t,e);r.layers=this.layers,this.add(r);let a=new je(ra,aa,t,e);a.layers=this.layers,this.add(a);let o=new je(ra,aa,t,e);o.layers=this.layers,this.add(o);let l=new je(ra,aa,t,e);l.layers=this.layers,this.add(l);let c=new je(ra,aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=fy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fy(){this._document.hidden===!1&&this.reset()}var ar=new P,Xf=new Oe,py=new P,or=new P,lr=new P,Cu=class extends Re{constructor(){super(),this.type="AudioListener",this.context=Ya.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Wl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ar,Xf,py),or.set(0,0,-1).applyQuaternion(Xf),lr.set(0,1,0).applyQuaternion(Xf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(ar.x,n),e.positionY.linearRampToValueAtTime(ar.y,n),e.positionZ.linearRampToValueAtTime(ar.z,n),e.forwardX.linearRampToValueAtTime(or.x,n),e.forwardY.linearRampToValueAtTime(or.y,n),e.forwardZ.linearRampToValueAtTime(or.z,n),e.upX.linearRampToValueAtTime(lr.x,n),e.upY.linearRampToValueAtTime(lr.y,n),e.upZ.linearRampToValueAtTime(lr.z,n)}else e.setPosition(ar.x,ar.y,ar.z),e.setOrientation(or.x,or.y,or.z,lr.x,lr.y,lr.z)}},Xl=class extends Re{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){zt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){zt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){zt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){zt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){zt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(zt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){zt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(zt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},cr=new P,kg=new Oe,my=new P,hr=new P,Pu=class extends Xl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(cr,kg,my),hr.set(0,0,1).applyQuaternion(kg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(cr.x,n),e.positionY.linearRampToValueAtTime(cr.y,n),e.positionZ.linearRampToValueAtTime(cr.z,n),e.orientationX.linearRampToValueAtTime(hr.x,n),e.orientationY.linearRampToValueAtTime(hr.y,n),e.orientationZ.linearRampToValueAtTime(hr.z,n)}else e.setPosition(cr.x,cr.y,cr.z),e.setOrientation(hr.x,hr.y,hr.z)}},Iu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},ql=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Oe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;Oe.multiplyQuaternionsFlat(t,a,t,e,t,n),Oe.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},jp="\\[\\]\\.:\\/",gy=new RegExp("["+jp+"]","g"),Kp="[^"+jp+"]",xy="[^"+jp.replace("\\.","")+"]",vy=/((?:WC+[\/:])*)/.source.replace("WC",Kp),_y=/(WCOD+)?/.source.replace("WCOD",xy),yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kp),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kp),Sy=new RegExp("^"+vy+_y+yy+My+"$"),by=["material","materials","bones","map"],qh=["__proto__","constructor","prototype"],rp=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(t){let e=Sy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);by.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qh.includes(n)||qh.includes(e.objectIndex)||qh.includes(i)||qh.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=rp;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ui(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(u);for(let v=0,g=a;v!==g;++v)r[v].push(new Ne(u,n[v],i[v]))}else if(p<c){o=t[p];let v=--c,g=t[v];e[g.uuid]=p,t[p]=g,e[f]=v,t[v]=u;for(let m=0,_=a;m!==_;++m){let M=r[m],y=M[v],A=M[p];M[p]=y,A===void 0&&(A=new Ne(u,n[m],i[m])),M[v]=A}}else t[p]!==o&&Kt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let d=r++,u=t[d];e[u.uuid]=h,t[h]=u,e[c]=d,t[d]=l;for(let f=0,p=i;f!==p;++f){let v=n[f],g=v[d],m=v[h];v[h]=g,v[d]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,d=e[h];if(d!==void 0)if(delete e[h],d<r){let u=--r,f=t[u],p=--a,v=t[p];d!==u&&(e[f.uuid]=d),t[d]=f,u!==p&&(e[v.uuid]=u),t[u]=v,t.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],M=_[u],y=_[p];_[d]=M,_[u]=y,_.pop()}}else{let u=--a,f=t[u];d!==u&&(e[f.uuid]=d),t[d]=f,t.pop();for(let p=0,v=i;p!==v;++p){let g=n[p];g[d]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(d);for(let u=h,f=l.length;u!==f;++u){let p=l[u];d[u]=new Ne(p,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Yl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Rs,endingEnd:Rs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ip,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case wd:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Lc:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Lp;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Pp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Cs,i.endingEnd=Cs):(t?i.endingStart=this.zeroSlopeAtStart?Cs:Rs:i.endingStart=pa,e?i.endingEnd=this.zeroSlopeAtEnd?Cs:Rs:i.endingEnd=pa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},wy=new Float32Array(1),zu=class extends Wn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let d=0;d!==r;++d){let u=i[d],f=u.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=e&&e._propertyBindings[d].binding.parsedPath;p=new ql(Ne.create(n,f,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let d=o.actionByRoot,u=(t._localRoot||this._root).uuid;d.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Ga(new Float32Array(2),new Float32Array(2),1,wy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Fs.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Lc),l!==void 0){let d=l.actionByRoot.get(r);if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Yl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Fs.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Du=class extends _a{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ls(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Nu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Ty=0,Uu=class extends Wn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Ty++}),this.name="",this.usage=zc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Fu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Bg=new ne,Ou=class{constructor(t,e,n=0,i=1/0){this.ray=new cs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bg),this}intersectObject(t,e=!0,n=[]){return ap(t,this,n,e),n.sort(Gg),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ap(t[i],this,n,e);return n.sort(Gg),n}};function Gg(s,t){return s.distance-t.distance}function ap(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)ap(r[a],t,e,!0)}}var ku=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,zt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Bu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Gu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},Vg=new ot,Zl=class{constructor(t=new ot(1/0,1/0),e=new ot(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hg=new P,Yh=new P,oa=new P,la=new P,qf=new P,Ay=new P,Ey=new P,Hu=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Hg.subVectors(t,this.start),Yh.subVectors(this.end,this.start);let n=Yh.dot(Yh);if(n===0)return 0;let r=Yh.dot(Hg)/n;return e&&(r=re(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Ay,n=Ey){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;oa.subVectors(c,o),la.subVectors(h,l),qf.subVectors(o,l);let d=oa.dot(oa),u=la.dot(la),f=la.dot(qf);if(d<=i&&u<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(d<=i)r=0,a=f/u,a=re(a,0,1);else{let p=oa.dot(qf);if(u<=i)a=0,r=re(-p/d,0,1);else{let v=oa.dot(la),g=d*u-v*v;g!==0?r=re((v*f-p*u)/g,0,1):r=0,a=(v*r+f)/u,a<0?(a=0,r=re(-p/d,0,1)):a>1&&(a=1,r=re((v-p)/d,0,1))}}return e.copy(o).addScaledVector(oa,r),n.copy(l).addScaledVector(la,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Wg=new P,Wu=class extends Re{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new se,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Xt(i,3));let r=new vn({fog:!1,toneMapped:!1});this.cone=new $n(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Wg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Wg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Es=new P,Zh=new ne,Yf=new ne,Xu=class extends $n{constructor(t){let e=ax(t),n=new se,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Xt(i,3)),n.setAttribute("color",new Xt(r,3));let a=new vn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new kt(255),l=new kt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Yf.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Zh.multiplyMatrices(Yf,o.matrixWorld),Es.setFromMatrixPosition(Zh),i.setXYZ(a,Es.x,Es.y,Es.z),Zh.multiplyMatrices(Yf,o.parent.matrixWorld),Es.setFromMatrixPosition(Zh),i.setXYZ(a+1,Es.x,Es.y,Es.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ax(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...ax(s.children[e]));return t}var qu=class extends xe{constructor(t,e,n){let i=new us(e,4,2),r=new Oi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Ry=new P,Xg=new kt,qg=new kt,Yu=class extends Re{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ua(e);i.rotateY(Math.PI*.5),this.material=new Oi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new he(a,3)),this.add(new xe(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Xg.copy(this.light.color),qg.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Xg:qg;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Ry.setFromMatrixPosition(this.light.matrixWorld).negate())}},Zu=class extends $n{constructor(t=10,e=10,n=4473924,i=8947848){n=new kt(n),i=new kt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,f=0,p=-o;u<=e;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=u===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let h=new se;h.setAttribute("position",new Xt(l,3)),h.setAttribute("color",new Xt(c,3));let d=new vn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ju=class extends $n{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new kt(r),a=new kt(a);let o=[],l=[];if(e>1)for(let d=0;d<e;d++){let u=d/e*(Math.PI*2),f=Math.sin(u)*t,p=Math.cos(u)*t;o.push(0,0,0),o.push(f,0,p);let v=d&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let d=0;d<n;d++){let u=d&1?r:a,f=t-t/n*d;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f;o.push(g,0,m),l.push(u.r,u.g,u.b),v=(p+1)/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f,o.push(g,0,m),l.push(u.r,u.g,u.b)}}let c=new se;c.setAttribute("position",new Xt(o,3)),c.setAttribute("color",new Xt(l,3));let h=new vn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Yg=new P,jh=new P,Zg=new P,Ku=class extends Re{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new se;i.setAttribute("position",new Xt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new vn({fog:!1,toneMapped:!1});this.lightPlane=new Si(i,r),this.add(this.lightPlane),i=new se,i.setAttribute("position",new Xt([0,0,0,0,0,1],3)),this.targetLine=new Si(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Yg.setFromMatrixPosition(this.light.matrixWorld),jh.setFromMatrixPosition(this.light.target.matrixWorld),Zg.subVectors(jh,Yg),this.lightPlane.lookAt(jh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(jh),this.targetLine.scale.z=Zg.length()}},Kh=new P,Je=new fs,Ju=class extends $n{constructor(t){let e=new se,n=new vn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new Xt(i,3)),e.setAttribute("color",new Xt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new kt(16755200),h=new kt(16711680),d=new kt(43775),u=new kt(16777215),f=new kt(3355443);this.setColors(c,h,d,u,f)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(Je.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Hn)r=-1,a=1;else if(this.camera.coordinateSystem===Ps)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Qe("c",e,t,Je,0,0,r),Qe("t",e,t,Je,0,0,a),Qe("n1",e,t,Je,-n,-i,r),Qe("n2",e,t,Je,n,-i,r),Qe("n3",e,t,Je,-n,i,r),Qe("n4",e,t,Je,n,i,r),Qe("f1",e,t,Je,-n,-i,a),Qe("f2",e,t,Je,n,-i,a),Qe("f3",e,t,Je,-n,i,a),Qe("f4",e,t,Je,n,i,a),Qe("u1",e,t,Je,n*.7,i*1.1,r),Qe("u2",e,t,Je,-n*.7,i*1.1,r),Qe("u3",e,t,Je,0,i*2,r),Qe("cf1",e,t,Je,-n,0,a),Qe("cf2",e,t,Je,n,0,a),Qe("cf3",e,t,Je,0,-i,a),Qe("cf4",e,t,Je,0,i,a),Qe("cn1",e,t,Je,-n,0,r),Qe("cn2",e,t,Je,n,0,r),Qe("cn3",e,t,Je,0,-i,r),Qe("cn4",e,t,Je,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Qe(s,t,e,n,i,r,a){Kh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Kh.x,Kh.y,Kh.z)}}var Jh=new dn,$u=class extends $n{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new se;r.setIndex(new he(n,1)),r.setAttribute("position",new he(i,3)),super(r,new vn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Jh.setFromObject(this.object),Jh.isEmpty())return;let t=Jh.min,e=Jh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Qu=class extends $n{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new se;r.setIndex(new he(n,1)),r.setAttribute("position",new Xt(i,3)),super(r,new vn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},td=class extends Si{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new se;a.setAttribute("position",new Xt(r,3)),a.computeBoundingSphere(),super(a,new vn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new se;l.setAttribute("position",new Xt(o,3)),l.computeBoundingSphere(),this.add(new xe(l,new Oi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},jg=new P,$h,Zf,ed=class extends Re{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",$h===void 0&&($h=new se,$h.setAttribute("position",new Xt([0,0,0,0,1,0],3)),Zf=new Ca(.5,1,5,1),Zf.translate(0,-.5,0)),this.position.copy(e),this.line=new Si($h,new vn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new xe(Zf,new Oi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{jg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(jg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},nd=class extends $n{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new se;i.setAttribute("position",new Xt(e,3)),i.setAttribute("color",new Xt(n,3));let r=new vn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new kt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},id=class{constructor(){this.type="ShapePath",this.color=new kt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],v=c[f];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new ot);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let v=l[p],g=l[(p+1)%f];if(v.y>d!=g.y>d){let m=v.x+(d-v.y)*(g.x-v.x)/(g.y-v.y);u.push(m)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(zt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=si.area(c);if(h===0)continue;let d=new Zl;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Us;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Ns;h.curves=l.subPath.curves,c.holes.push(h)}return a}},sd=class extends Wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},rs=Cy();function Cy(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Py(s){Math.abs(s)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),s=re(s,-65504,65504),rs.floatView[0]=s;let t=rs.uint32View[0],e=t>>23&511;return rs.baseTable[e]+((t&8388607)>>rs.shiftTable[e])}function Iy(s){let t=s>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[t]+(s&1023)]+rs.exponentTable[t],rs.floatView[0]}var ks=class{static toHalfFloat(t){return Py(t)}static fromHalfFloat(t){return Iy(t)}};function Ly(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function zy(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Dy(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Pd(s,t,e,n){let i=Ny(n);switch(e){case Sd:return s*t;case Xs:return s*t/i.components*i.byteLength;case Ja:return s*t/i.components*i.byteLength;case ms:return s*t*2/i.components*i.byteLength;case tc:return s*t*2/i.components*i.byteLength;case bd:return s*t*3/i.components*i.byteLength;case xn:return s*t*4/i.components*i.byteLength;case ec:return s*t*4/i.components*i.byteLength;case $a:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(s,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(s,8)*Math.max(t,8)/2;case ac:case oc:case cc:case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lc:case no:case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Ec:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case io:case Ic:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ny(s){switch(s){case kn:case vd:return{byteLength:1,components:1};case Dr:case _d:case yn:return{byteLength:2,components:1};case $l:case Ql:return{byteLength:2,components:4};case Bn:case Jl:case rn:return{byteLength:4,components:1};case yd:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var rd=class{static contain(t,e){return Ly(t,e)}static cover(t,e){return zy(t,e)}static fill(t){return Dy(t)}static getByteLength(t,e,n,i){return Pd(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rx(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Uy(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let v=u[f],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Fy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oy=`#ifdef USE_ALPHAHASH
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
#endif`,ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,By=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xy=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ky=`#ifdef USE_IRIDESCENCE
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
#endif`,Jy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,aM=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,oM=`vec3 transformedNormal = objectNormal;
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
#endif`,lM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dM="gl_FragColor = linearToOutputTexel( gl_FragColor );",fM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gM=`#ifdef USE_ENVMAP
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
#endif`,xM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_M=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,EM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,RM=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,CM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,IM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,DM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,NM=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,UM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,FM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qM=`#if defined( USE_POINTS_UV )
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
#endif`,YM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,JM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$M=`#ifdef USE_MORPHTARGETS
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
#endif`,QM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,M1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,W1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,tS=`#define MATCAP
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
}`,eS=`#define MATCAP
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
}`,nS=`#define NORMAL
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
}`,iS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sS=`#define PHONG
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
}`,rS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,aS=`#define STANDARD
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
}`,oS=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,lS=`#define TOON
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
}`,cS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,hS=`uniform float size;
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
}`,uS=`uniform vec3 diffuse;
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
}`,dS=`#include <common>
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
}`,fS=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,pS=`uniform float rotation;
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
}`,mS=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Fy,alphahash_pars_fragment:Oy,alphamap_fragment:ky,alphamap_pars_fragment:By,alphatest_fragment:Gy,alphatest_pars_fragment:Vy,aomap_fragment:Hy,aomap_pars_fragment:Wy,batching_pars_vertex:Xy,batching_vertex:qy,begin_vertex:Yy,beginnormal_vertex:Zy,bsdfs:jy,iridescence_fragment:Ky,bumpmap_pars_fragment:Jy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:Qy,clipping_planes_pars_vertex:tM,clipping_planes_vertex:eM,color_fragment:nM,color_pars_fragment:iM,color_pars_vertex:sM,color_vertex:rM,common:aM,defaultnormal_vertex:oM,displacementmap_pars_vertex:lM,displacementmap_vertex:cM,emissivemap_fragment:hM,emissivemap_pars_fragment:uM,colorspace_fragment:dM,colorspace_pars_fragment:fM,envmap_fragment:pM,envmap_common_pars_fragment:mM,envmap_pars_fragment:gM,envmap_pars_vertex:xM,envmap_physical_pars_fragment:RM,envmap_vertex:vM,fog_vertex:_M,fog_pars_vertex:yM,fog_fragment:MM,fog_pars_fragment:SM,gradientmap_pars_fragment:bM,lightmap_pars_fragment:wM,lights_lambert_fragment:TM,lights_lambert_pars_fragment:AM,lights_pars_begin:EM,lights_toon_fragment:CM,lights_toon_pars_fragment:PM,lights_phong_fragment:IM,lights_phong_pars_fragment:LM,lights_physical_fragment:zM,lights_physical_pars_fragment:DM,lights_fragment_begin:NM,lights_fragment_maps:UM,lights_fragment_end:FM,lightprobes_pars_fragment:OM,logdepthbuf_fragment:kM,logdepthbuf_pars_fragment:BM,logdepthbuf_pars_vertex:GM,logdepthbuf_vertex:VM,map_fragment:HM,map_pars_fragment:WM,map_particle_fragment:XM,map_particle_pars_fragment:qM,metalnessmap_fragment:YM,metalnessmap_pars_fragment:ZM,morphinstance_vertex:jM,morphcolor_vertex:KM,morphnormal_vertex:JM,morphtarget_pars_vertex:$M,morphtarget_vertex:QM,normal_fragment_begin:t1,normal_fragment_maps:e1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:f1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:_1,shadowmap_vertex:y1,shadowmask_pars_fragment:M1,skinbase_vertex:S1,skinning_pars_vertex:b1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:E1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:P1,transmission_pars_fragment:I1,uv_pars_fragment:L1,uv_pars_vertex:z1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:k1,cube_vert:B1,cube_frag:G1,depth_vert:V1,depth_frag:H1,distance_vert:W1,distance_frag:X1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:Z1,linedashed_frag:j1,meshbasic_vert:K1,meshbasic_frag:J1,meshlambert_vert:$1,meshlambert_frag:Q1,meshmatcap_vert:tS,meshmatcap_frag:eS,meshnormal_vert:nS,meshnormal_frag:iS,meshphong_vert:sS,meshphong_frag:rS,meshphysical_vert:aS,meshphysical_frag:oS,meshtoon_vert:lS,meshtoon_frag:cS,points_vert:hS,points_frag:uS,shadow_vert:dS,shadow_frag:fS,sprite_vert:pS,sprite_frag:mS},qs=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ds(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:qn});r.uniforms.tEquirect.value=e;let a=new xe(i,r),o=e.minFilter;return e.minFilter===On&&(e.minFilter=Ue),new ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},zd=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ps(1,10,null),this._boxMesh=new xe(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=lx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ox(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ox(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dd(s,t,e){return new qs(s,{minFilter:On,generateMipmaps:t,type:yn,colorSpace:ma,depthBuffer:e})}function ro(s,t,e){return new on({name:s,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:ln,blending:qn,depthTest:!1,depthWrite:!1})}function ox(s){return ro(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lx(s){return ro(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gS=256,cx=256,xS=512,Qp=class{constructor(t){this._cubeMapGenerator=new zd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Dc(6/r),16),gS),o=Math.min(2*a,cx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dd(a,!1,!1),n.texture.minFilter=Ue);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vS());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ci||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(i),cx),xS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vS(){return ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ei={basic:{uniforms:zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:zn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:zn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:zn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:zn([Ft.points,Ft.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:zn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:zn([Ft.common,Ft.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:zn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:zn([Ft.sprite,Ft.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:zn([Ft.common,Ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:zn([Ft.lights,Ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Ei.physical={uniforms:zn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Id={r:0,b:0,g:0},_S=new ne,Cx=new ae;Cx.set(-1,0,0,0,1,0,0,0,1);function yS(s,t,e,n,i,r){let a=new kt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ci||x===Hi||x===Lr||x===zr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=t.get(b)}return b}function g(A){let b=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Qp(s)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(A){let b=!1,x=v(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(A,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new xe(new Bi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Nr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_S.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cx),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ce,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xe(new Tn(2,2),new on({name:"BackgroundMaterial",uniforms:Nr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,b){A.getRGB(Id,qp(s)),e.buffers.color.setClear(Id.r,Id.g,Id.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:m,addToRenderList:_,dispose:y}}function MS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(z,k,F,G,X){let Q=!1,q=d(z,G,F,k);r!==q&&(r=q,c(r.object)),Q=f(z,G,F,X),Q&&p(z,G,F,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(z,k,F,G),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function d(z,k,F,G){let X=G.wireframe===!0,Q=n[k.id];Q===void 0&&(Q={},n[k.id]=Q);let q=z.isInstancedMesh===!0?z.id:0,C=Q[q];C===void 0&&(C={},Q[q]=C);let D=C[F.id];D===void 0&&(D={},C[F.id]=D);let Y=D[X];return Y===void 0&&(Y=u(l()),D[X]=Y),Y}function u(z){let k=[],F=[],G=[];for(let X=0;X<e;X++)k[X]=0,F[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:G,object:z,attributes:{},index:null}}function f(z,k,F,G){let X=r.attributes,Q=k.attributes,q=0,C=F.getAttributes();for(let D in C)if(C[D].location>=0){let it=X[D],rt=Q[D];if(rt===void 0&&(D==="instanceMatrix"&&z.instanceMatrix&&(rt=z.instanceMatrix),D==="instanceColor"&&z.instanceColor&&(rt=z.instanceColor)),it===void 0||it.attribute!==rt||rt&&it.data!==rt.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function p(z,k,F,G){let X={},Q=k.attributes,q=0,C=F.getAttributes();for(let D in C)if(C[D].location>=0){let it=Q[D];it===void 0&&(D==="instanceMatrix"&&z.instanceMatrix&&(it=z.instanceMatrix),D==="instanceColor"&&z.instanceColor&&(it=z.instanceColor));let rt={};rt.attribute=it,it&&it.data&&(rt.data=it.data),X[D]=rt,q++}r.attributes=X,r.attributesNum=q,r.index=G}function v(){let z=r.newAttributes;for(let k=0,F=z.length;k<F;k++)z[k]=0}function g(z){m(z,0)}function m(z,k){let F=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;F[z]=1,G[z]===0&&(s.enableVertexAttribArray(z),G[z]=1),X[z]!==k&&(s.vertexAttribDivisor(z,k),X[z]=k)}function _(){let z=r.newAttributes,k=r.enabledAttributes;for(let F=0,G=k.length;F<G;F++)k[F]!==z[F]&&(s.disableVertexAttribArray(F),k[F]=0)}function M(z,k,F,G,X,Q,q){q===!0?s.vertexAttribIPointer(z,k,F,X,Q):s.vertexAttribPointer(z,k,F,G,X,Q)}function y(z,k,F,G){v();let X=G.attributes,Q=F.getAttributes(),q=k.defaultAttributeValues;for(let C in Q){let D=Q[C];if(D.location>=0){let Y=X[C];if(Y===void 0&&(C==="instanceMatrix"&&z.instanceMatrix&&(Y=z.instanceMatrix),C==="instanceColor"&&z.instanceColor&&(Y=z.instanceColor)),Y!==void 0){let it=Y.normalized,rt=Y.itemSize,Et=t.get(Y);if(Et===void 0)continue;let B=Et.buffer,lt=Et.type,xt=Et.bytesPerElement,_t=lt===s.INT||lt===s.UNSIGNED_INT||Y.gpuType===Jl;if(Y.isInterleavedBufferAttribute){let st=Y.data,yt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,ee=Y.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Tt=0;Tt<D.locationSize;Tt++)m(D.location+Tt,st.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Tt=0;Tt<D.locationSize;Tt++)g(D.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let Tt=0;Tt<D.locationSize;Tt++)M(D.location+Tt,rt/D.locationSize,lt,it,yt*xt,(ee+rt/D.locationSize*Tt)*xt,_t)}else{if(Y.isInstancedBufferAttribute){for(let st=0;st<D.locationSize;st++)m(D.location+st,Y.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<D.locationSize;st++)g(D.location+st);s.bindBuffer(s.ARRAY_BUFFER,B);for(let st=0;st<D.locationSize;st++)M(D.location+st,rt/D.locationSize,lt,it,rt*xt,rt/D.locationSize*st*xt,_t)}}else if(q!==void 0){let it=q[C];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(D.location,it);break;case 3:s.vertexAttrib3fv(D.location,it);break;case 4:s.vertexAttrib4fv(D.location,it);break;default:s.vertexAttrib1fv(D.location,it)}}}}_()}function A(){I();for(let z in n){let k=n[z];for(let F in k){let G=k[F];for(let X in G){let Q=G[X];for(let q in Q)h(Q[q].object),delete Q[q];delete G[X]}}delete n[z]}}function b(z){if(n[z.id]===void 0)return;let k=n[z.id];for(let F in k){let G=k[F];for(let X in G){let Q=G[X];for(let q in Q)h(Q[q].object),delete Q[q];delete G[X]}}delete n[z.id]}function x(z){for(let k in n){let F=n[k];for(let G in F){let X=F[G];if(X[z.id]===void 0)continue;let Q=X[z.id];for(let q in Q)h(Q[q].object),delete Q[q];delete X[z.id]}}}function S(z){for(let k in n){let F=n[k],G=z.isInstancedMesh===!0?z.id:0,X=F[G];if(X!==void 0){for(let Q in X){let q=X[Q];for(let C in q)h(q[C].object),delete q[C];delete X[Q]}delete F[G],Object.keys(F).length===0&&delete n[k]}}}function I(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function SS(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bS(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==xn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==kn&&x!==rn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:b}}function wS(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ii,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,f);for(let A=0;A!==M;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var hx=256,TS=3,AS=20,Px=256,Ix=16,ES=3,RS=new P,CS=new kt,Fc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=RS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(CS));let g=new ps(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hx,Dc(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Hi?this._setSize(t.image.length===0?hx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dd(t,!1,!1),n=Math.log2(t)-TS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=PS(),this._integrationMaterial=IS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ix);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ES)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Px*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=LS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function PS(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Px}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function IS(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ix}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LS(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zS(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Lr||f===zr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new qs(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Lr||f===zr,v=f===ci||f===Hi;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Fc(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Fc(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Lr?u.mapping=ci:f===zr&&(u.mapping=Hi),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function DS(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&wn("WebGLRenderer: "+n+" extension not supported."),i}}}function NS(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,M=g.count>=65535?Ma:ya,y=new M(Math.ceil(_/3)*6,1),A=y.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,I=0;S<_;S+=3){let E=x[S+0],z=x[S+1],k=x[S+2];A[I++]=E,A[I++]=z,A[I++]=z,A[I++]=k,A[I++]=k,A[I++]=E}}else{m=g.version;for(let x=0,S=0;x<_;x+=3){let I=x+0,E=x+1,z=x+2;A[S++]=I,A[S++]=E,A[S++]=E,A[S++]=z,A[S++]=z,A[S++]=I}}y.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function US(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function FS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function OS(s,t,e){let n=new WeakMap,i=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*d),x=new pr(b,y,A,d);x.type=rn,x.needsUpdate=!0;let S=M*4;for(let E=0;E<d;E++){let z=g[E],k=m[E],F=_[E],G=y*A*4*E;for(let X=0;X<z.count;X++){let Q=X*S;f===!0&&(i.fromBufferAttribute(z,X),b[G+Q+0]=i.x,b[G+Q+1]=i.y,b[G+Q+2]=i.z,b[G+Q+3]=0),p===!0&&(i.fromBufferAttribute(k,X),b[G+Q+4]=i.x,b[G+Q+5]=i.y,b[G+Q+6]=i.z,b[G+Q+7]=0),v===!0&&(i.fromBufferAttribute(F,X),b[G+Q+8]=i.x,b[G+Q+9]=i.y,b[G+Q+10]=i.z,b[G+Q+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new ot(y,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function kS(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var BS={[hd]:"LINEAR_TONE_MAPPING",[ud]:"REINHARD_TONE_MAPPING",[dd]:"CINEON_TONE_MAPPING",[fd]:"ACES_FILMIC_TONE_MAPPING",[md]:"AGX_TONE_MAPPING",[gd]:"NEUTRAL_TONE_MAPPING",[pd]:"CUSTOM_TONE_MAPPING"};function GS(s,t,e,n,i,r){let a=new We(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new se;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let d=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new xe(h,d),f=new Er(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,M=[],y=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let I=M[S];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new We(x,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new We(x,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&M.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new oi(x,S),r===!0&&(c.format=Ai,c.type=Ws)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<M.length;E++){let z=M[E];z.setSize&&z.setSize(x,S),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===Ti&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let I=a,E=o;for(let z=0;z<M.length;z++){let k=M[z];k.enabled!==!1&&(k.render(b,E,I,S),k.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},_e.getTransfer(p)===Ce&&(d.defines.SRGB_TRANSFER="");let z=BS[v];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Lx=new Ve,zx=new oi(1,1),Dx=new Aa(1),Nx=new pr,Ux=new ls,Fx=new Ds,ux=[],dx=[],fx=new Float32Array(16),px=new Float32Array(9),mx=new Float32Array(4);function ao(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ux[i];if(r===void 0&&(r=new Float32Array(i),ux[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function fn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function pn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Nd(s,t){let e=dx[t];e===void 0&&(e=new Int32Array(t),dx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function VS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function HS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2fv(this.addr,t),pn(e,t)}}function WS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;s.uniform3fv(this.addr,t),pn(e,t)}}function XS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4fv(this.addr,t),pn(e,t)}}function qS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;mx.set(n),s.uniformMatrix2fv(this.addr,!1,mx),pn(e,n)}}function YS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;px.set(n),s.uniformMatrix3fv(this.addr,!1,px),pn(e,n)}}function ZS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;fx.set(n),s.uniformMatrix4fv(this.addr,!1,fx),pn(e,n)}}function jS(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function KS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2iv(this.addr,t),pn(e,t)}}function JS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3iv(this.addr,t),pn(e,t)}}function $S(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4iv(this.addr,t),pn(e,t)}}function QS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2uiv(this.addr,t),pn(e,t)}}function eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3uiv(this.addr,t),pn(e,t)}}function nb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4uiv(this.addr,t),pn(e,t)}}function Ud(s){return s.version===0&&(s.compareFunction=Ed,s.needsUpdate=!0),s}function ib(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ud(zx):r=Lx,e.setTexture2D(t||r,i)}function sb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ux,i)}function rb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ud(Dx):r=Fx,e.setTextureCube(t||r,i)}function ab(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nx,i)}function ob(s){switch(s){case 5126:return VS;case 35664:return HS;case 35665:return WS;case 35666:return XS;case 35674:return qS;case 35675:return YS;case 35676:return ZS;case 5124:case 35670:return jS;case 35667:case 35671:return KS;case 35668:case 35672:return JS;case 35669:case 35673:return $S;case 5125:return QS;case 36294:return tb;case 36295:return eb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ab}}function lb(s,t){s.uniform1fv(this.addr,t)}function cb(s,t){let e=ao(t,this.size,2);s.uniform2fv(this.addr,e)}function hb(s,t){let e=ao(t,this.size,3);s.uniform3fv(this.addr,e)}function ub(s,t){let e=ao(t,this.size,4);s.uniform4fv(this.addr,e)}function db(s,t){let e=ao(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fb(s,t){let e=ao(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pb(s,t){let e=ao(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mb(s,t){s.uniform1iv(this.addr,t)}function gb(s,t){s.uniform2iv(this.addr,t)}function xb(s,t){s.uniform3iv(this.addr,t)}function vb(s,t){s.uniform4iv(this.addr,t)}function _b(s,t){s.uniform1uiv(this.addr,t)}function yb(s,t){s.uniform2uiv(this.addr,t)}function Mb(s,t){s.uniform3uiv(this.addr,t)}function Sb(s,t){s.uniform4uiv(this.addr,t)}function bb(s,t,e){let n=this.cache,i=t.length,r=Nd(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ud(zx):a=Lx;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function wb(s,t,e){let n=this.cache,i=t.length,r=Nd(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ux,r[a])}function Tb(s,t,e){let n=this.cache,i=t.length,r=Nd(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ud(Dx):a=Fx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Ab(s,t,e){let n=this.cache,i=t.length,r=Nd(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Nx,r[a])}function Eb(s){switch(s){case 5126:return lb;case 35664:return cb;case 35665:return hb;case 35666:return ub;case 35674:return db;case 35675:return fb;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return xb;case 35669:case 35673:return vb;case 5125:return _b;case 36294:return yb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var tm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ob(e.type)}},em=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eb(e.type)}},nm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Jp=/(\w+)(\])?(\[|\.)?/g;function gx(s,t){s.seq.push(t),s.map[t.id]=t}function Rb(s,t,e){let n=s.name,i=n.length;for(Jp.lastIndex=0;;){let r=Jp.exec(n),a=Jp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){gx(e,c===void 0?new tm(o,s,t):new em(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new nm(o),gx(e,d)),e=d}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Rb(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function xx(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Cb=37297,Pb=0;function Ib(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vx=new ae;function Lb(s){_e._getMatrix(vx,_e.workingColorSpace,s);let t=`mat3( ${vx.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case ga:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _x(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ib(s.getShaderSource(t),o)}else return r}function zb(s,t){let e=Lb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Db={[hd]:"Linear",[ud]:"Reinhard",[dd]:"Cineon",[fd]:"ACESFilmic",[md]:"AgX",[gd]:"Neutral",[pd]:"Custom"};function Nb(s,t){let e=Db[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ld=new P;function Ub(){_e.getLuminanceCoefficients(Ld);let s=Ld.x.toFixed(4),t=Ld.y.toFixed(4),e=Ld.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uc).join(`
`)}function Ob(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Uc(s){return s!==""}function yx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function im(s){return s.replace(Bb,Gb)}function Gb(s,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return im(e)}var Vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sx(s){return s.replace(Vb,Hb)}function Hb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bx(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Wb={[Za]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function Xb(s){return Wb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qb={[Hi]:"ENVMAP_MODE_REFRACTION"};function Yb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zb={[ja]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function jb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[s.combine]||"ENVMAP_BLENDING_NONE"}function Kb(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Xb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yb(e),d=jb(e),u=Fb(e),f=Ob(r),p=i.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Uc).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Uc).join(`
`),g.length>0&&(g+=`
`)):(v=[bx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uc).join(`
`),g=[bx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ve.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Nb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,zb("linearToOutputTexel",e.outputColorSpace),Ub(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uc).join(`
`)),a=im(a),a=yx(a,e),a=Mx(a,e),o=im(o),o=yx(o,e),o=Mx(o,e),a=Sx(a),o=Sx(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,M=m+g+o,y=xx(i,i.VERTEX_SHADER,_),A=xx(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(p)||"",k=i.getShaderInfoLog(y)||"",F=i.getShaderInfoLog(A)||"",G=z.trim(),X=k.trim(),Q=F.trim(),q=!0,C=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,A);else{let D=_x(i,y,"vertex"),Y=_x(i,A,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+D+`
`+Y)}else G!==""?zt("WebGLProgram: Program Info Log:",G):(X===""||Q==="")&&(C=!1);C&&(E.diagnostics={runnable:q,programLog:G,vertexShader:{log:X,prefix:v},fragmentShader:{log:Q,prefix:g}})}i.deleteShader(y),i.deleteShader(A),x=new so(i,p),S=kb(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,Cb)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var Jb=0,sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rm(t),e.set(t,n)),n}},rm=class{constructor(t){this.id=Jb++,this.code=t,this.usedTimes=0}};function $b(s){return s===ms||s===no||s===io}function Qb(s,t,e,n,i,r){let a=new mr,o=new sm,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,I,E,z,k){let F=E.fog,G=z.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||X,Q),C=u[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,it=Y!==void 0?Y.length:0,rt=0;G.morphAttributes.position!==void 0&&(rt=1),G.morphAttributes.normal!==void 0&&(rt=2),G.morphAttributes.color!==void 0&&(rt=3);let Et,B,lt,xt;if(C){let Dt=Ei[C];Et=Dt.vertexShader,B=Dt.fragmentShader}else{Et=x.vertexShader,B=x.fragmentShader;let Dt=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,Dt,me),lt=Dt.id,xt=me.id}let _t=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),yt=z.isInstancedMesh===!0,ee=z.isBatchedMesh===!0,Tt=!!x.map,Ct=!!x.matcap,Qt=!!q,K=Qt&&q.isPMREMTexture===!0,at=!!x.aoMap,ut=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,qt=!!x.displacementMap,Ht=!!x.emissiveMap,te=!!x.metalnessMap,oe=!!x.roughnessMap,ue=x.anisotropy>0,N=x.clearcoat>0,ze=x.diffuseRoughness>0,le=x.dispersion>0,Te=x.retroreflectivity>0,Mt=x.iridescence>0,De=x.sheen>0,Ot=x.transmission>0,Jt=ue&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,w=N&&!!x.clearcoatNormalMap,V=N&&!!x.clearcoatRoughnessMap,ht=ze&&!!x.diffuseRoughnessMap,nt=Mt&&!!x.iridescenceMap,St=Mt&&!!x.iridescenceThicknessMap,Rt=De&&!!x.sheenColorMap,tt=De&&!!x.sheenRoughnessMap,O=!!x.specularMap,bt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,L=Ot&&!!x.transmissionMap,et=Ot&&!!x.thicknessMap,dt=!!x.gradientMap,gt=!!x.alphaMap,At=x.alphaTest>0,Lt=!!x.alphaHash,ie=!!x.extensions,ct=Ti;x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ct=s.toneMapping);let fe=K?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,jt={shaderID:C,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:B,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:ee,batchingColor:ee&&z._colorsTexture!==null,instancing:yt,instancingColor:yt&&z.instanceColor!==null,instancingMorph:yt&&z.morphTexture!==null,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Tt,matcap:Ct,envMap:Qt,envMapMode:Qt&&q.mapping,envMapPMREM:K,envMapMaxLod:K?fe.length-1:null,envMapSize:K?fe[0].width:null,aoMap:at,lightMap:ut,bumpMap:wt,normalMap:pt,displacementMap:qt,emissiveMap:Ht,normalMapObjectSpace:pt&&x.normalMapType===Dp,normalMapTangentSpace:pt&&x.normalMapType===Wi,packedNormalMap:pt&&x.normalMapType===Wi&&$b(x.normalMap.format),metalnessMap:te,roughnessMap:oe,anisotropy:ue,anisotropyMap:Jt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:ze,diffuseRoughnessMap:ht,dispersion:le,retroreflection:Te,iridescence:Mt,iridescenceMap:nt,iridescenceThicknessMap:St,sheen:De,sheenColorMap:Rt,sheenRoughnessMap:tt,specularMap:O,specularColorMap:bt,specularIntensityMap:Gt,transmission:Ot,transmissionMap:L,thicknessMap:et,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:At,alphaHash:Lt,combine:x.combine,mapUv:Tt&&f(x.map.channel),aoMapUv:at&&f(x.aoMap.channel),lightMapUv:ut&&f(x.lightMap.channel),bumpMapUv:wt&&f(x.bumpMap.channel),normalMapUv:pt&&f(x.normalMap.channel),displacementMapUv:qt&&f(x.displacementMap.channel),emissiveMapUv:Ht&&f(x.emissiveMap.channel),metalnessMapUv:te&&f(x.metalnessMap.channel),roughnessMapUv:oe&&f(x.roughnessMap.channel),anisotropyMapUv:Jt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(x.sheenRoughnessMap.channel),specularMapUv:O&&f(x.specularMap.channel),specularColorMapUv:bt&&f(x.specularColorMap.channel),specularIntensityMapUv:Gt&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:et&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pt||ue),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Tt||gt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Tt&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=u[x.type],I;if(S){let E=Ei[S];I=Yp.clone(E.uniforms)}else I=x.uniforms;return I}function M(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Kb(s,S,x,i),c.push(I),h.set(S,I)),I}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function tw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ew(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function wx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tx(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(u,f,p,v,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,f,p,v,g,m){let _=o(u,f,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||ew),n.length>1&&n.sort(f||wx),i.length>1&&i.sort(f||wx)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function nw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Tx,s.set(n,[a])):i>=r.length?(a=new Tx,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function iw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new kt};break;case"SpotLight":e={position:new P,direction:new P,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function sw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var rw=0;function aw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ow(s){let t=new iw,e=sw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new ne,a=new ne;function o(c){let h=0,d=0,u=0,f=0,p=0,v=0,g=0,m=0,_=0,M=0,y=0,A=0,b=0,x=0,S=0,I=0;c.sort(aw);for(let z=0,k=c.length;z<k;z++){let F=c[z],G=F.color,X=F.intensity,Q=F.distance,q=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ms?q=F.shadow.map.texture:q=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=G.r*X,d+=G.g*X,u+=G.b*X;else if(F.isSunLight){let C=t.get(F);if(C.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let D=F.shadow,Y=e.get(F);Y.shadowIntensity=D.intensity,Y.shadowBias=D.bias,Y.shadowNormalBias=D.normalBias,Y.shadowRadius=D.radius,Y.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=q;let it=D.getViewportCount();for(let rt=0;rt<it;rt++)n.sunShadowMatrix[v+rt]=D.getMatrix(rt),n.sunShadowCascade[v+rt]=D._cascadeData[rt];v+=it,p++}n.sun[f]=C,f++}else if(F.isDirectionalLight){let C=t.get(F);if(C.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let D=F.shadow,Y=e.get(F);Y.shadowIntensity=D.intensity,Y.shadowBias=D.bias,Y.shadowNormalBias=D.normalBias,Y.shadowRadius=D.radius,Y.shadowMapSize=D.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=C,g++}else if(F.isSpotLight){let C=t.get(F);C.position.setFromMatrixPosition(F.matrixWorld),C.color.copy(G).multiplyScalar(X),C.distance=Q,C.coneCos=Math.cos(F.angle),C.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),C.decay=F.decay,n.spot[_]=C;let D=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,D.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[_]=D.matrix,F.castShadow){let Y=e.get(F);Y.shadowIntensity=D.intensity,Y.shadowBias=D.bias,Y.shadowNormalBias=D.normalBias,Y.shadowRadius=D.radius,Y.shadowMapSize=D.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=q,x++}_++}else if(F.isRectAreaLight){let C=t.get(F);C.color.copy(G).multiplyScalar(X),C.halfWidth.set(F.width*.5,0,0),C.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=C,M++}else if(F.isPointLight){let C=t.get(F);if(C.color.copy(F.color).multiplyScalar(F.intensity),C.distance=F.distance,C.decay=F.decay,F.castShadow){let D=F.shadow,Y=e.get(F);Y.shadowIntensity=D.intensity,Y.shadowBias=D.bias,Y.shadowNormalBias=D.normalBias,Y.shadowRadius=D.radius,Y.shadowMapSize=D.mapSize,Y.shadowCameraNear=D.camera.near,Y.shadowCameraFar=D.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=F.shadow.matrix,b++}n.point[m]=C,m++}else if(F.isHemisphereLight){let C=t.get(F);C.skyColor.copy(F.color).multiplyScalar(X),C.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[y]=C,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=S,n.version=rw++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ax(s){let t=new ow(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ax(s),t.set(i,[o])):r>=a.length?(o=new Ax(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uw=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],dw=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ex=new ne,Nc=new P,$p=new P;function fw(s,t,e){let n=new ki,i=new ot,r=new ot,a=new ge,o=new ka,l=new Ba,c={},h=e.maxTextureSize,d={[wi]:ln,[ln]:wi,[_n]:_n},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:cw,fragmentShader:hw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let m=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===hp&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Za);let I=s.getRenderTarget(),E=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),k=s.state;k.setBlending(qn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=b.length;G<X;G++){let Q=b[G],q=Q.shadow;if(q===void 0){zt("WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let C=q.getFrameExtents();i.multiply(C),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/C.x),i.x=r.x*C.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/C.y),i.y=r.y*C.y,q.mapSize.y=r.y));let D=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=D,q.map===null||F===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Cr){if(Q.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new We(i.x,i.y,{format:ms,type:yn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),q.map.texture.name=Q.name+".shadowMap",q.map.depthTexture=new oi(i.x,i.y,rn),q.map.depthTexture.name=Q.name+".shadowMapDepth",q.map.depthTexture.format=Mi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Fe,q.map.depthTexture.magFilter=Fe}else Q.isPointLight?(q.map=new qs(i.x),q.map.depthTexture=new Aa(i.x,Bn)):(q.map=new We(i.x,i.y),q.map.depthTexture=new oi(i.x,i.y,Bn)),q.map.depthTexture.name=Q.name+".shadowMap",q.map.depthTexture.format=Mi,this.type===Za?(q.map.depthTexture.compareFunction=D?Ad:Td,q.map.depthTexture.minFilter=Ue,q.map.depthTexture.magFilter=Ue):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Fe,q.map.depthTexture.magFilter=Fe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let Y=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Q.isPointLight!==!0&&q.updateMatrices(Q,S);let it=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let rt=0;rt<Y;rt++){let Et=q.getCamera(rt);if(Q.isPointLight){let B=q.camera,lt=q.matrix,xt=Q.distance||B.far;xt!==B.far&&(B.far=xt,B.updateProjectionMatrix()),Nc.setFromMatrixPosition(Q.matrixWorld),B.position.copy(Nc),$p.copy(B.position),$p.add(uw[rt]),B.up.copy(dw[rt]),B.lookAt($p),B.updateMatrixWorld(),lt.makeTranslation(-Nc.x,-Nc.y,-Nc.z),Ex.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Ex,B.coordinateSystem,B.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,rt),s.clear();else{rt===0&&(s.setRenderTarget(q.map),s.clear());let B=q.getViewport(rt);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),k.viewport(a)}n=q.getFrustum(rt),y(x,S,Et,Q,it,this.type)}q.isPointLightShadow!==!0&&this.type===Cr&&_(q,S),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,E,z)};function _(b,x){let S=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new We(i.x,i.y,{format:ms,type:yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,v,null)}function M(b,x,S,I){let E=null,z=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)E=z;else if(E=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=E.uuid,F=x.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let X=G[F];X===void 0&&(X=E.clone(),G[F]=X,x.addEventListener("dispose",A)),E=X}if(E.visible=x.visible,E.wireframe=x.wireframe,I===Cr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=s.properties.get(E);k.light=S}return E}function y(b,x,S,I,E,z){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&z===Cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let G=t.update(b),X=b.material;if(Array.isArray(X)){let Q=G.groups;for(let q=0,C=Q.length;q<C;q++){let D=Q[q],Y=X[D.materialIndex];if(Y&&Y.visible){let it=M(b,Y,I,z);b.onBeforeShadow(s,b,x,S,G,it,D),s.renderBufferDirect(S,null,G,it,b,D),b.onAfterShadow(s,b,x,S,G,it,D)}}}else if(X.visible){let Q=M(b,X,I,z);b.onBeforeShadow(s,b,x,S,G,Q,null),s.renderBufferDirect(S,null,G,Q,b,null),b.onAfterShadow(s,b,x,S,G,Q,null)}}let F=b.children;for(let G=0,X=F.length;G<X;G++)y(F[G],x,S,I,E,z)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let I=c[S],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function pw(s,t){function e(){let L=!1,et=new ge,dt=null,gt=new ge(0,0,0,0);return{setMask:function(At){dt!==At&&!L&&(s.colorMask(At,At,At,At),dt=At)},setLocked:function(At){L=At},setClear:function(At,Lt,ie,ct,fe){fe===!0&&(At*=ct,Lt*=ct,ie*=ct),et.set(At,Lt,ie,ct),gt.equals(et)===!1&&(s.clearColor(At,Lt,ie,ct),gt.copy(et))},reset:function(){L=!1,dt=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,dt=null,gt=null,At=null;return{setReversed:function(Lt){if(et!==Lt){let ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),et=Lt;let ct=At;At=null,this.setClear(ct)}},getReversed:function(){return et},setTest:function(Lt){Lt?st(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(Lt){dt!==Lt&&!L&&(s.depthMask(Lt),dt=Lt)},setFunc:function(Lt){if(et&&(Lt=j0[Lt]),gt!==Lt){switch(Lt){case Fo:s.depthFunc(s.NEVER);break;case Oo:s.depthFunc(s.ALWAYS);break;case ko:s.depthFunc(s.LESS);break;case dr:s.depthFunc(s.LEQUAL);break;case Bo:s.depthFunc(s.EQUAL);break;case Go:s.depthFunc(s.GEQUAL);break;case Vo:s.depthFunc(s.GREATER);break;case Ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=Lt}},setLocked:function(Lt){L=Lt},setClear:function(Lt){At!==Lt&&(At=Lt,et&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){L=!1,dt=null,gt=null,At=null,et=!1}}}function i(){let L=!1,et=null,dt=null,gt=null,At=null,Lt=null,ie=null,ct=null,fe=null;return{setTest:function(jt){L||(jt?st(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(jt){et!==jt&&!L&&(s.stencilMask(jt),et=jt)},setFunc:function(jt,Dt,me){(dt!==jt||gt!==Dt||At!==me)&&(s.stencilFunc(jt,Dt,me),dt=jt,gt=Dt,At=me)},setOp:function(jt,Dt,me){(Lt!==jt||ie!==Dt||ct!==me)&&(s.stencilOp(jt,Dt,me),Lt=jt,ie=Dt,ct=me)},setLocked:function(jt){L=jt},setClear:function(jt){fe!==jt&&(s.clearStencil(jt),fe=jt)},reset:function(){L=!1,et=null,dt=null,gt=null,At=null,Lt=null,ie=null,ct=null,fe=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,M=null,y=null,A=null,b=null,x=null,S=new kt(0,0,0),I=0,E=!1,z=null,k=null,F=null,G=null,X=null,Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,C=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(D)[1]),q=C>=1):D.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),q=C>=2);let Y=null,it={},rt=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),B=new ge().fromArray(rt),lt=new ge().fromArray(Et);function xt(L,et,dt,gt){let At=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(L,Lt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<dt;ie++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(et+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Lt}let _t={};_t[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(dr),pt(!1),qt(ad),st(s.CULL_FACE),ut(qn);function st(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function yt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function ee(L,et){return L===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===et&&u[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),u[s.DRAW_FRAMEBUFFER]=et,u[s.READ_FRAMEBUFFER]=et,!0):u[L]===et?!1:(s.bindFramebuffer(L,et),u[L]=et,!0)}function Tt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),u[L]||null}function Ct(L,et){let dt=p,gt=!1;if(L){dt=f.get(et),dt===void 0&&(dt=[],f.set(et,dt));let At=L.textures;if(dt.length!==At.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,ie=At.length;Lt<ie;Lt++)dt[Lt]=s.COLOR_ATTACHMENT0+Lt;dt.length=At.length,gt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,gt=!0);gt&&s.drawBuffers(dt)}function Qt(L){return v!==L?(s.useProgram(L),v=L,!0):!1}let K={[Vs]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[dp]:s.FUNC_REVERSE_SUBTRACT};K[fp]=s.MIN,K[pp]=s.MAX;let at={[mp]:s.ZERO,[Ir]:s.ONE,[gp]:s.SRC_COLOR,[cd]:s.SRC_ALPHA,[Sp]:s.SRC_ALPHA_SATURATE,[yp]:s.DST_COLOR,[vp]:s.DST_ALPHA,[xp]:s.ONE_MINUS_SRC_COLOR,[Hs]:s.ONE_MINUS_SRC_ALPHA,[Mp]:s.ONE_MINUS_DST_COLOR,[_p]:s.ONE_MINUS_DST_ALPHA,[bp]:s.CONSTANT_COLOR,[wp]:s.ONE_MINUS_CONSTANT_COLOR,[Tp]:s.CONSTANT_ALPHA,[Ap]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(L,et,dt,gt,At,Lt,ie,ct,fe,jt){if(L===qn){g===!0&&(yt(s.BLEND),g=!1);return}if(g===!1&&(st(s.BLEND),g=!0),L!==Gs){if(L!==m||jt!==E){if((_!==Vs||A!==Vs)&&(s.blendEquation(s.FUNC_ADD),_=Vs,A=Vs),jt)switch(L){case Pr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.ONE,s.ONE);break;case od:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case od:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",L);break}M=null,y=null,b=null,x=null,S.set(0,0,0),I=0,m=L,E=jt}return}At=At||et,Lt=Lt||dt,ie=ie||gt,(et!==_||At!==A)&&(s.blendEquationSeparate(K[et],K[At]),_=et,A=At),(dt!==M||gt!==y||Lt!==b||ie!==x)&&(s.blendFuncSeparate(at[dt],at[gt],at[Lt],at[ie]),M=dt,y=gt,b=Lt,x=ie),(ct.equals(S)===!1||fe!==I)&&(s.blendColor(ct.r,ct.g,ct.b,fe),S.copy(ct),I=fe),m=L,E=!1}function wt(L,et){L.side===_n?yt(s.CULL_FACE):st(s.CULL_FACE);let dt=L.side===ln;et&&(dt=!dt),pt(dt),L.blending===Pr&&L.transparent===!1?ut(qn):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;o.setTest(gt),gt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),te(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(L){z!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),z=L)}function qt(L){L!==lp?(st(s.CULL_FACE),L!==k&&(L===ad?s.cullFace(s.BACK):L===cp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),k=L}function Ht(L){L!==F&&(q&&s.lineWidth(L),F=L)}function te(L,et,dt){L?(st(s.POLYGON_OFFSET_FILL),(G!==et||X!==dt)&&(G=et,X=dt,a.getReversed()&&(et=-et,dt=-dt),s.polygonOffset(et,dt))):yt(s.POLYGON_OFFSET_FILL)}function oe(L){L?st(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function ue(L){L===void 0&&(L=s.TEXTURE0+Q-1),Y!==L&&(s.activeTexture(L),Y=L)}function N(L,et,dt){dt===void 0&&(Y===null?dt=s.TEXTURE0+Q-1:dt=Y);let gt=it[dt];gt===void 0&&(gt={type:void 0,texture:void 0},it[dt]=gt),(gt.type!==L||gt.texture!==et)&&(Y!==dt&&(s.activeTexture(dt),Y=dt),s.bindTexture(L,et||_t[L]),gt.type=L,gt.texture=et)}function ze(){let L=it[Y];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Te(){try{s.compressedTexImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function De(){try{s.texSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Ot(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Jt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function R(){try{s.texStorage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function w(){try{s.texStorage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function V(){try{s.texImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function ht(){try{s.texImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function nt(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function St(L,et){d[L]!==et&&(s.pixelStorei(L,et),d[L]=et)}function Rt(L){B.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function tt(L){lt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function O(L,et){let dt=c.get(et);dt===void 0&&(dt=new WeakMap,c.set(et,dt));let gt=dt.get(L);gt===void 0&&(gt=s.getUniformBlockIndex(et,L.name),s.uniformBlockBinding(et,gt,gt),dt.set(L,gt))}function bt(L,et,dt){let At=c.get(et).get(L);l[At]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,dt),l[At]=dt)}function Gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,it={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,M=null,y=null,A=null,b=null,x=null,S=new kt(0,0,0),I=0,E=!1,z=null,k=null,F=null,G=null,X=null,B.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:yt,bindFramebuffer:ee,getBoundFramebuffer:Tt,drawBuffers:Ct,useProgram:Qt,setBlending:ut,setMaterial:wt,setFlipSided:pt,setCullFace:qt,setLineWidth:Ht,setPolygonOffset:te,setScissorTest:oe,activeTexture:ue,bindTexture:N,unbindTexture:ze,compressedTexImage2D:le,compressedTexImage3D:Te,texImage2D:V,texImage3D:ht,pixelStorei:St,getParameter:nt,updateUBOMapping:O,uniformBlockBinding:bt,texStorage2D:R,texStorage3D:w,texSubImage2D:Mt,texSubImage3D:De,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Jt,scissor:Rt,viewport:tt,reset:Gt}}function mw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):xa("canvas")}function _(R,w,V){let ht=1,nt=Jt(R);if((nt.width>V||nt.height>V)&&(ht=V/Math.max(nt.width,nt.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let St=Math.floor(ht*nt.width),Rt=Math.floor(ht*nt.height);u===void 0&&(u=m(St,Rt));let tt=w?m(St,Rt):u;return tt.width=St,tt.height=Rt,tt.getContext("2d").drawImage(R,0,0,St,Rt),zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+St+"x"+Rt+")."),tt}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function M(R){return R.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,w,V,ht,nt,St=!1){if(R!==null){if(s[R]!==void 0)return s[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Rt;ht&&(Rt=t.get("EXT_texture_norm16"),Rt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===s.RED&&(V===s.FLOAT&&(tt=s.R32F),V===s.HALF_FLOAT&&(tt=s.R16F),V===s.UNSIGNED_BYTE&&(tt=s.R8),V===s.UNSIGNED_SHORT&&Rt&&(tt=Rt.R16_EXT),V===s.SHORT&&Rt&&(tt=Rt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.R8UI),V===s.UNSIGNED_SHORT&&(tt=s.R16UI),V===s.UNSIGNED_INT&&(tt=s.R32UI),V===s.BYTE&&(tt=s.R8I),V===s.SHORT&&(tt=s.R16I),V===s.INT&&(tt=s.R32I)),w===s.RG&&(V===s.FLOAT&&(tt=s.RG32F),V===s.HALF_FLOAT&&(tt=s.RG16F),V===s.UNSIGNED_BYTE&&(tt=s.RG8),V===s.UNSIGNED_SHORT&&Rt&&(tt=Rt.RG16_EXT),V===s.SHORT&&Rt&&(tt=Rt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RG8UI),V===s.UNSIGNED_SHORT&&(tt=s.RG16UI),V===s.UNSIGNED_INT&&(tt=s.RG32UI),V===s.BYTE&&(tt=s.RG8I),V===s.SHORT&&(tt=s.RG16I),V===s.INT&&(tt=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),V===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),V===s.UNSIGNED_INT&&(tt=s.RGB32UI),V===s.BYTE&&(tt=s.RGB8I),V===s.SHORT&&(tt=s.RGB16I),V===s.INT&&(tt=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),V===s.UNSIGNED_INT&&(tt=s.RGBA32UI),V===s.BYTE&&(tt=s.RGBA8I),V===s.SHORT&&(tt=s.RGBA16I),V===s.INT&&(tt=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_SHORT&&Rt&&(tt=Rt.RGB16_EXT),V===s.SHORT&&Rt&&(tt=Rt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),w===s.RGBA){let O=St?ga:_e.getTransfer(nt);V===s.FLOAT&&(tt=s.RGBA32F),V===s.HALF_FLOAT&&(tt=s.RGBA16F),V===s.UNSIGNED_BYTE&&(tt=O===Ce?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&Rt&&(tt=Rt.RGBA16_EXT),V===s.SHORT&&Rt&&(tt=Rt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,w){let V;return R?w===null||w===Bn||w===Ws?V=s.DEPTH24_STENCIL8:w===rn?V=s.DEPTH32F_STENCIL8:w===Dr&&(V=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bn||w===Ws?V=s.DEPTH_COMPONENT24:w===rn?V=s.DEPTH_COMPONENT32F:w===Dr&&(V=s.DEPTH_COMPONENT16),V}function S(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==Ue?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),v.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function z(R){F(R.target)}function k(R){G(R.target)}function F(R){R.removeEventListener("dispose",z),E(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function G(R){R.removeEventListener("dispose",k),E(R),C(R)}function X(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?G(w):F(w))}p.clear(),d.clear()}function Q(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,ht=f.get(V);if(ht){let nt=ht[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&q(R),Object.keys(ht).length===0&&f.delete(V)}n.remove(R)}function q(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let V=R.source,ht=f.get(V);delete ht[w.__cacheKey],a.memory.textures--}function C(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&F(V),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let St=0;St<w.__webglFramebuffer[nt].length;St++)s.deleteFramebuffer(w.__webglFramebuffer[nt][St]);else s.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[nt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ht=R.textures;for(let nt=0,St=ht.length;nt<St;nt++){let Rt=n.get(ht[nt]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(ht[nt])}n.remove(R)}let D=0;function Y(){D=0}function it(){return D}function rt(R){D=R}function Et(){let R=D;return R>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function B(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function lt(R,w){let V=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ht=R.image;if(ht===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function xt(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ut(V,R,w);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function _t(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ut(V,R,w);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function st(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){wt(V,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let yt={[Fi]:s.REPEAT,[bn]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},ee={[Fe]:s.NEAREST,[Ka]:s.NEAREST_MIPMAP_NEAREST,[Kl]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[xd]:s.LINEAR_MIPMAP_NEAREST,[On]:s.LINEAR_MIPMAP_LINEAR},Tt={[Up]:s.NEVER,[Ed]:s.ALWAYS,[Fp]:s.LESS,[Td]:s.LEQUAL,[Op]:s.EQUAL,[Ad]:s.GEQUAL,[kp]:s.GREATER,[Bp]:s.NOTEQUAL};function Ct(R,w){let V=w.magFilter,ht=w.minFilter;if(w.type===rn&&w.format!==Mi&&w.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((V!==Fe||ht!==Fe&&ht!==Ka)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Fe,ht=ht!==Fe&&ht!==Ue&&w.mipmaps.length>0?Ka:Fe),s.texParameteri(R,s.TEXTURE_WRAP_S,yt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,yt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,yt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ee[V]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ee[ht]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Tt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==Kl&&w.minFilter!==On||w.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",z),I(w));let ht=w.source,nt=f.get(ht);nt===void 0&&(nt={},f.set(ht,nt));let St=B(w);if(St!==R.__cacheKey){nt[St]===void 0&&(nt[St]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[St].usedTimes++;let Rt=nt[R.__cacheKey];Rt!==void 0&&(nt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&q(w)),R.__cacheKey=St,R.__webglTexture=nt[St].texture}return V}function K(R,w,V){return Math.floor(Math.floor(R/V)/w)}function at(R,w,V,ht){let St=R.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,ht,w.data);else{St.sort((Gt,L)=>Gt.start-L.start);let Rt=0;for(let Gt=1;Gt<St.length;Gt++){let L=St[Rt],et=St[Gt],dt=L.start+L.count,gt=K(et.start,w.width,4),At=K(L.start,w.width,4);et.start<=dt+1&&gt===At&&K(et.start+et.count-1,w.width,4)===gt?L.count=Math.max(L.count,et.start+et.count-L.start):(++Rt,St[Rt]=et)}St.length=Rt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),O=e.getParameter(s.UNPACK_SKIP_PIXELS),bt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Gt=0,L=St.length;Gt<L;Gt++){let et=St[Gt],dt=Math.floor(et.start/4),gt=Math.ceil(et.count/4),At=dt%w.width,Lt=Math.floor(dt/w.width),ie=gt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,At,Lt,ie,ct,V,ht,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,O),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function ut(R,w,V){let ht=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=s.TEXTURE_3D);let nt=Qt(R,w),St=w.source;e.bindTexture(ht,R.__webglTexture,s.TEXTURE0+V);let Rt=n.get(St);if(St.version!==Rt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ct=_e.getPrimaries(_e.workingColorSpace),fe=w.colorSpace===hi?null:_e.getPrimaries(w.colorSpace),jt=w.colorSpace===hi||ct===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let O=_(w.image,!1,i.maxTextureSize);O=Ot(w,O);let bt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type),L=b(w.internalFormat,bt,Gt,w.normalized,w.colorSpace,w.isVideoTexture);Ct(ht,w);let et,dt=w.mipmaps,gt=w.isVideoTexture!==!0,At=Rt.__version===void 0||nt===!0,Lt=St.dataReady,ie=S(w,O);if(w.isDepthTexture)L=x(w.format===Ai,w.type),At&&(gt?e.texStorage2D(s.TEXTURE_2D,1,L,O.width,O.height):e.texImage2D(s.TEXTURE_2D,0,L,O.width,O.height,0,bt,Gt,null));else if(w.isDataTexture)if(dt.length>0){gt&&At&&e.texStorage2D(s.TEXTURE_2D,ie,L,dt[0].width,dt[0].height);for(let ct=0,fe=dt.length;ct<fe;ct++)et=dt[ct],gt?Lt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,bt,Gt,et.data):e.texImage2D(s.TEXTURE_2D,ct,L,et.width,et.height,0,bt,Gt,et.data);w.generateMipmaps=!1}else gt?(At&&e.texStorage2D(s.TEXTURE_2D,ie,L,O.width,O.height),Lt&&at(w,O,bt,Gt)):e.texImage2D(s.TEXTURE_2D,0,L,O.width,O.height,0,bt,Gt,O.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,L,dt[0].width,dt[0].height,O.depth);for(let ct=0,fe=dt.length;ct<fe;ct++)if(et=dt[ct],w.format!==xn)if(bt!==null)if(gt){if(Lt)if(w.layerUpdates.size>0){let jt=Pd(et.width,et.height,w.format,w.type);for(let Dt of w.layerUpdates){let me=et.data.subarray(Dt*jt/et.data.BYTES_PER_ELEMENT,(Dt+1)*jt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Dt,et.width,et.height,1,bt,me)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,O.depth,bt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,L,et.width,et.height,O.depth,0,et.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,O.depth,bt,Gt,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,L,et.width,et.height,O.depth,0,bt,Gt,et.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&At&&e.texStorage2D(s.TEXTURE_2D,ie,L,dt[0].width,dt[0].height);for(let ct=0,fe=dt.length;ct<fe;ct++)et=dt[ct],w.format!==xn?bt!==null?gt?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,bt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,L,et.width,et.height,0,et.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Lt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,bt,Gt,et.data):e.texImage2D(s.TEXTURE_2D,ct,L,et.width,et.height,0,bt,Gt,et.data)}else if(w.isDataArrayTexture)if(gt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,L,O.width,O.height,O.depth),Lt)if(w.layerUpdates.size>0){let ct=Pd(O.width,O.height,w.format,w.type);for(let fe of w.layerUpdates){let jt=O.data.subarray(fe*ct/O.data.BYTES_PER_ELEMENT,(fe+1)*ct/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,O.width,O.height,1,bt,Gt,jt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,bt,Gt,O.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,O.width,O.height,O.depth,0,bt,Gt,O.data);else if(w.isData3DTexture)gt?(At&&e.texStorage3D(s.TEXTURE_3D,ie,L,O.width,O.height,O.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,bt,Gt,O.data)):e.texImage3D(s.TEXTURE_3D,0,L,O.width,O.height,O.depth,0,bt,Gt,O.data);else if(w.isFramebufferTexture){if(At)if(gt)e.texStorage2D(s.TEXTURE_2D,ie,L,O.width,O.height);else{let ct=O.width,fe=O.height;for(let jt=0;jt<ie;jt++)e.texImage2D(s.TEXTURE_2D,jt,L,ct,fe,0,bt,Gt,null),ct>>=1,fe>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==ct){ct.appendChild(O),d.add(w),ct.onpaint=me=>{let qe=me.changedElements;for(let Gn of d)qe.includes(Gn.image)&&(Gn.needsUpdate=!0)},ct.requestPaint();return}let fe;try{fe=ct.getElementImageDefaultSize(O)}catch(me){if(me.name!=="InvalidStateError")throw me;ct.requestPaint();return}let jt=Math.ceil(fe.width),Dt=Math.ceil(fe.height);if(jt===0||Dt===0)return;(At||R.__width!==jt||R.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,jt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=jt,R.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,O,{width:jt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(gt&&At){let ct=Jt(dt[0]);e.texStorage2D(s.TEXTURE_2D,ie,L,ct.width,ct.height)}for(let ct=0,fe=dt.length;ct<fe;ct++)et=dt[ct],gt?Lt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,bt,Gt,et):e.texImage2D(s.TEXTURE_2D,ct,L,bt,Gt,et);w.generateMipmaps=!1}else if(gt){if(At){let ct=Jt(O);e.texStorage2D(s.TEXTURE_2D,ie,L,ct.width,ct.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Gt,O)}else e.texImage2D(s.TEXTURE_2D,0,L,bt,Gt,O);M(w)&&w.mipmapsAutoUpdate===!0&&y(ht),Rt.__version=St.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function wt(R,w,V){if(w.image.length!==6)return;let ht=Qt(R,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);let St=n.get(nt);if(nt.version!==St.__version||ht===!0){e.activeTexture(s.TEXTURE0+V);let Rt=_e.getPrimaries(_e.workingColorSpace),tt=w.colorSpace===hi?null:_e.getPrimaries(w.colorSpace),O=w.colorSpace===hi||Rt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let bt=w.isCompressedTexture||w.image[0].isCompressedTexture,Gt=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Dt=0;Dt<6;Dt++)!bt&&!Gt?L[Dt]=_(w.image[Dt],!0,i.maxCubemapSize):L[Dt]=Gt?w.image[Dt].image:w.image[Dt],L[Dt]=Ot(w,L[Dt]);let et=L[0],dt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),At=b(w.internalFormat,dt,gt,w.normalized,w.colorSpace),Lt=w.isVideoTexture!==!0,ie=St.__version===void 0||ht===!0,ct=nt.dataReady,fe=S(w,et);Ct(s.TEXTURE_CUBE_MAP,w);let jt;if(w.isDepthTexture){if(At=x(w.format===Ai,w.type),ie)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,et.width,et.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,At,et.width,et.height,0,dt,gt,null)}else if(bt){Lt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,fe,At,et.width,et.height);for(let Dt=0;Dt<6;Dt++){jt=L[Dt].mipmaps;for(let me=0;me<jt.length;me++){let qe=jt[me];w.format!==xn?dt!==null?Lt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,qe.width,qe.height,dt,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,At,qe.width,qe.height,0,qe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,qe.width,qe.height,dt,gt,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,At,qe.width,qe.height,0,dt,gt,qe.data)}}}else{if(jt=w.mipmaps,Lt&&ie){jt.length>0&&fe++;let Dt=Jt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,fe,At,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Gt){Lt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,L[Dt].width,L[Dt].height,dt,gt,L[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,At,L[Dt].width,L[Dt].height,0,dt,gt,L[Dt].data);for(let me=0;me<jt.length;me++){let Gn=jt[me].image[Dt].image;Lt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,Gn.width,Gn.height,dt,gt,Gn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,At,Gn.width,Gn.height,0,dt,gt,Gn.data)}}else{Lt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,dt,gt,L[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,At,dt,gt,L[Dt]);for(let me=0;me<jt.length;me++){let qe=jt[me];Lt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,dt,gt,qe.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,At,dt,gt,qe.image[Dt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),St.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pt(R,w,V,ht,nt,St){let Rt=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),O=b(V.internalFormat,Rt,tt,V.normalized,V.colorSpace),bt=n.get(w),Gt=n.get(V);if(Gt.__renderTarget=w,!bt.__hasExternalTextures){let L=Math.max(1,w.width>>St),et=Math.max(1,w.height>>St);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,St,O,L,et,w.depth,0,Rt,tt,null):e.texImage2D(nt,St,O,L,et,0,Rt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,nt,Gt.__webglTexture,0,Te(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,nt,Gt.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let ht=w.depthTexture,nt=ht&&ht.isDepthTexture?ht.type:null,St=x(w.stencilBuffer,nt),Rt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(w),St,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(w),St,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,St,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,R)}else{let ht=w.textures;for(let nt=0;nt<ht.length;nt++){let St=ht[nt],Rt=r.convert(St.format,St.colorSpace),tt=r.convert(St.type),O=b(St.internalFormat,Rt,tt,St.normalized,St.colorSpace);Mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(w),O,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(w),O,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,O,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(R,w,V){let ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(w.depthTexture);nt.__renderTarget=w;let St=ht?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||St.width!==w.width||St.height!==w.height)&&(St.width=w.width,St.height=w.height,w.depthTexture.needsUpdate=!0),ht?st(w.depthTexture,0):lt(w.depthTexture,0);let Rt=nt.__webglTexture,tt=Te(w),O=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,bt=w.depthTexture.format===Ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Mi)Mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,O,Rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,bt,O,Rt,0);else if(w.depthTexture.format===Ai)Mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,O,Rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,bt,O,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",nt)};ht.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=ht}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)Ht(w.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Ht(w.__webglFramebuffer[0],R,0):Ht(w.__webglFramebuffer,R,0);else if(V){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=s.createRenderbuffer(),qt(w.__webglDepthbuffer[ht],R,!1);else{let nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,St)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),qt(w.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,w,V){let ht=n.get(R);w!==void 0&&pt(ht.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&te(R)}function ue(R){let w=R.texture,V=n.get(R),ht=n.get(w);R.addEventListener("dispose",k),I(R);let nt=R.textures,St=R.isWebGLCubeRenderTarget===!0,Rt=nt.length>1;if(Rt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=w.version,a.memory.textures++),St){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let O=0;O<w.mipmaps.length;O++)V.__webglFramebuffer[tt][O]=s.createFramebuffer()}else V.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)V.__webglFramebuffer[tt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let tt=0,O=nt.length;tt<O;tt++){let bt=n.get(nt[tt]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Mt(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let O=nt[tt];V.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let bt=r.convert(O.format,O.colorSpace),Gt=r.convert(O.type),L=b(O.internalFormat,bt,Gt,O.normalized,O.colorSpace,R.isXRRenderTarget===!0),et=Te(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,L,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let O=0;O<w.mipmaps.length;O++)pt(V.__webglFramebuffer[tt][O],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,O);else pt(V.__webglFramebuffer[tt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let tt=0,O=nt.length;tt<O;tt++){let bt=nt[tt],Gt=n.get(bt),L=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,Gt.__webglTexture),Ct(L,bt),pt(V.__webglFramebuffer,R,bt,s.COLOR_ATTACHMENT0+tt,L,0),M(bt)&&y(L)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,ht.__webglTexture),Ct(tt,w),w.mipmaps.length>0)for(let O=0;O<w.mipmaps.length;O++)pt(V.__webglFramebuffer[O],R,w,s.COLOR_ATTACHMENT0,tt,O);else pt(V.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,tt,0);M(w)?y(tt):w.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&te(R)}function N(R){let w=R.textures;for(let V=0,ht=w.length;V<ht;V++){let nt=w[V];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let St=A(R),Rt=n.get(nt).__webglTexture;e.bindTexture(St,Rt),y(St),e.unbindTexture()}}}let ze=[];function le(R){if(R.samples>0){if(Mt(R)===!1){let w=R.textures,V=R.width,ht=R.height,nt=s.COLOR_BUFFER_BIT,St=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(R),tt=w.length>1;if(tt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Gt=n.get(w[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Gt,0)}s.blitFramebuffer(0,0,V,ht,0,0,V,ht,nt,s.NEAREST),l===!0&&(ze.length=0,ze.push(s.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ze.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Gt=n.get(w[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Te(R){return Math.min(i.maxSamples,R.samples)}function Mt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ot(R,w){let V=R.colorSpace,ht=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ma&&V!==hi&&(_e.getTransfer(V)===Ce?(ht!==xn||nt!==kn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",V)),w}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=rt,this.setTexture2D=lt,this.setTexture2DArray=xt,this.setTexture3D=_t,this.setTextureCube=st,this.rebindTextures=oe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Mt,this.dispose=X}function Ox(s,t){function e(n,i=hi){let r,a=_e.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===$l)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Md)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===vd)return s.BYTE;if(n===_d)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===Jl)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===yn)return s.HALF_FLOAT;if(n===Sd)return s.ALPHA;if(n===bd)return s.RGB;if(n===xn)return s.RGBA;if(n===Mi)return s.DEPTH_COMPONENT;if(n===Ai)return s.DEPTH_STENCIL;if(n===Xs)return s.RED;if(n===Ja)return s.RED_INTEGER;if(n===ms)return s.RG;if(n===tc)return s.RG_INTEGER;if(n===ec)return s.RGBA_INTEGER;if(n===$a||n===Qa||n===to||n===eo)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===no||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Ec||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===io||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xw=`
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

}`,am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:gw,fragmentShader:xw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},om=class extends Wn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new am,m={},_=e.getContextAttributes(),M=null,y=null,A=[],b=[],x=new ot,S=null,I=null,E=new je;E.viewport=new ge;let z=new je;z.viewport=new ge;let k=[E,z],F=new Hl,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let lt=A[B];return lt===void 0&&(lt=new gr,A[B]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(B){let lt=A[B];return lt===void 0&&(lt=new gr,A[B]=lt),lt.getGripSpace()},this.getHand=function(B){let lt=A[B];return lt===void 0&&(lt=new gr,A[B]=lt),lt.getHandSpace()};function Q(B){let lt=b.indexOf(B.inputSource);if(lt===-1)return;let xt=A[lt];xt!==void 0&&(xt.update(B.inputSource,B.frame,c||a),xt.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",C);for(let B=0;B<A.length;B++){let lt=b[B];lt!==null&&(b[B]=null,A[B].disconnect(lt))}G=null,X=null,g.reset();for(let B in m)delete m[B];if(t.setRenderTarget(M),f=null,u=null,d=null,i=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",q),i.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,_t=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?Ai:Mi,_t=_.stencil?Ws:Bn);let yt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(yt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new We(u.textureWidth,u.textureHeight,{format:xn,type:kn,depthTexture:new oi(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new We(f.framebufferWidth,f.framebufferHeight,{format:xn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(B){for(let lt=0;lt<B.removed.length;lt++){let xt=B.removed[lt],_t=b.indexOf(xt);_t>=0&&(b[_t]=null,A[_t].disconnect(xt))}for(let lt=0;lt<B.added.length;lt++){let xt=B.added[lt],_t=b.indexOf(xt);if(_t===-1){for(let yt=0;yt<A.length;yt++)if(yt>=b.length){b.push(xt),_t=yt;break}else if(b[yt]===null){b[yt]=xt,_t=yt;break}if(_t===-1)break}let st=A[_t];st&&st.connect(xt)}}function D(B,lt){lt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(lt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let lt=B.near,xt=B.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),F.near=z.near=E.near=lt,F.far=z.far=E.far=xt,(G!==F.near||X!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,X=F.far),F.layers.mask=B.layers.mask|6,E.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let _t=B.parent,st=F.cameras;D(F,_t);for(let yt=0;yt<st.length;yt++)D(st[yt],_t);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),Y(B,F,_t)};function Y(B,lt,xt){xt===null?B.matrix.copy(lt.matrixWorld):(B.matrix.copy(xt.matrixWorld),B.matrix.invert(),B.matrix.multiply(lt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(lt.projectionMatrix),B.projectionMatrixInverse.copy(lt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=fr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(B){return m[B]};let it=null;function rt(B,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let _t=!1;xt.length!==F.cameras.length&&(F.cameras.length=0,_t=!0);for(let Tt=0;Tt<xt.length;Tt++){let Ct=xt[Tt],Qt=null;if(f!==null)Qt=f.getViewport(Ct);else{let at=d.getViewSubImage(u,Ct);Qt=at.viewport,Tt===0&&(t.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(y))}let K=k[Tt];K===void 0&&(K=new je,K.layers.enable(Tt),K.viewport=new ge,k[Tt]=K),K.matrix.fromArray(Ct.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ct.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Tt===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_t===!0&&F.cameras.push(K)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Tt=d.getDepthInformation(xt[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(Tt,i.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Tt=0;Tt<xt.length;Tt++){let Ct=xt[Tt].camera;if(Ct){let Qt=m[Ct];Qt||(Qt=new Ea,m[Ct]=Qt);let K=d.getCameraImage(Ct);Qt.sourceTexture=K}}}}for(let xt=0;xt<A.length;xt++){let _t=b[xt],st=A[xt];_t!==null&&st!==void 0&&st.update(_t,lt,c||a)}it&&it(B,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Et=new Rx;Et.setAnimationLoop(rt),this.setAnimationLoop=function(B){it=B},this.dispose=function(){}}},vw=new ne,kx=new ae;kx.set(-1,0,0,0,1,0,0,0,1);function _w(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,qp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(vw.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yw(s,t,e,n){let i={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function o(_,M){let y=i[_.id];y===void 0&&(p(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",g));let A=M.program;n.updateUBOMapping(_,A);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=s.createBuffer(),y=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)h(S[I],b,I,A);else h(S,b,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,y,A){if(u(_,M,y,A)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let E=x[I],z=v(E,!0);d(E,_.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function d(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function u(_,M,y,A){let b=_.value,x=M+"_"+y;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let S=A[x],I=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(I=!0);return I}return f(b,A,x)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let A=M[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,A=16;for(let x=0,S=M.length;x<S;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,z=I.length;E<z;E++){let k=I[E],F=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(M[x])||Array.isArray(k.value),X=y;for(let q=0,C=F.length;q<C;q++){let D=F[q],Y=v(D,G),it=y%A,rt=it%Y.boundary,Et=it+rt;y+=rt,Et!==0&&A-Et<Y.storage&&(y+=A-Et),q===0&&(X=y),y+=Y.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((y-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let b=y%A;return b>0&&(y+=A-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var Mw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Sw(){return Xi===null&&(Xi=new tn(Mw,16,16,ms,yn),Xi.name="DFG_LUT",Xi.minFilter=Ue,Xi.magFilter=Ue,Xi.wrapS=bn,Xi.wrapT=bn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Oc=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([ec,tc,Ja]),m=new Set([kn,Bn,Dr,Ws,$l,Ql]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,z=!1,k=null,F=null,G=null,X=null;this._outputColorSpace=un;let Q=0,q=0,C=null,D=-1,Y=null,it=new ge,rt=new ge,Et=null,B=new kt(0),lt=0,xt=e.width,_t=e.height,st=1,yt=null,ee=null,Tt=new ge(0,0,xt,_t),Ct=new ge(0,0,xt,_t),Qt=!1,K=new ki,at=new wa,ut=!1,wt=!1,pt=new ne,qt=new P,Ht=new ge,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ue(){return C===null?st:1}let N=n;function ze(T,U){return e.getContext(T,U)}let le,Te,Mt,De,Ot,Jt,R,w,V,ht,nt,St,Rt,tt,O,bt,Gt,L,et,dt,gt,At,Lt;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),N===null){let U="webgl2";if(N=ze(U,T),N===null)throw ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Kt("WebGLRenderer: "+T.message),T}function ie(){le=new DS(N),le.init(),gt=new Ox(N,le),Te=new bS(N,le,t,gt),Mt=new pw(N,le),Te.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),F=N.createFramebuffer(),G=N.createFramebuffer(),X=N.createFramebuffer(),De=new FS(N),Ot=new tw,Jt=new mw(N,le,Mt,Ot,Te,gt,De),R=new zS(E),w=new Uy(N),At=new MS(N,w),V=new NS(N,w,De,At),ht=new kS(N,V,w,At,De),L=new OS(N,Te,Jt),O=new wS(Ot),nt=new Qb(E,R,le,Te,At,O),St=new _w(E,Ot),Rt=new nw,tt=new lw(le),Gt=new yS(E,R,Mt,ht,p,l),bt=new fw(E,ht,Te),Lt=new yw(N,De,Te,Mt),et=new SS(N,le,De),dt=new US(N,le,De),De.programs=nt.programs,E.capabilities=Te,E.extensions=le,E.properties=Ot,E.renderLists=Rt,E.shadowMap=bt,E.state=Mt,E.info=De}v!==kn&&(I=new GS(v,e.width,e.height,o,i,r));let ct=new om(E,N);this.xr=ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T===void 0||T===st||(st=T,this.setSize(xt,_t,!1))},this.getSize=function(T){return T.set(xt,_t)},this.setSize=function(T,U,J=!0){if(ct.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,_t=U,e.width=Math.floor(T*st),e.height=Math.floor(U*st),J===!0&&(e.style.width=T+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(xt*st,_t*st).floor()},this.setDrawingBufferSize=function(T,U,J){xt=T,_t=U,st=J,e.width=Math.floor(T*J),e.height=Math.floor(U*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===kn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,U,J,H){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,U,J,H),Mt.viewport(it.copy(Tt).multiplyScalar(ue()).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,U,J,H){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,U,J,H),Mt.scissor(rt.copy(Ct).multiplyScalar(ue()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){Mt.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){yt=T},this.setTransparentSort=function(T){ee=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,J=!0){let H=0;if(T){let W=!1;if(C!==null){let Pt=C.texture.format;W=g.has(Pt)}if(W){let Pt=C.texture.type,mt=m.has(Pt),vt=Gt.getClearColor(),ft=Gt.getClearAlpha(),It=vt.r,Zt=vt.g,Nt=vt.b;mt?(_[0]=It,_[1]=Zt,_[2]=Nt,_[3]=ft,N.clearBufferuiv(N.COLOR,0,_)):(M[0]=It,M[1]=Zt,M[2]=Nt,M[3]=ft,N.clearBufferiv(N.COLOR,0,M))}else H|=N.COLOR_BUFFER_BIT}U&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),I!==null&&I.dispose(),Gt.dispose(),Rt.dispose(),tt.dispose(),Jt.dispose(),Ot.dispose(),R.dispose(),ht.dispose(),V.dispose(),At.dispose(),Lt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",tf),ct.removeEventListener("sessionend",$),j.stop()};function fe(T){T.preventDefault(),va("WebGLRenderer: Context Lost."),z=!0}function jt(){va("WebGLRenderer: Context Restored."),z=!1;let T=De.autoReset,U=bt.enabled,J=bt.autoUpdate,H=bt.needsUpdate,W=bt.type;ie(),De.autoReset=T,bt.enabled=U,bt.autoUpdate=J,bt.needsUpdate=H,bt.type=W}function Dt(T){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function me(T){let U=T.target;U.removeEventListener("dispose",me),qe(U)}function qe(T){Gn(T),Ot.remove(T)}function Gn(T){let U=Ot.get(T).programs;U!==void 0&&(U.forEach(function(J){nt.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,J,H,W,Pt){U===null&&(U=te);let mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=mn(T,U,J,H,W);Mt.setMaterial(H,mt);let ft=J.index,It=1;if(H.wireframe===!0){if(ft=V.getWireframeAttribute(J),ft===void 0)return;It=2}let Zt=J.drawRange,Nt=J.attributes.position,Vt=Zt.start*It,Wt=(Zt.start+Zt.count)*It;Pt!==null&&(Vt=Math.max(Vt,Pt.start*It),Wt=Math.min(Wt,(Pt.start+Pt.count)*It)),ft!==null?(Vt=Math.max(Vt,0),Wt=Math.min(Wt,ft.count)):Nt!=null&&(Vt=Math.max(Vt,0),Wt=Math.min(Wt,Nt.count));let Se=Wt-Vt;if(Se<0||Se===1/0)return;At.setup(W,H,vt,J,ft);let be,Ae=et;if(ft!==null&&(be=w.get(ft),Ae=dt,Ae.setIndex(be)),W.isMesh)H.wireframe===!0?(Mt.setLineWidth(H.wireframeLinewidth*ue()),Ae.setMode(N.LINES)):Ae.setMode(N.TRIANGLES);else if(W.isLine){let Ge=H.linewidth;Ge===void 0&&(Ge=1),Mt.setLineWidth(Ge*ue()),W.isLineSegments?Ae.setMode(N.LINES):W.isLineLoop?Ae.setMode(N.LINE_LOOP):Ae.setMode(N.LINE_STRIP)}else W.isPoints?Ae.setMode(N.POINTS):W.isSprite&&Ae.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ae.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,Ut=W._multiDrawCounts,cn=W._multiDrawCount,we=ft?w.get(ft).bytesPerElement:1,Rn=Ot.get(H).currentProgram.getUniforms();for(let $e=0;$e<cn;$e++)Rn.setValue(N,"_gl_DrawID",$e),Ae.render(Ge[$e]/we,Ut[$e])}else if(W.isInstancedMesh)Ae.renderInstances(Vt,Se,W.count);else if(J.isInstancedBufferGeometry){let Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Ge);Ae.renderInstances(Vt,Se,Ut)}else Ae.render(Vt,Se)};function th(T,U,J,H){k!==null&&T.isNodeMaterial&&k.setObject(H,T),ut===!0&&O.setState(T,J,!1),T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Me(T,U,H),T.side=wi,T.needsUpdate=!0,Me(T,U,H),T.side=_n):Me(T,U,H)}this.compile=function(T,U,J=null){J===null&&(J=T),k!==null&&k.renderStart(T,U,J),b=tt.get(J),b.init(U),S.push(b),J.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==J&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),wt=this.localClippingEnabled,ut=O.init(this.clippingPlanes,wt),ut===!0&&O.setGlobalState(this.clippingPlanes,U),k!==null&&bt.render(b.state.shadowsArray,J,U);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Pt=W.material;if(Pt)if(Array.isArray(Pt))for(let mt=0;mt<Pt.length;mt++){let vt=Pt[mt];th(vt,J,U,W),H.add(vt)}else th(Pt,J,U,W),H.add(Pt)}),b=S.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(T,U,J=null){let H=this.compile(T,U,J);return new Promise(W=>{function Pt(){if(H.forEach(function(mt){let ft=Ot.get(mt).currentProgram;(ft===void 0||ft.isReady())&&H.delete(mt)}),H.size===0){W(T);return}setTimeout(Pt,10)}le.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Or=null;function Qd(T){Or&&Or(T)}function tf(){j.stop()}function $(){j.start()}let j=new Rx;j.setAnimationLoop(Qd),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(T){Or=T,ct.setAnimationLoop(T),T===null?j.stop():j.start()},ct.addEventListener("sessionstart",tf),ct.addEventListener("sessionend",$),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;k!==null&&k.renderStart(T,U);let J=ct.enabled===!0&&ct.isPresenting===!0,H=I!==null&&(C===null||J)&&I.begin(E,C);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(U),U=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,U,C),b=tt.get(T,S.length),b.init(U),b.state.textureUnits=Jt.getTextureUnits(),S.push(b),pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?at.setFromArrayCamera(U):K.setFromProjectionMatrix(pt,Hn,U.reversedDepth),wt=this.localClippingEnabled,ut=O.init(this.clippingPlanes,wt),A=Rt.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let mt=E.xr.getDepthSensingMesh();mt!==null&&Yt(mt,U,-1/0,E.sortObjects)}Yt(T,U,0,E.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),E.sortObjects===!0&&A.sort(yt,ee),oe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,oe&&Gt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&O.beginShadows();let W=b.state.shadowsArray;if(bt.render(W,T,U),ut===!0&&O.endShadows(),(H&&I.hasRenderPass())===!1){let mt=A.opaque,vt=A.transmissive;if(b.setupLights(),U.isArrayCamera){let ft=U.cameras;if(vt.length>0)for(let It=0,Zt=ft.length;It<Zt;It++){let Nt=ft[It];$t(mt,vt,T,Nt)}oe&&Gt.render(T);for(let It=0,Zt=ft.length;It<Zt;It++){let Nt=ft[It];ce(A,T,Nt,Nt.viewport)}}else vt.length>0&&$t(mt,vt,T,U),oe&&Gt.render(T),ce(A,T,U)}C!==null&&q===0&&(Jt.updateMultisampleRenderTarget(C),Jt.updateRenderTargetMipmap(C)),H&&I.end(E),T.isScene===!0&&T.onAfterRender(E,T,U),At.resetDefaultState(),D=-1,Y=null,S.pop(),S.length>0?(b=S[S.length-1],Jt.setTextureUnits(b.state.textureUnits),ut===!0&&O.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function Yt(T,U,J,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let mt=U.isArrayCamera?at:K;if(!T.frustumCulled||T.intersectsFrustum(mt)){H&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);let vt=ht.update(T),ft=T.material;ft.visible&&A.push(T,vt,ft,J,Ht.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let mt=U.isArrayCamera?at:K;if(!T.frustumCulled||T.intersectsFrustum(mt)){let vt=ht.update(T),ft=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ht.copy(vt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(ft)){let It=vt.groups;for(let Zt=0,Nt=It.length;Zt<Nt;Zt++){let Vt=It[Zt],Wt=ft[Vt.materialIndex];Wt&&Wt.visible&&A.push(T,vt,Wt,J,Ht.z,Vt,U)}}else ft.visible&&A.push(T,vt,ft,J,Ht.z,null,U)}}}let Pt=T.children;for(let mt=0,vt=Pt.length;mt<vt;mt++)Yt(Pt[mt],U,J,H)}function ce(T,U,J,H){let{opaque:W,transmissive:Pt,transparent:mt}=T;b.setupLightsView(J),ut===!0&&O.setGlobalState(E.clippingPlanes,J),H&&Mt.viewport(it.copy(H)),W.length>0&&pe(W,U,J),Pt.length>0&&pe(Pt,U,J),mt.length>0&&pe(mt,U,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function $t(T,U,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Vt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new We(1,1,{generateMipmaps:!0,type:Vt?yn:kn,minFilter:On,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Pt=b.state.transmissionRenderTarget[H.id],mt=H.viewport||it;Pt.setSize(mt.z*E.transmissionResolutionScale,mt.w*E.transmissionResolutionScale);let vt=E.getRenderTarget(),ft=E.getActiveCubeFace(),It=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(B),lt=E.getClearAlpha(),lt<1&&E.setClearColor(16777215,.5),E.clear(),oe&&Gt.render(J);let Zt=E.toneMapping;E.toneMapping=Ti;let Nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ut===!0&&O.setGlobalState(E.clippingPlanes,H),pe(T,J,H),Jt.updateMultisampleRenderTarget(Pt),Jt.updateRenderTargetMipmap(Pt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Wt=0,Se=U.length;Wt<Se;Wt++){let be=U[Wt],{object:Ae,geometry:Ge,material:Ut,group:cn}=be;if(Ut.side===_n&&Ae.layers.test(H.layers)){let we=Ut.side;Ut.side=ln,Ut.needsUpdate=!0,de(Ae,J,H,Ge,Ut,cn),Ut.side=we,Ut.needsUpdate=!0,Vt=!0}}Vt===!0&&(Jt.updateMultisampleRenderTarget(Pt),Jt.updateRenderTargetMipmap(Pt))}E.setRenderTarget(vt,ft,It),E.setClearColor(B,lt),Nt!==void 0&&(H.viewport=Nt),E.toneMapping=Zt}function pe(T,U,J){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,Pt=T.length;W<Pt;W++){let mt=T[W],{object:vt,geometry:ft,group:It}=mt,Zt=mt.material;Zt.allowOverride===!0&&H!==null&&(Zt=H),vt.layers.test(J.layers)&&de(vt,U,J,ft,Zt,It)}}function de(T,U,J,H,W,Pt){k!==null&&W.isNodeMaterial&&k.setObject(T,W),T.onBeforeRender(E,U,J,H,W,Pt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(E,U,J,H,T,Pt),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=ln,W.needsUpdate=!0,E.renderBufferDirect(J,U,H,W,T,Pt),W.side=wi,W.needsUpdate=!0,E.renderBufferDirect(J,U,H,W,T,Pt),W.side=_n):E.renderBufferDirect(J,U,H,W,T,Pt),T.onAfterRender(E,U,J,H,W,Pt)}function Be(T){let U=0;for(let J of T)J.texture!==null&&U++;return U}function Me(T,U,J){U.isScene!==!0&&(U=te);let H=Ot.get(T),W=b.state.lights,Pt=b.state.shadowsArray,mt=W.state.version,vt=nt.getParameters(T,W.state,Pt,U,J,b.state.lightProbeGridArray),ft=nt.getProgramCacheKey(vt),It=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,Zt),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",me),It=new Map,H.programs=It,H.programVariants=new Map);let Nt=It.get(ft);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===mt)return en(T,vt),Nt}else vt.uniforms=nt.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,J,vt),T.onBeforeCompile(vt,E),Nt=nt.acquireProgram(vt,ft),It.set(ft,Nt),H.uniforms=vt.uniforms;let Vt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=O.uniform),en(T,vt),H.needsLights=kr(T),H.lightsStateVersion=mt,H.needsLights&&(Vt.ambientLightColor.value=W.state.ambient,Vt.sunLights.value=W.state.sun,Vt.sunLightShadows.value=W.state.sunShadow,Vt.directionalLights.value=W.state.directional,Vt.directionalLightShadows.value=W.state.directionalShadow,Vt.spotLights.value=W.state.spot,Vt.spotLightShadows.value=W.state.spotShadow,Vt.rectAreaLights.value=W.state.rectArea,Vt.ltc_1.value=W.state.rectAreaLTC1,Vt.ltc_2.value=W.state.rectAreaLTC2,Vt.pointLights.value=W.state.point,Vt.pointLightShadows.value=W.state.pointShadow,Vt.hemisphereLights.value=W.state.hemi,Vt.sunShadowMatrix.value=W.state.sunShadowMatrix,Vt.sunShadowCascade.value=W.state.sunShadowCascade,Vt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Vt.spotLightMatrix.value=W.state.spotLightMatrix,Vt.spotLightMap.value=W.state.spotLightMap,Vt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Be(b.state.lightProbeGridArray),H.currentProgram=Nt,H.uniformsList=null,Nt}function Ye(T,U,J,H,W){let Pt=Ot.get(T),mt=Pt.currentProgram.id+","+H+","+W,vt=Pt.programVariants.get(mt);return vt===void 0?(vt=Me(T,U,J),Pt.programVariants.set(mt,vt)):(Pt.currentProgram=vt,Pt.uniformsList=null,Pt.outputColorSpace=H,Pt.toneMapping=W),vt}function Dn(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=so.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function en(T,U){let J=Ot.get(T);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function mn(T,U,J,H,W){U.isScene!==!0&&(U=te),Jt.resetTextureUnits();let Pt=U.fog,mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,vt=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_e.workingColorSpace,ft=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=R.get(H.envMap||mt,ft),Zt=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Nt=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Vt=!!J.morphAttributes.position,Wt=!!J.morphAttributes.normal,Se=!!J.morphAttributes.color,be=Ti;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=E.toneMapping);let Ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ge=Ae!==void 0?Ae.length:0,Ut=Ot.get(H),cn=b.state.lights;if(ut===!0&&(wt===!0||T!==Y)){let He=T===Y&&H.id===D;O.setState(H,T,He)}let we=!1,Rn=!1;H.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==cn.state.version||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==It||H.fog===!0&&Ut.fog!==Pt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==O.numPlanes||Ut.numIntersection!==O.numIntersection)||Ut.vertexAlphas!==Zt||Ut.vertexTangents!==Nt||Ut.morphTargets!==Vt||Ut.morphNormals!==Wt||Ut.morphColors!==Se||Ut.morphTargetsCount!==Ge||Ut.numLightProbeGrids!==Be(b.state.lightProbeGridArray)?we=!0:(Ut.outputColorSpace!==vt||Ut.toneMapping!==be)&&(Rn=!0):(we=!0,Ut.__version=H.version);let $e=Ut.currentProgram;(we===!0||Rn===!0)&&($e=Rn===!0?Ye(H,U,W,vt,be):Me(H,U,W),k&&H.isNodeMaterial&&k.onUpdateProgram(H,$e,Ut));let eh=!1,Ms=!1,Js=!1,Ee=$e.getUniforms(),gn=Ut.uniforms;if(Mt.useProgram($e.program)&&(eh=!0,Ms=!0,Js=!0),H.id!==D&&(D=H.id,Ms=!0),eh||Y!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ee.setValue(N,"projectionMatrix",T.projectionMatrix),Ee.setValue(N,"viewMatrix",T.matrixWorldInverse);let hn=Ee.map.cameraPosition;hn!==void 0&&hn.setValue(N,qt.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,Ms=!0,Js=!0)}if(Ut.needsLights&&(cn.state.sunShadowMap.length>0&&Ee.setValue(N,"sunShadowMap",cn.state.sunShadowMap,Jt),cn.state.directionalShadowMap.length>0&&Ee.setValue(N,"directionalShadowMap",cn.state.directionalShadowMap,Jt),cn.state.spotShadowMap.length>0&&Ee.setValue(N,"spotShadowMap",cn.state.spotShadowMap,Jt),cn.state.pointShadowMap.length>0&&Ee.setValue(N,"pointShadowMap",cn.state.pointShadowMap,Jt)),W.isSkinnedMesh){Ee.setOptional(N,W,"bindMatrix"),Ee.setOptional(N,W,"bindMatrixInverse");let He=W.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ee.setValue(N,"boneTexture",He.boneTexture,Jt))}W.isBatchedMesh&&(Ee.setOptional(N,W,"batchingTexture"),Ee.setValue(N,"batchingTexture",W._matricesTexture,Jt),Ee.setOptional(N,W,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",W._indirectTexture,Jt),Ee.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",W._colorsTexture,Jt));let fi=J.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&L.update(W,J,$e),(Ms||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,Ee.setValue(N,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Sw()),Ms){if(Ee.setValue(N,"toneMappingExposure",E.toneMappingExposure),Ut.needsLights&&ys(gn,Js),Pt&&H.fog===!0&&St.refreshFogUniforms(gn,Pt),St.refreshMaterialUniforms(gn,H,st,_t,b.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let He=y,hn=0;for(let Ii of b.state.lightProbeGridArray)Ii.texture!==null&&(He.textures[hn]=Ii.texture,He.min[hn]=Ii.boundingBox.min,He.max[hn]=Ii.boundingBox.max,He.resolution[hn]=Ii.resolution,He.intensity[hn]=Ii.intensity,hn++);for(let Ii in He)He[Ii].length=hn;gn.probesSH.value=He.textures,gn.probesMin.value=He.min,gn.probesMax.value=He.max,gn.probesResolution.value=He.resolution,gn.probesIntensity.value=He.intensity}so.upload(N,Dn(Ut),gn,Jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(so.upload(N,Dn(Ut),gn,Jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ee.setValue(N,"center",W.center),Ee.setValue(N,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(N,"normalMatrix",W.normalMatrix),Ee.setValue(N,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let He=H.uniformsGroups;for(let hn=0,Ii=He.length;hn<Ii;hn++){let wm=He[hn];Lt.update(wm,$e),Lt.bind(wm,$e)}}return $e}function ys(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function kr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,U,J){let H=Ot.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=U,Ot.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let J=Ot.get(T);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,J=0){C=T,Q=U,q=J;let H=null,W=!1,Pt=!1;if(T){let vt=Ot.get(T);if(vt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(N.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(T.viewport),rt.copy(T.scissor),Et=T.scissorTest,Mt.viewport(it),Mt.scissor(rt),Mt.setScissorTest(Et),D=-1;return}else if(vt.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(vt.__hasExternalTextures)Jt.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(vt.__boundDepthTexture!==Zt){if(Zt!==null&&Ot.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}let ft=T.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Pt=!0);let It=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[U])?H=It[U][J]:H=It[U],W=!0):T.samples>0&&Jt.useMultisampledRTT(T)===!1?H=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[J]:H=It,it.copy(T.viewport),rt.copy(T.scissor),Et=T.scissorTest}else it.copy(Tt).multiplyScalar(st).round(),rt.copy(Ct).multiplyScalar(st).round(),Et=Qt;if(J!==0&&(H=F),Mt.bindFramebuffer(N.FRAMEBUFFER,H)&&Mt.drawBuffers(T,H),Mt.viewport(it),Mt.scissor(rt),Mt.setScissorTest(Et),W){let vt=Ot.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,J)}else if(Pt){let vt=U;for(let ft=0;ft<T.textures.length;ft++){let It=Ot.get(T.textures[ft]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ft,It.__webglTexture,J,vt)}}else if(T!==null&&J!==0){let vt=Ot.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,J)}D=-1};function ji(T){let U=Ot.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Te.textureFormatReadable(T.format),U.__typeReadable=Te.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,J,H,W,Pt,mt,vt=0){if(!(T&&T.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(ft=ft[mt]),Array.isArray(ft)&&(ft=ft[0]),ft){let It=Mt.getBoundFramebuffer(N.READ_FRAMEBUFFER);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,ft);try{let Zt=T.textures[vt],Nt=Zt.format,Vt=Zt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+vt);let Wt=ji(Zt);if(Wt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&J>=0&&J<=T.height-W&&N.readPixels(U,J,H,W,gt.convert(Nt),gt.convert(Vt),Pt)}finally{Mt.bindFramebuffer(N.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,U,J,H,W,Pt,mt,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(ft=ft[mt]),Array.isArray(ft)&&(ft=ft[0]),ft)if(U>=0&&U<=T.width-H&&J>=0&&J<=T.height-W){let It=Mt.getBoundFramebuffer(N.READ_FRAMEBUFFER);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,ft);let Zt=T.textures[vt],Nt=Zt.format,Vt=Zt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+vt);let Wt=ji(Zt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.bufferData(N.PIXEL_PACK_BUFFER,Pt.byteLength,N.STREAM_READ),N.readPixels(U,J,H,W,gt.convert(Nt),gt.convert(Vt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(N.READ_FRAMEBUFFER,It);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Z0(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Pt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Se),N.deleteSync(be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,J=0){let H=Math.pow(2,-J),W=Math.floor(T.image.width*H),Pt=Math.floor(T.image.height*H),mt=U!==null?U.x:0,vt=U!==null?U.y:0;Jt.setTexture2D(T,0),Mt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,mt,vt,W,Pt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,U,J=null,H=null,W=0,Pt=0){let mt,vt,ft,It,Zt,Nt,Vt,Wt,Se,be=T.isCompressedTexture?T.mipmaps[Pt]:T.image;if(J!==null)mt=J.max.x-J.min.x,vt=J.max.y-J.min.y,ft=J.isBox3?J.max.z-J.min.z:1,It=J.min.x,Zt=J.min.y,Nt=J.isBox3?J.min.z:0;else{let Ee=Math.pow(2,-W);mt=Math.floor(T.width*Ee),vt=Math.floor(T.height*Ee),T.isDataArrayTexture?ft=be.depth:T.isData3DTexture?ft=Math.floor(be.depth*Ee):ft=1,It=0,Zt=0,Nt=0}H!==null?(Vt=H.x,Wt=H.y,Se=H.z):(Vt=0,Wt=0,Se=0);let Ae=gt.convert(U.format),Ge=gt.convert(U.type),Ut;U.isData3DTexture?(Jt.setTexture3D(U,0),Ut=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Ut=N.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Ut=N.TEXTURE_2D),Mt.activeTexture(N.TEXTURE0),Mt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),Mt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Mt.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=Mt.getParameter(N.UNPACK_ROW_LENGTH),we=Mt.getParameter(N.UNPACK_IMAGE_HEIGHT),Rn=Mt.getParameter(N.UNPACK_SKIP_PIXELS),$e=Mt.getParameter(N.UNPACK_SKIP_ROWS),eh=Mt.getParameter(N.UNPACK_SKIP_IMAGES);Mt.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),Mt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),Mt.pixelStorei(N.UNPACK_SKIP_PIXELS,It),Mt.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),Mt.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);let Ms=T.isDataArrayTexture||T.isData3DTexture,Js=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Ee=Ot.get(T),gn=Ot.get(U),fi=Ot.get(Ee.__renderTarget),He=Ot.get(gn.__renderTarget);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,fi.__webglFramebuffer),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let hn=0;hn<ft;hn++)Ms&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,W,Nt+hn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.get(U).__webglTexture,Pt,Se+hn)),N.blitFramebuffer(It,Zt,It+mt,Zt+vt,Vt,Wt,Vt+mt,Wt+vt,N.DEPTH_BUFFER_BIT,N.NEAREST);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ot.has(T)){let Ee=Ot.get(T),gn=Ot.get(U);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,G),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,X);for(let fi=0;fi<ft;fi++)Ms?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.__webglTexture,W,Nt+fi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,W),Js?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,Pt,Se+fi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,Pt),W!==0?N.blitFramebuffer(It,Zt,It+mt,Zt+vt,Vt,Wt,Vt+mt,Wt+vt,N.COLOR_BUFFER_BIT,N.NEAREST):Js?N.copyTexSubImage3D(Ut,Pt,Vt,Wt,Se+fi,It,Zt,mt,vt):N.copyTexSubImage2D(Ut,Pt,Vt,Wt,It,Zt,mt,vt);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Js?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ut,Pt,Vt,Wt,Se,mt,vt,ft,Ae,Ge,be.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,Pt,Vt,Wt,Se,be.width,be.height,ft,Ae,be.data):N.texSubImage3D(Ut,Pt,Vt,Wt,Se,mt,vt,ft,Ae,Ge,be):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Pt,Vt,Wt,mt,vt,Ae,Ge,be.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Pt,Vt,Wt,be.width,be.height,Ae,be.data):N.texSubImage2D(N.TEXTURE_2D,Pt,Vt,Wt,mt,vt,Ae,Ge,be);Mt.pixelStorei(N.UNPACK_ROW_LENGTH,cn),Mt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we),Mt.pixelStorei(N.UNPACK_SKIP_PIXELS,Rn),Mt.pixelStorei(N.UNPACK_SKIP_ROWS,$e),Mt.pixelStorei(N.UNPACK_SKIP_IMAGES,eh),Pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Ut),Mt.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&Jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Jt.setTextureCube(T,0):T.isData3DTexture?Jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Jt.setTexture2DArray(T,0):Jt.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){Q=0,q=0,C=null,Mt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var qi=`
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float sz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*sz(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float sz3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,Yn="vec3 ton(vec3 c){c=max(c,0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}",Bx=`precision highp float;varying vec2 vUv;${qi}
void main(){vec2 p=(vUv-.5)*36.;float r=length(p);
 vec2 w=vec2(fbm(p*.33+7.),fbm(p*.33+31.))-.5;vec2 q=p+w*2.1;float R=length(q),t=atan(q.y,q.x);
 float s=t+log(max(R,.3)/4.)/tan(.27);
 float a2=pow(.5+.5*cos(2.*s+.55),3.2),b2=pow(.5+.5*cos(2.*s+.55+3.14159),5.)*.55;
 float gate=smoothstep(2.4,4.4,R),arm=(a2+b2)*gate;
 float disk=exp(-R/3.9)*smoothstep(17.5,11.,r);
 vec2 sp=vec2(s*1.6,log(max(R,.3))*9.);float wl=fbm(vec2(s*2.2,log(max(R,.3))*13.)+w*3.);float gr=mix(fbm(p*1.1),wl,.55),fine=fbm(p*5.5+11.);float drob=fbm(p*7.+w*4.);
 vec3 stare=vec3(1.,.79,.55)*disk*(.42+.5*gr);
 vec3 mlode=vec3(.5,.7,1.)*exp(-R/6.6)*smoothstep(17.,12.,r)*(arm*1.25+.07)*pow(gr*1.6,1.7)*(.55+.95*drob);
 float wez=smoothstep(.66,.83,fbm(p*3.1+50.))*arm*exp(-R/7.5)*smoothstep(16.,11.,r);
 vec3 hii=vec3(1.,.3,.42)*wez*1.5;
 float ang=.47;vec2 b=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*p;float bar=exp(-pow(length(b*vec2(.36,1.05)),2.)*1.1);
 vec3 c=stare+mlode+hii+vec3(1.,.76,.48)*bar*.42;
 float ds=pow(.5+.5*cos(2.*s+.55+.75),5.)+.6*pow(.5+.5*cos(2.*s+.55+3.9),6.);
 float rid=1.-abs(2.*fbm(p*1.15+90.)-1.);
 float pyl=(ds*gate*(.3+1.5*fine*wl*1.6)+.7*pow(rid,8.)*smoothstep(1.,4.,R))*exp(-R/8.)*smoothstep(16.,10.,r);
 gl_FragColor=vec4(c*.9,clamp(pyl*.95,0.,1.));}`,lm="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",cm="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",Gx=`precision highp float;varying vec3 vD;uniform sampler2D mapa;uniform vec3 oko;uniform mat3 uklad;uniform float sila,ziarno;uniform bool surowe;${Yn}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 d=normalize(uklad*vD),o=oko;/* x: centrum, y: normalna, z */
 float H=1.5,t0=0.,t1=1e5;if(abs(d.y)>1e-5){float a=(-H-o.y)/d.y,b=(H-o.y)/d.y;t0=max(0.,min(a,b));t1=max(a,b);}else if(abs(o.y)>H)t1=-1.;
 float A=dot(d.xz,d.xz),B=dot(o.xz,d.xz),C=dot(o.xz,o.xz)-324.,D=B*B-A*C;if(D<0.)t1=-1.;else{float q=sqrt(D);t0=max(t0,(-B-q)/A);t1=min(t1,(-B+q)/A);}
 vec3 c=vec3(0.),T=vec3(1.);
 if(t1>t0){float j=hs(gl_FragCoord.xy+ziarno);float ts=clamp(-o.y/(abs(d.y)<1e-4?1e-4:d.y),t0,t1);
  // pr\xF3bki zag\u0119szczone przy p\u0142aszczy\u017Anie dysku i przy oku
  bool wew=t0<=0.;float pp=t0;for(int i=0;i<KROKI;i++){float u=(float(i)+1.)/float(KROKI);float g;
   if(wew){g=t0+(t1-t0)*u*u*u;}else{float s=u*2.-1.;s=s*s*s*.7+s*.3;g=s<0.?mix(ts,t0,-s):mix(ts,t1,s);}
   float dt=g-pp;vec3 p=o+d*(pp+dt*j);pp=g;float r=length(p.xz);vec4 m=texture2D(mapa,p.xz*vec2(1.,1.)/36.+.5);
   float ay=abs(p.y),h=.14+.012*r;float f=exp(-ay/h),fd=exp(-ay/.085);
   float rb=length(p*vec3(1.,1.55,1.));float bul=.95*exp(-rb*1.55)+7.*exp(-rb*6.5);
   vec3 e=m.rgb*f*1.75+vec3(1.,.73,.44)*bul+vec3(1.,.8,.6)*.012*exp(-r/4.5)*exp(-ay/.5);
   vec3 k=vec3(1.,1.45,2.1)*m.a*fd*5.2;c+=T*e*dt;T*=exp(-k*dt);if(T.r<.01)break;}}
 c*=sila;gl_FragColor=surowe?vec4(c,1.):vec4(ton(c),1.);}`,Vx=`precision highp float;varying vec3 vD;uniform samplerCube kub;uniform float moc;${Yn}void main(){vec3 c=textureCube(kub,normalize(vD)).rgb*.17;float l=dot(c,vec3(.3,.55,.15));c=mix(vec3(l),c,.8)*smoothstep(-.03,.13,l);gl_FragColor=vec4(ton(c)*moc,moc);}`,Hx=`attribute float mag,ci;uniform vec3 oko;uniform float px,moc,zero;varying vec3 vK;varying float vS;
vec3 bv(float c){c=clamp(c,-.3,1.9);return c<.4?mix(vec3(.62,.75,1.),vec3(1.,.98,.95),(c+.3)/.7):mix(vec3(1.,.98,.95),vec3(1.,.62,.36),(c-.4)/1.5);}
void main(){vec3 d=position-oko;float r=length(d);float m=mag+5.*log(max(r,1e-4)/10.)/2.302585;float f=pow(10.,-.4*(m-zero));
 float s=clamp(1.35+2.3*pow(f,.36),1.35,26.);vS=s;vK=bv(ci)*clamp(pow(f,.52)*1.15,0.,1.)*moc;
 gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d/r,1.);gl_PointSize=s*px;if(m>11.5)gl_Position=vec4(2.,2.,2.,1.);}`,Wx="precision mediump float;varying vec3 vK;varying float vS;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float g=vS<2.4?1.-r*.6:exp(-r*7.)*1.2+exp(-r*42.)*1.5;gl_FragColor=vec4(vK*g*(vS<2.4?1.:(1.-r)),1.);}",Xx=`attribute vec3 kolor;attribute float roz;uniform vec3 oko;uniform float px,moc,skala,maks;varying vec3 vK;
void main(){vec3 d=(position-oko)/skala;vec4 v=viewMatrix*vec4(d,0.);v.w=1.;gl_Position=projectionMatrix*v;float s=roz*px/max(.05,length(d))*maks;gl_PointSize=clamp(s,1.*px,9.*px);vK=kolor*moc*min(1.,s/px);}`,qx=`attribute float a,faza,wys,jas;uniform vec3 oko;uniform float px,moc,skala,lata;varying vec3 vK;
void main(){float t=faza+6.2831853*mod(lata/pow(a,1.5),1.);vec3 p=vec3(cos(t)*a,wys*sin(t+faza*3.),-sin(t)*a);vec3 d=(p-oko)/skala;vec4 v=viewMatrix*vec4(d,0.);v.w=1.;gl_Position=projectionMatrix*v;gl_PointSize=px*(1.+jas);vK=vec3(.86,.78,.66)*(.25+.75*jas)*moc;}`,Fd="precision mediump float;varying vec3 vK;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4(vK*(1.-r*.75),1.);}",Yx=`attribute vec3 nast;attribute float bok,udz;uniform vec3 oko;uniform float skala,grub;uniform vec2 ekran;varying float vU,vB;
void main(){vec4 a=projectionMatrix*viewMatrix*vec4((position-oko)/skala,1.),b=projectionMatrix*viewMatrix*vec4((nast-oko)/skala,1.);vU=udz;vB=bok;
 if(a.w<.02||b.w<.02){gl_Position=vec4(3.,3.,3.,1.);return;}vec2 d=(b.xy/b.w-a.xy/a.w)*ekran;float l=length(d);d=l<1e-5?vec2(1.,0.):d/l;a.xy+=vec2(-d.y,d.x)*bok*grub/ekran*a.w;gl_Position=a;}`,Zx="precision mediump float;varying float vU,vB;uniform vec3 kolor;uniform float moc,ogon,kresk;void main(){float a=moc*mix(1.,.16+.84*pow(1.-vU,1.6),ogon);if(kresk>0.&&fract(vU*kresk)>.5)discard;gl_FragColor=vec4(kolor*a*(1.-vB*vB*.35),a);}",Od="varying vec3 vN,vP;varying vec2 vUv;",Bc=`${Od}void main(){vUv=uv;vN=normalize(position);vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,jx=`precision highp float;${Od}uniform sampler2D mapa,pmapa;uniform vec3 slon;/*lokalnie*/uniform float jas,pier,moc;${Yn}
void main(){vec3 n=normalize(vN);float l=dot(n,slon);float d=smoothstep(-.03,1.,l)*1.02+max(l,0.)*.35;vec3 c=texture2D(mapa,vUv).rgb;
 if(pier>0.&&abs(slon.y)>.001){float t=-n.y/slon.y;if(t>0.){vec3 q=n+slon*t;float r=length(q.xz);if(r>1.24&&r<2.27)d*=1.-.82*texture2D(pmapa,vec2((r-1.24)/1.03,.5)).a;}}
 gl_FragColor=vec4(ton(c*d*jas*moc+c*.004),1.);}`,Kx="varying vec3 vL;void main(){vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Jx=`precision highp float;varying vec3 vL;uniform sampler2D pmapa;uniform vec3 slon;uniform float moc;${Yn}void main(){float r=length(vL.xz);if(r<1.24||r>2.27)discard;vec4 t=texture2D(pmapa,vec2((r-1.24)/1.03,.5));float b=dot(vL,slon);float o=length(vL-slon*b);float c=b<0.?smoothstep(.97,1.02,o):1.;gl_FragColor=vec4(ton(t.rgb*(.04+c*(.35+.65*abs(slon.y)*2.))*1.1*moc),t.a);}`,$x=`precision highp float;${Od}uniform float czas,moc;uniform vec3 barwa;uniform vec3 cam;${qi}${Yn}
void main(){vec3 n=normalize(vN);float t=czas*.05;float g=sz3(n*26.+t)*.5+sz3(n*58.-t*1.7)*.32+sz3(n*120.+t*2.)*.18;float pl=smoothstep(.71,.8,sz3(n*4.2+9.)*.72+sz3(n*13.)*.3)*smoothstep(.62,.2,abs(n.y));
 float mu=max(dot(normalize(cam-vP),normalize(vP-(modelMatrixP))),0.);float brz=.32+.68*pow(mu,.55);vec3 c=mix(barwa*vec3(1.,.55,.22),barwa,brz)*brz*(.55+.95*g)*(1.-.82*pl);gl_FragColor=vec4(ton(c*c*vec3(.34,.3,.26)*moc),1.);}`.replace("uniform vec3 cam;","uniform vec3 cam,sr;").replace("(modelMatrixP)","sr"),Qx="precision highp float;varying vec2 vUv;uniform vec3 barwa;uniform float moc,rdz;void main(){vec2 p=vUv*2.-1.;float r=length(p);if(r>1.)discard;float x=max(r-rdz,0.)/(1.-rdz);float g=pow(1.-x,3.)*(.05/(x+.055))*smoothstep(1.,.55,r);gl_FragColor=vec4(barwa*g*moc,1.);}",tv="varying vec2 vUv;void main(){vUv=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}",ev=`precision highp float;${Od}uniform sampler2D dzien,noc,chm,rel,prog;uniform vec3 slon,cam;uniform float poziom,sztucz,obl,czas,moc,morze,lod;uniform mat3 doLok;${qi}${Yn}
void main(){vec3 n=normalize(vN);vec3 v=normalize(doLok*(cam-vP));/*e: wsch\xF3d, pn: p\xF3\u0142noc*/
 vec3 e=normalize(vec3(n.z,0.,-n.x)+vec3(1e-6));vec3 pn=normalize(cross(n,e));
 vec3 day=texture2D(dzien,vUv).rgb;float szd=dot(day,vec3(.3,.59,.11));day=mix(vec3(szd),day,.8);float T=texture2D(prog,vUv).r*255.-150.;vec2 r=texture2D(rel,vUv).rg-.5;
 float lad=smoothstep(-6.,0.,T);float woda=1.-lad;
 // topniej\u0105cy l\xF3d przy wysokim poziomie, poszarpana kraw\u0119d\u017A
 float bial=smoothstep(.45,.8,min(day.r,day.b));float szr=abs(n.y);float strefa=max(smoothstep(-.86,-.9,n.y),step(.86,n.y));
 float zn=bial*strefa*lad*smoothstep(0.,1.,lod*1.35-.35*fbm(vUv*vec2(90.,45.)));day=mix(day,vec3(.012,.06,.15),smoothstep(.12,.4,day.r)*(1.-lad)*smoothstep(.1,.6,lod));day=mix(day,vec3(.2,.17,.13)*(.7+.7*fbm(vUv*vec2(400.,200.))),zn);
 vec3 nn=normalize(n+(e*r.x+pn*r.y)*1.15*lad);
 if(poziom>.05){float z=lad*(1.-smoothstep(poziom-1.2,poziom+.4,T));float gl=clamp((poziom-T)/45.,0.,1.);vec3 w=mix(vec3(.035,.36,.44),vec3(.012,.1,.22),gl);day=mix(day,w,z);float br=lad*(1.-smoothstep(0.,2.6,abs(T-poziom)));day=mix(day,vec3(.55,.86,.84),br*.55);woda=max(woda,z);nn=normalize(mix(nn,n,z));}
 else if(poziom<-.05){float o=woda*smoothstep(poziom-.6,poziom+2.,T);vec3 g=mix(vec3(.42,.33,.17),vec3(.2,.24,.09),clamp((T-poziom)/70.,0.,1.))*(.72+.6*fbm(vUv*vec2(700.,350.)));day=mix(day,g,o*.93);woda*=1.-o;}
 float l=dot(nn,slon),lg=dot(n,slon);float dz=mix(smoothstep(-.06,.32,lg)*max(l*1.12+.06,0.),.36+.66*max(dot(nn,normalize(v+pn*.55-e*.4)),0.),sztucz);
 vec2 cu=vUv+vec2(czas*.00035,0.);float ch=texture2D(chm,cu).r;ch=smoothstep(.12,.92,ch)*obl;float cien=texture2D(chm,cu+vec2(dot(slon,e),-dot(slon,pn))*-.0012).r;
 vec3 c=day*1.22*dz*(1.-.42*smoothstep(.2,.9,cien)*obl*(1.-sztucz));
 vec3 hv=normalize(slon+v);float bl=pow(max(dot(n,hv),0.),190.)*.22+pow(max(dot(n,hv),0.),24.)*.035;c+=vec3(1.,.86,.66)*bl*woda*smoothstep(0.,.2,lg)*(1.-ch)*(1.-sztucz);
 float nc=1.-smoothstep(-.16,.05,lg);vec3 m=texture2D(noc,vUv).rgb;float sw=max(0.,m.r-.045);c+=vec3(1.,.66,.31)*pow(sw*1.5,1.45)*2.3*nc*(1.-sztucz)*(1.-ch*.75)*(1.-woda*step(.05,poziom));
 vec3 cc=mix(vec3(1.),vec3(1.,.66,.42),smoothstep(.3,-.02,lg))*mix(smoothstep(-.1,.3,lg)*(.24+.86*max(lg,0.)),.85,sztucz);c=mix(c,cc,ch*.93);
 float fr=pow(1.-max(dot(n,v),0.),3.2);c+=vec3(.19,.42,.95)*fr*mix(smoothstep(-.12,.4,lg),.6,sztucz)*.55;
 gl_FragColor=vec4(ton(c*moc),1.);}`,nv=`precision highp float;varying vec3 vP;uniform vec3 cam,sr,slon;uniform float R,moc,sztucz;${Yn}
void main(){vec3 d=normalize(vP-cam),o=cam-sr;float b=dot(o,d);float h=length(o-d*b)/R;if(h<1.&&b<0.){float q=1.-h;gl_FragColor=vec4(0.);return;}
 vec3 p=normalize(o-d*b);float g=exp(-max(h-1.,0.)/.0105),g2=exp(-max(h-1.,0.)/.0032);float l=dot(p,slon);float dz=mix(smoothstep(-.24,.32,l),.8,sztucz);float zach=smoothstep(-.25,-.02,l)*smoothstep(.32,.02,l)*(1.-sztucz);float mi=pow(max(dot(d,slon),0.),9.);
 vec3 c=(vec3(.16,.4,1.)*g+vec3(.4,.66,1.)*g2*.3)*dz+vec3(1.,.36,.1)*zach*(g2*1.1+g*.25)+vec3(1.,.7,.45)*g*mi*1.6*smoothstep(-.5,.1,l);
 gl_FragColor=vec4(ton(c*moc)*smoothstep(1.075,1.03,h),1.);}`,iv=`uniform vec3 kKs,kSl;uniform float aKs,aSl;varying vec3 vN,vP;varying float vH;float p2(float c){return 1.5*c*c-.5;}
void main(){vec3 n=normalize(position);vH=aKs*p2(dot(n,kKs))+aSl*p2(dot(n,kSl));vec4 p=modelMatrix*vec4(n*(1.09+vH),1.);vP=p.xyz;vN=n;gl_Position=projectionMatrix*viewMatrix*p;}`,sv="precision highp float;varying vec3 vN,vP;varying float vH;uniform vec3 cam;uniform float moc;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float f=pow(1.-abs(dot(normalize(cam-vP),n)),1.7);float pas=smoothstep(.8,1.,abs(fract(vH*55.)*2.-1.));float a=(.1+f*.75+pas*.13+max(vH,0.)*1.1)*moc;gl_FragColor=vec4(mix(vec3(.1,.42,.75),vec3(.45,.9,1.),f+pas*.4)*a,a*.6);}";var rv="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",av=`precision highp float;precision highp sampler2D;varying vec2 vUv;uniform sampler2D S,Z;uniform float dx,dt,g,man,mu,zanik,mokro;uniform vec2 px;
float zz(vec2 u){float z=texture2D(Z,u).r;return mokro>.5?z:max(z,0.);}
float gl(vec4 s,float z){return max(0.,s.r+max(-z,0.));}`,ww=`${av}uniform float lim;
float bok(vec4 a,vec4 b,float za,float zb,float u,float un,float ud,float v,float up,float dn,bool ok){float ha=gl(a,za),hb=gl(b,zb),ea=za+ha,eb=zb+hb,hf=max(ea,eb)-max(za,zb);if(hf<.02||(ha<.02&&hb<.02))return 0.;
 float adv=0.;if(ok)adv=u*(u>0.?u-ud:un-u)+v*(v>0.?u-dn:up-u);float w=u-dt/dx*(adv+g*(eb-ea));float m=length(vec2(w,v));w/=1.+dt*g*man*man*m/pow(max(hf,.05),1.3333);if(mu>0.){float d=dt*g*mu;w=abs(w)<d?0.:w-sign(w)*d;}return clamp(w,-lim,lim);}
void main(){vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);vec4 c=texture2D(S,vUv),e=texture2D(S,vUv+X),n=texture2D(S,vUv+Y),w=texture2D(S,vUv-X),s=texture2D(S,vUv-Y);float zc=zz(vUv),ze=zz(vUv+X),zn=zz(vUv+Y);
 vec4 es=texture2D(S,vUv+X-Y),nw=texture2D(S,vUv+Y-X);bool ok=gl(c,zc)>.3;
 float vb=.25*(c.b+e.b+s.b+es.b),ub=.25*(c.g+n.g+w.g+nw.g);
 float u=vUv.x+px.x>1.?0.:bok(c,e,zc,ze,c.g,e.g,w.g,vb,n.g,s.g,ok&&gl(e,ze)>.3);float v=vUv.y+px.y>1.?0.:bok(c,n,zc,zn,c.b,n.b,s.b,ub,e.b,w.b,ok&&gl(n,zn)>.3);gl_FragColor=vec4(c.r,u,v,c.a);}`,Tw=`${av}uniform vec4 zr;uniform float fala,brzeg,tt;
// ten sam kszta\u0142t co profilFali w fizyka.js, przesuni\u0119ty w czasie, by fala sz\u0142a skosem od po\u0142udniowego zachodu
float prof(float t){if(t<=0.)return 0.;float x=t/760.,o=exp(-max(0.,x-.9)*.9)*min(1.,x*4.);return x<.42?-.38*sin(3.14159*x/.42):o*sin(6.28318*(x-.42)/1.1)*(x>.97?.7:1.);}
void main(){vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);vec4 c=texture2D(S,vUv),e=texture2D(S,vUv+X),n=texture2D(S,vUv+Y),w=texture2D(S,vUv-X),s=texture2D(S,vUv-Y);float zc=zz(vUv);
 float h=gl(c,zc),he=gl(e,zz(vUv+X)),hn=gl(n,zz(vUv+Y)),hw=gl(w,zz(vUv-X)),hs=gl(s,zz(vUv-Y));
 float fe=c.g*(c.g>0.?h:he),fw=vUv.x<px.x?0.:w.g*(w.g>0.?hw:h),fn=c.b*(c.b>0.?h:hn),fs=vUv.y<px.y?0.:s.b*(s.b>0.?hs:h);
 float H=max(0.,h-dt/dx*(fe-fw+fn-fs));if(zanik>0.)H*=exp(-dt*zanik);if(zr.w>0.){float d=length((vUv-zr.xy)/px)*dx;H+=dt*zr.w*smoothstep(zr.z,zr.z*.35,d);}
 float r=H-max(-zc,0.);
 // otwarty brzeg: zadana fala na zachodzie i po\u0142udniu, reszta wyt\u0142umiana
 if(brzeg>.5&&zc<-1.){float b=min(vUv.x/px.x,vUv.y/px.y);float o=min((1.-vUv.x)/px.x,(1.-vUv.y)/px.y);if(b<3.)r=mix(r,fala*prof(tt-dot(vUv/px*dx,vec2(.83,.56))/31.),.4);if(o<8.)r*=1.-.06*(8.-o)/8.;}
 gl_FragColor=vec4(r,c.g,c.b,max(c.a,r));}`,oo=class{constructor(t,e,n,i,r={}){this.r=t,this.N=e,this.dx=n;let a=!!t.extensions.get("EXT_color_buffer_float")&&!r.pol,o={type:a?rn:yn,format:xn,minFilter:a&&!t.extensions.get("OES_texture_float_linear")?Fe:Ue,magFilter:a&&!t.extensions.get("OES_texture_float_linear")?Fe:Ue,depthBuffer:!1,generateMipmaps:!1};this.fl=a,this.a=new We(e,e,o),this.b=new We(e,e,o),this.g=r.g??9.81,this.cfl=r.cfl??60,this.lim=r.lim??30;let l=()=>({S:{value:null},Z:{value:i},dx:{value:n},dt:{value:0},g:{value:this.g},man:{value:r.man??.028},mu:{value:r.mu??0},zanik:{value:r.zanik??0},mokro:{value:r.mokro===!1?0:1},px:{value:new ot(1/e,1/e)},lim:{value:this.lim},zr:{value:new ge(0,0,1,0)},fala:{value:0},tt:{value:0},brzeg:{value:r.brzeg?1:0}}),c=h=>new on({vertexShader:rv,fragmentShader:h,uniforms:l(),depthTest:!1,depthWrite:!1,blending:qn});this.m1=c(ww),this.m2=c(Tw),this.s=new Ze,this.q=new xe(new Tn(2,2),this.m1),this.q.frustumCulled=!1,this.s.add(this.q),this.k=new fs,this.dtMax=.42*n/(Math.SQRT2*this.cfl),this.zero()}zero(t){let e=this.N;if(t){let n=new tn(t,e,e,xn,rn);n.needsUpdate=!0;let i=new on({vertexShader:rv,fragmentShader:"precision highp float;varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}",uniforms:{t:{value:n}},depthTest:!1,blending:qn});this.rys(i,this.a),i.dispose(),n.dispose()}else{let n=this.r.getClearColor(new kt),i=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let r of[this.a,this.b])this.r.setRenderTarget(r),this.r.clear();this.r.setRenderTarget(null),this.r.setClearColor(n,i)}this.t=0}rys(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.k),this.r.setRenderTarget(null)}krok(t,e,n=14){let i=Math.min(n,Math.ceil(t/this.dtMax));if(!i)return;let r=Math.min(t/i,this.dtMax);for(;i--;){e?.(this.m2.uniforms,this.t);for(let a of[this.m1,this.m2])a.uniforms.dt.value=r,a.uniforms.S.value=this.a.texture,this.rys(a,this.b),[this.a,this.b]=[this.b,this.a];this.t+=r}}get tex(){return this.a.texture}async czytaj(){let t=this.N,e=this.fl?new Float32Array(t*t*4):new Uint16Array(t*t*4);return await this.r.readRenderTargetPixelsAsync(this.a,0,0,t,t,e),this.fl?e:Float32Array.from(e,ks.fromHalfFloat)}usun(){this.a.dispose(),this.b.dispose(),this.m1.dispose(),this.m2.dispose()}};var hm=s=>new P(...s),Gc=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),ov=(s,t,e)=>{let n=1.8*(1-Gc(5.2,6.6,s));return[(t.og[0]+.86*n)/t.km+.5,.5-(t.og[1]+.5*n)/t.km,750+s*90,e>260&&e<2300&&.5+.5*Math.sin(e/90)>.35?Math.max(0,s-3.4)**1.1*1.17:0]},Ri={wulkan:{p:"wezuwiusz",n:"Wezuwiusz",la:40.79,lo:14.4,km:44,og:[2.05,-3.45],oh:13.5,L:4.83,L0:3.75,yaw:-2.1,pitch:.2,slon:[-.62,.42,.55],mgla:[.56,.66,.78],gora:[.07,.2,.5],gest:.0042},tsunami:{p:"lizbona",n:"Lizbona",la:38.67,lo:-9.24,km:30,og:[-.6,-.9],oh:0,L:4.13,L0:3.45,yaw:-2.2,pitch:.36,slon:[-.55,.5,.35],mgla:[.7,.77,.83],gora:[.16,.36,.66],gest:.0085},tornado:{p:"oklahoma",n:"R\xF3wniny Oklahomy",la:35.45,lo:-98.05,km:24,og:[0,0],oh:.3,L:3.3,L0:2.95,yaw:-1.2,pitch:.075,slon:[-.75,.3,.42],mgla:[.62,.6,.47],gora:[.13,.16,.17],gest:.035}},lo=`uniform vec3 slon,mgla,gora;uniform float burza;
vec3 niebo(vec3 d){float h=max(d.y,0.);vec3 c=mix(mgla,gora,1.-exp(-h*4.2));float s=max(dot(d,slon),0.);c+=vec3(1.,.72,.42)*(pow(s,7.)*.16+pow(s,90.)*.35)*(1.-burza*.6);if(burza>0.)c=mix(c,vec3(.75,.66,.42),burza*.5*exp(-h*14.)*smoothstep(-.4,.8,dot(normalize(d.xz+1e-5),normalize(slon.xz))));return c;}`,Aw="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",Ew=`uniform sampler2D W,S;uniform float km,przew;uniform bool warstwa;varying vec3 vP;varying vec2 vU;varying float vQ;
void main(){vU=uv;float z=texture2D(W,uv).r;float q=0.;vQ=0.;vec3 p=vec3((uv.x-.5)*km,z*.001*przew,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Rw=`precision highp float;uniform sampler2D W,Z,S;uniform float km,przew,gest,tryb,popiol,czas,kropW;uniform vec3 oko;uniform vec4 slad,wiatr;uniform vec2 slad2;varying vec3 vP;varying vec2 vU;${lo}${qi}${Yn}
void main(){float e=1./kropW;float a=texture2D(W,vU+vec2(e,0.)).r-texture2D(W,vU-vec2(e,0.)).r,b=texture2D(W,vU+vec2(0.,e)).r-texture2D(W,vU-vec2(0.,e)).r;float sk=1./(2.*e*km*1000.)*(tryb>2.5?2.5:1.6)*przew;vec3 n=normalize(vec3(-a*sk,1.,b*sk));float z=texture2D(W,vU).r;
 float D=length(vP-oko);vec3 c=texture2D(Z,vU).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12)*1.75;vec2 m=vP.xz*1000.;
 float bl=smoothstep(9.,.6,D);c*=1.+bl*.55*(sz(m*.11)*.5+sz(m*.37)*.3+sz(m*.9)*.2-.5);
 if(tryb<1.5){vec4 s=texture2D(S,vU);float mok=smoothstep(.15,.6,s.a)*step(.5,z);c=mix(c,vec3(.13,.095,.06)*(.75+.5*sz(m*.02)),mok*.72);}
 else if(tryb<2.5){vec4 s=texture2D(S,vU);float d=smoothstep(.25,2.,s.a);vec3 pop=vec3(.2,.185,.17)*(.8+.4*sz(m*.006));c=mix(c,pop,d*.93);vec2 w=vP.xz-wiatr.xy;float al=dot(w,wiatr.zw),po=dot(w,vec2(-wiatr.w,wiatr.z));float op=popiol*exp(-pow(po/(3.5+max(al,0.)*.33),2.))*smoothstep(-6.-popiol*3.,3.,al);c=mix(c,vec3(.27,.26,.245),clamp(op,0.,.9)*(.75+.25*sz(m*.003)));
  float kr=length(w);c=mix(c,vec3(.12,.1,.09),smoothstep(1.1,.2,kr)*.7);}
 else{vec2 p=vP.xz-slad.xy,k=slad.zw-slad.xy;float L=max(length(k),1e-4);k/=L;float al=dot(p,k),po=abs(dot(p,vec2(-k.y,k.x))+(sz(vec2(al*3.,1.))-.5)*slad2.x*.9);float t=smoothstep(slad2.x*(1.25+.5*sz(m*.01)),slad2.x*.4,po)*step(0.,al)*smoothstep(L+slad2.x*.3,L-slad2.x*.3,al);c=mix(c,vec3(.2,.13,.075)*(.6+.8*sz(m*.05)),t*slad2.y);c*=.62;}
 float li=max(dot(n,slon),0.);float am=.42+.2*n.y;vec3 sw=tryb>2.5?vec3(.78,.76,.7):vec3(1.12,1.,.86);c=c*(li*sw*(tryb>2.5?.75:1.15)+am*mix(gora,vec3(.6),.6));
 float f=1.-exp(-pow(D*gest,1.5));c=mix(c,niebo(normalize(vec3(vP.x-oko.x,.02,vP.z-oko.z))),f);gl_FragColor=vec4(ton(c),1.);}`,Cw=`precision highp float;uniform sampler2D W,S;uniform float km,przew,tryb,czas,kropS;varying vec3 vP;varying vec2 vU;varying float vH;varying float vB;${qi}
void main(){vU=uv;float z=texture2D(W,uv).r;vec4 s=texture2D(S,uv);float y;if(tryb<1.5){vH=s.r+max(-z,0.);y=(max(z,0.)+s.r)*.001*przew;if(vH<.12)y=z*.001*przew-.004;vB=0.;}
 else{vH=s.r;vec2 m=uv*km;float v=length(s.gb);float g=smoothstep(.05,5.,s.r);float n=sz3(vec3(m*.95,czas*.2))*.6+sz3(vec3(m*2.1,czas*.42))*.3+sz3(vec3(m*4.4,czas*.8))*.1;vB=n;y=max(z,0.)*.001+(pow(g,.6)*(.12+1.15*n*n)*(.5+min(v/55.,1.)*.6)-.012)*step(.02,s.r);if(s.r<.03)y=z*.001-.05;}
 vec3 p=vec3((uv.x-.5)*km,y,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Pw=`precision highp float;uniform sampler2D W,Z,S;uniform float km,przew,gest,tryb,czas,kropS;uniform vec3 oko;varying vec3 vP;varying vec2 vU;varying float vH,vB;${lo}${qi}${Yn}
void main(){float D=length(vP-oko);vec3 v=normalize(oko-vP),c;float al=1.;
 if(tryb<1.5){if(vH<.14)discard;float e=1./kropS;vec4 s=texture2D(S,vU);float zz=texture2D(W,vU).r;
  float hx=texture2D(S,vU+vec2(e,0.)).r-texture2D(S,vU-vec2(e,0.)).r,hy=texture2D(S,vU+vec2(0.,e)).r-texture2D(S,vU-vec2(0.,e)).r;float sk=przew/(2.*e*km*1000.);vec2 m=vP.xz*1000.;
  float fal=smoothstep(26.,2.,D);vec2 r=vec2(sz(m*.035+czas*.5)-sz(m*.035+vec2(9.,czas*.4)),sz(m*.05-czas*.45)-sz(m*.05+vec2(czas*.6,4.)))*.05+vec2(sz(m*.16+czas)-.5,sz(m*.17-czas)-.5)*.05*fal;vec3 n=normalize(vec3(-hx*sk*9.+r.x,1.,hy*sk*9.+r.y));
  float ld=step(.5,zz),gl=clamp(vH/45.,0.,1.),pr=length(s.gb);vec3 zd=texture2D(Z,vU).rgb;float mul=max(ld,smoothstep(2.5,8.,pr)*.5);vec3 w=mix(mix(vec3(.02,.1,.12),vec3(.005,.03,.062),gl),zd*.9,.3*(1.-ld));w=mix(w,vec3(.17,.135,.085),mul*.8);
  float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 rf=niebo(reflect(-v,n)*vec3(1.,sign(reflect(-v,n).y),1.));c=w*(.55+.75*max(dot(n,slon),0.))*1.5;c=mix(c,rf,min(fr,.75));c+=vec3(1.,.86,.62)*pow(max(dot(n,normalize(v+slon)),0.),240.)*.9;
  float str=length(vec2(hx,hy))*sk*1000.;float plz=smoothstep(12.,2.,vH-s.r);float pn=smoothstep(9.,46.,str)*(.55+.5*plz)+smoothstep(5.,13.,pr)*.4+ld*smoothstep(1.2,.2,vH)*smoothstep(1.2,4.,pr)*.55;float t=fbm(m*vec2(.016,.016)+czas*.05)*.6+fbm(m*.075-czas*.12)*.4;pn=smoothstep(.55,1.,pn*.8+(t-.18)*.75)*smoothstep(.03,.4,pn);c=mix(c,vec3(.86,.88,.86),clamp(pn,0.,.95));
  if(s.r>0.&&ld<.5)c+=vec3(.025,.075,.075)*clamp(s.r/14.,0.,1.);al=mix(.94,smoothstep(.14,.9,vH)*.95,ld);}
 else{if(vH<.05)discard;vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.y<0.)n=-n;vec2 m=vP.xz;float d=sz3(vec3(m*22.,vP.y*20.-czas*1.2))*.6+sz3(vec3(m*51.,vP.y*40.))*.4;float li=dot(n,slon)*.5+.5;c=mix(vec3(.035,.03,.027),vec3(.27,.225,.185),li*li*(.3+.95*vB*vB)*(.5+.75*d));c+=vec3(1.,.25,.04)*smoothstep(1.9,.3,length(vP.xz-vec2(2.05,-3.45)))*.5*d;al=smoothstep(.05,1.2,vH);}
 float f=1.-exp(-pow(D*gest,1.5));c=mix(c,niebo(normalize(vec3(-v.x,.02,-v.z))),f);gl_FragColor=vec4(ton(c),al);}`,Iw="varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",Lw=`precision highp float;varying vec3 vP;uniform float km,gest,czas,tryb;uniform vec3 oko;${lo}${qi}${Yn}
void main(){vec2 p=vP.xz;float r=max(abs(p.x),abs(p.y))/km;float n=fbm(p*.22+czas*.004);float a=smoothstep(.36,.485,r+(n-.5)*.16);if(a<.01)discard;float D=length(vP-oko);float g=fbm(p*.5+n*2.);vec3 c=mix(mgla*.82,vec3(1.,.98,.95)*(tryb>2.5?.5:1.02),g*1.1);vec3 v=normalize(vP-oko);c=mix(c,niebo(normalize(vec3(v.x,.02,v.z))),1.-exp(-pow(D*gest*.9,1.4)));gl_FragColor=vec4(ton(c),a);}`,zw=`precision highp float;varying vec2 vUv;uniform mat4 odw;uniform vec3 oko;uniform float czas,tryb;${lo}${qi}${Yn}
void main(){vec4 q=odw*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w);vec3 c=niebo(d);if(d.y>0.){vec2 p=d.xz/(d.y+(tryb>2.5?.3:.09));float n=fbm(p*(tryb>2.5?.9:.55)+czas*.003);if(tryb<2.5){float a=smoothstep(.52,.8,n)*smoothstep(0.,.18,d.y)*.55;c=mix(c,vec3(1.,.97,.93)*(.8+.3*fbm(p*1.7)),a);}else{float a=smoothstep(.09,.24,d.y+(n-.5)*.12);vec3 ch=mix(vec3(.02,.027,.032),vec3(.11,.13,.135),n*n*1.6);c=mix(c,ch,a*.96);}}gl_FragColor=vec4(ton(c),1.);}`,Dw=`precision highp float;precision highp sampler3D;varying vec2 vUv;uniform sampler2D gleb;uniform sampler3D szum;uniform mat4 odw,kamP;uniform vec3 oko;uniform float czas,tryb,gest,ziarno;uniform vec4 A,B,C1,D1;${lo}${Yn}
/* wulkan: A=(x,z,Hc,Ru) B=(wiatr x,z, si\u0142a, g\u0119sto\u015B\u0107) C1=(b\u0142ysk xyz, moc) D1=(y0, czas) ; tornado: A=(x,z,rc,v) B=(zb,py\u0142,pochy\u0142 x,z) */
float N(vec3 p){return texture(szum,p).r;}
float kj(float t){return fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453);}
float gW(vec3 p,bool dok){float H=A.z,h=p.y-D1.x;if(h<-.3||h>H*1.12||H<.2)return 0.;float k=clamp(h/H,0.,1.2);vec2 ax=A.xy+B.xy*pow(k,1.7)*H*.42;float d=length(p.xz-ax);float r=.4+min(h,H*.75)*.19+.16*sqrt(max(h,0.));
 float kol=1.-d/r-smoothstep(.8,1.04,k)*1.6;vec2 au=A.xy+B.xy*(.62*.42*H+A.w*.62);vec2 q=p.xz-au;float sz=A.w;float hu=.8*H,th=.14*H*(1.1-.45*clamp(length(q)/sz,0.,1.));float par=1.-sqrt(pow(length(q)/sz,2.)+pow((h-hu)/th,2.));float b=max(kol,par*.9);b=log(exp(kol*7.)+exp(par*6.3))/7.;if(b<-.16)return 0.;
 float sk=1./(1.6+.32*r+.05*H);float w=czas*(.55+.1*H)*.22;float ob=smoothstep(.62,.8,k);vec3 u=vec3(p.xz-ax,p.y-mix(w*2.2,0.,ob)).xzy*sk*.62;u.xz-=normalize(p.xz-ax+1e-4)*czas*.012*(.4+ob);
 float n=N(u)*.62+N(u*2.27+.3)*.26;if(dok)n+=N(u*5.3+.6)*.14;else n+=.07;float x=b*1.5+(n-.64)*mix(2.2,1.35,ob);
 float op=0.;if(h<hu){vec2 o=p.xz-A.xy-B.xy*(A.w*.8+(hu-h)*.25);op=smoothstep(1.,.2,length(o)/(A.w*.95))*smoothstep(H*.1,H*.75,h)*.018*B.w*(.4+N(vec3(p.xz*.09,p.y*.012+czas*.01)));}
 return clamp(x*2.6,0.,1.)*B.w+op;}
float leR(float z){float v=A.w,zb=B.x*1000.,p=max(zb-z*1000.,1.)*9.81,m=v*v;return p>=m?0.:p>m*.5?A.z*sqrt(2.*(1.-p/m)):A.z*v/sqrt(2.*p);}
float gT(vec3 p,bool dok,out float pyl){pyl=0.;float z=p.y-D1.x,zb=B.x;if(z>zb+1.3)return 0.;float k=clamp(z/zb,0.,1.4);vec2 ax=A.xy+B.zw*k*k+vec2(sin(z*7.+czas*.5),cos(z*6.-czas*.4))*.028*k*(1.-.5*k);vec2 q=p.xz-ax;float d=length(q),t=atan(q.y,q.x);
 float om=A.w*.001/max(d,A.z);float f=czas*.16,f1=fract(f),f2=fract(f+.5),wg=abs(f1*2.-1.);float a1=t+om*f1*6.2-z*2.5,a2=t+om*f2*6.2-z*2.5;
 #define PR(a,s) vec3(cos(a)*d*s,z*s*.55,sin(a)*d*s)
 float s1=2.2;float n=mix(N(PR(a1,s1)),N(PR(a2,s1)+.5),wg);if(dok)n=n*.68+.32*mix(N(PR(a1,s1*3.7)),N(PR(a2,s1*3.7)+.5),wg);
 float r=leR(z);float x=r>0.?smoothstep(1.12,.78,d/r+(n-.5)*.55):0.;
 float dol=zb-.3*exp(-pow(d/.85,2.))-.05*exp(-d*.3);float ch=smoothstep(dol-.05,dol+.16,z+(n-.5)*.36)*smoothstep(7.,3.5,d);
 float rr=A.z*1.35+.035+z*.7;float hp=.02+.0006*A.w;pyl=B.y*smoothstep(1.25,.35,d/rr+(n-.5)*1.1)*exp(-pow(z/hp,1.5))*smoothstep(-.05,.02,z+.03);
 return max(x,ch);}
void main(){vec4 q=odw*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w);float g=texture2D(gleb,vUv).r;vec4 e=odw*vec4(vUv*2.-1.,g*2.-1.,1.);float tg=g>=1.?1e4:length(e.xyz/e.w);
 float t0=0.,t1=tg;vec3 lo,hi;if(tryb<2.5){vec2 au=A.xy+B.xy*(.26*A.z+A.w*.7);float R=A.w*1.25+1.;lo=vec3(min(A.x,au.x-R)-A.z*.2,D1.x-.4,min(A.y,au.y-R)-A.z*.2);hi=vec3(max(A.x,au.x+R)+A.z*.2,D1.x+A.z*1.1,max(A.y,au.y+R)+A.z*.2);}else{lo=vec3(A.x-7.,D1.x-.05,A.y-7.);hi=vec3(A.x+7.,D1.x+B.x+1.25,A.y+7.);}
 vec3 iv=1./(d+sign(d)*1e-5+1e-7),a=(lo-oko)*iv,b=(hi-oko)*iv,mi=min(a,b),ma=max(a,b);t0=max(max(mi.x,mi.y),max(mi.z,0.));t1=min(min(ma.x,ma.y),min(ma.z,tg));if(t1<=t0){gl_FragColor=vec4(0.);return;}
 float Tr=1.;vec3 c=vec3(0.);float n=float(KROKI),j=kj(ziarno);
 #ifdef TORNADO
 // g\u0119ste pr\xF3bki przy osi leja, rzadkie w chmurze
 vec2 dh=normalize(d.xz+1e-5);float tc=dot(A.xy-oko.xz,dh)/max(length(d.xz),1e-3);tc=clamp(tc,t0,t1);
 for(int i=0;i<KROKI;i++){float u0=float(i)/n*2.-1.,u1=float(i+1)/n*2.-1.;u0=u0*u0*u0*.8+u0*.2;u1=u1*u1*u1*.8+u1*.2;float s0=u0<0.?mix(tc,t0,-u0):mix(tc,t1,u0),s1=u1<0.?mix(tc,t0,-u1):mix(tc,t1,u1);float dt=s1-s0,t=mix(s0,s1,j);vec3 p=oko+d*t;float py;float x=gT(p,true,py);
  if(x+py>.004){float z=p.y-D1.x;float py2;float sw=gT(p+slon*.09,false,py2)+py2*.7;float li=exp(-sw*1.5)*.75+.25;float wys=smoothstep(0.,B.x*1.1,z);vec3 kl=mix(vec3(.062,.066,.068),vec3(.024,.03,.034),wys)*(li*1.5+.12);kl+=C1.w*vec3(.75,.8,1.)*exp(-length(p-C1.xyz)*1.3);vec3 kp=vec3(.12,.07,.038)*(li*.95+.2);float s=x*26.+py*12.;vec3 k=(kl*x*26.+kp*py*12.)/s;float a=1.-exp(-s*dt);float f=1.-exp(-pow(t*gest,1.5));k=mix(k,niebo(normalize(vec3(d.x,.03,d.z))),f);c+=Tr*a*k;Tr*=1.-a;if(Tr<.015)break;}}
 #else
 float dt=(t1-t0)/n;for(int i=0;i<KROKI;i++){float t=t0+(float(i)+j)*dt;vec3 p=oko+d*t;float x=gW(p,true);if(x>.003){float cs=gW(p+slon*A.z*.035,false)*.9+gW(p+slon*A.z*.1,false)*1.3+gW(p+slon*A.z*.22,false)*1.1;float li=exp(-cs*1.05);float k=clamp((p.y-D1.x)/A.z,0.,1.);vec3 al=mix(vec3(.075,.064,.057),vec3(.25,.232,.215),smoothstep(.05,.95,k));vec3 kk=al*(vec3(1.3,1.1,.88)*li*1.5+gora*.4+mgla*.13);
   float ry=length(p.xz-A.xy);kk+=vec3(1.,.27,.05)*exp(-(p.y-D1.x)*.85-ry*1.1)*B.z*1.6;kk+=C1.w*vec3(.62,.68,1.)*exp(-length(p-C1.xyz)*.75/(.25+A.z*.03));float s=x*(5.5/(.5+A.z*.055));float a=1.-exp(-s*dt);float f=1.-exp(-pow(t*gest*.8,1.5));kk=mix(kk,niebo(normalize(vec3(d.x,max(d.y,.02),d.z))),f*.85);c+=Tr*a*kk;Tr*=1.-a;if(Tr<.015)break;}}
 #endif
 float al=1.-Tr;gl_FragColor=vec4(al>.001?ton(c/al)*al:vec3(0.),al);}`,Nw=`attribute vec3 poz;attribute vec4 cechy;uniform vec4 slad;uniform vec2 slad2;uniform float czas,v,y0;varying vec3 vN,vP,vK;attribute vec3 kol;
void main(){vec2 k=slad.zw-slad.xy;float L=max(length(k),1e-4);k/=L;vec2 q=poz.xz-slad.xy;float al=dot(q,k),po=abs(dot(q,vec2(-k.y,k.x)));float w=v*min(1.,slad2.x/max(po,1e-3));float zn=smoothstep(-.02,.1,L-al)*step(0.,al)*smoothstep(cechy.w-4.,cechy.w+8.,w);float cs=cos(cechy.x),sn=sin(cechy.x);vec3 p=position*vec3(cechy.y,cechy.z,cechy.y);p.y*=1.-.93*zn;p.xz*=1.+zn*.5;p=vec3(p.x*cs-p.z*sn,p.y,p.x*sn+p.z*cs);
 float dd=length(poz.xz-slad.zw);float ugi=(1.-zn)*min(.6,v*.006*slad2.x/max(dd,slad2.x))*(1.+.3*sin(czas*9.+poz.x*40.));if(cechy.w<46.)p.xz+=normalize(vec2(-(poz.z-slad.w),poz.x-slad.z)+1e-5)*p.y*ugi;
 vN=vec3(normal.x*cs-normal.z*sn,normal.y,normal.x*sn+normal.z*cs);vK=mix(kol*(normal.y>.4?.75:1.),vec3(.2,.14,.09),zn*.8);vec3 P=p+poz;vP=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,Uw=`precision highp float;varying vec3 vN,vP,vK;uniform vec3 oko;uniform float gest;${lo}${Yn}void main(){vec3 n=normalize(vN);vec3 c=vK*(max(dot(n,slon),0.)*.95+.3+.15*n.y);float D=length(vP-oko);c=mix(c,niebo(normalize(vec3(vP.x-oko.x,.02,vP.z-oko.z))),1.-exp(-pow(D*gest,1.5)));gl_FragColor=vec4(ton(c),1.);}`,Fw="attribute vec4 los;uniform vec4 slad;uniform vec2 slad2;uniform float czas,v,y0,px,zb;varying float vA;varying vec3 vK;void main(){float zy=fract(czas*(.035+.05*los.w)+los.x);float h=zy*zb*(.25+.75*los.y)*min(1.,v/95.);float r=slad2.x*(.35+los.z*1.9+h*.9);float a=los.x*40.+czas*v*.001/max(r,slad2.x)*1.4;vec3 p=vec3(slad.z+cos(a)*r,y0+h+.004,slad.w+sin(a)*r);vA=smoothstep(0.,.08,zy)*smoothstep(1.,.75,zy)*step(los.w,(v-24.)/70.);vK=mix(vec3(.16,.12,.09),vec3(.42,.38,.33),step(.72,los.y));vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*(.0035+.009*pow(los.w,5.))/-q.z,1.,14.);if(vA<.01)gl_Position=vec4(3.);}",lv="precision mediump float;varying float vA;varying vec3 vK;void main(){vec2 p=gl_PointCoord*2.-1.;if(abs(p.x)+abs(p.y)*.7>1.)discard;gl_FragColor=vec4(vK,vA);}",Ow="attribute vec4 los;uniform float czas,moc,px;uniform vec3 zr;varying vec3 vK;void main(){float T=1.6+los.x*2.6,t=fract(czas/T*.5+los.y)*T*2.;float vy=(.1+.3*los.z)*moc,a=los.w*6.2832,vr=(.012+.075*los.x)*moc;vec3 p=zr+vec3(cos(a)*vr*t,vy*t-.055*t*t,sin(a)*vr*t);vK=mix(vec3(1.,.72,.3),vec3(.85,.13,.02),smoothstep(0.,T*1.2,t))*step(.01,moc);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*.022/-q.z,1.5,7.);if(moc<.01||p.y<zr.y-.35)gl_Position=vec4(3.);}",kw=`precision highp float;varying vec2 vUv;uniform float moc,czas,asp;${qi}void main(){vec2 p=(vUv-.5)*vec2(asp,1.);float r=length(p);float n=fbm(p*3./(1.+czas*.0)+vec2(czas*.12,0.)),m=fbm(p*1.3-czas*.07+n);float a=clamp(moc*1.75-.75+(m-.45)*1.5*(1.-moc*.6)+moc*moc*.5,0.,1.);gl_FragColor=vec4(mix(vec3(.72,.77,.83),vec3(.97,.97,.96),n*.9+.25),a);}`;function cv(){let t=new Uint8Array(262144),e=12345,n=()=>(e=e*48271%2147483647)/2147483647,i=l=>{let c=new Float32Array(l**3*3);for(let h=0;h<c.length;h++)c[h]=n();return(h,d,u)=>{let f=h*l,p=d*l,v=u*l,g=f|0,m=p|0,_=v|0,M=9;for(let y=-1;y<2;y++)for(let A=-1;A<2;A++)for(let b=-1;b<2;b++){let x=(g+y+l)%l,S=(m+A+l)%l,I=(_+b+l)%l,E=((x*l+S)*l+I)*3,z=g+y+c[E]-f,k=m+A+c[E+1]-p,F=_+b+c[E+2]-v,G=z*z+k*k+F*F;G<M&&(M=G)}return 1-Math.min(1,Math.sqrt(M))}},r=i(4),a=i(8),o=i(15);for(let l=0,c=0;c<64;c++)for(let h=0;h<64;h++)for(let d=0;d<64;d++)t[l++]=255*Math.min(1,(r(d/64,h/64,c/64)*.58+a(d/64,h/64,c/64)*.28+o(d/64,h/64,c/64)*.14)*1.12);return t}var Bw=()=>new Promise(s=>{let t=()=>s(cv());try{let e=URL.createObjectURL(new Blob([`postMessage((${cv})())`],{type:"text/javascript"})),n=new Worker(e);n.onmessage=i=>{s(i.data),n.terminate(),URL.revokeObjectURL(e)},n.onerror=t}catch{t()}});function Gw(s){let e=new ls(s,64,64,64);return e.format=Xs,e.minFilter=e.magFilter=Ue,e.wrapS=e.wrapT=e.wrapR=Fi,e.unpackAlignment=1,e.needsUpdate=!0,e}function hv(s,t,e){let n=new je(42,1,.01,400),i=new Tn(2,2),r=t?320:640,a=t?256:512,o={},l={k:null,sila:0,t:0,faza:0,info:{},blysk:0,tb:0},c,h,d,u=null,f=1,p=1,v=1,g=0,m=Bw(),_=()=>new Promise(C=>setTimeout(C,30)),M=new Tn(1,1,r-1,r-1),y=C=>Object.fromEntries(Object.entries(C).map(([D,Y])=>[D,{value:Y}])),A=(C,D,Y={})=>{let it=new xe(i,new on({vertexShader:Aw,fragmentShader:C,uniforms:D,depthTest:!1,depthWrite:!1,...Y}));it.frustumCulled=!1;let rt=new Ze;return rt.add(it),rt.m=it.material,rt},b=A("uniform sampler2D a;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(a,vUv).rgb,1.);}",y({a:null})),x=A("uniform sampler2D a;varying vec2 vUv;void main(){gl_FragColor=texture2D(a,vUv);}",y({a:null}),{transparent:!0,blending:Gs,blendSrc:Ir,blendDst:Hs}),S=A(kw,y({moc:0,czas:0,asp:1}),{transparent:!0}),I=async(C,D)=>{let Y=await fetch(C);if(!Y.ok)throw Error("Brak pliku "+C);return createImageBitmap(await Y.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...D})};async function E(C){return o[C]?o[C]:o[C]=(async()=>{let D=Ri[C],[Y,it]=await Promise.all([I(`miejsca/${D.p}-w.webp`),I(`miejsca/${D.p}${t?"-m":""}.webp`,{imageOrientation:"flipY"})]),rt=Y.width,Et=new OffscreenCanvas(rt,rt),B=Et.getContext("2d",{willReadFrequently:!0});B.drawImage(Y,0,0);let lt=B.getImageData(0,0,rt,rt).data,xt=new Float32Array(rt*rt),_t=new Uint16Array(rt*rt);for(let K=0;K<rt;K++)for(let at=0;at<rt;at++){let ut=(K*rt+at)*4,wt=(lt[ut]*256+lt[ut+1])/65535*1800-200;xt[(rt-1-K)*rt+at]=wt,_t[(rt-1-K)*rt+at]=ks.toHalfFloat(wt)}let st=new tn(_t,rt,rt,Xs,yn);st.minFilter=st.magFilter=Ue,st.needsUpdate=!0;let yt=new Ve(it);yt.flipY=!1,yt.colorSpace=un,yt.anisotropy=e,yt.generateMipmaps=!0,yt.minFilter=On,yt.needsUpdate=!0,s.initTexture(yt),s.initTexture(st);let ee=await m;c??=Gw(ee),s.initTexture(c),await _();let Tt=k(C,D,st,yt,xt,rt);await _();let Ct=(K,at)=>{s.setRenderTarget(at);let ut=s.compileAsync(K,n);return s.setRenderTarget(null),ut},Qt=Tt.p&&[Tt.p.m1,Tt.p.m2].map(K=>{let at=new Ze;return at.add(new xe(i,K)),Ct(at,Tt.p.a)});return await Promise.all([Ct(Tt.niebo,h),Ct(Tt.s,h),Ct(Tt.s2,h),...Tt.obl?[Ct(Tt.obl,d)]:[],...Qt||[],Ct(b,null),Ct(x,null),Ct(S,null)]),await _(),Tt.w=xt,Tt.n=rt,X(Tt,0,[0,3,0]),Q(Tt,n),Tt})().catch(D=>{throw delete o[C],D})}let z=(C,D,Y)=>{let it=C.M,rt=Math.min(C.n-1,Math.max(0,Math.round((D/it.km+.5)*C.n))),Et=Math.min(C.n-1,Math.max(0,Math.round((.5-Y/it.km)*C.n)));return Math.max(0,C.w[Et*C.n+rt])/1e3*C.przew};function k(C,D,Y,it,rt,Et){let B={k:C,M:D,w:rt,n:Et,przew:C==="tsunami"?2:1,s:new Ze,s2:new Ze},lt={tsunami:1,wulkan:2,tornado:3}[C],xt={slon:hm(D.slon).normalize(),mgla:hm(D.mgla),gora:hm(D.gora),burza:C==="tornado"?1:0},_t=B.wsp=y({...xt,W:Y,Z:it,S:null,km:D.km,przew:B.przew,gest:D.gest,tryb:lt,czas:0,oko:new P,popiol:0,kropW:Et,kropS:a,slad:new ge,slad2:new ot(.1,1),wiatr:new ge(D.og[0],D.og[1],.86,.5),odw:new ne,v:0,y0:0,px:1,zb:.6,moc:0,zr:new P});B.niebo=A(zw,_t);let st=(K,at,ut={})=>new on({vertexShader:K,fragmentShader:at,uniforms:_t,...ut}),yt=(K,at=B.s)=>(K.frustumCulled=!1,at.add(K),K);yt(new xe(M,st(Ew,Rw))),lt<3&&yt(new xe(M,st(Cw,Pw,{transparent:!0,side:_n})),B.s2);let ee=yt(new xe(new Tn(1,1,1,1).rotateX(-Math.PI/2),st(Iw,Lw,{transparent:!0,depthWrite:!0})),B.s2);ee.scale.set(D.km*9,1,D.km*9),ee.position.y=C==="wulkan"?.42:C==="tsunami"?.3:.5,B.mg=ee;let Tt=K=>{let at=K;return()=>(at=at*48271%2147483647)/2147483647},Ct=Tt(77),Qt=(K,at,ut)=>{let wt=new se,pt=new Float32Array(K*4).map(Ct);wt.setAttribute("position",new he(new Float32Array(K*3),3)),wt.setAttribute("los",new he(pt,4)),yt(new ai(wt,at),ut)};if(lt===1&&(B.p=new oo(s,a,D.km*1e3/a,Y,{brzeg:!0,cfl:42,lim:26,man:.026})),lt===2){B.p=new oo(s,a,D.km*1e3/a,Y,{mokro:!1,g:5.2,cfl:105,lim:125,man:.014,mu:.025,zanik:.0015});let K=-1,[at,ut]=D.og;for(let wt=0;wt<Et;wt+=1)for(let pt=0;pt<Et;pt++){let qt=((pt+.5)/Et-.5)*D.km,Ht=(.5-(wt+.5)/Et)*D.km;Math.hypot(qt-at,Ht-ut)<1.6&&rt[wt*Et+pt]>K&&(K=rt[wt*Et+pt],B.szcz=[qt,Ht])}B.y0=K/1e3-.12,_t.zr.value.set(at,B.y0,ut),Qt(t?500:1400,st(Ow,lv.replace("varying float vA;","").replace("vA)","1.)"),{transparent:!0,blending:Bs,depthWrite:!1}),B.s2)}if(lt===3){let K=new Bi(1,1,1).translate(0,.5,0),at=new Sr(.5,1).translate(0,.55,0),ut=(pt,qt,Ht)=>{let te=new Rr;te.index=pt.index,te.setAttribute("position",pt.attributes.position),te.setAttribute("normal",pt.attributes.normal);let oe=new Float32Array(qt*3),ue=new Float32Array(qt*4),N=new Float32Array(qt*3);for(let ze=0;ze<qt;ze++){let[le,Te,Mt]=Ht(ze);le[1]=z(B,le[0],le[2])-5e-4,oe.set(le,ze*3),ue.set(Te,ze*4),N.set(Mt,ze*3)}te.setAttribute("poz",new Un(oe,3)),te.setAttribute("cechy",new Un(ue,4)),te.setAttribute("kol",new Un(N,3)),te.instanceCount=qt,yt(new xe(te,st(Nw,Uw)))},wt=Array.from({length:150},()=>{let pt=(Ct()-.5)*11,qt=(Ct()-.5)*7;return[pt,qt,Ct()*6.28]});ut(K,640,pt=>{let qt=wt[pt%150],Ht=Ct()*6.28,te=.012+Ct()*.05,oe=pt<150?.016:.008+Ct()*.016,ue=Ct();return[[qt[0]+Math.cos(Ht)*te,0,qt[1]+Math.sin(Ht)*te],[qt[2]+(Ct()<.5?0:1.571),oe,.0055+Ct()*.004,50+Ct()*26],ue<.35?[.8,.78,.72]:ue<.6?[.55,.2,.14]:[.5,.5,.48]]}),ut(at,t?1500:5200,pt=>{let qt=wt[pt%150],Ht=pt<1500,te=Ct()*6.28,oe=.03+Ct()**2*.13,ue=.007+Ct()*.009,N=.6+Ct()*.5;return[[Ht?qt[0]+Math.cos(te)*oe:(Ct()-.5)*14,0,Ht?qt[1]+Math.sin(te)*oe:Math.round((Ct()-.5)*11)*.805+(Ct()-.5)*.02],[te,ue,ue*1.25,32+Ct()*13],[.055*N,.088*N,.032*N]]}),Qt(t?1500:5e3,st(Fw,lv,{transparent:!0,depthWrite:!1}),B.s2)}return lt>1&&(B.obl=A(Dw,{..._t,...y({gleb:null,szum:null,ziarno:0,A:new ge,B:new ge,C1:new ge,D1:new ge})},{defines:{KROKI:lt===3?t?44:84:t?44:96,...lt===3?{TORNADO:1}:{}}}),B.obl.m.uniforms.szum.value=c),B.t=0,B.sim=0,B.sila=0,B.x=0,B.wsp=_t,B}function F(C){C.t=0,C.sim=0,C.popiol=0,C.hc=0,C.p?.zero(),C.info={},C.odczyt=null}function G(C,D){let Y=o[C+"_"];l.zadana=D,Y&&(Y.sila=D)}function X(C,D,Y){let it=C.wsp,rt=C.k,Et=C.sila;if(C.x+=D,it.czas.value=C.x,it.oko.value.set(...Y),l.blysk*=Math.exp(-D*9),rt==="tsunami"){let B=C.t>3400?0:58;C.sim=B;let lt=D*B;C.t+=lt,lt&&C.p.krok(lt,(xt,_t)=>{xt.fala.value=Et,xt.tt.value=_t},t?8:12),it.S.value=C.p.tex}else if(rt==="wulkan"){C.sim=22,C.t+=D*22;let B=of(Et),lt=Et>2.2;C.hc+=((Et<.05?.3:B)*(1-Math.exp(-C.t/170))-C.hc)*Math.min(1,D*1.6),C.popiol=Math.min(1,(C.popiol||0)+D*Math.max(0,Et-2.5)*.012),it.popiol.value=C.popiol,it.moc.value=Math.min(1.5,Et*.3),C.p.krok(D*22,(yt,ee)=>yt.zr.value.set(...ov(Et,C.M,ee)),t?8:14),it.S.value=C.p.tex;let xt=C.obl.m.uniforms,_t=it.wiatr.value,st=Math.max(.5,C.hc*.2+(C.hc>7?Math.min(1.05,.2+(C.t/1100)**.6)*C.hc*.7:0));if(xt.A.value.set(C.M.og[0],C.M.og[1],C.hc,st),xt.B.value.set(_t.z*.75,_t.w*.75,Math.min(1.2,Et*.3),Math.min(1,.16+Et*.4)),xt.D1.value.set(C.y0,C.x,0,0),Et>3.4&&Math.random()<D*(Et-2.8)*.55){l.blysk=1.6;let yt=C.hc*(.08+Math.random()*.55);xt.C1.value.set(C.M.og[0]+(Math.random()-.5)*yt*.25+_t.z*yt*.1,C.y0+yt,C.M.og[1]+(Math.random()-.5)*yt*.25,0)}xt.C1.value.w=l.blysk}else{C.sim=1,C.t+=D;let B=150,lt=C.t%B/B,xt=-4.2+8.4*lt,_t=C.obl.m.uniforms,st=[xt,Math.sin(xt*.55)*.5+.2],yt=Et*Gc(0,.045,lt)*Gc(1,.965,lt),ee=vo(Et)/1e3,Tt=[-4.2,Math.sin(-4.2*.55)*.5+.2];C.poz=st,C.rc=ee;let Ct=z(C,...st);C.y=C.y==null||!D?Ct:C.y+(Ct-C.y)*Math.min(1,D*2),it.y0.value=C.y,it.slad.value.set(st[0]-9*(st[0]-Tt[0])/9,Tt[1]+(st[1]-Tt[1])*0,st[0],st[1]),it.slad2.value.set(ee,Math.min(1,Math.max(0,(Et-30)/30))),it.v.value=yt,_t.A.value.set(st[0],st[1],ee,yt),_t.B.value.set(.62,Math.min(1.2,Math.max(0,yt-22)/55),-.16,.1),_t.D1.value.set(C.y,0,0,0),Math.random()<D*.22&&(l.blysk=1.1,_t.C1.value.set(st[0]+(Math.random()-.5)*6,C.y+.9,st[1]+(Math.random()-.5)*6,0)),_t.C1.value.w=l.blysk}if(C.p&&C.x-(C.xo||0)>1.1&&!C.czyta&&D){C.xo=C.x,C.czyta=!0;let B=C.t;C.p.czytaj().then(lt=>{let xt=0,_t=0,st=0,yt=(C.M.km/a)**2;for(let ee=2;ee<a-2;ee++)for(let Tt=2;Tt<a-2;Tt++){let Ct=(ee*a+Tt)*4,Qt=C.w[((ee+.5)/a*C.n|0)*C.n+((Tt+.5)/a*C.n|0)];if(Qt>.5&&lt[Ct+3]>.3){xt+=yt,rt==="tsunami"&&Qt+lt[Ct]>_t&&lt[Ct]>.3&&(_t=Qt+lt[Ct]);let K=Math.hypot(((Tt+.5)/a-.5)*C.M.km-C.M.og[0],(.5-(ee+.5)/a)*C.M.km-C.M.og[1]);K>st&&(st=K)}}if(C.info={km:xt,mx:Math.max(C.info.mx||0,_t),dal:st,t:B},rt==="wulkan")for(let[ee,Tt,Ct]of[["Pompeje",7.3,4.5],["Neapol",-11.8,-7]]){let Qt=Math.round((Tt/C.M.km+.5)*a),K=Math.round((.5-Ct/C.M.km)*a),at=lt[(K*a+Qt)*4+3]>.3;C.dot??={},B<40&&(C.dot={}),at&&!C.dot[ee]&&(C.dot[ee]=B)}C.czyta=!1}).catch(()=>C.czyta=!1)}}function Q(C,D){let Y=C.wsp;if(!h)return;C.wsp.px.value=p*v/(2*Math.tan(D.fov*Math.PI/360));let it=new ne().copy(D.projectionMatrix).invert();it.premultiply(new ne().makeRotationFromQuaternion(D.quaternion)),Y.odw.value.copy(it),s.setRenderTarget(h),s.clear(),s.render(C.niebo,D),s.render(C.s,D),C.s2.children.forEach((rt,Et)=>rt.renderOrder=Et),s.render(C.s2,D),C.obl&&(s.setRenderTarget(d),s.setClearColor(0,0),s.clear(),C.obl.m.uniforms.gleb.value=h.depthTexture,s.render(C.obl,D),s.setClearColor(0,1)),s.setRenderTarget(null),s.clear(),b.m.uniforms.a.value=h.texture,s.render(b,D),C.obl&&(x.m.uniforms.a.value=d.texture,s.render(x,D))}function q(C,D,Y){f=C,p=D,v=Y;let it=Math.max(2,C*Y|0),rt=Math.max(2,D*Y|0);if(h&&h.width===it&&h.height===rt)return;h?.dispose(),d?.dispose(),h=new We(it,rt,{samples:t?2:4,depthTexture:new oi(it,rt,Bn)});let Et=t?.42:.5;d=new We(Math.max(2,it*Et|0),Math.max(2,rt*Et|0),{depthBuffer:!1}),S.m.uniforms.asp.value=C/D}return{rozgrzej:()=>Promise.all([S,b,x].map(C=>s.compileAsync(C,n))),zrodlo:ov,MIEJSCA:Ri,st:l,cam:n,welon:S,rozmiar:q,wczytaj:E,wys:z,zeruj:F,rysuj:Q,ruszaj:X,obiekt:C=>u?.k===C?u:null,ustawAkt:C=>{u=C},get akt(){return u},Plyn:oo,T:kc,klatka(C,D,Y,it,rt,Et,B){u=C;let lt=C.M,xt=10**(Y-3),_t=C.k==="tornado"&&C.poz?C.poz:lt.og,st=rt+(1.36-rt)*Gc(lt.L+.35,5.45,Y);if(C.k==="tornado"){C.kx=C.kx??_t[0];let at=Math.min(1,D*1.2)||1;Math.abs(_t[0]-C.kx)>2&&(C.kx=_t[0],C.kz=_t[1]),C.kx+=(_t[0]-C.kx)*at,C.kz=(C.kz??_t[1])+(_t[1]-(C.kz??_t[1]))*at}let yt=C.k==="tornado"?C.kx:_t[0],ee=C.k==="tornado"?C.kz:_t[1],Tt=z(C,yt,ee)*(C.k==="wulkan"?.3:1)+lt.oh*(1-Gc(lt.L+.3,5.4,Y))*(C.k==="wulkan"?.45+.55*Math.min(1,(C.hc||0)/26):1),Ct=Math.cos(st),Qt=[yt+xt*Ct*Math.cos(it),Tt+xt*Math.sin(st),ee-xt*Ct*Math.sin(it)];C.k==="tornado"&&(Qt[1]=Math.max(Qt[1]-lt.oh*.8,0));let K=z(C,Qt[0],Qt[2])+(C.k==="tornado"?.035:.16);Qt[1]<K&&(Qt[1]=K),X(C,D,Qt),n.fov=Et,n.aspect=f/p,n.position.set(...Qt),n.up.set(0,1,0),st>1.3&&n.up.set(-Math.cos(it)*.3,1,Math.sin(it)*.3).normalize(),n.lookAt(yt,Tt,ee),n.near=C.k==="tornado"?.012:.05,n.far=Math.max(400,xt*4),B[0]||B[1]?n.setViewOffset(f,p,-B[0]*f,-B[1]*p,f,p):n.clearViewOffset(),n.updateProjectionMatrix(),n.updateMatrixWorld(),n.position.set(...Qt),Q(C,n)},rzut(C,D,Y){let it=new P(C,D,Y).project(n);return it.z>1||it.z<-1?null:[(it.x*.5+.5)*f,(.5-it.y*.5)*p,1]},welonRys(C,D){S.m.uniforms.moc.value=C,S.m.uniforms.czas.value=D,s.render(S,n)}}}var{AU:co,PC:kd,RAD:Zn}=Vr,Vc=kd*1e3,ke=s=>new P(...s),um=Math.log10,Pe=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Yi={blending:Bs,transparent:!0,depthWrite:!1},Mn={slonce:{n:"S\u0142o\u0144ce",R:6957e5,ob:609,b:[286.13,63.87],k:[1,.86,.6]},merkury:{n:"Merkury",R:2439700,ob:1407.6,b:[281,61.4],k:[.78,.7,.62]},wenus:{n:"Wenus",R:6051800,ob:-5832,b:[272.8,67.2],k:[1,.88,.64]},ziemia:{n:"Ziemia",R:6371e3,k:[.45,.68,1]},mars:{n:"Mars",R:3389500,ob:24.62,b:[317.7,52.9],k:[1,.5,.3]},jowisz:{n:"Jowisz",R:69911e3,ob:9.93,b:[268.06,64.5],k:[.95,.78,.58]},saturn:{n:"Saturn",R:58232e3,ob:10.66,b:[40.59,83.54],k:[.95,.85,.6]},uran:{n:"Uran",R:25362e3,ob:-17.24,b:[257.31,-15.18],k:[.6,.88,.92]},neptun:{n:"Neptun",R:24622e3,ob:16.11,b:[299.4,42.95],k:[.4,.55,1]},ksiezyc:{n:"Ksi\u0119\u017Cyc",R:1737400,k:[.85,.84,.8]}},Hc=Object.keys(Mn),Ys=s=>ke(pi(s)),Bd=(s,t)=>{let e=t.clone().normalize(),n=new P().crossVectors(s,e).normalize(),i=new P().crossVectors(e,n);return new Oe().setFromRotationMatrix(new ne().makeBasis(i,e,n))},Vw=new Oe,Wc=Bd(Ys(Li),Ys(Ji)),Gd=Bd(Ys([1,0,0]),Ys(Qs([0,0,1]))),Hw=(s,t)=>Bd(Ys($i(s+90,0)),Ys($i(s,t)));async function uv(s,t,e,n){let i=new Oc({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1});i.autoClear=!1,i.setClearColor(0,1);let r=i.capabilities.maxTextureSize,a=Math.min(8,i.capabilities.getMaxAnisotropy()),o=new je(42,1,.01,2e3),l=new tn(new Uint8Array([0,0,0,255]),1,1);l.needsUpdate=!0;let c=0,h=0;async function d($,j=!0){h++;let Yt=await fetch("mapy/"+$+".webp");if(!Yt.ok)throw Error("Brak mapy "+$);let ce=await createImageBitmap(await Yt.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),$t=new Ve(ce);return $t.flipY=!1,$t.colorSpace=j?un:hi,$t.anisotropy=a,$t.wrapS=Fi,$t.generateMipmaps=!0,$t.minFilter=On,$t.needsUpdate=!0,i.initTexture($t),c++,n?.(c/h),$t}let u=($,j,Yt,ce={})=>new on({vertexShader:$,fragmentShader:j,uniforms:Yt,...ce}),f=$=>Object.fromEntries(Object.entries($).map(([j,Yt])=>[j,{value:Yt}])),p=new us(1,e?96:160,e?64:100),v=new Tn(2,2),g=new us(10,32,16),m=e?1024:2048,_=new We(m,m,{generateMipmaps:!0,minFilter:On,anisotropy:a,depthBuffer:!1});{let $=new Ze,j=new xe(v,u(lm,Bx,{},{depthTest:!1,blending:qn}));j.frustumCulled=!1,$.add(j),i.setRenderTarget(_),i.render($,o),i.setRenderTarget(null),j.material.dispose()}let M=new ae().setFromMatrix4(new ne().makeRotationFromQuaternion(Wc.clone().invert())),y=new P(-8.2,.02,0),A=f({mapa:_.texture,oko:y.clone(),uklad:M,sila:1,ziarno:0,surowe:!1}),b=u(cm,Gx,A,{side:ln,depthTest:!1,depthWrite:!1,defines:{KROKI:e?34:56}}),x=new xe(g,b),S=new Ze;x.frustumCulled=!1,S.add(x);let I=new qs(e?768:1280,{type:yn,generateMipmaps:!1}),E=new ps(.1,100,I);b.defines.KROKI=120,A.surowe.value=!0,E.update(i,S),A.surowe.value=!1,b.defines.KROKI=e?34:56,b.needsUpdate=!0;let z=f({kub:I.texture,moc:1}),k=new Ze,F=new xe(g,u(cm,Vx,z,{side:ln,depthTest:!1,depthWrite:!1,transparent:!0,blending:Gs,blendSrc:Ir,blendDst:Hs}));F.frustumCulled=!1,k.add(F);let G=new We(4,4,{depthBuffer:!1}),X=new Ze,Q=new xe(v,u(lm,"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);}",f({t:G.texture}),{depthTest:!1,depthWrite:!1}));Q.frustumCulled=!1,X.add(Q);let q=($,j)=>{let Yt=new Float32Array($*3),ce=new Float32Array($*3),$t=new Float32Array($);for(let de=0;de<$;de++){let[Be,Me,Ye]=j(de);Yt.set(Be,de*3),ce.set(Me,de*3),$t[de]=Ye}let pe=new se;return pe.setAttribute("position",new he(Yt,3)),pe.setAttribute("kolor",new he(ce,3)),pe.setAttribute("roz",new he($t,1)),pe},C=7,D=()=>(C=C*16807%2147483647,C/2147483647),Y=()=>Math.sqrt(-2*Math.log(D()+1e-9))*Math.cos(6.2832*D()),it=($,j,Yt)=>{let ce=new ai($,u(Xx,Fd,f({oko:new P,px:1,moc:1,skala:1,maks:Yt}),{...Yi,depthTest:!1}));return ce.frustumCulled=!1,j.add(ce),ce},rt=new Ze,Et=it(q(e?28e3:7e4,()=>{let $,j;for(;;){if($=-Math.log(1-D())*4.6,$>16)continue;j=D()*6.2832;let de=j+Math.log(Math.max($,.3)/4)/Math.tan(.27),Be=Math.pow(.5+.5*Math.cos(2*de+.55),3)+.55*Math.pow(.5+.5*Math.cos(2*de+3.69),5);if(D()<.1+Be||$<2.4)break}let Yt=D(),ce=$<3||D()<.45,$t=ce?[1,.78,.52]:[.6,.76,1],pe=.1+.5*Yt**5;return[[$*Math.cos(j)+Y()*.22,Y()*(.09+($<2.6?.4*(1-$/2.6):0)),-($*Math.sin(j))+Y()*.22],$t.map(de=>de*pe),.35+1.4*Yt**8]}),rt,14);Et.quaternion.copy(Wc),Et.material.vertexShader=Et.material.vertexShader.replace("viewMatrix*vec4(d,0.)","viewMatrix*vec4(mat3(modelMatrix)*d,0.)");let B=new Ze,lt=[],xt=new vr(new Tn(1,1),u("varying vec2 vUv;varying vec3 vC;attribute vec3 kol;void main(){vUv=uv;vC=kol;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*instanceMatrix*vec4(position,1.);}","precision mediump float;varying vec2 vUv;varying vec3 vC;uniform float moc;void main(){float r=length(vUv*2.-1.);if(r>1.)discard;gl_FragColor=vec4(vC*(exp(-r*4.5)*.75+exp(-r*16.)*.8)*(1.-r)*moc,1.);}",f({moc:1}),{...Yi,depthTest:!1,side:_n}),e?500:1100);{let $=new Float32Array(xt.count*3),j=new Re;for(let Yt=0;Yt<xt.count;Yt++){let ce=ke([Y(),Y(),Y()]).normalize(),$t=.035+.22*D()**9;j.position.copy(ce).multiplyScalar(8),j.lookAt(0,0,0),j.rotateZ(D()*6.3),j.scale.set($t,$t*(.22+.7*D()),1),j.updateMatrix(),xt.setMatrixAt(Yt,j.matrix);let pe=D(),de=.25+.75*D()**2;$.set([de*(.7+.3*pe),de*.75,de*(1-.45*pe)],Yt*3)}xt.geometry.setAttribute("kol",new Un($,3)),xt.frustumCulled=!1,B.add(xt)}let _t=Ys($i(10.68,41.27)).multiplyScalar(780*Vc),st=new xe(new Tn(1,1),u("varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*modelMatrix*vec4(position,1.);}","precision mediump float;uniform sampler2D t;uniform float moc;varying vec2 vUv;void main(){vec4 c=texture2D(t,vUv);float r=length(vUv-.5)*36.;vec3 k=c.rgb*(1.-c.a*.6)*2.4+vec3(1.,.78,.5)*exp(-r*.8)*1.3;gl_FragColor=vec4(k*moc*smoothstep(18.,13.,r),1.);}",f({t:_.texture,moc:1}),{...Yi,depthTest:!1,side:_n}));st.frustumCulled=!1,B.add(st);let yt=t.gwiazdy,ee=yt.length/5,Tt=new Float32Array(ee*3),Ct=new Float32Array(ee),Qt=new Float32Array(ee);for(let $=0;$<ee;$++)Tt.set(pi(Qs([yt[$*5],yt[$*5+1],yt[$*5+2]])),$*3),Ct[$]=yt[$*5+3],Qt[$]=yt[$*5+4];let K=new se;K.setAttribute("position",new he(Tt,3)),K.setAttribute("mag",new he(Ct,1)),K.setAttribute("ci",new he(Qt,1));let at=new Ze,ut=new ai(K,u(Hx,Wx,f({zero:2.2,oko:new P,px:1,moc:1}),{...Yi,depthTest:!1}));ut.frustumCulled=!1,at.add(ut);let wt=new Ze,pt=($,j)=>{let Yt=new se,ce=[0,1,2,3].map(()=>new Float32Array($));for(let pe=0;pe<$;pe++)j(pe).forEach((de,Be)=>ce[Be][pe]=de);Yt.setAttribute("position",new he(new Float32Array($*3),3)),["a","faza","wys","jas"].forEach((pe,de)=>Yt.setAttribute(pe,new he(ce[de],1)));let $t=new ai(Yt,u(qx,Fd,f({oko:new P,px:1,moc:1,skala:1,lata:0}),{...Yi,depthTest:!1}));return $t.frustumCulled=!1,wt.add($t),$t},qt=pt(e?3500:8e3,()=>{let $;do $=2.75+Y()*.33;while($<2.06||$>3.4||[2.5,2.82,2.96].some(j=>Math.abs($-j)<.022));return[$,D()*6.2832,Y()*.09*$,.8*D()**5]}),Ht=pt(e?3500:9e3,()=>{let $=42.5+Y()*3.6+(D()<.15?D()*25:0);return[Math.max(33,$),D()*6.2832,Y()*.09*$,.7*D()**5]}),te=it(q(e?5e3:12e3,()=>{let $=ke([Y(),Y(),Y()]).normalize(),j=2500*Math.exp(D()*3.6),Yt=D();return[[$.x*j,$.y*j,$.z*j],[.5,.62,.8].map(ce=>ce*(.16+.5*Yt**6)),1]}),wt,1),oe=($,j,Yt={})=>{let ce=new se,$t=new Float32Array($*6),pe=new Float32Array($*6),de=new Float32Array($*2),Be=new Float32Array($*2),Me=[];for(let Dn=0;Dn<$;Dn++)if(de[Dn*2]=-1,de[Dn*2+1]=1,Dn<$-1){let en=Dn*2;Me.push(en,en+1,en+2,en+1,en+3,en+2)}ce.setAttribute("position",new he($t,3)),ce.setAttribute("nast",new he(pe,3)),ce.setAttribute("bok",new he(de,1)),ce.setAttribute("udz",new he(Be,1)),ce.setIndex(Me);let Ye=new xe(ce,u(Yx,Zx,f({oko:new P,skala:1,grub:1.2,ekran:new ot(1,1),kolor:ke(j),moc:1,ogon:0,kresk:0}),{...Yi,depthTest:!!Yt.gleb,side:_n}));return Ye.frustumCulled=!1,Ye.ustaw=Dn=>{let en=Dn(0);for(let mn=0;mn<$;mn++){let ys=mn<$-1?Dn(mn+1):en,kr=mn<$-1?ys:[2*en[0]-Ye.pop[0],2*en[1]-Ye.pop[1],2*en[2]-Ye.pop[2]];for(let ji of[mn*6,mn*6+3])$t.set(en,ji),pe.set(kr,ji);Be[mn*2]=Be[mn*2+1]=mn/($-1),Ye.pop=en,en=ys}for(let mn of["position","nast","udz"])ce.attributes[mn].needsUpdate=!0},Ye},ue=ei.map($=>{let j=oe(360,Mn[$].k);return j.material.uniforms.ogon.value=1,wt.add(j),j}),N=ei.map(()=>{let $=oe(200,[.75,.75,.75]);return $.material.uniforms.kresk.value=60,wt.add($),$});function ze($,j){if(!isFinite(j.R))return;let Yt=359;if(j.e===1/0)return $.ustaw($t=>pi(j.r.map((pe,de)=>pe+j.v[de]*(6-$t/Yt*12))));let ce=$t=>{let pe=j.p/(1+j.e*Math.cos($t));return pi([0,1,2].map(de=>pe*(Math.cos($t)*j.P[de]+Math.sin($t)*j.Q[de])))};if(j.e<1)$.ustaw($t=>ce(j.nu-$t/$.n*2*Math.PI));else{let $t=Math.acos(-1/j.e)-.03,pe=Math.min($t,Math.acos(Math.max(-1,Math.min(1,(j.p/400-1)/j.e))));$.ustaw(de=>ce(pe-de/Yt*2*pe))}}N.forEach($=>$.n=199),ue.forEach($=>$.n=359);let le=new se;le.setAttribute("position",new he(new Float32Array(30),3)),le.setAttribute("kolor",new he(new Float32Array(Hc.flatMap($=>Mn[$].k)),3)),le.setAttribute("roz",new he(new Float32Array(10),1));let Te=new ai(le,u("attribute vec3 kolor;attribute float roz;varying vec3 vK;uniform float px;void main(){vK=kolor*min(1.,roz);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_PointSize=max(roz,.01)*px;if(roz<=0.)gl_Position=vec4(3.);}",Fd,f({px:1}),{...Yi,depthTest:!1}));Te.frustumCulled=!1;let Mt=new Ze;Mt.add(Te);let De=new Ze,Ot={};for(let $ of Hc)Ot[$]={n:$,d:Mn[$],poz:[0,0,0],q:Mn[$].b?Hw(...Mn[$].b):new Oe,moc:1};let Jt=f({dzien:l,noc:l,chm:l,rel:l,prog:l,slon:ke([1,0,0]),cam:new P,doLok:new ae,poziom:0,sztucz:0,obl:1,czas:0,moc:1,morze:0,lod:0});for(let $ of Hc){let j=Ot[$];$==="slonce"?j.m=u(Bc,$x,f({czas:0,moc:1,barwa:ke([1,.86,.6]),cam:new P,sr:new P})):$==="ziemia"?j.m=u(Bc,ev,Jt):j.m=u(Bc,jx,f({mapa:l,pmapa:l,slon:ke([1,0,0]),jas:$==="ksiezyc"?1.5:1.15,pier:$==="saturn"?1:0,moc:1})),j.o=new xe(p,j.m),j.o.frustumCulled=!1,De.add(j.o)}let R=new xe(new br(1.2,2.3,180,1).rotateX(-Math.PI/2),u(Kx,Jx,f({pmapa:l,slon:ke([1,0,0]),moc:1}),{transparent:!0,side:_n,depthWrite:!1}));R.frustumCulled=!1,De.add(R);let w=new xe(p,u(Bc,nv,f({cam:new P,sr:new P,slon:ke([1,0,0]),R:1,moc:1,sztucz:0}),{...Yi,side:ln}));w.frustumCulled=!1,De.add(w);let V=new xe(p,u(iv,sv,f({kKs:ke([1,0,0]),kSl:ke([1,0,0]),aKs:0,aSl:0,cam:new P,moc:0}),{...Yi,side:wi}));V.frustumCulled=!1,De.add(V);let ht=oe(2,[1,.77,.14],{gleb:!0}),nt=oe(40,[.55,.8,1],{gleb:!0});nt.material.uniforms.kresk.value=60,De.add(ht,nt);let St=new xe(v,u(tv,Qx,f({barwa:ke([1,.82,.55]),moc:1,rdz:0}),{...Yi,depthTest:!1}));St.frustumCulled=!1;let Rt=new Ze;Rt.add(St);let tt=hv(i,e,a),O={miejsce:null,lok:null,yawL:0,pitchL:.3,dtL:0,L:21.3,yaw:0,pitch:.6,q:new Oe,dist:1,cel:"ziemia",lata:xo(Date.now()),m:1,uklad:null,mk:1,tilt:null,plyw:0,poziom:0,sztucz:0,obl:1,pasy:1,blk:1,przes:[0,0],czas:0},bt=1,Gt=1,L=1;function et($,j,Yt){bt=$,Gt=j,L=Yt,i.setPixelRatio(Yt),i.setSize($,j,!1),o.aspect=$/j,o.fov=$/j<.8?56:42,tt.rozmiar($,j,Yt);let ce=e?.5:.62;G.setSize(Math.max(2,$*Yt*ce|0),Math.max(2,j*Yt*ce|0))}let dt=[0,0,0],gt=[0,0,0],At=new P,Lt=new Oe,ie=new P,ct=$=>At.set($[0]-gt[0],$[1]-gt[1],$[2]-gt[2]);function fe($,j){return j.copy(Vw),(O.cel==="ziemia"||O.cel==="ksiezyc")&&j.slerp(Gd,(1-Pe(8.7,10.3,$))*(1-Pe(0,1,O.plyw))),j.slerp(Wc,Pe(15.5,18.6,$))}let jt=Ys(Li).multiplyScalar(8.2*Vc).toArray();function Dt(){let $=O.uklad,j=$[0],Yt=$[1],ce=$[2];ei.forEach((pe,de)=>{let Be=(de+1)*6;Ot[pe].poz=pi([$[Be]-j,$[Be+1]-Yt,$[Be+2]-ce]).map(Me=>Me*co)});let $t=pi(af(O.lata));Ot.ksiezyc.wz=$t,Ot.ksiezyc.poz=$t.map((pe,de)=>pe+Ot.ziemia.poz[de])}function me($){let j=[0,0,0],Yt=O.cel,ce=Pe(19.4,20.9,$);if(Yt!=="slonce"){let $t=Yt==="ksiezyc"?"ziemia":Yt,pe=Ot[$t].poz,de=um(Math.hypot(...pe)),Be=1-Pe(de-1.5,de+.15,$);for(let Me=0;Me<3;Me++)j[Me]+=pe[Me]*Be;if(Yt==="ksiezyc"){let Me=1-Pe(7.9,9,$);for(let Ye=0;Ye<3;Ye++)j[Ye]+=Ot.ksiezyc.wz[Ye]*Me}}for(let $t=0;$t<3;$t++)j[$t]+=(jt[$t]-j[$t])*ce;return j}let qe=$=>(280.46+360.98564737*($*Br))%360*Zn,Gn=-1;function th($){O.czas+=$;let j=O.L,Yt=O.dist=10**j;Dt(),fe(j,Lt);let ce=Math.cos(O.pitch),$t=ke([ce*Math.cos(O.yaw),Math.sin(O.pitch),-ce*Math.sin(O.yaw)]).applyQuaternion(Lt),pe=ke([0,1,0]).applyQuaternion(Lt),de=me(j);if(O.ogn=de,O.miejsce){let mt=Ri[O.miejsce],vt=1-Pe(6.9,7.9,j);if(O.lokalnie=j<5.55&&!!O.lok){tt.klatka(O.lok,O.dtL,j,O.yawL,O.pitchL,o.fov,O.przes);let Nt=Math.exp(-(((j-5.55)/.4)**2));Nt>.02&&tt.welonRys(Nt,O.czas);return}let ft=new Oe().setFromAxisAngle(ke([1,0,0]),-(O.tilt??23.44)*Zn),It=ke([0,1,0]).applyQuaternion(ft),Zt=ke([Math.cos(mt.la*Zn)*Math.cos(mt.lo*Zn),Math.sin(mt.la*Zn),-Math.cos(mt.la*Zn)*Math.sin(mt.lo*Zn)]).applyQuaternion(ft.multiply(new Oe().setFromAxisAngle(ke([0,1,0]),qe(O.lata))));for(let Nt=0;Nt<3;Nt++)de[Nt]+=Zt.getComponent(Nt)*Mn.ziemia.R*vt;$t.lerp(Zt,vt).normalize(),pe.lerp(It.addScaledVector(Zt,-It.dot(Zt)).normalize(),vt).normalize()}else O.lokalnie=!1;for(let mt=0;mt<3;mt++)gt[mt]=de[mt]+$t.getComponent(mt)*Yt;o.position.set(0,0,0),o.up.copy(pe),o.lookAt(-$t.x,-$t.y,-$t.z),O.przes[0]||O.przes[1]?o.setViewOffset(bt,Gt,-O.przes[0]*bt,-O.przes[1]*Gt,bt,Gt):o.clearViewOffset(),o.updateMatrixWorld();let Be=(mt,vt)=>{o.near=mt,o.far=vt,o.updateProjectionMatrix()},Me=O.blk;Be(.05,100),i.setRenderTarget(null);let Ye=Pe(18.3,19.1,j),Dn=ke(gt).multiplyScalar(1/Vc).applyQuaternion(Wc.clone().invert()).add(y);A.oko.value.copy(Dn),A.sila.value=Me*(.1+.07*(1-Pe(18.3,19.1,j))+.9*Pe(19.5,20.9,j)**1.6),Ye>0?(i.setRenderTarget(G),i.clear(),i.render(S,o),i.setRenderTarget(null),i.clear(),i.render(X,o)):i.clear();let en=1-.55*(1-Pe(7.2,8.6,j));if(Ye<1&&(z.moc.value=(1-Ye)*(Ye>0,1)*Me*(.55+.45*en),F.material.blending=Ye>0?Gs:qn,i.render(k,o)),j>19.4){let mt=Pe(19.4,20.8,j)*Me;xt.material.uniforms.moc.value=mt,st.material.uniforms.moc.value=mt,ct(_t.toArray());let vt=At.length()/Vc;st.position.copy(At).normalize().multiplyScalar(9),st.quaternion.copy(Wc),st.rotateX(1.15),st.rotateZ(.5),st.scale.setScalar(468/vt),i.render(B,o)}if(Ye>0){let mt=Et.material.uniforms;mt.oko.value.copy(Dn),mt.skala.value=Yt/Vc,mt.px.value=L,mt.moc.value=Ye*Me*.9,mt.maks.value=1.1,i.render(rt,o)}if(j<20.2){let mt=ut.material.uniforms;mt.oko.value.set(gt[0]/kd,gt[1]/kd,gt[2]/kd),mt.px.value=L,mt.zero.value=2.2+.9*Pe(8,10,j)+3.1*Pe(14,16.8,j),mt.moc.value=(1-Pe(19.3,20.2,j))*Me*en,i.render(at,o)}ie.set(gt[0]/co,gt[1]/co,gt[2]/co);let mn=Yt/co,ys=Pe(10.1,11,j)*(1-Pe(14,15.2,j))*Me,kr=[bt*L,Gt*L];if(j>9.8&&j<18){let mt=Math.abs(O.m-1)>.001?1:0;for(let ft of[qt,Ht]){let It=ft.material.uniforms;It.oko.value.copy(ie),It.skala.value=mn,It.px.value=L*1.15,It.lata.value=O.lata,It.moc.value=O.pasy*Me*(ft===qt?.62*Pe(10.6,11.3,j)*(1-Pe(12.6,13.4,j)):.55*Pe(11.6,12.5,j)*(1-Pe(13.8,14.8,j))),ft.visible=It.moc.value>.004}{let ft=te.material.uniforms;ft.oko.value.copy(ie),ft.skala.value=mn,ft.px.value=L*1.2,ft.moc.value=1.5*Me*Pe(14,15.3,j)*(1-Pe(16,16.8,j)),te.visible=ft.moc.value>.004}let vt=O.czas;ys>0&&(vt-Gn>.04||O.brud)&&(Gn=vt,ei.forEach((ft,It)=>{let Zt=$s(O.uklad,It,O.m);Ot[ft].orb=Zt,ze(ue[It],Zt),O.brud&&O.baza&&ze(N[It],$s(O.baza,It,1))}),O.brud=!1),ei.forEach((ft,It)=>{let Zt=ue[It].material.uniforms,Nt=N[It].material.uniforms;for(let Wt of[Zt,Nt])Wt.oko.value.copy(ie),Wt.skala.value=mn,Wt.ekran.value.set(...kr);let Vt=Pe(0,.6,um(Yt)-um(co*[.39,.72,1,1.5,5.2,9.5,19,30][It])+1.5);Zt.moc.value=ys*1.15*Vt,Zt.grub.value=(e?1.1:1.5)*L,Nt.moc.value=mt*ys*.42*Vt,Nt.grub.value=.9*L,N[It].visible=mt&&Nt.moc.value>.01,ue[It].visible=Zt.moc.value>.01}),Be(.02,1e3),i.render(wt,o)}let ji=Gt*L/(2*Math.tan(o.fov*Zn/2)),T=le.attributes,U=1,J=ct(dt).clone(),H=J.length(),W=J.clone().normalize(),Pt=Mn.slonce.R*(O.m>0?O.m**.8:1);if(j<19){Hc.forEach((Nt,Vt)=>{let Wt=Ot[Nt],Se=Nt==="slonce"?Pt:Wt.d.R;ct(Wt.poz);let be=At.length(),Ae=Se/be*ji;Wt.kt=Ae;let Ge=be/Yt,Ut=At.clone().multiplyScalar(1/Yt);Ge>300&&(Ut.multiplyScalar(300/Ge),Ge=300),Wt.o.position.copy(Ut),Wt.o.scale.setScalar(Se/be*Ge),Wt.o.visible=Ae>.7&&!(Nt==="slonce"&&O.m<=0)&&!(Nt==="ksiezyc"&&O.mk<=0),Nt==="ksiezyc"&&O.mk>0&&Wt.o.scale.multiplyScalar(O.mk**(1/3)),T.position.setXYZ(Vt,Ut.x/Ge*5,Ut.y/Ge*5,Ut.z/Ge*5);let cn=Nt==="ksiezyc"?(1-Pe(9.7,10.2,j))*(O.mk>0?1:0):Nt==="slonce"?0:1-Pe(13.4,14.2,j);T.roz.setX(Vt,Ae<2.6?cn*(e?3.6:4.4)*(1-.35*Pe(12.5,13.5,j))*Me*Math.max(.25,O.m>0?1:.55):0);let we=ke(Wt.poz).multiplyScalar(-1).normalize();if(Wt.sw=we,Nt==="ziemia"){let Rn=O.tilt??23.43928,$e=new Oe().setFromAxisAngle(ke([1,0,0]),-Rn*Zn);Wt.o.quaternion.copy($e).multiply(new Oe().setFromAxisAngle(ke([0,1,0]),qe(O.lata))),Wt.osQ=$e}else if(Nt==="ksiezyc"){let Rn=ke(Wt.wz).multiplyScalar(-1).normalize();Wt.o.quaternion.copy(Bd(Rn,ke([0,1,0])))}else Wt.o.quaternion.copy(Wt.q).multiply(new Oe().setFromAxisAngle(ke([0,1,0]),O.lata*Br*24/Wt.d.ob%1*6.28318));if(Wt.m.uniforms.slon&&Wt.m.uniforms.slon.value.copy(we).applyQuaternion(Wt.o.quaternion.clone().invert()),Wt.m.uniforms.moc.value=Me*(Nt!=="slonce"&&O.m<=0?.035:1),Nt!=="slonce"&&Wt.o.visible){let Rn=At.dot(W);if(Rn>0&&Rn<H){let $e=Math.sqrt(Math.max(0,be*be-Rn*Rn));U=Math.min(U,Pe(Se*.985,Se*1.012,$e))}}}),T.position.needsUpdate=T.roz.needsUpdate=!0;let mt=Ot.slonce,vt=O.barwa||[1,.86,.6];Object.assign(mt.m.uniforms.sr,{value:mt.o.position}),mt.m.uniforms.czas.value=O.czas,mt.m.uniforms.barwa.value.set(...vt);let ft=Ot.ziemia;Jt.doLok.value.setFromMatrix4(new ne().makeRotationFromQuaternion(ft.o.quaternion.clone().invert())),Jt.poziom.value=O.poziom,Jt.sztucz.value=O.sztucz,Jt.obl.value=O.obl,Jt.czas.value=O.czas,Jt.lod.value=Math.max(0,O.poziom)/66,w.visible=ft.kt>8,w.position.copy(ft.o.position),w.scale.copy(ft.o.scale).multiplyScalar(1.08),Object.assign(w.material.uniforms.sr,{value:ft.o.position}),w.material.uniforms.R.value=ft.o.scale.x,w.material.uniforms.slon.value.copy(ft.sw),w.material.uniforms.moc.value=Me*(O.m<=0?.03:1),w.material.uniforms.sztucz.value=O.sztucz;let It=Ot.saturn;if(R.visible=It.o.visible,R.position.copy(It.o.position),R.scale.copy(It.o.scale),R.quaternion.copy(It.o.quaternion),R.material.uniforms.slon.value.copy(It.m.uniforms.slon.value),R.material.uniforms.moc.value=Me*(O.m<=0?.035:1),V.visible=ht.visible=nt.visible=O.plyw>.01&&ft.kt>8,V.visible){let Nt=V.material.uniforms,Vt=.15;V.position.copy(ft.o.position),V.scale.copy(ft.o.scale),Nt.kKs.value.copy(ke(Ot.ksiezyc.wz).normalize()),Nt.kSl.value.copy(ft.sw),Nt.aKs.value=Vt*O.mk,Nt.aSl.value=Vt*.46,Nt.moc.value=O.plyw*Me;let Wt=ft.o.position,Se=ft.o.scale.x,be=ke([0,1,0]).applyQuaternion(ft.osQ),Ae=Nt.kKs.value,Ge=Math.hypot(...Ot.ksiezyc.wz)/Yt;ht.ustaw(Ut=>Wt.clone().addScaledVector(be,Se*(Ut?1.75:-1.75)).toArray()),nt.ustaw(Ut=>Wt.clone().addScaledVector(Ae,Se*1.3+(Ge-Se*1.3)*Ut/39).toArray()),nt.visible=O.mk>0;for(let[Ut,cn]of[[ht,1.8],[nt,1.1]])Ut.material.uniforms.ekran.value.set(...kr),Ut.material.uniforms.grub.value=cn*L,Ut.material.uniforms.moc.value=O.plyw*Me*.9}Te.material.uniforms.px.value=L,Be(.05,100),i.render(Mt,o);let Zt=1;for(let Nt of Hc)Ot[Nt].o.visible&&(Zt=Math.min(Zt,Ot[Nt].o.position.length()-Ot[Nt].o.scale.x*(Nt==="saturn"?2.3:1.08)));if(Be(Math.max(.002,Math.min(.5,Zt*.5)),700),i.clearDepth(),i.render(De,o),O.m>0){let Nt=Pt/H*ji,Vt=Math.min(1.6,.7+.3*O.m),Wt=Math.max(Nt*5.5,(e?24:34)*L*(1-.55*Pe(13,17,j))*(1+.9*(1-Pe(12,13,j))))*Math.sqrt(Vt);St.position.copy(W).multiplyScalar(5),St.scale.setScalar(Wt/ji*5);let Se=St.material.uniforms;Se.rdz.value=Nt*.93/Wt,Se.barwa.value.set(vt[0],vt[1]*.95,vt[2]*.92),Se.moc.value=U*Me*(Nt>40*L?1.1:1.5)*(1-Pe(18.4,19,j)),Be(.05,100),i.render(Rt,o)}}if(O.miejsce&&j<6.9){let mt=Math.exp(-(((j-5.55)/.4)**2));mt>.02&&tt.welonRys(mt,O.czas)}}let Or=$=>{let j=ct($).clone(),Yt=j.length();return j.multiplyScalar(5/Yt).applyMatrix4(o.matrixWorldInverse),j.z>-.01?null:(j.applyMatrix4(o.projectionMatrix),[(j.x*.5+.5)*bt,(.5-j.y*.5)*Gt,Yt])};function Qd($,j){let Yt=Ot.ziemia,ce=ke([Math.cos($*Zn)*Math.cos(j*Zn),Math.sin($*Zn),-Math.cos($*Zn)*Math.sin(j*Zn)]).applyQuaternion(Yt.o.quaternion),$t=Yt.poz.map((de,Be)=>de+ce.getComponent(Be)*Mn.ziemia.R),pe=ct($t).clone().normalize();return ce.dot(pe)>-.12?null:Or($t)}return{zyw:tt,r:i,cam:o,stan:O,C:Ot,klatka:th,rozmiar:et,rzut:Or,naZiemi:Qd,wczytaj:async()=>{let $=(j,Yt,ce)=>d(j,ce).then(Yt).catch($t=>console.error($t));await Promise.all([$(!e&&r>=8192?"ziemia":"ziemia-m",j=>Jt.dzien.value=j),$("noc",j=>Jt.noc.value=j,!1),$("chmury",j=>Jt.chm.value=j,!1),$("rzezba",j=>Jt.rel.value=j,!1),$("prog",j=>{Jt.prog.value=j},!1),...["merkury","wenus","mars","jowisz","saturn","uran","neptun","ksiezyc"].map(j=>$(j,Yt=>Ot[j].m.uniforms.mapa.value=Yt)),$("pierscien",j=>{j.wrapS=bn,Ot.saturn.m.uniforms.pmapa.value=j,R.material.uniforms.pmapa.value=j})])},ukladKam:fe,obrotZ:qe,POZ_A:_t.toArray(),GC:jt,kompiluj:()=>{for(let $ of[S,X,k,rt,B,at,wt,Mt,De,Rt])i.compile($,o)}}}var Ww=(s,t,e,n)=>s===1?t:s%10>1&&s%10<5&&(s%100<12||s%100>14)?e:n,Zs=s=>(s>=100||s>=10?Math.round(s):Math.round(s*10)/10).toLocaleString("pl-PL");function Xc(s){if(s>=94607e11*.95){let e=s/94607e11;if(e<1e3){let n=Zs(e),i=+n.replace(",",".");return n+"\xA0"+(Number.isInteger(i)?Ww(i,"rok \u015Bw.","lata \u015Bw.","lat \u015Bw."):"roku \u015Bw.")}return Zs(e/1e3)+" tys. lat \u015Bw.".replaceAll(" ","\xA0")}let t=s/1e3;return t<1?Zs(s)+"\xA0m":t<1e6?t<1e3?Zs(t)+"\xA0km":Zs(t/1e3)+"\xA0tys.\xA0km":t<1e9?Zs(t/1e6)+"\xA0mln\xA0km":t<1e12?Zs(t/1e9)+"\xA0mld\xA0km":Zs(t/1e12)+"\xA0bln\xA0km"}function dv(s,t){let e=s.querySelector("canvas"),n=e.getContext("2d"),i,r,a,o,l=null,c=Math.log10(94607e11),h=[];for(let m=0;m<16;m++)h.push([m,Xc(10**m).split("\xA0"),0]);for(let m=0;m<9;m++)h.push([c+m,m<6?Xc(94607e11*10**m).split("\xA0"):[String(10**(m-6)),"mln","lat \u015Bw."],1]);function d(){a=Math.min(2,devicePixelRatio),i=s.clientWidth,r=s.clientHeight,e.width=i*a,e.height=r*a,o=Math.max(84,Math.min(128,r/7)),l=null}let u=m=>r/2-(m-f)*o,f=0;function p(m){if(f=m,l!==null&&Math.abs(m-l)<2e-4)return;l=m,n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,i,r),n.fillStyle="#16130b";let _=i<80,M=(y,A,b)=>{let x=u(y);x>-9&&x<r+9&&n.fillRect(0,x-b/2,A,b)};for(let[y,A,b]of h){if(y<m-r/o||y>m+r/o||!(b||y<15))continue;M(y,_?20:34,3);let S=y===14?c-14:1;for(let z=2;z<10;z++){let k=Math.log10(z);k<S&&M(y+k,z===5?_?14:24:_?9:14,z===5?2:1.3)}let I=u(y);n.textAlign="right",n.fillStyle=b&&y<c+.5?"#b3200d":"#16130b",n.font=`900 ${_?24:38}px Waska`,n.fillText(A[0],i-(_?6:12),I+(_?4:8)),n.font=`750 ${_?13:18}px Waska`;let E=A.slice(1).join(" ");_&&E.length>9?(n.fillText(A[1],i-6,I+17),n.fillText(A.slice(2).join(" "),i-6,I+30)):n.fillText(E,i-(_?6:12),I+(_?17:26)),n.fillStyle="#16130b"}}let v=null,g=0;s.addEventListener("pointerdown",m=>{m.target.closest("button")||(v=m.clientY,s.setPointerCapture(m.pointerId))}),s.addEventListener("pointermove",m=>{v!==null&&(t((m.clientY-v)/o),v=m.clientY)});for(let m of["pointerup","pointercancel"])s.addEventListener(m,()=>v=null);return{rozmiar:d,rysuj:p,y:m=>u(m),get H(){return r},get W(){return i}}}var Bt=s=>document.querySelector(s),{AU:yv,PC:fv,RAD:pm,ROK:Kd}=Vr,Pi=Math.log10,pv=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Ie="\xA0",Sn=document.body,_m=matchMedia("(prefers-reduced-motion:reduce)").matches,Xd=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<800,Mv=[.39,.72,1,1.52,5.2,9.54,19.2,30.1].map(s=>Pi(s*yv)),Ci=(s,t=1)=>s.toLocaleString("pl-PL",{maximumFractionDigits:t,minimumFractionDigits:t}).replace("-","\u2212"),mm=s=>{Bt("#blad").textContent=s,Bt("#blad").hidden=!1},Xw=[[20.25,"Droga Mleczna","Kilkaset miliard\xF3w gwiazd. Jedn\u0105 z nich jest S\u0142o\u0144ce, oko\u0142o 27 tysi\u0119cy lat \u015Bwietlnych od \u015Brodka."],[18.5,"Rami\u0119 Oriona","Nasza okolica w Galaktyce. \u015Awiat\u0142o potrzebuje tysi\u0119cy lat, \u017Ceby przelecie\u0107 przez ten kadr."],[16.6,"S\u0105siednie gwiazdy","To prawdziwe gwiazdy, ka\u017Cda na swoim miejscu. Najbli\u017Csza, Proxima Centauri, jest 4,2 roku \u015Bwietlnego od nas."],[14.4,"Ob\u0142ok Oorta","Prawdopodobnie otacza nas chmura lodowych bry\u0142, z kt\xF3rej przylatuj\u0105 komety. Nikt jej jeszcze nie zobaczy\u0142."],[12.45,"Uk\u0142ad S\u0142oneczny","Rozmiary i odleg\u0142o\u015Bci s\u0105 prawdziwe, dlatego z planet zosta\u0142y punkty. Kliknij dowoln\u0105, \u017Ceby do niej polecie\u0107."],[10.2,"Planety skaliste","Merkury, Wenus, Ziemia i Mars kr\u0105\u017C\u0105 najbli\u017Cej S\u0142o\u0144ca. Dalej zaczyna si\u0119 pas planetoid."],[8.35,"Ziemia i Ksi\u0119\u017Cyc","Pusto, prawda? W t\u0119 przerw\u0119 zmie\u015Bci\u0142yby si\u0119 obok siebie wszystkie pozosta\u0142e planety."],[0,"Ziemia","Na nocnej stronie wida\u0107 \u015Bwiat\u0142a miast. Obr\xF3\u0107 j\u0105, a potem sprawd\u017A, co si\u0119 stanie, gdy co\u015B zmienisz."]],qw={slonce:"Zawiera 99,8% masy ca\u0142ego Uk\u0142adu S\u0142onecznego. Ziemia zmie\u015Bci\u0142aby si\u0119 w nim ponad milion razy.",merkury:"Rok trwa tu 88 dni, a mi\u0119dzy dniem i noc\u0105 jest ponad 600 stopni r\xF3\u017Cnicy.",wenus:"Pod chmurami jest oko\u0142o 460 \xB0C. To najgor\u0119tsza planeta, cho\u0107 nie le\u017Cy najbli\u017Cej S\u0142o\u0144ca.",mars:"Doba trwa tu prawie tyle co u nas, ale atmosfera jest ponad sto razy rzadsza.",jowisz:"Jest ponad dwa razy ci\u0119\u017Cszy ni\u017C wszystkie inne planety razem wzi\u0119te.",saturn:"Pier\u015Bcienie maj\u0105 ponad 270 tysi\u0119cy kilometr\xF3w \u015Brednicy, a zwykle tylko oko\u0142o 10 metr\xF3w grubo\u015Bci.",uran:"Le\u017Cy na boku. Przy biegunach dzie\u0144 i noc trwaj\u0105 po kilkadziesi\u0105t lat.",neptun:"Jeden rok trwa tu 165 ziemskich lat. Odwiedzi\u0142a go tylko jedna sonda, Voyager 2.",ksiezyc:"Oddala si\u0119 od nas o prawie 4 centymetry rocznie i zawsze pokazuje nam t\u0119 sam\u0105 stron\u0119."},ye,Z,Ks,vs,Zi=0,gm=0,En=null;var Ur=!1,Le=null,Sv=!1,qc=[0,0];var di={yaw:0,pitch:0},bv=0,Xe={L:21.3,przes:[0,0],plyw:0,poziom:0,sztucz:0,obl:1,pasy:1,tilt:23.44},ti={slonce:1,ksiezyc:1,morza:0,mln:0,wulkan:0,tsunami:0,tornado:90},Yw=()=>Z.miejsce?Ri[Z.miejsce].L0:Pi(Mn[Z.cel].R*1.45),ym=s=>Math.min(21.5,Math.max(Yw(),s)),wv=[["Droga Mleczna",21.25],["S\u0105siednie gwiazdy",17.35],["Ob\u0142ok Oorta",15.75],["Uk\u0142ad S\u0142oneczny",13.12],["Planety skaliste",11.82],["Ziemia i Ksi\u0119\u017Cyc",9.08],["Ziemia",7.42],["\u017Bywio\u0142y",4.66]],ho=[[7.6,1500],[9,15e4],[10.5,8e5],[12,45e5],[13.1,16e6]],mv=s=>{if(s<=ho[0][0])return ho[0][1];for(let t=1;t<ho.length;t++)if(s<ho[t][0]){let[e,n]=ho[t-1],[i,r]=ho[t];return 10**(Pi(n)+(s-e)/(i-e)*(Pi(r)-Pi(n)))}return 16e6};function _s(s,t={}){let e=t.cel??Z.cel,n=null;if(e!==Z.cel){let a=[e,Z.cel].every(l=>l==="ziemia"||l==="ksiezyc"),o=l=>l==="slonce"?9.4:Mv[ei.indexOf(l==="ksiezyc"?"ziemia":l)];n=a?9.35:Math.max(o(e),o(Z.cel))+.45,Z.L>n&&(Z.cel=e,n=null)}let i=t.miejsce??null;i!==Z.miejsce&&Z.L<8&&(n=Math.max(n??0,8.1)),i!==Z.miejsce&&Z.L>=8&&n===null&&(Z.miejsce=i),i&&(s=Math.max(s,Ri[i].L0),Kw(i));let r=n===null?Math.abs(s-Z.L):n-Z.L+Math.abs(n-s);En={nm:i,t:0,L0:Z.L,L1:s,szczyt:n,nc:e,yaw0:Z.yaw,pitch0:Z.pitch,yaw:t.yaw,pitch:t.pitch,dop:t.dop,po:t.po,T:_m?.01:t.T??Math.min(24,1.6+r*1.42)},Sn.classList.add("lot")}var Zw=s=>s<.16?s*s/(2*.16*(1-.16)):s>1-.16?1-(1-s)**2/(2*.16*(1-.16)):(s-.16/2)/(1-.16);function jw(s){let t=En;if(t.nm&&Z.miejsce===t.nm&&!Z.lok&&Z.L<5.8)return;let n=t.t;if(t.t=Math.min(1,t.t+s/t.T),Z.miejsce!==t.nm&&Z.L>7.95&&(Z.miejsce=t.nm,Z.lok=t.nm?fo[t.nm]??null:null),t.dl){let a=o=>pv(t.dt0,Math.min(1,t.dt0+(t.nm?t.dt0<.05?.25:.13:.38)),o);Z.lata+=t.dl*(a(t.t)-a(n))}let i=Zw(t.t);if(t.szczyt!==null){let a=t.szczyt-t.L0,o=t.szczyt-t.L1,l=i*(a+o);l<a?Z.L=t.szczyt-(a-l):(Z.cel!==t.nc&&(Z.cel=t.nc),Z.L=t.szczyt-(l-a));let c=.3,h=Math.abs(l-a);h<c&&(Z.L-=(c-h)**2/(2*c)*.6)}else Z.L=t.L0+(t.L1-t.L0)*i,Z.cel=t.nc;t.dop&&Z.cel===t.nc&&Z.L<9.9&&(t.dop(t),t.dop=null,t.zeg=1);let r=pv(.25,1,t.t);if(t.yaw!=null){let a=(t.yaw-t.yaw0)%6.28318;a>Math.PI&&(a-=6.28318),a<-Math.PI&&(a+=6.28318),Z.yaw=t.yaw0+a*r}if(t.pitch!=null&&(Z.pitch=t.pitch0+(t.pitch-t.pitch0)*r),Xe.L=Z.L,t.t>=1){let a=t.po;En=null,Sn.classList.remove("lot"),a?.()}}var Mm=(s,t)=>e=>{let n=ye.C.ziemia.sw.clone().applyQuaternion(Gd.clone().invert()),r=Math.atan2(-n.z,n.x)+t,o=((r-s*pm-ye.obrotZ(Z.lata))%6.28318+6.28318)%6.28318/6.30039;e.dl=(o>.5?o-.9973:o)/Kd,e.dt0=Math.min(e.t,.9),e.t<1?(e.yaw0=Z.yaw,e.yaw=r):Z.yaw=r},Jc=(s={})=>_s(7.42+Zi,{cel:"ziemia",pitch:.52,dop:Mm(17,.78),...s});function Vd(s){if(s==="ziemia")return Jc();xs(),_s(Pi(Mn[s].R*(s==="saturn"?7.6:4))+Zi,{cel:s,pitch:s==="saturn"?.42:.22,dop:s==="slonce"?null:t=>{let e=ye.C[s].sw,n=s==="ksiezyc"?new P(...ye.C.ksiezyc.wz).normalize().applyQuaternion(Gd.clone().invert()):e;t.yaw0=Z.yaw,t.yaw=Math.atan2(-n.z,n.x)+(s==="ksiezyc"?Math.PI:-.85)}})}function qd(s){Z.m=s,Z.uklad=Z.baza.slice(),Z.brud=!0;let t=[[0,[.2,.2,.2]],[.3,[1,.42,.2]],[.7,[1,.66,.36]],[1,[1,.86,.6]],[1.5,[1,.97,.9]],[2,[.82,.9,1]],[3,[.6,.75,1]]];for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e],o=(s-n)/(r-n);Z.barwa=i.map((l,c)=>l+(a[c]-l)*o);break}bv=0}var fo={};function Kw(s){ye.zyw.wczytaj(s).then(t=>{fo[s]=t,Z.miejsce===s&&(Z.lok=t)}).catch(t=>{if(console.error(t),En?.nm===s||Z.miejsce===s){xs(),Jc();let e=Bt("#blad");mm("Nie uda\u0142o si\u0119 wczyta\u0107 terenu. Sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie."),setTimeout(()=>e.hidden=!0,6e3)}})}function Jw(s){if(Z.miejsce&&Z.L<7.95){Bt("#tempo").dataset.v=0;return}let t=Z.L>14.3?1e4:En?En.zeg?En.nm?60:1500:Math.min(25e5,mv(Z.L)):mv(Z.L)*(Le==="ksiezyc"?3.2:1);if(Bt("#tempo").dataset.v=t,Ur||Le==="morza")return;let e=s*t/(Kd*86400);Z.lata+=e,sh(Z.uklad,Z.m,e),sh(Z.baza,1,e),Z.m!==1&&(bv+=e),(Z.lata>400||Math.hypot(Z.uklad[18]-Z.uklad[0],Z.uklad[19]-Z.uklad[1])>4e3)&&(Z.lata=xo(Date.now()),Z.baza=ih(Z.lata),qd(Z.m))}var $w=(s,t,e,n)=>s===1?t:s%10>1&&s%10<5&&(s%100<12||s%100>14)?e:n,Fr={slonce:{t:"Ile ma wa\u017Cy\u0107 S\u0142o\u0144ce?",min:0,max:3,kr:.05,pre:[["Brak",0],["Po\u0142owa",.5],["Dzi\u015B",1],["2\xD7 ci\u0119\u017Csze",2],["3\xD7",3]],u:"Zak\u0142adamy zwyk\u0142\u0105 gwiazd\u0119 o tej masie: ci\u0119\u017Csza \u015Bwieci znacznie mocniej i bielej. Przerywane linie to dzisiejsze orbity.",start:()=>_s(11.86+Zi,{cel:Z.cel==="ksiezyc"?"ziemia":Z.cel,pitch:.72}),wsp:s=>s===0?"Brak<small>S\u0142o\u0144ca</small>":Ci(s,2).replace(/0$/,"")+"<small>dzisiejszej masy</small>",licz:s=>{let t=$s(Z.uklad,2,s),e=ei.filter((a,o)=>$s(Z.uklad,o,s).wolna).length,n=ef(s),i=t.wolna?null:nf(n,t.a,t.e);return[s===0?"Planety lec\u0105 prosto przed siebie, w ciemno\u015B\u0107. Nic ich ju\u017C nie trzyma.":t.wolna?"S\u0142o\u0144ce jest za lekkie. Ziemia odlatuje i zamarza, bo leci zbyt szybko, \u017Ceby da\u0142o si\u0119 j\u0105 zatrzyma\u0107.":Math.abs(s-1)<.001?"Tak jest teraz. Przesu\u0144 suwak i zobacz, jak krucha jest ta r\xF3wnowaga.":i>100?"Oceany wr\u0105. Ziemia spada bli\u017Cej gwiazdy, kt\xF3ra \u015Bwieci du\u017Co mocniej ni\u017C dzi\u015B.":i>40?"Wi\u0119kszo\u015B\u0107 l\u0105d\xF3w nie nadaje si\u0119 do \u017Cycia, a oceany zaczynaj\u0105 parowa\u0107.":i>22?"Lodowce znikaj\u0105, a rok jest wyra\u017Anie kr\xF3tszy.":i>5?"Klimat si\u0119 zmienia, ale oceany pozostaj\u0105 p\u0142ynne.":"Oceany zamarzaj\u0105 od biegun\xF3w po r\xF3wnik.",[["Rok na Ziemi",t.wolna?"nie ma ko\u0144ca":t.rok>3?Ci(t.rok)+Ie+"roku":Math.round(t.rok*Kd)+Ie+"dni"],["Odleg\u0142o\u015B\u0107 od S\u0142o\u0144ca",t.wolna?"coraz wi\u0119ksza":`${Math.round(t.min*149.6)}\u2013${Math.round(t.max*149.6)}${Ie}mln${Ie}km`],["\u015Arednia temperatura",i===null?"ci\u0105gle spada":Math.round(i).toLocaleString("pl-PL").replace("-","\u2212")+Ie+"\xB0C"],["Uciekaj\u0105ce planety",e+" z 8"]]]},zm:s=>qd(s),st:()=>qd(1)},ksiezyc:{t:"Ile ma wa\u017Cy\u0107 Ksi\u0119\u017Cyc?",min:0,max:3,kr:.1,pre:[["Zabierz go",0],["Dzi\u015B",1],["2\xD7 ci\u0119\u017Cszy",2],["3\xD7",3]],u:"Niebieska pow\u0142oka to p\u0142ywy oceanu, na rysunku ogromnie powi\u0119kszone. \u017B\xF3\u0142ta linia to o\u015B Ziemi.",start:()=>_s(7.6+Zi,{cel:"ziemia",pitch:.2,dop:s=>{let t=ye.C.ziemia.sw;s.yaw0=Z.yaw,s.yaw=t.x>0?0:Math.PI}}),wsp:s=>s===0?"Brak<small>Ksi\u0119\u017Cyca</small>":Ci(s)+"<small>dzisiejszej masy</small>",licz:s=>{let t=sf(s),e=rf(ti.mln,s);return Xe.tilt=e,[s===0?ti.mln>3?e>38?"O\u015B mocno si\u0119 przechyli\u0142a. Lato przy biegunach jest upalne, a zima trwa w ciemno\u015Bci.":e<15?"O\u015B prawie si\u0119 wyprostowa\u0142a i pory roku niemal znikn\u0119\u0142y.":"O\u015B Ziemi si\u0119 chwieje, bo nic jej ju\u017C nie stabilizuje.":"P\u0142ywy s\u0142abn\u0105 do jednej trzeciej, bo zostaje tylko S\u0142o\u0144ce. Przesu\u0144 czas i zobacz, co zrobi o\u015B Ziemi.":s>1.05?"Przyp\u0142ywy s\u0105 znacznie wy\u017Csze i wdzieraj\u0105 si\u0119 g\u0142\u0119biej w l\u0105d.":s<.95?"P\u0142ywy s\u0142abn\u0105, a przybrze\u017Cne ekosystemy trac\u0105 sw\xF3j rytm.":"Ksi\u0119\u017Cyc podnosi oceany i pomaga utrzyma\u0107 o\u015B Ziemi. Spr\xF3buj go zabra\u0107.",[["Najwi\u0119kszy p\u0142yw na oceanie",Math.round(t.razem*100)+Ie+"cm"],["Nachylenie osi",Ci(e)+"\xB0"],["Najja\u015Bniejsza noc",s===0?"tylko gwiazdy":"pe\u0142nia Ksi\u0119\u017Cyca"]]]},zm:s=>{Z.mk=s,s>0&&(ti.mln=0,Bt("#suwak2").value=0),Bt("#czasowy").hidden=s>0},st:()=>{Z.mk=1,ti.mln=0,Bt("#suwak2").value=0,Xe.tilt=23.44}},wulkan:{t:"Jak silny ma by\u0107 wybuch?",min:0,max:7,kr:.5,pre:[["Spok\xF3j",0],["Rok 1944",3],["Pompeje, 79 r.",5],["Tambora",7]],u:"VEI to skala si\u0142y erupcji. Ka\u017Cdy kolejny stopie\u0144 oznacza oko\u0142o 10 razy wi\u0119cej wyrzuconego materia\u0142u. Czas p\u0142ynie 22 razy szybciej.",start:()=>dm("wulkan"),wsp:s=>s<1?"Drzemie":Ci(s,s%1?1:0)+"<small>w skali VEI</small>",licz:s=>{let t=fo.wulkan,e=t?.info||{},n=Math.round(e.km||0),i=t?.dot||{},r=t?.hc||0;return[s<1?"Wezuwiusz \u015Bpi od 1944 roku. U jego st\xF3p i w okolicach Neapolu \u017Cyj\u0105 oko\u0142o 3 miliony ludzi.":s<3?"Ma\u0142y wybuch. Popi\xF3\u0142 opada blisko krateru, a mieszka\u0144cy maj\u0105 czas na ucieczk\u0119.":s<4.5?"Popi\xF3\u0142 zasypuje okoliczne miasteczka i zamyka lotniska we W\u0142oszech.":i.Neapol?"Rozgrzana chmura dotar\u0142a do Neapolu. Na ucieczk\u0119 by\u0142o kilkana\u015Bcie minut.":i.Pompeje?"Rozgrzany popi\xF3\u0142 i gaz dotar\u0142y do Pompej\xF3w. Tak zgin\u0119\u0142o miasto w 79 roku.":s<6?"Kolumna si\u0119ga stratosfery. Gdy zacznie si\u0119 zapada\u0107, po zboczach rusz\u0105 chmury o temperaturze setek stopni.":"Taki wybuch och\u0142adza klimat ca\u0142ej Ziemi. Po erupcji Tambory nadszed\u0142 rok bez lata.",[["Kolumna popio\u0142u",Ci(r)+Ie+"km"],["Wyrzucony materia\u0142",s<2?"\u015Bladowy":(Gr(s)<1?Ci(Gr(s),Gr(s)<.1?3:1):Math.round(Gr(s)))+Ie+"km\xB3"],["Sp\u0142ywy zaj\u0119\u0142y",n+Ie+"km\xB2"],["Pompeje",i.Pompeje?"zasypane po "+Math.round(i.Pompeje/60)+Ie+"min":"stoj\u0105"]]]},zm:s=>uo("wulkan",s),st:()=>uo("wulkan",0)},tsunami:{t:"Jak wysoka ma by\u0107 fala?",min:0,max:30,kr:1,pre:[["Spok\xF3j",0],["3 m",3],["Rok 1755",7],["15 m",15],["30 m",30]],u:"Wysoko\u015B\u0107 na skraju mapy, oko\u0142o 20 km od miasta. Wysoko\u015Bci na rysunku s\u0105 podwojone, a czas p\u0142ynie 58 razy szybciej.",start:()=>dm("tsunami"),wsp:s=>s?s+"<small>m na otwartym morzu</small>":"Spok\xF3j<small>na morzu</small>",licz:s=>{let t=fo.tsunami,e=t?.info||{},n=t?t.t/60:0,i=e.km||0;return[s?n<5.5?"Morze najpierw si\u0119 cofa. To ostatni moment, \u017Ceby uciec na wzg\xF3rza.":i<1?"Fala zwalnia na p\u0142yci\u017Anie i ro\u015Bnie. Zaraz dotrze do brzegu.":s<5?"Woda zalewa pla\u017Ce i nabrze\u017Ca. Pr\u0105dy w porcie niszcz\u0105 \u0142odzie.":s<12?"Woda wdziera si\u0119 na nisko po\u0142o\u017Cone brzegi i p\u0142ynie w g\xF3r\u0119 rzeki.":"Fala przechodzi przez ca\u0142e przybrze\u017Cne dzielnice. Bezpieczne s\u0105 tylko wzg\xF3rza.":"Uj\u015Bcie Tagu i Lizbona. W 1755 roku po trz\u0119sieniu ziemi przysz\u0142y tu trzy wielkie fale.",[["Czas od nadej\u015Bcia",Math.round(n)+Ie+"min"],["Zalany l\u0105d",Ci(i)+Ie+"km\xB2"],["Woda si\u0119ga na wysoko\u015B\u0107",Math.round(e.mx||0)+Ie+"m n.p.m."],["Pr\u0119dko\u015B\u0107 na oceanie","ok. 700"+Ie+"km/h"]]]},zm:s=>uo("tsunami",s),st:()=>uo("tsunami",0)},tornado:{t:"Jak mocno ma wia\u0107?",min:90,max:500,kr:10,pre:[["120",120],["200",200],["300",300],["El Reno 2013",480]],u:"Lej to skroplona para. Si\u0119ga ziemi dopiero wtedy, gdy ci\u015Bnienie w \u015Brodku spada wystarczaj\u0105co mocno. Czas p\u0142ynie normalnie.",start:()=>dm("tornado"),wsp:s=>s+"<small>km/h</small>",licz:s=>{let t=s/3.6,e=hf(t),n=vo(t)/1e3;return[e===null?"Silny wiatr \u0142amie ga\u0142\u0119zie, ale to jeszcze nie jest tornado.":e===0?"Odpadaj\u0105 dach\xF3wki i \u0142ami\u0105 si\u0119 ga\u0142\u0119zie.":e===1?"Wiatr zrywa dachy i przewraca przyczepy.":e===2?"Znikaj\u0105 ca\u0142e dachy, a du\u017Ce drzewa wylatuj\u0105 z korzeniami.":e===3?"P\u0119kaj\u0105 \u015Bciany dom\xF3w, a samochody odrywaj\u0105 si\u0119 od ziemi.":e===4?"Solidne domy zostaj\u0105 zr\xF3wnane z ziemi\u0105. Auta lec\u0105 setki metr\xF3w.":"Po domach zostaj\u0105 same fundamenty. Schroni\u0107 mo\u017Cna si\u0119 tylko pod ziemi\u0105.",[["Skala zniszcze\u0144",e===null?"poni\u017Cej EF0":"EF"+e],["Ci\u015Bnienie w \u015Brodku","\u2212"+Math.round(lf(t))+Ie+"hPa"],["Pas najsilniejszego wiatru",Math.round(n*2e3)+Ie+"m"],["Lej",cf(0,620,n*1e3,t)>0?"si\u0119ga ziemi":"wisi w powietrzu"]]]},zm:s=>uo("tornado",s),st:()=>uo("tornado",90)},morza:{t:"Jak wysoko ma si\u0119ga\u0107 morze?",min:-130,max:70,kr:1,pre:[["Epoka lodowa",-120],["Dzi\u015B",0],["+1 m",1],["+7 m",7],["Ca\u0142y l\xF3d",66]],u:"Mapa ma oczka po oko\u0142o 9 km i pomija wa\u0142y oraz tamy. Nie oceniaj po niej konkretnego adresu.",start:()=>_s((Xd?7.24:7.06)+Zi*.7,{cel:"ziemia",pitch:.9,dop:Mm(15,.5)}),wsp:s=>(s>0?"+":s<0?"\u2212":"")+Math.abs(s)+"<small>"+(s?"m wzgl\u0119dem dzi\u015B":"m, czyli jak dzi\u015B")+"</small>",licz:s=>{let t=s>0?vs.morza.zal[s]:0,e=s<0?vs.morza.ods[-s]:0,n=vs.morza.miasta.filter(r=>s>0&&Math.max(1,r.t)<=s);return[s===0?"Tak wygl\u0105da dzisiejsze wybrze\u017Ce. Przesu\u0144 suwak w dowoln\u0105 stron\u0119.":s<-60?"Do Anglii da si\u0119 doj\u015B\u0107 such\u0105 stop\u0105, a Azja \u0142\u0105czy si\u0119 z Ameryk\u0105.":s<0?"Morze si\u0119 cofa i ods\u0142ania p\u0142ytkie dno.":s<3?"Na globusie prawie nic si\u0119 nie zmienia, ale na nisko po\u0142o\u017Conych wybrze\u017Cach mieszkaj\u0105 setki milion\xF3w ludzi.":s<12?"Pod wod\u0105 s\u0105 \u017Bu\u0142awy i znaczna cz\u0119\u015B\u0107 Holandii. Tyle da\u0142by stopiony l\xF3d Grenlandii.":s<50?"Ba\u0142tyk wchodzi w g\u0142\u0105b Polski, a delty wielkich rzek znikaj\u0105.":"Stopnia\u0142 prawie ca\u0142y l\xF3d na Ziemi. P\xF3\u0142nocna Polska jest dnem morza.",[s<0?["Ods\u0142oni\u0119te dno",Ci(e)+Ie+"mln"+Ie+"km\xB2"]:["Zalany l\u0105d",Ci(t)+Ie+"mln"+Ie+"km\xB2"],["To jak",s?Math.round((t+e)/.3127)+Ie+$w(Math.round((t+e)/.3127),"Polska","Polski","Polsk"):"nic"],["Miasta pod wod\u0105",s<0?"\u017Cadne":n.length+" z "+vs.morza.miasta.length]]]},zm:s=>{Xe.poziom=s},st:()=>{Xe.poziom=0}}},gv=s=>s in Ri,Jd={slonce:1,ksiezyc:1,morza:0,wulkan:0,tsunami:0,tornado:90},Qw={...Jd,wulkan:5,tsunami:15,tornado:300};function uo(s,t){let e=fo[s],n=s==="tornado"?t/3.6:t;Tv[s]=n,e&&(e.sila!==n&&s!=="tornado"&&ye.zyw.zeruj(e),e.sila=n)}var Tv={};function dm(s){let t=Ri[s];Hd=!1,_s(t.L+Zi*.9,{cel:"ziemia",miejsce:s,dop:Mm(t.lo,.55),T:_m?void 0:Math.min(22,5.5+Math.abs(Z.L-8.1)*.75+3.5*1.2)})}var Hd=!1,tT=()=>Z.L<5.4;function Sm(){if(!Le)return;let s=Fr[Le],t=ti[Le];Bt("#p-w").innerHTML=s.wsp(t);let[e,n]=s.licz(t);Bt("#p-z").textContent!==e&&(Bt("#p-z").textContent=e),Bt("#p-d").innerHTML=n.map(([i,r])=>`<div><dt>${i}</dt><dd>${r}</dd></div>`).join(""),Bt("#p-w2").textContent=ti.mln<.01?"0 lat":Ci(ti.mln,ti.mln%1?1:0)+Ie+"mln lat",Bt("#suwak").setAttribute("aria-valuetext",Bt("#p-w").textContent),document.querySelectorAll("#presety button").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.v===t))}function Yd(s){let t=Fr[Le];s=Math.round(s/t.kr)*t.kr,s=+s.toFixed(2),ti[Le]=s,Bt("#suwak").value=s,t.zm(s),Sm(),history.replaceState(null,"","#"+Le+"="+s)}function Zd(s,t){if(!Sv)return;Bt("#blad").hidden=!0,Le&&(Fr[Le].st(),ti[Le]=Jd[Le]),Sn.classList.remove("start"),Sn.classList.add("eks"),Le=s;let e=Fr[s],n=Bt("#suwak");Bt("#p-t").textContent=e.t,Bt("#p-u").textContent=e.u,n.min=e.min,n.max=e.max,n.step=e.kr,Bt("#presety").innerHTML=e.pre.map(([i,r])=>`<button data-v="${r}">${i}</button>`).join(""),Bt("#czasowy").hidden=!0,Bt("#panel").hidden=!1,Bt("#panel").scrollTop=0,Xe.plyw=s==="ksiezyc"?1:0,Xe.sztucz=s==="morza"?1:0,Xe.obl=s==="morza"?0:s==="ksiezyc"?.5:1,Xe.pasy=s==="slonce"?.25:1,$d(),Bt("#czas").classList.toggle("nie",s==="morza"),n.setAttribute("aria-label",e.t),Yd(t??Qw[s]),e.start()}function xs(){if(!Le)return;Fr[Le].st(),ti[Le]=Jd[Le];let s=Le;Le=null,Sn.classList.remove("eks"),Bt("#panel").hidden=!0,Object.assign(Xe,{plyw:0,sztucz:0,obl:1,pasy:1,poziom:0,tilt:23.44}),$d(),Bt("#czas").classList.remove("nie"),history.replaceState(null,"",location.pathname+location.search),Bt(`[data-eks=${s}]`).focus({preventScroll:!0})}function $d(){let s=innerWidth<=760;Xe.przes=Sn.classList.contains("start")?s?[-.06,-.14]:[.16,-.03]:s?Le?[0,-.27]:[-.07,-.12]:Le?[.12,0]:[0,0]}var $c=[];function gs(s,t,e,n,i,r=1,a=null){let o=document.createElement(i?"button":"span");return o.className="et "+t,o.textContent=s,i&&(o.onclick=i,o.tabIndex=-1),Bt("#etykiety").append(o),$c.push({e:o,poz:e,wid:n,pri:r,w:0,lok:a}),o}function eT(){gs("Tu jeste\u015Bmy","tu",()=>ye.rzut([0,0,0]),t=>t>18.7,null,9),gs("S\u0142o\u0144ce","kl",()=>ye.C.slonce.kt>60?null:ye.rzut([0,0,0]),t=>t>9.6&&t<18.7&&Z.m>0,()=>Vd("slonce"),8),ei.forEach((t,e)=>gs(Mn[t].n,"kl",()=>ye.C[t].kt>90?null:ye.rzut(ye.C[t].poz),n=>n>(t==="ziemia"?7.9:9.4)&&n<14.1&&n<Mv[e]+1.75,()=>Vd(t),t==="ziemia"?7:6)),gs("Ksi\u0119\u017Cyc","kl",()=>ye.C.ksiezyc.kt>90?null:ye.rzut(ye.C.ksiezyc.poz),t=>t<9.75&&Z.mk>0,()=>Vd("ksiezyc"),5);let s=pi($i(259,12.4)).map(t=>t*173*yv);gs("Voyager 1, najdalszy wytw\xF3r cz\u0142owieka","gw",()=>ye.rzut(s),t=>t>13.5&&t<14.9&&!Le,null,4),gs("Galaktyka Andromedy","gw",()=>ye.rzut(ye.POZ_A),t=>t>20.6&&!Sn.classList.contains("start"),null,3);for(let[t,...e]of vs.nazwy){let n=pi(Qs(e)).map(r=>r*fv),i=Math.hypot(...e);gs(t,"gw",()=>ye.rzut(n),r=>r>15.2&&r<18.9&&r<Pi(i*fv)+1.7,null,i<9?3:2)}for(let t of vs.morza.miasta){let e=gs(t.n,"mi",()=>ye.naZiemi(t.la,t.lo),n=>Le==="morza"&&n<8,null,["Gda\u0144sk","Warszawa","Londyn","Amsterdam","Nowy Jork"].includes(t.n)?5:3);t.e=e}for(let[t,e,n,i]of[["wulkan","Neapol",-11.8,-7],["wulkan","Pompeje",7.3,4.5],["tsunami","Lizbona",8.6,-4.6],["tsunami","Bel\xE9m",2.8,-2.6],["tsunami","Almada",7.3,-.9],["tsunami","Caparica",.6,2.9],["tornado","El Reno",8.4,-8.8]])gs(e,"mi",()=>{let r=Z.lok;return r&&ye.zyw.rzut(n,ye.zyw.wys(r,n,i)+.03,i)},r=>r<5.1,null,5,t);$c.sort((t,e)=>e.pri-t.pri)}function nT(){let s=innerWidth,t=innerHeight,e=[...xm,Av],n=innerWidth<=760?58:104,i=Le&&!Bt("#panel").hidden?Bt("#panel").getBoundingClientRect():null,r=!Le&&!Sn.classList.contains("start")?Qc:null;for(let a of $c){let o=(a.lok?Z.lokalnie&&Z.miejsce===a.lok:!Z.miejsce||Z.L>7.2)&&a.wid(Z.L)?a.poz():null;if(o&&!Number.isFinite(o[0])&&(o=null),o){a.sz??=a.e.offsetWidth;let l=o[0],c=o[1],h=[l-6,c-15,l+a.sz+6,c+15];l<4||l+a.sz>s-n-4||c<54||c>t-12||e.some(d=>h[0]<d[2]&&h[2]>d[0]&&h[1]<d[3]&&h[3]>d[1])||[i,r].some(d=>d&&h[0]<d.right&&h[2]>d.left&&h[1]<d.bottom&&h[3]>d.top)?o=null:(e.push(h),a.e.style.transform=`translate(${l.toFixed(1)}px,${(c-16).toFixed(1)}px)`)}!!o!==a.w&&(a.w=!!o,a.e.classList.toggle("w",a.w))}if(Le==="morza")for(let a of vs.morza.miasta){let o=Z.poziom>=Math.max(1,a.t)-.3;o!==a.z&&(a.z=o,a.e.classList.toggle("za",o),$c.find(l=>l.e===a.e).sz=void 0)}}var xm=[],Av=[0,0,0,0],Qc=null,xv="",fm=0,iT={wulkan:"Jeden z najgro\u017Aniejszych wulkan\xF3w na \u015Bwiecie. Pod nim le\u017Cy Neapol, a po drugiej stronie ruiny Pompej\xF3w.",tsunami:"Tu Tag wpada do Atlantyku. W 1755 roku trz\u0119sienie ziemi, tsunami i po\u017Car zniszczy\u0142y wi\u0119kszo\u015B\u0107 miasta.",tornado:"Aleja Tornad. W 2013 roku przesz\u0142o t\u0119dy tornado szerokie na ponad 4 kilometry."};function Yc(){let[,s,t]=Z.miejsce&&Z.L<6.6?[0,Ri[Z.miejsce].n,iT[Z.miejsce]]:Xw.find(o=>Z.L>=o[0]),e=Z.cel,n=e!=="ziemia"&&Z.L<Math.min(e==="ksiezyc"?8.3:10.3,Pi(Mn[e].R)+2.1),i=n?Mn[e].n:s==="Ziemia"&&e!=="ziemia"?Mn[e].n:s==="Ziemia i Ksi\u0119\u017Cyc"&&e!=="ziemia"&&e!=="ksiezyc"?Mn[e].n:s,r=i===s?t:qw[e]||t;if(i===xv)return;xv=i;let a=Bt("#opis");a.classList.add("zm"),clearTimeout(Yc.t),Yc.t=setTimeout(()=>{a.querySelector("h2").textContent=i,a.querySelector("p").textContent=r,a.classList.remove("zm"),Qc=a.getBoundingClientRect()},Yc.raz?240:0),Yc.raz=1}function vm(){En&&(En.dop=null,En=null,Sn.classList.remove("lot"),Xe.L=Z.L)}function js(s){vm(),Sn.classList.contains("start")&&Zc(),Xe.L=ym(Xe.L+s)}var Zc=()=>{Sn.classList.remove("start"),$d()},Wd=(s,t)=>{Z.lokalnie?(Z.yawL+=s,Z.pitchL=Math.max(.02,Math.min(1.35,Z.pitchL+t))):(Z.yaw+=s,Z.pitch=Math.max(-1.5,Math.min(1.5,Z.pitch+t)))};function bm(){let s=Bt("#scena"),t=new Map,e=0;s.addEventListener("wheel",n=>{n.preventDefault(),js(Math.max(-90,Math.min(90,n.deltaY*(n.deltaMode?30:1)))*.0024)},{passive:!1}),Bt("#tasma").addEventListener("wheel",n=>{n.preventDefault(),js(Math.sign(n.deltaY)*.2)},{passive:!1}),s.addEventListener("pointerdown",n=>{s.setPointerCapture(n.pointerId),t.set(n.pointerId,[n.clientX,n.clientY]),di.yaw=di.pitch=0,En&&t.size>1&&vm(),e=0}),s.addEventListener("pointermove",n=>{let i=t.get(n.pointerId);if(!i)return;let r=n.clientX-i[0],a=n.clientY-i[1];if(t.set(n.pointerId,[n.clientX,n.clientY]),t.size===2){let[l,c]=[...t.values()],h=Math.hypot(l[0]-c[0],l[1]-c[1]);e&&js(-Pi(h/e)*1.6),e=h;return}En&&(En.yaw=En.pitch=null,En.dop=null);let o=Z.lokalnie?.004:.0052*Math.min(1,Math.max(.16,(Z.dist/Mn[Z.cel].R-1)*.32));di.yaw=-r*o,di.pitch=a*o,Wd(di.yaw,di.pitch),t.t=performance.now()});for(let n of["pointerup","pointercancel"])s.addEventListener(n,i=>{t.delete(i.pointerId),e=0,performance.now()-(t.t||0)>60&&(di.yaw=di.pitch=0),t.pusty=!t.size});bm.P=t,addEventListener("keydown",n=>{if(Bt("#dane").open||n.target.matches("input")){n.key==="Escape"&&Le&&xs();return}let i={ArrowUp:()=>js(-.18),ArrowDown:()=>js(.18),"+":()=>js(-.18),"-":()=>js(.18),ArrowLeft:()=>Wd(-.09,0),ArrowRight:()=>Wd(.09,0),Escape:xs}[n.key];i?(n.preventDefault(),i()):n.key===" "&&!n.target.closest("button,a")&&(n.preventDefault(),Bt("#pauza").click())}),Bt("#lec").onclick=()=>{Zc(),Jc()},Bt("#sam").onclick=()=>{Zc(),Bt("#scena").focus()},Bt("#logo").onclick=()=>{xs(),_s(21.25,{pitch:.72,T:Math.min(16,2+Math.abs(21.25-Z.L))})},document.querySelectorAll("[data-eks]").forEach(n=>n.onclick=()=>Zd(n.dataset.eks)),Bt("#zamknij").onclick=xs,Bt("#suwak").oninput=n=>Yd(+n.target.value),Bt("#suwak2").oninput=n=>{ti.mln=+n.target.value,Sm()},Bt("#presety").onclick=n=>{let i=n.target.closest("button");i&&Yd(+i.dataset.v)},Bt("#pauza").onclick=()=>{Ur=!Ur,Bt("#pauza").classList.toggle("st",Ur),Bt("#pauza").setAttribute("aria-label",Ur?"Wzn\xF3w czas":"Zatrzymaj czas")},Bt("#o").onclick=()=>Bt("#dane").showModal(),Bt("#d-z").onclick=()=>Bt("#dane").close(),Bt("#dane").onclick=n=>{n.target.id==="dane"&&n.target.close()},Bt("#skala").oninput=n=>{vm(),Sn.classList.contains("start")&&Zc(),Xe.L=ym(+n.target.value)};for(let[n,i]of wv){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{xs(),Sn.classList.contains("start")&&Zc(),i<5?Zd("wulkan"):i<8?Jc():_s(i>20?i:i+Zi,{cel:i<10?"ziemia":Z.cel,pitch:i>20?.72:i<14&&i>10?.6:null})},Bt("#miejsca").append(r)}}var jd=1,Qn=1,jc=16,Kc=0;function vv(){jd=Math.min(devicePixelRatio,Xd?2:1.75),Qn=Math.min(Qn,jd);let s=innerWidth,t=innerHeight;ye.rozmiar(s,t,Qn);let e=Math.tan(ye.cam.fov*pm/2)*Math.min(1,(s-(s>760?104:58))/t);Zi=Math.max(0,Pi(.384/e)),gm=Pi(2*Math.tan(ye.cam.fov*pm/2)*s/t),Ks.rozmiar(),$d(),Qc=Bt("#opis").getBoundingClientRect(),$c.forEach(n=>n.sz=void 0)}function Ev(s){if(En)jw(s);else{if(Z.miejsce&&Xe.L>7.9&&(Z.miejsce=Z.lok=null,gv(Le)&&xs()),Xe.L=ym(Xe.L),Z.L+=(Xe.L-Z.L)*(1-Math.exp(-s*7)),!bm.P.size){Wd(di.yaw,di.pitch);let i=Math.exp(-s*4.2);di.yaw*=i,di.pitch*=i}Sn.classList.contains("start")&&!_m&&(Z.yaw+=s*.012)}let t=(i,r)=>Math.exp(-s*r);for(let i of["plyw","sztucz","obl","pasy"])Z[i==="plyw"?"plyw":i]+=(Xe[i]-Z[i])*(1-t(i,2.6));Z.poziom+=(Xe.poziom-Z.poziom)*(1-Math.exp(-s*5)),Z.tilt+=(Xe.tilt-Z.tilt)*(1-Math.exp(-s*5));for(let i of[0,1])qc[i]+=(Xe.przes[i]-qc[i])*(1-Math.exp(-s*2.4));if(Z.przes=[Math.round(qc[0]*1e4)/1e4,Math.round(qc[1]*1e4)/1e4],Jw(s),Z.lokalnie&&!Hd){Hd=!0;let i=Ri[Z.miejsce];Z.yawL=i.yaw,Z.pitchL=i.pitch,ye.zyw.zeruj(Z.lok),Z.lok.sila=Tv[Z.miejsce]??Jd[Z.miejsce]}else Z.lokalnie||(Hd=!1);Sn.classList.toggle("dzien",!!Z.lokalnie&&tT()),Z.dtL=Ur?0:Math.min(s,.05),ye.klatka(s),nT(),Yc();let e=Z.L+gm;if(Ks.rysuj(e),fm+=s,fm>.09){fm=0,Bt("#wskaz b").textContent=Xc(10**e),document.activeElement!==Bt("#skala")&&(Bt("#skala").value=Z.L),Bt("#skala").setAttribute("aria-valuetext",Xc(10**e)),Bt("#data").textContent=new Date(Date.UTC(2e3,0,1,12)+Z.lata*Kd*864e5).toLocaleDateString("pl-PL",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});let i=+Bt("#tempo").dataset.v,r=i/3600,a=i/86400;if(Z.lokalnie){let o=Z.lok,l=o.t/60;Bt("#data").textContent=l<1?Math.round(o.t)+Ie+"s symulacji":Math.floor(l)+Ie+"min "+String(Math.floor(o.t%60)).padStart(2,"0")+Ie+"s",gv(Le)&&Sm()}Bt("#tempo").textContent=Ur?"czas zatrzymany":Z.miejsce&&Z.L<7.95?Z.lokalnie&&Z.lok?.sim>1?Z.lok.sim+Ie+"razy szybciej":"czas rzeczywisty":"1"+Ie+"s = "+(r<1?Math.round(i/60)+Ie+"min":a<2?Math.round(r)+Ie+"godz.":a<60?Math.round(a)+Ie+"dni":Math.round(a/30.4)+Ie+"mies."),!Le&&!Sn.classList.contains("start")&&Bt("#czas").classList.toggle("nie",Z.L>14.3)}xm=[];let n=innerWidth<=760&&Qc?Qc.top-16:1e4;if(Kc%20===0){let i=Bt("#wskaz").getBoundingClientRect();Av=[i.left-8,i.top,i.right,i.bottom]}[...Bt("#miejsca").children].forEach((i,r)=>{let a=Ks.y(wv[r][1]+(r?Zi:0)+gm),o=a<70||a>Ks.H-(innerWidth>760?118:60)||Math.abs(a-Ks.H/2)<46||a>n;!o&&!Le|innerWidth>760&&(i.sz??=i.offsetWidth,xm.push([innerWidth-Ks.W-i.sz-14,a-16,innerWidth,a+16])),i.classList.toggle("u",o),i.style.transform=`translateY(${(a-23).toFixed(1)}px)`})}var _v=0;function Rv(s){if(requestAnimationFrame(Rv),window.__stop)return;let t=Math.min(.1,(s-_v)/1e3||.016);_v=s,Ev(t),document.visibilityState==="visible"&&t<.1&&(jc+=(t*1e3-jc)*.04,++Kc>70&&(jc>25&&Qn>.7?(Qn=Math.max(.7,Qn*.84),ye.rozmiar(innerWidth,innerHeight,Qn),Kc=0):jc<12&&Qn<jd&&Kc>400&&(Qn=Math.min(jd,Qn*1.12),ye.rozmiar(innerWidth,innerHeight,Qn),Kc=0)))}async function sT(){try{let s=a=>fetch(a).then(o=>{if(!o.ok)throw Error(a);return o}),[t,e,n]=await Promise.all([s("dane/gwiazdy.bin").then(a=>a.arrayBuffer()),s("dane/nazwy.json").then(a=>a.json()),s("dane/morza.json").then(a=>a.json()),document.fonts.load("900 38px Waska","0\u017C")]);vs={gwiazdy:new Float32Array(t),nazwy:e,morza:n},ye=await uv(Bt("#scena"),vs,Xd,a=>Bt("#lec").style.setProperty("--post",a)),Z=ye.stan,Z.tilt=23.44,Z.baza=ih(Z.lata),qd(1),Ks=dv(Bt("#tasma"),a=>js(a)),Qn=Math.min(devicePixelRatio,Xd?1.6:1.5),Z.yaw=2.5,Z.pitch=.62,eT(),bm(),vv(),qc=[...Xe.przes],addEventListener("resize",vv),new ResizeObserver(()=>Ks.rozmiar()).observe(Bt("#tasma")),ye.kompiluj();let i=()=>{let a=Z.L,o=Z.plyw;for(let l of[18.7,15.5,12.5,9,7.4])Z.L=l,Z.plyw=l<8?1:0,ye.klatka(0);Z.L=a,Z.plyw=o,Z.brud=!0};i(),requestAnimationFrame(Rv),Sn.classList.add("zywe"),await ye.wczytaj(),i(),await ye.zyw.rozgrzej(),Sv=!0,Bt("#lec").disabled=!1,Bt("#lec span").textContent="Le\u0107 na Ziemi\u0119",Sn.classList.add("gotowe");let r=location.hash.match(/^#(slonce|ksiezyc|morza|wulkan|tsunami|tornado)=(-?[\d.]+)$/);r&&Zd(r[1],Math.min(Fr[r[1]].max,Math.max(Fr[r[1]].min,+r[2]))),window.__S={GOT:fo,S:ye,st:Z,cel:Xe,lec:_s,otworz:Zd,ustaw:Yd,zamknij:xs,doCiala:Vd,doZiemi:Jc,klatka:Ev,wart:ti,get lot(){return En},get dpr(){return Qn},get sr(){return jc},get dL(){return Zi}},Bt("#scena").addEventListener("webglcontextlost",a=>{a.preventDefault(),mm("Karta graficzna przerwa\u0142a rysowanie. Od\u015Bwie\u017C stron\u0119, \u017Ceby wr\xF3ci\u0107 do lotu.")})}catch(s){console.error(s),mm(/WebGL/i.test(s.message)?"Ta przegl\u0105darka nie uruchamia grafiki 3D. W\u0142\u0105cz przyspieszenie sprz\u0119towe albo otw\xF3rz stron\u0119 w Chrome, Edge lub Firefoksie.":"Nie uda\u0142o si\u0119 wczyta\u0107 danych. Sprawd\u017A po\u0142\u0105czenie i od\u015Bwie\u017C stron\u0119.")}}sT();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
