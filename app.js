var f_=Object.defineProperty;var tg=(s,t)=>{for(var e in t)f_(s,e,{get:t[e],enumerable:!0})};var ea={};tg(ea,{AU:()=>p_,EPS:()=>No,G0:()=>Eu,GAL_C:()=>Yi,GAL_N:()=>ps,GAL_Y:()=>v_,GM:()=>ko,LY:()=>g_,MASY:()=>Us,PC:()=>m_,PLANETY:()=>mi,RAD:()=>Un,RO:()=>Uo,ROK:()=>Qr,doThree:()=>Pi,energia:()=>x_,interp:()=>rg,jasnosc:()=>Pf,kepler:()=>ig,kierunek:()=>ms,kolumna:()=>Nf,krok:()=>Cu,ksiezyc:()=>Df,latOdJ2000:()=>Fo,lej:()=>kf,nachylenie:()=>Lf,objetosc:()=>ta,orbita:()=>pr,plywy:()=>If,predkoscFali:()=>__,profilFali:()=>y_,promienWiatru:()=>Oo,rownik:()=>mr,skalaEF:()=>Ff,spadekCisnienia:()=>Uf,spadekW:()=>S_,stanDnia:()=>Ru,temperatura:()=>zf,wiatr:()=>M_,zElementow:()=>sg});var p_=149597870700,m_=0x6da012f95c9e88,g_=9460730472580800,ko=4*Math.PI**2,Qr=365.25,Un=Math.PI/180,No=23.43928*Un,ng={merkury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,149472.67411175,.16047689,-.12534081],wenus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,58517.81538729,.00268329,-.27769418],ziemia:[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,19140.30268499,.44441088,-.29257343],jowisz:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,1222.49362201,-.41897216,-.28867794],uran:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,428.48202785,.40805281,.04240589],neptun:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,218.45945325,-.32241464,-.00508664]},mi=Object.keys(ng),Us=[16601e-11,24478e-10,30404e-10,32272e-11,95479e-8,28589e-8,43662e-9,51514e-9],ig=(s,t)=>{let e=s+t*Math.sin(s);for(let n=0;n<12;n++){let i=(e-t*Math.sin(e)-s)/(1-t*Math.cos(e));if(e-=i,Math.abs(i)<1e-13)break}return e};function sg(s,t,e,n,i,r,a){let o=ig(r,t),l=Math.cos(o),c=Math.sin(o),u=Math.sqrt(1-t*t),d=Math.sqrt(a/s**3),h=1-t*l,f=s*(l-t),p=s*u*c,v=-s*d*c/h,g=s*d*u*l/h,m=Math.cos(n),_=Math.sin(n),M=Math.cos(i),y=Math.sin(i),A=Math.cos(e),b=Math.sin(e),x=[M*m-y*_*A,M*_+y*m*A,y*b],S=[-y*m-M*_*A,-y*_+M*m*A,M*b];return{p:x.map((R,E)=>R*f+S[E]*p),v:x.map((R,E)=>R*v+S[E]*g)}}function Ru(s){let t=s/100,e=new Float64Array(54);return mi.forEach((n,i)=>{let[r,a,o,l,c,u,d,h,f]=ng[n],p=(c+h*t)*Un,v=(u+f*t)*Un,g=(l+d*t)*Un,m=sg(r,a,o*Un,v,p-v,(g-p)%(2*Math.PI),ko*(1+Us[i]));e.set([...m.p,...m.v],(i+1)*6)}),e}var fs=new Float64Array(27);function eg(s,t){fs.fill(0);for(let e=0;e<9;e++)for(let n=e+1;n<9;n++){let i=e*6,r=n*6,a=s[r]-s[i],o=s[r+1]-s[i+1],l=s[r+2]-s[i+2],c=a*a+o*o+l*l,u=ko/(c*Math.sqrt(c)),d=u*(n?Us[n-1]:t),h=u*(e?Us[e-1]:t);fs[e*3]+=a*d,fs[e*3+1]+=o*d,fs[e*3+2]+=l*d,fs[n*3]-=a*h,fs[n*3+1]-=o*h,fs[n*3+2]-=l*h}}function Cu(s,t,e){let n=0,i=Math.sign(e),r=Math.abs(e),a=0;for(;n<r-1e-15&&a++<4e3;){let o=.02;for(let c=1;c<9;c++){let u=c*6,d=Math.hypot(s[u]-s[0],s[u+1]-s[1],s[u+2]-s[2]);o=Math.min(o,.012*Math.sqrt(d**3/Math.max(t,.05)))}o=Math.min(o,r-n);let l=o*i;eg(s,t);for(let c=0;c<9;c++)for(let u=0;u<3;u++)s[c*6+3+u]+=fs[c*3+u]*l/2,s[c*6+u]+=s[c*6+3+u]*l;eg(s,t);for(let c=0;c<9;c++)for(let u=0;u<3;u++)s[c*6+3+u]+=fs[c*3+u]*l/2;n+=o}return s}function x_(s,t){let e=0;for(let n=0;n<9;n++){let i=n?Us[n-1]:t,r=n*6;e+=.5*i*(s[r+3]**2+s[r+4]**2+s[r+5]**2);for(let a=n+1;a<9;a++){let o=a*6;e-=ko*i*Us[a-1]/Math.hypot(s[r]-s[o],s[r+1]-s[o+1],s[r+2]-s[o+2])}}return e}function pr(s,t,e){let n=(t+1)*6,i=[0,1,2].map(y=>s[n+y]-s[y]),r=[3,4,5].map(y=>s[n+y]-s[y]),a=Math.hypot(...i),o=r[0]**2+r[1]**2+r[2]**2,l=ko*(e+Us[t]),c=[i[1]*r[2]-i[2]*r[1],i[2]*r[0]-i[0]*r[2],i[0]*r[1]-i[1]*r[0]],u=Math.hypot(...c),d=c.map(y=>y/u);if(e<.001)return{wolna:!0,r:i,v:r,R:a,e:1/0};let h=[0,1,2].map(y=>((o-l/a)*i[y]-(i[0]*r[0]+i[1]*r[1]+i[2]*r[2])*r[y])/l),f=Math.hypot(...h),p=f>1e-6?h.map(y=>y/f):i.map(y=>y/a),v=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]],g=o/2-l/a,m=u*u/l,_=-l/(2*g),M=Math.atan2(i[0]*v[0]+i[1]*v[1]+i[2]*v[2],i[0]*p[0]+i[1]*p[1]+i[2]*p[2]);return{wolna:f>=1,a:_,e:f,p:m,P:p,Q:v,nu:M,R:a,r:i,v:r,rok:f<1?Math.sqrt(_**3/(e+Us[t])):1/0,min:m/(1+f),max:f<1?m/(1-f):1/0}}var Pf=s=>s<=0?0:s<.43?.23*s**2.3:s<2?s**4:1.4*s**3.5,zf=(s,t,e)=>254.8*(s/(t*t*Math.sqrt(1-e*e)))**.25+33-273.15,If=s=>({ksiezyc:.535*s,slonce:.246,razem:.535*s+.246});function Lf(s,t){let e=23.44+1.2*Math.sin(s*2*Math.PI/.041)*Math.min(1,s/.02),n=s/100,i=23.44+17*(1-Math.cos(n*7.1))*.5+11*Math.sin(n*15.3)*n**.5+5*Math.sin(n*41)*n**.5,r=Math.max(0,1-t/.5);return(s>3?23.44:e)*(1-r)+i*r}function Df(s){let t=s*Qr,e=(218.316+13.176396*t)*Un,n=(134.963+13.064993*t)*Un,i=(93.272+13.22935*t)*Un,r=e+6.289*Un*Math.sin(n),a=5.128*Un*Math.sin(i),o=385001e3-20905e3*Math.cos(n);return[o*Math.cos(a)*Math.cos(r),o*Math.cos(a)*Math.sin(r),o*Math.sin(a)]}var mr=([s,t,e])=>[s,t*Math.cos(No)+e*Math.sin(No),-t*Math.sin(No)+e*Math.cos(No)],ms=(s,t)=>mr([Math.cos(t*Un)*Math.cos(s*Un),Math.cos(t*Un)*Math.sin(s*Un),Math.sin(t*Un)]),Yi=ms(266.405,-28.936),ps=ms(192.8595,27.1283),v_=[ps[1]*Yi[2]-ps[2]*Yi[1],ps[2]*Yi[0]-ps[0]*Yi[2],ps[0]*Yi[1]-ps[1]*Yi[0]],Pi=([s,t,e])=>[s,e,-t],Fo=s=>(s-Date.UTC(2e3,0,1,12))/(Qr*864e5),Eu=9.81,rg=(s,t)=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){let[n,i]=s[e-1],[r,a]=s[e];return i+(a-i)*(t-n)/(r-n)}return s.at(-1)[1]},__=s=>Math.sqrt(Eu*s),y_=s=>{if(s<=0)return 0;let t=760,e=s/t,n=Math.exp(-Math.max(0,e-.9)*.9)*Math.min(1,e*4);return e<.42?-.38*Math.sin(Math.PI*e/.42):n*Math.sin(2*Math.PI*(e-.42)/1.1)*(e>.97?.7:1)},Nf=s=>rg([[0,.6],[1,1],[2,3.5],[3,9],[4,17],[5,30],[6,38],[7,45]],s),ta=s=>s<1?1e-5:10**(s-5)*1.6,Uo=1.12,Uf=s=>Uo*s*s/100,M_=(s,t,e)=>s<t?e*s/t:e*t/s,S_=(s,t,e)=>Uo*e*e*(s<t?1-.5*(s/t)**2:.5*(t/s)**2),kf=(s,t,e,n)=>{let i=Uo*Eu*Math.max(t-s,1),r=Uo*n*n;return i>=r?0:i>r/2?e*Math.sqrt(2*(1-i/r)):e*n/Math.sqrt(2*Eu*Math.max(t-s,1))},Ff=s=>{let t=s*3.6;return t<105?null:t<138?0:t<178?1:t<218?2:t<267?3:t<322?4:5},Oo=s=>35+Math.max(0,s-28)*1.35;var Mo={};tg(Mo,{ACESFilmicToneMapping:()=>Fd,AddEquation:()=>er,AddOperation:()=>nm,AdditiveAnimationBlendMode:()=>Zd,AdditiveBlending:()=>rs,AgXToneMapping:()=>Bd,AlphaFormat:()=>jd,AlwaysCompare:()=>Jd,AlwaysDepth:()=>rl,AlwaysStencilFunc:()=>cm,AmbientLight:()=>sc,AnimationAction:()=>pc,AnimationClip:()=>$s,AnimationLoader:()=>Xh,AnimationMixer:()=>sd,AnimationObjectGroup:()=>id,AnimationUtils:()=>Wh,ArcCurve:()=>Al,ArrayCamera:()=>uc,ArrowHelper:()=>Ad,AttachedBindMode:()=>wh,Audio:()=>dc,AudioAnalyser:()=>nd,AudioContext:()=>ao,AudioListener:()=>td,AudioLoader:()=>Jh,AxesHelper:()=>Ed,BackSide:()=>fn,BasicDepthPacking:()=>om,BasicShadowMap:()=>R0,BatchedMesh:()=>_l,BezierInterpolant:()=>Jl,Bone:()=>Ua,BooleanKeyframeTrack:()=>ns,Box2:()=>mc,Box3:()=>_n,Box3Helper:()=>wd,BoxGeometry:()=>Mi,BoxHelper:()=>bd,BufferAttribute:()=>de,BufferGeometry:()=>fe,BufferGeometryLoader:()=>cc,ByteType:()=>Hd,Cache:()=>ki,Camera:()=>Cs,CameraHelper:()=>Sd,CanvasTexture:()=>Gh,CapsuleGeometry:()=>Sl,CatmullRomCurve3:()=>El,CineonToneMapping:()=>kd,CircleGeometry:()=>bl,ClampToEdgeWrapping:()=>In,Clock:()=>ud,Color:()=>jt,ColorKeyframeTrack:()=>eo,ColorManagement:()=>ze,Compatibility:()=>gx,CompressedArrayTexture:()=>Oh,CompressedCubeTexture:()=>Bh,CompressedTexture:()=>Nr,CompressedTextureLoader:()=>qh,ConeGeometry:()=>Va,ConstantAlphaFactor:()=>Qp,ConstantColorFactor:()=>$p,Controls:()=>Cd,CubeCamera:()=>Ps,CubeDepthTexture:()=>Oa,CubeReflectionMapping:()=>bi,CubeRefractionMapping:()=>as,CubeTexture:()=>Ys,CubeTextureLoader:()=>jh,CubicBezierCurve:()=>Ha,CubicBezierCurve3:()=>Rl,CubicInterpolant:()=>Kl,CullFaceBack:()=>zd,CullFaceFront:()=>kp,CullFaceFrontBack:()=>E0,CullFaceNone:()=>Up,Curve:()=>ti,CurvePath:()=>Pl,CustomBlending:()=>tr,CustomToneMapping:()=>Od,CylinderGeometry:()=>Ga,Cylindrical:()=>dd,Data3DTexture:()=>ws,DataArrayTexture:()=>Pr,DataTexture:()=>rn,DataTextureLoader:()=>Yh,DataUtils:()=>Qs,DecrementStencilOp:()=>j0,DecrementWrapStencilOp:()=>Z0,DefaultLoadingManager:()=>Sm,DepthFormat:()=>Fi,DepthStencilFormat:()=>Hi,DepthTexture:()=>yi,DetachedBindMode:()=>im,DirectionalLight:()=>ic,DirectionalLightHelper:()=>Md,DiscreteInterpolant:()=>$l,DodecahedronGeometry:()=>wl,DoubleSide:()=>pn,DstAlphaFactor:()=>qp,DstColorFactor:()=>Yp,DynamicCopyUsage:()=>ux,DynamicDrawUsage:()=>sx,DynamicReadUsage:()=>ox,EdgesGeometry:()=>Tl,EllipseCurve:()=>Ur,EqualCompare:()=>dm,EqualDepth:()=>ol,EqualStencilFunc:()=>Q0,EquirectangularReflectionMapping:()=>qr,EquirectangularRefractionMapping:()=>jr,Euler:()=>_i,EventDispatcher:()=>Qn,ExternalTexture:()=>Ba,ExtrudeGeometry:()=>Dl,FileLoader:()=>Si,Float16BufferAttribute:()=>Dh,Float32BufferAttribute:()=>$t,FloatType:()=>on,Fog:()=>pl,FogExp2:()=>fl,FramebufferTexture:()=>Fh,FrontSide:()=>Gi,Frustum:()=>es,FrustumArray:()=>ka,GLBufferAttribute:()=>ld,GLSL1:()=>dx,GLSL3:()=>Qd,GreaterCompare:()=>fm,GreaterDepth:()=>cl,GreaterEqualCompare:()=>$d,GreaterEqualDepth:()=>ll,GreaterEqualStencilFunc:()=>ix,GreaterStencilFunc:()=>ex,GridHelper:()=>_d,Group:()=>Ui,HTMLTexture:()=>Vh,HalfFloatType:()=>Rn,HemisphereLight:()=>tc,HemisphereLightHelper:()=>vd,IcosahedronGeometry:()=>Fr,ImageBitmapLoader:()=>$h,ImageLoader:()=>Js,ImageUtils:()=>dl,IncrementStencilOp:()=>q0,IncrementWrapStencilOp:()=>Y0,InstancedBufferAttribute:()=>yn,InstancedBufferGeometry:()=>ss,InstancedInterleavedBuffer:()=>lc,InstancedMesh:()=>Dr,Int16BufferAttribute:()=>Ih,Int32BufferAttribute:()=>Lh,Int8BufferAttribute:()=>Ch,IntType:()=>vc,InterleavedBuffer:()=>Lr,InterleavedBufferAttribute:()=>js,Interpolant:()=>Rs,InterpolateBezier:()=>Th,InterpolateDiscrete:()=>Aa,InterpolateLinear:()=>hl,InterpolateSmooth:()=>Qo,InterpolationSamplingMode:()=>mx,InterpolationSamplingType:()=>px,InvertStencilOp:()=>K0,KeepStencilOp:()=>tl,KeyframeTrack:()=>qn,LOD:()=>gl,LatheGeometry:()=>Nl,Layers:()=>zr,LessCompare:()=>hm,LessDepth:()=>al,LessEqualCompare:()=>Kd,LessEqualDepth:()=>Rr,LessEqualStencilFunc:()=>tx,LessStencilFunc:()=>J0,Light:()=>Bi,LightProbe:()=>ac,LightShadow:()=>Vr,Line:()=>Oi,Line3:()=>pd,LineBasicMaterial:()=>En,LineCurve:()=>Wa,LineCurve3:()=>Cl,LineDashedMaterial:()=>Zl,LineLoop:()=>yl,LineSegments:()=>ci,LinearFilter:()=>He,LinearInterpolant:()=>to,LinearMipMapLinearFilter:()=>L0,LinearMipMapNearestFilter:()=>I0,LinearMipmapLinearFilter:()=>jn,LinearMipmapNearestFilter:()=>Vd,LinearSRGBColorSpace:()=>Ra,LinearToneMapping:()=>Nd,LinearTransfer:()=>Ca,Loader:()=>Nn,LoaderUtils:()=>ro,LoadingManager:()=>io,LoopOnce:()=>sm,LoopPingPong:()=>am,LoopRepeat:()=>rm,MOUSE:()=>T0,Material:()=>dn,MaterialBlending:()=>C0,MaterialLoader:()=>oc,MathUtils:()=>Tx,Matrix2:()=>fd,Matrix3:()=>ye,Matrix4:()=>he,MaxEquation:()=>Vp,Mesh:()=>Te,MeshBasicMaterial:()=>ts,MeshDepthMaterial:()=>Ja,MeshDistanceMaterial:()=>Qa,MeshLambertMaterial:()=>jl,MeshMatcapMaterial:()=>Yl,MeshNormalMaterial:()=>ql,MeshPhongMaterial:()=>Wl,MeshPhysicalMaterial:()=>Hl,MeshStandardMaterial:()=>$a,MeshToonMaterial:()=>Xl,MinEquation:()=>Gp,MirroredRepeatWrapping:()=>Ta,MixOperation:()=>em,MultiplyBlending:()=>Ld,MultiplyOperation:()=>lo,NearestFilter:()=>We,NearestMipMapLinearFilter:()=>z0,NearestMipMapNearestFilter:()=>P0,NearestMipmapLinearFilter:()=>xc,NearestMipmapNearestFilter:()=>co,NeutralToneMapping:()=>Gd,NeverCompare:()=>um,NeverDepth:()=>sl,NeverStencilFunc:()=>$0,NoBlending:()=>ei,NoColorSpace:()=>wi,NoNormalPacking:()=>G0,NoToneMapping:()=>Vi,NormalAnimationBlendMode:()=>Qc,NormalBlending:()=>zs,NormalGAPacking:()=>H0,NormalRGPacking:()=>V0,NotEqualCompare:()=>pm,NotEqualDepth:()=>ul,NotEqualStencilFunc:()=>nx,NumberKeyframeTrack:()=>Br,Object3D:()=>Oe,ObjectLoader:()=>Kh,ObjectSpaceNormalMap:()=>lm,OctahedronGeometry:()=>Za,OneFactor:()=>Xr,OneMinusConstantAlphaFactor:()=>tm,OneMinusConstantColorFactor:()=>Jp,OneMinusDstAlphaFactor:()=>jp,OneMinusDstColorFactor:()=>Zp,OneMinusSrcAlphaFactor:()=>nr,OneMinusSrcColorFactor:()=>Xp,OrthographicCamera:()=>Hr,PCFShadowMap:()=>oo,PCFSoftShadowMap:()=>Fp,PMREMGenerator:()=>su,Path:()=>Zs,PerspectiveCamera:()=>nn,Plane:()=>xi,PlaneGeometry:()=>Dn,PlaneHelper:()=>Td,PointLight:()=>nc,PointLightHelper:()=>xd,Points:()=>Xn,PointsMaterial:()=>Fa,PolarGridHelper:()=>yd,PolyhedronGeometry:()=>As,PositionalAudio:()=>ed,PropertyBinding:()=>Ve,PropertyMixer:()=>fc,QuadraticBezierCurve:()=>Xa,QuadraticBezierCurve3:()=>qa,Quaternion:()=>Xe,QuaternionKeyframeTrack:()=>Gr,QuaternionLinearInterpolant:()=>Ql,R11_EAC_Format:()=>Pc,RED_GREEN_RGTC2_Format:()=>xo,RED_RGTC1_Format:()=>Kc,REVISION:()=>Np,RG11_EAC_Format:()=>go,RGBADepthPacking:()=>F0,RGBAFormat:()=>hn,RGBAIntegerFormat:()=>Sc,RGBA_ASTC_10x10_Format:()=>Wc,RGBA_ASTC_10x5_Format:()=>Gc,RGBA_ASTC_10x6_Format:()=>Vc,RGBA_ASTC_10x8_Format:()=>Hc,RGBA_ASTC_12x10_Format:()=>Xc,RGBA_ASTC_12x12_Format:()=>qc,RGBA_ASTC_4x4_Format:()=>Lc,RGBA_ASTC_5x4_Format:()=>Dc,RGBA_ASTC_5x5_Format:()=>Nc,RGBA_ASTC_6x5_Format:()=>Uc,RGBA_ASTC_6x6_Format:()=>kc,RGBA_ASTC_8x5_Format:()=>Fc,RGBA_ASTC_8x6_Format:()=>Oc,RGBA_ASTC_8x8_Format:()=>Bc,RGBA_BPTC_Format:()=>jc,RGBA_ETC2_EAC_Format:()=>Cc,RGBA_PVRTC_2BPPV1_Format:()=>Ac,RGBA_PVRTC_4BPPV1_Format:()=>Tc,RGBA_S3TC_DXT1_Format:()=>fo,RGBA_S3TC_DXT3_Format:()=>po,RGBA_S3TC_DXT5_Format:()=>mo,RGBDepthPacking:()=>O0,RGBFormat:()=>Yd,RGBIntegerFormat:()=>D0,RGB_BPTC_SIGNED_Format:()=>Yc,RGB_BPTC_UNSIGNED_Format:()=>Zc,RGB_ETC1_Format:()=>Ec,RGB_ETC2_Format:()=>Rc,RGB_PVRTC_2BPPV1_Format:()=>wc,RGB_PVRTC_4BPPV1_Format:()=>bc,RGB_S3TC_DXT1_Format:()=>ho,RGDepthPacking:()=>B0,RGFormat:()=>Is,RGIntegerFormat:()=>Mc,RawShaderMaterial:()=>Ka,Ray:()=>Ts,Raycaster:()=>cd,RectAreaLight:()=>rc,RedFormat:()=>sr,RedIntegerFormat:()=>uo,ReinhardToneMapping:()=>Ud,RenderObjectRefreshType:()=>xx,RenderTarget:()=>Ia,RenderTarget3D:()=>rd,RepeatWrapping:()=>Qi,ReplaceStencilOp:()=>X0,ReverseSubtractEquation:()=>Bp,RingGeometry:()=>Or,SIGNED_R11_EAC_Format:()=>zc,SIGNED_RED_GREEN_RGTC2_Format:()=>Jc,SIGNED_RED_RGTC1_Format:()=>$c,SIGNED_RG11_EAC_Format:()=>Ic,SRGBColorSpace:()=>vn,SRGBTransfer:()=>Be,Scene:()=>en,ShaderChunk:()=>Ce,ShaderLib:()=>Wi,ShaderMaterial:()=>Je,ShadowMaterial:()=>Vl,Shape:()=>Ks,ShapeGeometry:()=>Ul,ShapePath:()=>Rd,ShapeUtils:()=>vi,ShortType:()=>Wd,Skeleton:()=>vl,SkeletonHelper:()=>gd,SkinnedMesh:()=>xl,Source:()=>Ah,Sphere:()=>un,SphereGeometry:()=>Es,Spherical:()=>hd,SphericalHarmonics3:()=>so,SplineCurve:()=>ja,SpotLight:()=>ec,SpotLightHelper:()=>md,Sprite:()=>ml,SpriteMaterial:()=>Na,SrcAlphaFactor:()=>Dd,SrcAlphaSaturateFactor:()=>Kp,SrcColorFactor:()=>Wp,StaticCopyUsage:()=>cx,StaticDrawUsage:()=>tu,StaticReadUsage:()=>ax,StereoCamera:()=>Qh,StreamCopyUsage:()=>hx,StreamDrawUsage:()=>rx,StreamReadUsage:()=>lx,StringKeyframeTrack:()=>is,SubtractEquation:()=>Op,SubtractiveBlending:()=>Id,TOUCH:()=>A0,TangentSpaceNormalMap:()=>os,TetrahedronGeometry:()=>kl,Texture:()=>Ye,TextureLoader:()=>Zh,TextureSource:()=>li,TextureUtils:()=>Pd,Timer:()=>hc,TimestampQuery:()=>fx,TorusGeometry:()=>Fl,TorusKnotGeometry:()=>Ol,Triangle:()=>qs,TriangleFanDrawMode:()=>k0,TriangleStripDrawMode:()=>U0,TrianglesDrawMode:()=>N0,TubeGeometry:()=>Bl,UVMapping:()=>gc,Uint16BufferAttribute:()=>La,Uint32BufferAttribute:()=>Da,Uint8BufferAttribute:()=>Ph,Uint8ClampedBufferAttribute:()=>zh,Uniform:()=>ad,UniformsGroup:()=>od,UniformsLib:()=>qt,UniformsUtils:()=>Mm,UnsignedByteType:()=>Yn,UnsignedInt101111Type:()=>qd,UnsignedInt248Type:()=>ir,UnsignedInt5999Type:()=>Xd,UnsignedIntType:()=>Zn,UnsignedShort4444Type:()=>_c,UnsignedShort5551Type:()=>yc,UnsignedShortType:()=>Yr,VSMShadowMap:()=>Wr,Vector2:()=>ct,Vector3:()=>z,Vector4:()=>Re,VectorKeyframeTrack:()=>no,VideoFrameTexture:()=>kh,VideoTexture:()=>Ml,WebGL3DRenderTarget:()=>Rh,WebGLArrayRenderTarget:()=>Eh,WebGLCoordinateSystem:()=>Jn,WebGLCubeRenderTarget:()=>rr,WebGLRenderTarget:()=>$e,WebGLRenderer:()=>ru,WebGLUtils:()=>fv,WebGPUCoordinateSystem:()=>Ws,WebXRController:()=>Ir,WireframeGeometry:()=>Gl,WrapAroundEnding:()=>Ea,ZeroCurvatureEnding:()=>Vs,ZeroFactor:()=>Hp,ZeroSlopeEnding:()=>Hs,ZeroStencilOp:()=>W0,createCanvasElement:()=>mm,error:()=>se,getConsoleFunction:()=>Mx,log:()=>za,setConsoleFunction:()=>yx,warn:()=>Gt,warnOnce:()=>Ln});var Np="188",T0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},A0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,zd=1,kp=2,E0=3,R0=0,oo=1,Fp=2,Wr=3,Gi=0,fn=1,pn=2,ei=0,zs=1,rs=2,Id=3,Ld=4,tr=5,C0=6,er=100,Op=101,Bp=102,Gp=103,Vp=104,Hp=200,Xr=201,Wp=202,Xp=203,Dd=204,nr=205,qp=206,jp=207,Yp=208,Zp=209,Kp=210,$p=211,Jp=212,Qp=213,tm=214,sl=0,rl=1,al=2,Rr=3,ol=4,ll=5,cl=6,ul=7,lo=0,em=1,nm=2,Vi=0,Nd=1,Ud=2,kd=3,Fd=4,Od=5,Bd=6,Gd=7,wh="attached",im="detached",gc=300,bi=301,as=302,qr=303,jr=304,Qi=1e3,In=1001,Ta=1002,We=1003,co=1004,P0=1004,xc=1005,z0=1005,He=1006,Vd=1007,I0=1007,jn=1008,L0=1008,Yn=1009,Hd=1010,Wd=1011,Yr=1012,vc=1013,Zn=1014,on=1015,Rn=1016,_c=1017,yc=1018,ir=1020,Xd=35902,qd=35899,jd=1021,Yd=1022,hn=1023,Fi=1026,Hi=1027,sr=1028,uo=1029,Is=1030,Mc=1031,D0=1032,Sc=1033,ho=33776,fo=33777,po=33778,mo=33779,bc=35840,wc=35841,Tc=35842,Ac=35843,Ec=36196,Rc=37492,Cc=37496,Pc=37488,zc=37489,go=37490,Ic=37491,Lc=37808,Dc=37809,Nc=37810,Uc=37811,kc=37812,Fc=37813,Oc=37814,Bc=37815,Gc=37816,Vc=37817,Hc=37818,Wc=37819,Xc=37820,qc=37821,jc=36492,Yc=36494,Zc=36495,Kc=36283,$c=36284,xo=36285,Jc=36286,sm=2200,rm=2201,am=2202,Aa=2300,hl=2301,Qo=2302,Th=2303,Vs=2400,Hs=2401,Ea=2402,Qc=2500,Zd=2501,N0=0,U0=1,k0=2,om=3200,F0=3201,O0=3202,B0=3203,os=0,lm=1,wi="",vn="srgb",Ra="srgb-linear",Ca="linear",Be="srgb",G0="",V0="rg",H0="ga",W0=0,tl=7680,X0=7681,q0=7682,j0=7683,Y0=34055,Z0=34056,K0=5386,$0=512,J0=513,Q0=514,tx=515,ex=516,nx=517,ix=518,cm=519,um=512,hm=513,dm=514,Kd=515,fm=516,pm=517,$d=518,Jd=519,tu=35044,sx=35048,rx=35040,ax=35045,ox=35049,lx=35041,cx=35046,ux=35050,hx=35042,dx="100",Qd="300 es",Jn=2e3,Ws=2001,fx={COMPUTE:"compute",RENDER:"render"},px={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},mx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},gx={TEXTURE_COMPARE:"depthTextureCompare"},xx={NONE:0,SHARED:1,FULL:2};function b_(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ag(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function og(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vx.Float16Array=Float16Array);function Sa(s,t){return new vx[s](t)}function _x(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mm(){let s=Pa("canvas");return s.style.display="block",s}var lg={},Xs=null;function yx(s){Xs=s}function Mx(){return Xs}function za(...s){let t="THREE."+s.shift();Xs?Xs("log",t,...s):console.log(t,...s)}function Sx(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=Sx(s);let t="THREE."+s.shift();if(Xs)Xs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=Sx(s);let t="THREE."+s.shift();if(Xs)Xs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ln(...s){let t=s.join(" ");t in lg||(lg[t]=!0,Gt(...s))}function bx(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wx={[sl]:sl,[al]:cl,[ol]:ol,[Rr]:ll,[rl]:rl,[cl]:al,[ul]:ul,[ll]:Rr},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cg=1234567,Er=Math.PI/180,Cr=180/Math.PI;function Ti(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function gm(s,t){return(s%t+t)%t}function w_(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function T_(s,t,e){return s!==t?(e-s)/(t-s):0}function el(s,t,e){return(1-e)*s+e*t}function A_(s,t,e,n){return el(s,t,1-Math.exp(-e*n))}function E_(s,t=1){return t-Math.abs(gm(s,t*2)-t)}function R_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function C_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function P_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function z_(s,t){return s+Math.random()*(t-s)}function I_(s){return s*(.5-Math.random())}function L_(s){s!==void 0&&(cg=s);let t=cg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D_(s){return s*Er}function N_(s){return s*Cr}function U_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function k_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function eu(s){return Math.pow(2,Math.floor(Math.log2(s)))}function F_(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*u,o*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function vm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Tx={DEG2RAD:Er,RAD2DEG:Cr,generateUUID:Ti,clamp:_e,euclideanModulo:gm,mapLinear:w_,inverseLerp:T_,lerp:el,damp:A_,pingpong:E_,smoothstep:R_,smootherstep:C_,randInt:P_,randFloat:z_,randFloatSpread:I_,seededRandom:L_,degToRad:D_,radToDeg:N_,isPowerOfTwo:U_,ceilPowerOfTwo:k_,floorPowerOfTwo:eu,setQuaternionFromProperEuler:F_,normalize:vm,denormalize:xm},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*v;g<0&&(h=-h,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ug.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ug.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Of.copy(this).projectOnVector(t),this.sub(Of)}reflect(t){return this.sub(Of.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Of=new z,ug=new Xe,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],M=i[4],y=i[7],A=i[2],b=i[5],x=i[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*M+l*b,r[6]=a*m+o*y+l*x,r[1]=c*v+u*_+d*A,r[4]=c*g+u*M+d*b,r[7]=c*m+u*y+d*x,r[2]=h*v+f*_+p*A,r[5]=h*g+f*M+p*b,r[8]=h*m+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(i*c-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=h*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bf.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bf.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bf=new ye,hg=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dg=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O_(){let s={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(i.r=wa(i.r),i.g=wa(i.g),i.b=wa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ra]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:hg,fromXYZ:dg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:hg,fromXYZ:dg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}var ze=O_();function bs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var na,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{na===void 0&&(na=Pa("canvas")),na.width=t.width,na.height=t.height;let i=na.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=na}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B_=0,li=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Gf(i[a].image)):r.push(Gf(i[a]))}else r=Gf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Ah=class extends li{constructor(t=null){Ln('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},G_=0,Vf=new z,Ye=class s extends Qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=In,i=In,r=He,a=jn,o=hn,l=Yn,c=s.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Ti(),this.name="",this.source=new li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=gc;Ye.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,A=(m+1)/2,b=(u+h)/4,x=(d+v)/4,S=(p+g)/4;return M>y&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=x/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new li(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Eh=class extends $e{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Pr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ws=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Rh=class extends $e{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ws(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},he=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,u,d,h,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,d,h,f,p,v,g)}set(t,e,n,i,r,a,o,l,c,u,d,h,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ia.setFromMatrixColumn(t,0).length(),r=1/ia.setFromMatrixColumn(t,1).length(),a=1/ia.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V_,t,H_)}lookAt(t,e,n){let i=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ks.crossVectors(n,ai),ks.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ks.crossVectors(n,ai)),ks.normalize(),Pu.crossVectors(ai,ks),i[0]=ks.x,i[4]=Pu.x,i[8]=ai.x,i[1]=ks.y,i[5]=Pu.y,i[9]=ai.y,i[2]=ks.z,i[6]=Pu.z,i[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],M=n[7],y=n[11],A=n[15],b=i[0],x=i[4],S=i[8],R=i[12],E=i[1],L=i[5],O=i[9],U=i[13],V=i[2],G=i[6],et=i[10],X=i[14],C=i[3],N=i[7],B=i[11],it=i[15];return r[0]=a*b+o*E+l*V+c*C,r[4]=a*x+o*L+l*G+c*N,r[8]=a*S+o*O+l*et+c*B,r[12]=a*R+o*U+l*X+c*it,r[1]=u*b+d*E+h*V+f*C,r[5]=u*x+d*L+h*G+f*N,r[9]=u*S+d*O+h*et+f*B,r[13]=u*R+d*U+h*X+f*it,r[2]=p*b+v*E+g*V+m*C,r[6]=p*x+v*L+g*G+m*N,r[10]=p*S+v*O+g*et+m*B,r[14]=p*R+v*U+g*X+m*it,r[3]=_*b+M*E+y*V+A*C,r[7]=_*x+M*L+y*G+A*N,r[11]=_*S+M*O+y*et+A*B,r[15]=_*R+M*U+y*X+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*f-c*h,M=o*f-c*d,y=o*h-l*d,A=a*f-c*u,b=a*h-l*u,x=a*d-o*u;return e*(v*_-g*M+m*y)-n*(p*_-g*A+m*b)+i*(p*M-v*A+m*x)-r*(p*y-v*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,M=e*l-i*a,y=e*c-r*a,A=n*l-i*o,b=n*c-r*o,x=i*c-r*l,S=u*v-d*p,R=u*g-h*p,E=u*m-f*p,L=d*g-h*v,O=d*m-f*v,U=h*m-f*g,V=_*U-M*O+y*L+A*E-b*R+x*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/V;return t[0]=(o*U-l*O+c*L)*G,t[1]=(i*O-n*U-r*L)*G,t[2]=(v*x-g*b+m*A)*G,t[3]=(h*b-d*x-f*A)*G,t[4]=(l*E-a*U-c*R)*G,t[5]=(e*U-i*E+r*R)*G,t[6]=(g*y-p*x-m*M)*G,t[7]=(u*x-h*y+f*M)*G,t[8]=(a*O-o*E+c*S)*G,t[9]=(n*E-e*O-r*S)*G,t[10]=(p*b-v*y+m*_)*G,t[11]=(d*y-u*b-f*_)*G,t[12]=(o*R-a*L-l*S)*G,t[13]=(e*L-n*R+i*S)*G,t[14]=(v*M-p*A-g*_)*G,t[15]=(u*A-d*M+h*_)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,g=a*d,m=o*d,_=l*c,M=l*u,y=l*d,A=n.x,b=n.y,x=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+y)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(h+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+M)*x,i[9]=(g-_)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ia.set(i[0],i[1],i[2]).length(),o=ia.set(i[4],i[5],i[6]).length(),l=ia.set(i[8],i[9],i[10]).length();r<0&&(a=-a),zi.copy(this);let c=1/a,u=1/o,d=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,e.setFromRotationMatrix(zi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Jn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ws)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Jn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ws)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ia=new z,zi=new he,V_=new z(0,0,0),H_=new z(1,1,1),ks=new z,Pu=new z,ai=new z,fg=new he,pg=new Xe,_i=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pg.setFromEuler(this),this.setFromQuaternion(pg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W_=0,mg=new z,sa=new Xe,gs=new he,zu=new z,Bo=new z,X_=new z,q_=new Xe,gg=new z(1,0,0),xg=new z(0,1,0),vg=new z(0,0,1),_g={type:"added"},j_={type:"removed"},ra={type:"childadded",child:null},Hf={type:"childremoved",child:null},Wf=!0,Xf=!0,Oe=class s extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new _i,n=new Xe,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new ye}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Wf,this.matrixWorldAutoUpdate=Xf,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sa.setFromAxisAngle(t,e),this.quaternion.multiply(sa),this}rotateOnWorldAxis(t,e){return sa.setFromAxisAngle(t,e),this.quaternion.premultiply(sa),this}rotateX(t){return this.rotateOnAxis(gg,t)}rotateY(t){return this.rotateOnAxis(xg,t)}rotateZ(t){return this.rotateOnAxis(vg,t)}translateOnAxis(t,e){return mg.copy(t).applyQuaternion(this.quaternion),this.position.add(mg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gg,t)}translateY(t){return this.translateOnAxis(xg,t)}translateZ(t){return this.translateOnAxis(vg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zu.copy(t):zu.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Bo,zu,this.up):gs.lookAt(zu,Bo,this.up),this.quaternion.setFromRotationMatrix(gs),i&&(gs.extractRotation(i.matrixWorld),sa.setFromRotationMatrix(gs),this.quaternion.premultiply(sa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_g),ra.child=t,this.dispatchEvent(ra),ra.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j_),Hf.child=t,this.dispatchEvent(Hf),Hf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_g),ra.child=t,this.dispatchEvent(ra),ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,X_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,q_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xf=t}};Oe.DEFAULT_UP=new z(0,1,0);var Ui=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y_={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},gr={h:0,s:0,l:0};function qf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ze.workingColorSpace){if(t=gm(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qf(a,r,t+1/3),this.g=qf(a,r,t),this.b=qf(a,r,t-1/3)}return ze.colorSpaceToWorking(this,i),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Ax[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ze.workingToColorSpace(Fn.copy(this),t),Math.round(_e(Fn.r*255,0,255))*65536+Math.round(_e(Fn.g*255,0,255))*256+Math.round(_e(Fn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,r=Fn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=vn){ze.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,i=Fn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(gr),Ii.s===0&&(Ii.h=gr.h),gr.s===0&&(gr.h=Ii.h);let n=el(Ii.h,gr.h,e),i=el(Ii.s,gr.s,e),r=el(Ii.l,gr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new jt;jt.NAMES=Ax;var fl=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},pl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},en=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new z,xs=new z,jf=new z,vs=new z,aa=new z,oa=new z,yg=new z,Yf=new z,Zf=new z,Kf=new z,$f=new Re,Jf=new Re,Qf=new Re,qs=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Li.subVectors(t,e),i.cross(Li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Li.subVectors(i,e),xs.subVectors(n,e),jf.subVectors(t,e);let a=Li.dot(Li),o=Li.dot(xs),l=Li.dot(jf),c=xs.dot(xs),u=xs.dot(jf),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(a,vs.y),l.addScaledVector(o,vs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return $f.setScalar(0),Jf.setScalar(0),Qf.setScalar(0),$f.fromBufferAttribute(t,e),Jf.fromBufferAttribute(t,n),Qf.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector($f,r.x),a.addScaledVector(Jf,r.y),a.addScaledVector(Qf,r.z),a}static isFrontFacing(t,e,n,i){return Li.subVectors(n,e),xs.subVectors(t,e),Li.cross(xs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Li.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;aa.subVectors(i,n),oa.subVectors(r,n),Yf.subVectors(t,n);let l=aa.dot(Yf),c=oa.dot(Yf);if(l<=0&&c<=0)return e.copy(n);Zf.subVectors(t,i);let u=aa.dot(Zf),d=oa.dot(Zf);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(aa,a);Kf.subVectors(t,r);let f=aa.dot(Kf),p=oa.dot(Kf);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(oa,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return yg.subVectors(r,i),o=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(yg,o);let m=1/(g+v+h);return a=v*m,o=h*m,e.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Iu.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Iu.copy(n.boundingBox)),Iu.applyMatrix4(t.matrixWorld),this.union(Iu)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Go),Lu.subVectors(this.max,Go),la.subVectors(t.a,Go),ca.subVectors(t.b,Go),ua.subVectors(t.c,Go),!tp(Z_,la,ca,ua,Lu)))return!1;Fs.subVectors(ca,la),Os.subVectors(ua,ca),xr.subVectors(la,ua);let e=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-xr.z,xr.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,xr.z,0,-xr.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-xr.y,xr.x,0];return tp(e,la,ca,ua,Lu)?(Du.crossVectors(Fs,Os),e=[Du.x,Du.y,Du.z],tp(e,la,ca,ua,Lu)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new z,new z,new z,new z,new z,new z,new z,new z],Di=new z,Iu=new _n,la=new z,ca=new z,ua=new z,Fs=new z,Os=new z,xr=new z,Go=new z,Lu=new z,Du=new z,vr=new z,Z_=[1,0,0,0,1,0,0,0,1];function tp(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){vr.fromArray(s,r);let o=i.x*Math.abs(vr.x)+i.y*Math.abs(vr.y)+i.z*Math.abs(vr.z),l=t.dot(vr),c=e.dot(vr),u=n.dot(vr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cn=new z,Nu=new ct,K_=0,de=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=t!==void 0?tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nu.fromBufferAttribute(this,e),Nu.applyMatrix3(t),this.setXY(e,Nu.x,Nu.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vm(t,this.array)}},Ch=class extends de{constructor(t,e,n){super(new Int8Array(t),e,n)}},Ph=class extends de{constructor(t,e,n){super(new Uint8Array(t),e,n)}},zh=class extends de{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Ih=class extends de{constructor(t,e,n){super(new Int16Array(t),e,n)}},La=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Lh=class extends de{constructor(t,e,n){super(new Int32Array(t),e,n)}},Da=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Dh=class extends de{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(Ln("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},$t=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},$_=new _n,Vo=new z,ep=new z,un=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);let e=Vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ep.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(ep)),this.expandByPoint(Vo.copy(t.center).sub(ep))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},J_=0,gi=new he,np=new Oe,ha=new z,oi=new _n,Ho=new _n,Zi=new z,Uu=new z,ku=new z,fe=class s extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b_(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return np.lookAt(t),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Uu.addVectors(this.boundingBox.min,oi.min),ku.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Uu),this.boundingBox.expandByPoint(ku)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ho.setFromBufferAttribute(o),this.morphTargetsRelative?(Uu.addVectors(oi.min,Ho.min),ku.addVectors(oi.max,Ho.max),oi.expandByPoint(Uu),oi.expandByPoint(ku)):(oi.expandByPoint(Ho.min),oi.expandByPoint(Ho.max))}oi.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Zi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Zi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Zi.fromBufferAttribute(o,c),l&&(ha.fromBufferAttribute(t,c),Zi.add(ha)),i=Math.max(i,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new z,l[R]=new z;let u=new z,d=new z,h=new z,f=new ct,p=new ct,v=new ct,g=new z,m=new z;function _(R,E,L){c[R]=c[E]=c[L]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(O),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[R].add(g),o[E].add(g),o[L].add(g),l[R].add(m),l[E].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,E=M.length;R<E;++R){let L=M[R],O=L.start,U=L.count;for(let V=O,G=Math.min(t.count,O+U);V<G;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new z,A=new z,b=new z,x=new z;function S(R){b.fromBufferAttribute(i,R),x.copy(b);let E=o[R];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,E);let O=A.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,O)}for(let R=0,E=n.count;R<E;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zi.fromBufferAttribute(t,e),Zi.normalize(),t.setXYZ(e,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new de(h,u,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ti()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Wn=new z,js=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?tf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vm(t,this.data.array)}},ip=new z,Q_=new z,ty=new ye,xi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ip.subVectors(n,e).cross(Q_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ip),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ty.getNormalMatrix(t),i=this.coplanarPoint(ip).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ey=0,dn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=zs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=nr,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Na=class extends dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},da,Wo=new z,fa=new z,pa=new z,ma=new ct,Xo=new ct,Ex=new he,Fu=new z,qo=new z,Ou=new z,Sg=new ct,sp=new ct,bg=new ct,ml=class extends Oe{constructor(t=new Na){if(super(),this.isSprite=!0,this.type="Sprite",da===void 0){da=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(e,5);da.setIndex([0,1,2,0,2,3]),da.setAttribute("position",new js(n,3,0,!1)),da.setAttribute("uv",new js(n,2,3,!1))}this.geometry=da,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fa.setFromMatrixScale(this.matrixWorld),Ex.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fa.multiplyScalar(-pa.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Bu(Fu.set(-.5,-.5,0),pa,a,fa,i,r),Bu(qo.set(.5,-.5,0),pa,a,fa,i,r),Bu(Ou.set(.5,.5,0),pa,a,fa,i,r),Sg.set(0,0),sp.set(1,0),bg.set(1,1);let o=t.ray.intersectTriangle(Fu,qo,Ou,!1,Wo);if(o===null&&(Bu(qo.set(-.5,.5,0),pa,a,fa,i,r),sp.set(0,1),o=t.ray.intersectTriangle(Fu,Ou,qo,!1,Wo),o===null))return;let l=t.ray.origin.distanceTo(Wo);l<t.near||l>t.far||e.push({distance:l,point:Wo.clone(),uv:qs.getInterpolation(Wo,Fu,qo,Ou,Sg,sp,bg,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Bu(s,t,e,n,i,r){ma.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Xo.x=r*ma.x-i*ma.y,Xo.y=i*ma.x+r*ma.y):Xo.copy(ma),s.copy(t),s.x+=Xo.x,s.y+=Xo.y,s.applyMatrix4(Ex)}var Gu=new z,wg=new z,gl=class extends Oe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Gu.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Gu);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Gu.setFromMatrixPosition(t.matrixWorld),wg.setFromMatrixPosition(this.matrixWorld);let n=Gu.distanceTo(wg)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},ys=new z,rp=new z,Vu=new z,Hu=new z,Ts=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rp.copy(t).add(e).multiplyScalar(.5),Vu.copy(e).sub(t).normalize(),Hu.copy(this.origin).sub(rp);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vu),o=Hu.dot(this.direction),l=-Hu.dot(Vu),c=Hu.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(rp).addScaledVector(Vu,h),f}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let n=ys.dot(this.direction),i=ys.dot(ys)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(u),x,S,R,E,L,O,U,V,G,et,X,C;if(y>=A&&y>=b?(R=l,O=d,G=p,C=m,l>=0?(x=c,S=u,E=h,L=f,U=v,V=g,et=_,X=M):(x=u,S=c,E=f,L=h,U=g,V=v,et=M,X=_)):A>=b?(R=c,O=h,G=v,C=_,c>=0?(x=u,S=l,E=f,L=d,U=g,V=p,et=M,X=m):(x=l,S=u,E=d,L=f,U=p,V=g,et=m,X=M)):(R=u,O=f,G=g,C=M,u>=0?(x=l,S=c,E=d,L=h,U=p,V=v,et=m,X=_):(x=c,S=l,E=h,L=d,U=v,V=p,et=_,X=m)),R===0)return null;let N=x/R,B=S/R,it=1/R,lt=E-N*O,Lt=L-B*O,H=U-N*G,ht=V-B*G,_t=et-N*C,Mt=X-B*C,rt=_t*ht-Mt*H,St=lt*Mt-Lt*_t,re=H*Lt-ht*lt;if(i){if(rt<0||St<0||re<0)return null}else if((rt<0||St<0||re<0)&&(rt>0||St>0||re>0))return null;let Rt=rt+St+re;if(Rt===0)return null;let Pt=it*(rt*O+St*G+re*C);return(Rt>0?Pt<0:Pt>0)?null:this.at(Pt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tg=new he,_r=new Ts,Wu=new un,Ag=new z,Xu=new z,qu=new z,ju=new z,Eg=new z,Rg=new z,Cg=new z,Yu=new ct,Zu=new ct,Ku=new ct,ap=new Re,$u=new Re,Pg=new z,Ju=new z,Te=class extends Oe{constructor(t=new fe,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$u.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(ap.fromBufferAttribute(a[c],e),o?$u.addScaledVector(ap,d):$u.addScaledVector(ap.sub(n),d))}n.add($u)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wu.copy(n.boundingSphere),Wu.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(Wu.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Wu,Ag)===null||_r.origin.distanceToSquared(Ag)>(t.far-t.near)**2))&&(Tg.copy(r).invert(),_r.copy(t.ray).applyMatrix4(Tg),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,A=M;y<A;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=Qu(this,m,t,n,c,u,d,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=Qu(this,a,t,n,c,u,d,_,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,A=M;y<A;y+=3){let b=y,x=y+1,S=y+2;i=Qu(this,m,t,n,c,u,d,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,M=g+1,y=g+2;i=Qu(this,a,t,n,c,u,d,_,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ny(s,t,e,n,i,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Gi,o),l===null)return null;Ju.copy(o),Ju.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ju);return c<e.near||c>e.far?null:{distance:c,point:Ju.clone(),object:s}}function Qu(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Xu),s.getVertexAttribute("position",l,qu),s.getVertexAttribute("position",c,ju);let u=ny(s,t,e,n,Xu,qu,ju,Pg);if(u){let d=new z;qs.getBarycoord(Pg,Xu,qu,ju,d),i&&(s.getVertexAttribute("uv",o,Yu),s.getVertexAttribute("uv",l,Zu),s.getVertexAttribute("uv",c,Ku),u.uv=new ct().addScaledVector(Yu,d.x).addScaledVector(Zu,d.y).addScaledVector(Ku,d.z)),r&&(s.getVertexAttribute("uv1",o,Yu),s.getVertexAttribute("uv1",l,Zu),s.getVertexAttribute("uv1",c,Ku),u.uv1=new ct().addScaledVector(Yu,d.x).addScaledVector(Zu,d.y).addScaledVector(Ku,d.z)),a&&(s.getVertexAttribute("normal",o,Eg),s.getVertexAttribute("normal",l,Rg),s.getVertexAttribute("normal",c,Cg),u.normal=new z().addScaledVector(Eg,d.x).addScaledVector(Rg,d.y).addScaledVector(Cg,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};qs.getNormal(Xu,qu,ju,h.normal),u.face=h,u.barycoord=d}return u}var jo=new Re,zg=new Re,Ig=new Re,Lg=new Re,Yo=new Re,th=new z,op=new un,Dg=new he,lp=new Ts,xl=class extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,th),this.boundingBox.expandByPoint(th)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,th),this.boundingSphere.expandByPoint(th)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),op.copy(this.boundingSphere),op.applyMatrix4(i),t.ray.intersectsSphere(op)!==!1&&(Dg.copy(i).invert(),lp.copy(t.ray).applyMatrix4(Dg),!(this.boundingBox!==null&&lp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lp)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Yo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Yo),n.x=Yo.x,n.y=Yo.y,n.z=Yo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===im?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;zg.fromBufferAttribute(i.attributes.skinIndex,t),Ig.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(jo.copy(e),e.set(0,0,0,0)):(jo.set(e.x,e.y,e.z,1),e.set(0,0,0)),jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ig.getComponent(r);if(a!==0){let o=zg.getComponent(r);Lg.copy(jo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Lg,a)}}return e.isVector4&&(e.w=jo.w),e.applyMatrix4(this.bindMatrixInverse)}},Ua=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},rn=class extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,c=We,u=We,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ng=new he,iy=new he,vl=class s{constructor(t=[],e=[]){this.uuid=Ti(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:iy;Ng.multiplyMatrices(o,e[r]),Ng.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new rn(e,t,t,hn,on);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Gt("Skeleton: No bone found with UUID:",r),a=new Ua),this.bones.push(a),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},yn=class extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ga=new he,Ug=new he,eh=[],kg=new _n,sy=new he,Zo=new Te,Ko=new un,Dr=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ga),kg.copy(t.boundingBox).applyMatrix4(ga),this.boundingBox.union(kg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ga),Ko.copy(t.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ga),Ug.multiplyMatrices(n,ga),Zo.matrixWorld=Ug,Zo.raycast(t,eh);for(let a=0,o=eh.length;a<o;a++){let l=eh[a];l.instanceId=r,l.object=this,e.push(l)}eh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rn(new Float32Array(i*this.count),i,this.count,sr,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new un,ry=new ct(.5,.5),nh=new z,es=class{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],M=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-a,f-u,m-p,A-_).normalize(),i[1].setComponents(c+a,f+u,m+p,A+_).normalize(),i[2].setComponents(c+o,f+d,m+v,A+M).normalize(),i[3].setComponents(c-o,f-d,m-v,A-M).normalize(),n)i[4].setComponents(l,h,g,y).normalize(),i[5].setComponents(c-l,f-h,m-g,A-y).normalize();else if(i[4].setComponents(c-l,f-h,m-g,A-y).normalize(),e===Jn)i[5].setComponents(c+l,f+h,m+g,A+y).normalize();else if(e===Ws)i[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=ry.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(nh.x=i.normal.x>0?t.max.x:t.min.x,nh.y=i.normal.y>0?t.max.y:t.min.y,nh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(nh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fg=new he,ka=class s{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Fg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix(Fg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function ay(s,t){return s-t}function oy(s,t){return s.z-t.z}function ly(s,t){return t.z-s.z}var bp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},$n=new he,cy=new jt(1,1,1),uy=new es,hy=new ka,ih=new _n,Ki=new un,cp=new z,Og=new z,Bg=new z,dy=new z,up=new bp,On=new Te,sh=[];function fy(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function $i(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var _l=class extends Te{constructor(t,e,n=e*2,i){super(new fe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new rn(e,t,t,uo,Zn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new rn(e,t,t,hn,on);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new rn(e,t,t,hn,on);n.colorSpace=ze.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(n*l),d=new de(u,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new de(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,$n),this.getBoundingBoxAt(r,ih).applyMatrix4($n),t.union(ih)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,$n),this.getBoundingSphereAt(r,Ki).applyMatrix4($n),t.union(Ki)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=og(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;$n.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(cy.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=og(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let d=e.getAttribute(u),h=n.getAttribute(u);fy(d,h,l);let f=d.itemSize;for(let p=d.count,v=c;p<v;p++){let g=l+p;for(let m=0;m<f;m++)h.setComponent(g,m,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(i){let u=o.indexStart,d=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,l+a.getX(h));for(let h=a.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,ag(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,ag(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,p=f.array,v=t-d;for(let g=u;g<u+h;g++)p[g]=p[g]+v;f.array.copyWithin(e,u,u+h),f.addUpdateRange(e,h),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let p=h[f],{array:v,itemSize:g}=p;v.copyWithin(t*g,u*g,(u+d)*g),p.addUpdateRange(t*g,d*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new _n,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(cp.fromBufferAttribute(o,u))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new un;this.getBoundingBoxAt(t,ih),ih.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;a&&(d=a.getX(d)),cp.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(cp))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(ay);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);$i(this._multiDrawCounts,i),$i(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);$i(this._mergedDrawCounts,a),$i(this._mergedDrawStarts,o),$i(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,u=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),$i(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),$i(u.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),$i(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new fe,this._initializeGeometry(r));let a=this.geometry;r.index&&$i(r.index.array,a.index.array);for(let o in r.attributes)$i(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(r),t.ray.intersectsSphere(Ki)!==!1){On.material=this.material,On.geometry.index=a.index,On.geometry.attributes=a.attributes,On.geometry.boundingBox===null&&(On.geometry.boundingBox=new _n),On.geometry.boundingSphere===null&&(On.geometry.boundingSphere=new un);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,u=i[c];On.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,On.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,On.geometry.boundingBox),this.getBoundingSphereAt(c,On.geometry.boundingSphere),On.raycast(t,sh);for(let d=0,h=sh.length;d<h;d++){let f=sh[d];f.object=this,f.batchId=o,e.push(f)}sh.length=0}On.material=null,On.geometry.index=null,On.geometry.attributes={},On.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,h=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=t.isArrayCamera?hy:uy;g&&(t.isArrayCamera?_.setFromArrayCamera(t):($n.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix($n,t.coordinateSystem,t.reversedDepth)));let M=0,y=0;if(this.sortObjects){$n.copy(this.matrixWorld).invert(),Og.setFromMatrixPosition(t.matrixWorld).applyMatrix4($n),Bg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection($n);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let R=c[x].geometryIndex;this.getMatrixAt(x,$n),this.getBoundingSphereAt(R,Ki).applyMatrix4($n);let E=!1;if(g&&(E=!_.intersectsSphere(Ki)),!E){let L=v[R],O=dy.subVectors(Ki.center,Og).dot(Bg);up.push(L.start,L.count,O,x)}}let A=up.list,b=this.customSort;b===null?A.sort(n.transparent?ly:oy):b.call(this,A,t);for(let x=0,S=A.length;x<S;x++){let R=A[x],E=R.start*o*l,L=R.count*l;i==="merged"?y>0&&h[y-1]===E&&f[y-1]===L?p[y-1]++:(h[y]=E,f[y]=L,p[y]=1,y++):(u[M]=E,d[M]=L),m[M]=R.index,M++}up.reset()}else for(let A=0,b=c.length;A<b;A++)if(c[A].visible&&c[A].active){let x=c[A].geometryIndex,S=!1;if(g&&(this.getMatrixAt(A,$n),this.getBoundingSphereAt(x,Ki).applyMatrix4($n),S=!_.intersectsSphere(Ki)),!S){let R=v[x],E=R.start*o*l,L=R.count*l;i==="merged"?y>0&&h[y-1]===E&&f[y-1]===L?p[y-1]++:(h[y]=E,f[y]=L,p[y]=1,y++):(u[M]=E,d[M]=L),m[M]=A,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},En=class extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nh=new z,Uh=new z,Gg=new he,$o=new Ts,rh=new un,hp=new z,Vg=new z,Oi=class extends Oe{constructor(t=new fe,e=new En){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Nh.fromBufferAttribute(e,i-1),Uh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Nh.distanceTo(Uh);t.setAttribute("lineDistance",new $t(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rh.copy(n.boundingSphere),rh.applyMatrix4(i),rh.radius+=r,t.ray.intersectsSphere(rh)===!1)return;Gg.copy(i).invert(),$o.copy(t.ray).applyMatrix4(Gg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=u.getX(v),_=u.getX(v+1),M=ah(this,t,$o,l,m,_,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(f),m=ah(this,t,$o,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=ah(this,t,$o,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=ah(this,t,$o,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ah(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Nh.fromBufferAttribute(o,i),Uh.fromBufferAttribute(o,r),e.distanceSqToSegment(Nh,Uh,hp,Vg)>n)return;hp.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hp);if(!(c<t.near||c>t.far))return{distance:c,point:Vg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Hg=new z,Wg=new z,ci=class extends Oi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Hg.fromBufferAttribute(e,i),Wg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hg.distanceTo(Wg);t.setAttribute("lineDistance",new $t(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yl=class extends Oi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Fa=class extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xg=new he,wp=new Ts,oh=new un,lh=new z,Xn=class extends Oe{constructor(t=new fe,e=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oh.copy(n.boundingSphere),oh.applyMatrix4(i),oh.radius+=r,t.ray.intersectsSphere(oh)===!1)return;Xg.copy(i).invert(),wp.copy(t.ray).applyMatrix4(Xg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,v=f;p<v;p++){let g=c.getX(p);lh.fromBufferAttribute(d,g),qg(lh,g,l,i,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,v=f;p<v;p++)lh.fromBufferAttribute(d,p),qg(lh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qg(s,t,e,n,i,r,a){let o=wp.distanceSqToPoint(s);if(o<e){let l=new z;wp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ml=class extends Ye{constructor(t,e,n,i,r=He,a=He,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},kh=class extends Ml{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Fh=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=We,this.minFilter=We,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new li(Object.assign({},t.image)),this}},Nr=class extends Ye{constructor(t=[],e,n,i,r,a,o,l,c,u,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Oh=class extends Nr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=In,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Bh=class extends Nr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,bi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ys=class extends Ye{constructor(t=[],e=bi,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gh=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vh=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let u=t?t.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},yi=class extends Ye{constructor(t,e,n=Zn,i,r,a,o=We,l=We,c,u=Fi,d=1){if(u!==Fi&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new li(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends yi{constructor(t,e=Zn,n=bi,i,r,a=We,o=We,l,c=Fi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class s extends fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function p(v,g,m,_,M,y,A,b,x,S,R){let E=y/x,L=A/S,O=y/2,U=A/2,V=b/2,G=x+1,et=S+1,X=0,C=0,N=new z;for(let B=0;B<et;B++){let it=B*L-U;for(let lt=0;lt<G;lt++){let Lt=lt*E-O;N[v]=Lt*_,N[g]=it*M,N[m]=V,c.push(N.x,N.y,N.z),N[v]=0,N[g]=0,N[m]=b>0?1:-1,u.push(N.x,N.y,N.z),d.push(lt/x),d.push(1-B/S),X+=1}}for(let B=0;B<S;B++)for(let it=0;it<x;it++){let lt=h+it+G*B,Lt=h+it+G*(B+1),H=h+(it+1)+G*(B+1),ht=h+(it+1)+G*B;l.push(lt,Lt,ht),l.push(Lt,H,ht),C+=6}o.addGroup(f,C,R),f+=C,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sl=class s extends fe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,p=n*2+r,v=i+1,g=new z,m=new z;for(let _=0;_<=p;_++){let M=0,y=0,A=0,b=0;if(_<=n){let R=_/n,E=R*Math.PI/2;y=-u-t*Math.cos(E),A=t*Math.sin(E),b=-t*Math.cos(E),M=R*d}else if(_<=n+r){let R=(_-n)/r;y=-u+R*e,A=t,b=0,M=d+R*h}else{let R=(_-n-r)/n,E=R*Math.PI/2;y=u+t*Math.sin(E),A=t*Math.cos(E),b=t*Math.sin(E),M=d+h+R*d}let x=Math.max(0,Math.min(1,M/f)),S=0;_===0?S=-.5/i:_===p&&(S=.5/i);for(let R=0;R<=i;R++){let E=R/i,L=E*Math.PI*2,O=Math.sin(L),U=Math.cos(L);m.x=-A*U,m.y=y,m.z=A*O,o.push(m.x,m.y,m.z),g.set(-A*U,b,A*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+S,x)}if(_>0){let R=(_-1)*v;for(let E=0;E<i;E++){let L=R+E,O=R+E+1,U=_*v+E,V=_*v+E+1;a.push(L,O,U),a.push(O,V,U)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bl=class s extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ga=class s extends fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function _(){let y=new z,A=new z,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],E=S/r,L=E*(e-t)+t;for(let O=0;O<=i;O++){let U=O/i,V=U*l+o,G=Math.sin(V),et=Math.cos(V);A.x=L*G,A.y=-E*n+g,A.z=L*et,d.push(A.x,A.y,A.z),y.set(G,x,et).normalize(),h.push(y.x,y.y,y.z),f.push(U,1-E),R.push(p++)}v.push(R)}for(let S=0;S<i;S++)for(let R=0;R<r;R++){let E=v[R][S],L=v[R+1][S],O=v[R+1][S+1],U=v[R][S+1];(t>0||R!==0)&&(u.push(E,L,U),b+=3),(e>0||R!==r-1)&&(u.push(L,O,U),b+=3)}c.addGroup(m,b,0),m+=b}function M(y){let A=p,b=new ct,x=new z,S=0,R=y===!0?t:e,E=y===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,g*E,0),h.push(0,E,0),f.push(.5,.5),p++;let L=p;for(let O=0;O<=i;O++){let V=O/i*l+o,G=Math.cos(V),et=Math.sin(V);x.x=R*et,x.y=g*E,x.z=R*G,d.push(x.x,x.y,x.z),h.push(0,E,0),b.x=G*.5+.5,b.y=et*.5*E+.5,f.push(b.x,b.y),p++}for(let O=0;O<i;O++){let U=A+O,V=L+O;y===!0?u.push(V,V+1,U):u.push(V+1,V,U),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class s extends Ga{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class s extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new z,y=new z,A=new z;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],y),f(e[b+2],A),l(M,y,A,_)}function l(_,M,y,A){let b=A+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let R=_.clone().lerp(y,S/b),E=M.clone().lerp(y,S/b),L=b-S;for(let O=0;O<=L;O++)O===0&&S===b?x[S][O]=R:x[S][O]=R.clone().lerp(E,O/L)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let E=Math.floor(R/2);R%2===0?(h(x[S][E+1]),h(x[S+1][E]),h(x[S][E])):(h(x[S][E+1]),h(x[S+1][E+1]),h(x[S+1][E]))}}function c(_){let M=new z;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new z;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(y,1-A)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],A=a[_+4],b=Math.max(M,y,A),x=Math.min(M,y,A);b>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new z,M=new z,y=new z,A=new z,b=new ct,x=new ct,S=new ct;for(let R=0,E=0;R<r.length;R+=9,E+=6){_.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),b.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),A.copy(_).add(M).add(y).divideScalar(3);let L=g(A);v(b,E+0,_,L),v(x,E+2,M,L),v(S,E+4,y,L)}}function v(_,M,y,A){A<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},wl=class s extends As{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ch=new z,uh=new z,dp=new z,hh=new qs,Tl=class extends fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Er*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=hh;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),hh.getNormal(dp),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=d[_],A=d[M],b=hh[u[_]],x=hh[u[M]],S=`${y}_${A}`,R=`${A}_${y}`,E=h.get(R);E?(dp.dot(E.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),h.set(R,null)):h.has(S)||h.set(S,{index0:c[_],index1:c[M],normal:dp.clone()})}}for(let p of h.values())if(p){let{index0:v,index1:g}=p;ch.fromBufferAttribute(o,v),uh.fromBufferAttribute(o,g),f.push(ch.x,ch.y,ch.z),f.push(uh.x,uh.y,uh.z)}this.setAttribute("position",new $t(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ct:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],r=[],a=[],o=new z,l=new he;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends ti{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends Ur{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _m(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var jg=new z,Yg=new z,fp=new _m,pp=new _m,mp=new _m,El=class extends ti{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Yg.subVectors(i[0],i[1]).add(i[0]),c=Yg);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(jg.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=jg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),fp.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,g),pp.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,g),mp.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(fp.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),pp.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),mp.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(fp.calc(l),pp.calc(l),mp.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zg(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function py(s,t){let e=1-s;return e*e*t}function my(s,t){return 2*(1-s)*s*t}function gy(s,t){return s*s*t}function nl(s,t,e,n){return py(s,t)+my(s,e)+gy(s,n)}function xy(s,t){let e=1-s;return e*e*e*t}function vy(s,t){let e=1-s;return 3*e*e*s*t}function _y(s,t){return 3*(1-s)*s*s*t}function yy(s,t){return s*s*s*t}function il(s,t,e,n,i){return xy(s,t)+vy(s,e)+_y(s,n)+yy(s,i)}var Ha=class extends ti{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(il(t,i.x,r.x,a.x,o.x),il(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends ti{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(il(t,i.x,r.x,a.x,o.x),il(t,i.y,r.y,a.y,o.y),il(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends ti{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends ti{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends ti{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(nl(t,i.x,r.x,a.x),nl(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends ti{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(nl(t,i.x,r.x,a.x),nl(t,i.y,r.y,a.y),nl(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Zg(o,l.x,c.x,u.x,d.x),Zg(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},Hh=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:El,CubicBezierCurve:Ha,CubicBezierCurve3:Rl,EllipseCurve:Ur,LineCurve:Wa,LineCurve3:Cl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:ja}),Pl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Hh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Zs=class extends Pl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Xa(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Ha(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ur(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ks=class extends Zs{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Zs().fromJSON(i))}return this}};function My(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Rx(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ay(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,d=l;for(let h=e;h<i;h+=e){let f=s[h],p=s[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return zl(r,a,e,o,l,c,0),a}function Rx(s,t,e,n,i){let r;if(i===ky(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Kg(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Kg(a/n|0,s[a],s[a+1],r);return r&&Ya(r,r.next)&&(Ll(r),r=r.next),r}function kr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ya(e,e.next)||sn(e.prev,e,e.next)===0)){if(Ll(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&zy(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?by(s,n,i,r):Sy(s)){t.push(l.i,s.i,c.i),Ll(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=wy(kr(s),t),zl(s,t,e,n,i,r,2)):a===2&&Ty(s,t,e,n,i,r):zl(kr(s),t,e,n,i,r,1);break}}}function Sy(s){let t=s.prev,e=s,n=s.next;if(sn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),h=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Jo(i,o,r,l,a,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function by(s,t,e,n){let i=s.prev,r=s,a=s.next;if(sn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),v=Math.max(o,l,c),g=Math.max(u,d,h),m=Tp(f,p,t,e,n),_=Tp(v,g,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Jo(o,u,l,d,c,h,M.x,M.y)&&sn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Jo(o,u,l,d,c,h,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Jo(o,u,l,d,c,h,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Jo(o,u,l,d,c,h,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wy(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ya(n,i)&&Px(n,e,e.next,i)&&Il(n,i)&&Il(i,n)&&(t.push(n.i,e.i,i.i),Ll(e),Ll(e.next),e=s=i),e=e.next}while(e!==s);return kr(e)}function Ty(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dy(a,o)){let l=zx(a,o);a=kr(a,a.next),l=kr(l,l.next),zl(a,t,e,n,i,r,0),zl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ay(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Rx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ly(c))}i.sort(Ey);for(let r=0;r<i.length;r++)e=Ry(i[r],e);return e}function Ey(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ry(s,t){let e=Cy(s,t);if(!e)return t;let n=zx(e,s);return kr(n,n.next),kr(e,e.next)}function Cy(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ya(s,e))return e;do{if(Ya(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Il(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Py(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Py(s,t){return sn(s.prev,s,t.prev)<0&&sn(t.next,s,s.next)<0}function zy(s,t,e,n){let i=s;do i.z===0&&(i.z=Tp(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Iy(i)}function Iy(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Tp(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ly(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cx(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Jo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Cx(s,t,e,n,i,r,a,o)}function Dy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ny(s,t)&&(Il(s,t)&&Il(t,s)&&Uy(s,t)&&(sn(s.prev,s,t.prev)||sn(s,t.prev,t))||Ya(s,t)&&sn(s.prev,s,s.next)>0&&sn(t.prev,t,t.next)>0)}function sn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ya(s,t){return s.x===t.x&&s.y===t.y}function Px(s,t,e,n){let i=fh(sn(s,t,e)),r=fh(sn(s,t,n)),a=fh(sn(e,n,s)),o=fh(sn(e,n,t));return!!(i!==r&&a!==o||i===0&&dh(s,e,t)||r===0&&dh(s,n,t)||a===0&&dh(e,s,n)||o===0&&dh(e,t,n))}function dh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fh(s){return s>0?1:s<0?-1:0}function Ny(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Px(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Il(s,t){return sn(s.prev,s,s.next)<0?sn(s,t,s.next)>=0&&sn(s,s.prev,t)>=0:sn(s,t,s.prev)<0||sn(s,s.next,t)<0}function Uy(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function zx(s,t){let e=Ap(s.i,s.x,s.y),n=Ap(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kg(s,t,e,n){let i=Ap(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ll(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ap(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ky(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ep=class{static triangulate(t,e,n=2){return My(t,e,n)}},vi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];$g(t),Jg(n,t);let a=t.length;e.forEach($g);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Jg(n,e[l]);let o=Ep.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $g(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Jg(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Dl=class s extends fe{constructor(t=new Ks([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Fy,M,y=!1,A,b,x,S;if(m){M=m.getSpacedPoints(u),y=!0,h=!1;let $=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,$),b=new z,x=new z,S=new z}h||(g=0,f=0,p=0,v=0);let R=o.extractPoints(c),E=R.shape,L=R.holes;!vi.isClockWise(E)&&(E=E.reverse());for(let $=0,ot=L.length;$<ot;$++){let xt=L[$];vi.isClockWise(xt)&&(L[$]=xt.reverse())}function U($){let xt=10000000000000001e-36,yt=$[0];for(let mt=1;mt<=$.length;mt++){let Zt=mt%$.length,kt=$[Zt],ae=kt.x-yt.x,ue=kt.y-yt.y,Me=ae*ae+ue*ue,k=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(yt.x),Math.abs(yt.y)),De=xt*k*k;if(Me<=De){$.splice(Zt,1),mt--;continue}yt=kt}}U(E),L.forEach(U);let V=L.length,G=E;for(let $=0;$<V;$++){let ot=L[$];E=E.concat(ot)}function et($,ot,xt){return ot||se("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ot,xt)}let X=E.length;function C($,ot,xt){let yt,mt,Zt,kt=$.x-ot.x,ae=$.y-ot.y,ue=xt.x-$.x,Me=xt.y-$.y,k=kt*kt+ae*ae,De=kt*Me-ae*ue;if(Math.abs(De)>Number.EPSILON){let ge=Math.sqrt(k),Ie=Math.sqrt(ue*ue+Me*Me),At=ot.x-ae/ge,Ne=ot.y+kt/ge,Vt=xt.x-Me/Ie,ne=xt.y+ue/Ie,P=((Vt-At)*Me-(ne-Ne)*ue)/(kt*Me-ae*ue);yt=At+kt*P-$.x,mt=Ne+ae*P-$.y;let w=yt*yt+mt*mt;if(w<=2)return new ct(yt,mt);Zt=Math.sqrt(w/2)}else{let ge=!1;kt>Number.EPSILON?ue>Number.EPSILON&&(ge=!0):kt<-Number.EPSILON?ue<-Number.EPSILON&&(ge=!0):Math.sign(ae)===Math.sign(Me)&&(ge=!0),ge?(yt=-ae,mt=kt,Zt=Math.sqrt(k)):(yt=kt,mt=ae,Zt=Math.sqrt(k/2))}return new ct(yt/Zt,mt/Zt)}let N=[];for(let $=0,ot=G.length,xt=ot-1,yt=$+1;$<ot;$++,xt++,yt++)xt===ot&&(xt=0),yt===ot&&(yt=0),N[$]=C(G[$],G[xt],G[yt]);let B=[],it,lt=N.concat();for(let $=0,ot=V;$<ot;$++){let xt=L[$];it=[];for(let yt=0,mt=xt.length,Zt=mt-1,kt=yt+1;yt<mt;yt++,Zt++,kt++)Zt===mt&&(Zt=0),kt===mt&&(kt=0),it[yt]=C(xt[yt],xt[Zt],xt[kt]);B.push(it),lt=lt.concat(it)}let Lt;if(g===0)Lt=vi.triangulateShape(G,L);else{let $=[],ot=[];for(let xt=0;xt<g;xt++){let yt=xt/g,mt=f*Math.cos(yt*Math.PI/2),Zt=p*Math.sin(yt*Math.PI/2)+v;for(let kt=0,ae=G.length;kt<ae;kt++){let ue=et(G[kt],N[kt],Zt);St(ue.x,ue.y,-mt),yt===0&&$.push(ue)}for(let kt=0,ae=V;kt<ae;kt++){let ue=L[kt];it=B[kt];let Me=[];for(let k=0,De=ue.length;k<De;k++){let ge=et(ue[k],it[k],Zt);St(ge.x,ge.y,-mt),yt===0&&Me.push(ge)}yt===0&&ot.push(Me)}}Lt=vi.triangulateShape($,ot)}let H=Lt.length,ht=p+v;for(let $=0;$<X;$++){let ot=h?et(E[$],lt[$],ht):E[$];y?(x.copy(A.normals[0]).multiplyScalar(ot.x),b.copy(A.binormals[0]).multiplyScalar(ot.y),S.copy(M[0]).add(x).add(b),St(S.x,S.y,S.z)):St(ot.x,ot.y,0)}for(let $=1;$<=u;$++)for(let ot=0;ot<X;ot++){let xt=h?et(E[ot],lt[ot],ht):E[ot];y?(x.copy(A.normals[$]).multiplyScalar(xt.x),b.copy(A.binormals[$]).multiplyScalar(xt.y),S.copy(M[$]).add(x).add(b),St(S.x,S.y,S.z)):St(xt.x,xt.y,d/u*$)}for(let $=g-1;$>=0;$--){let ot=$/g,xt=f*Math.cos(ot*Math.PI/2),yt=p*Math.sin(ot*Math.PI/2)+v;for(let mt=0,Zt=G.length;mt<Zt;mt++){let kt=et(G[mt],N[mt],yt);St(kt.x,kt.y,d+xt)}for(let mt=0,Zt=L.length;mt<Zt;mt++){let kt=L[mt];it=B[mt];for(let ae=0,ue=kt.length;ae<ue;ae++){let Me=et(kt[ae],it[ae],yt);y?St(Me.x,Me.y+M[u-1].y,M[u-1].x+xt):St(Me.x,Me.y,d+xt)}}}_t(),Mt();function _t(){let $=i.length/3;if(h){let ot=0,xt=X*ot;for(let yt=0;yt<H;yt++){let mt=Lt[yt];re(mt[2]+xt,mt[1]+xt,mt[0]+xt)}ot=u+g*2,xt=X*ot;for(let yt=0;yt<H;yt++){let mt=Lt[yt];re(mt[0]+xt,mt[1]+xt,mt[2]+xt)}}else{for(let ot=0;ot<H;ot++){let xt=Lt[ot];re(xt[2],xt[1],xt[0])}for(let ot=0;ot<H;ot++){let xt=Lt[ot];re(xt[0]+X*u,xt[1]+X*u,xt[2]+X*u)}}n.addGroup($,i.length/3-$,0)}function Mt(){let $=i.length/3,ot=0;rt(G,ot),ot+=G.length;for(let xt=0,yt=L.length;xt<yt;xt++){let mt=L[xt];rt(mt,ot),ot+=mt.length}n.addGroup($,i.length/3-$,1)}function rt($,ot){let xt=$.length;for(;--xt>=0;){let yt=xt,mt=xt-1;mt<0&&(mt=$.length-1);for(let Zt=0,kt=u+g*2;Zt<kt;Zt++){let ae=X*Zt,ue=X*(Zt+1),Me=ot+yt+ae,k=ot+mt+ae,De=ot+mt+ue,ge=ot+yt+ue;Rt(Me,k,De,ge)}}}function St($,ot,xt){l.push($),l.push(ot),l.push(xt)}function re($,ot,xt){Pt($),Pt(ot),Pt(xt);let yt=i.length/3,mt=_.generateTopUV(n,i,yt-3,yt-2,yt-1);ee(mt[0]),ee(mt[1]),ee(mt[2])}function Rt($,ot,xt,yt){Pt($),Pt(ot),Pt(yt),Pt(ot),Pt(xt),Pt(yt);let mt=i.length/3,Zt=_.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);ee(Zt[0]),ee(Zt[1]),ee(Zt[3]),ee(Zt[1]),ee(Zt[2]),ee(Zt[3])}function Pt($){i.push(l[$*3+0]),i.push(l[$*3+1]),i.push(l[$*3+2])}function ee($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Oy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Hh[i.type]().fromJSON(i)),new s(n,t.options)}},Fy={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ct(r,a),new ct(o,l),new ct(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(h,1-p),new ct(v,1-m)]:[new ct(o,1-l),new ct(u,1-d),new ct(f,1-p),new ct(g,1-m)]}};function Oy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class s extends As{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Nl=class s extends fe{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=_e(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new z,h=new ct,f=new z,p=new z,v=new z,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=e;_++){let M=n+_*u*i,y=Math.sin(M),A=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*A,a.push(d.x,d.y,d.z),h.x=_/e,h.y=b/(t.length-1),o.push(h.x,h.y);let x=l[3*b+0]*y,S=l[3*b+1],R=l[3*b+0]*A;c.push(x,S,R)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,A=y,b=y+t.length,x=y+t.length+1,S=y+1;r.push(A,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Za=class s extends As{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Dn=class s extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*h-a;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,y=_+c*(m+1),A=_+1+c*(m+1),b=_+1+c*m;f.push(M,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Or=class s extends fe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/i,f=new z,p=new ct;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,y=_+n+1,A=_+n+2,b=_+1;o.push(M,y,b),o.push(y,A,b)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ul=class s extends fe{constructor(t=new Ks([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(u){let d=i.length/3,h=u.extractPoints(e),f=h.shape,p=h.holes;vi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];vi.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=vi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],M=_[0]+d,y=_[1]+d,A=_[2]+d;n.push(M,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return By(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function By(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Es=class s extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new z,h=new z,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=a+M*o,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,E=i+R*r;d.x=-b*Math.cos(E),d.y=A,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),g.push(R+x,1-M),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=u[m][_+1],y=u[m][_],A=u[m+1][_],b=u[m+1][_+1];(m!==0||a>0)&&f.push(M,y,b),(m!==n-1||l<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},kl=class s extends As{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fl=class s extends fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new z,f=new z,p=new z;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let _=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,M=(i+1)*(v-1)+g,y=(i+1)*v+g;l.push(m,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ol=class s extends fe{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],d=new z,h=new z,f=new z,p=new z,v=new z,g=new z,m=new z;for(let M=0;M<=n;++M){let y=M/n*r*Math.PI*2;_(y,r,a,t,f),_(y+.01,r,a,t,p),g.subVectors(p,f),m.addVectors(p,f),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let A=0;A<=i;++A){let b=A/i*Math.PI*2,x=-e*Math.cos(b),S=e*Math.sin(b);d.x=f.x+(x*m.x+S*v.x),d.y=f.y+(x*m.y+S*v.y),d.z=f.z+(x*m.z+S*v.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(M/n),u.push(A/i)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;o.push(A,b,S),o.push(b,x,S)}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2));function _(M,y,A,b,x){let S=Math.cos(M),R=Math.sin(M),E=A/y*M,L=Math.cos(E);x.x=b*(2+L)*.5*S,x.y=b*(2+L)*R*.5,x.z=b*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Bl=class s extends fe{constructor(t=new qa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new ct,u=new z,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),_(),m()}function g(M){u=t.getPointAt(M/e,u);let y=a.normals[M],A=a.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+S*A.x,l.y=R*y.y+S*A.y,l.z=R*y.z+S*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;p.push(A,b,S),p.push(b,x,S)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Hh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Gl=class extends fe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new z,r=new z;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,v=Math.min(o.count,h+f);p<v;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Qg(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,u),r.fromBufferAttribute(a,d),Qg(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new $t(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Qg(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var t0=Object.freeze({__proto__:null,BoxGeometry:Mi,CapsuleGeometry:Sl,CircleGeometry:bl,ConeGeometry:Va,CylinderGeometry:Ga,DodecahedronGeometry:wl,EdgesGeometry:Tl,ExtrudeGeometry:Dl,IcosahedronGeometry:Fr,LatheGeometry:Nl,OctahedronGeometry:Za,PlaneGeometry:Dn,PolyhedronGeometry:As,RingGeometry:Or,ShapeGeometry:Ul,SphereGeometry:Es,TetrahedronGeometry:kl,TorusGeometry:Fl,TorusKnotGeometry:Ol,TubeGeometry:Bl,WireframeGeometry:Gl}),Vl=class extends dn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Zr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(e0(i))i.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(e0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Bn(s){let t={};for(let e=0;e<s.length;e++){let n=Zr(s[e]);for(let i in n)t[i]=n[i]}return t}function e0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Gy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ym(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var Mm={clone:Zr,merge:Bn},Vy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vy,this.fragmentShader=Hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=Gy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new he().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$a=class extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hl=class extends $a{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Wl=class extends dn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new jt(16777215),this.specular=new jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xl=class extends dn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new jt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ql=class extends dn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},jl=class extends dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Yl=class extends dn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new jt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends En{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ni(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Ix(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Rp(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function Lx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function Wy(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),d=[],h=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){d.push(c.times[f]);for(let v=0;v<u;++v)h.push(c.values[f*u+v])}}d.length!==0&&(c.times=Ni(d,c.times.constructor),c.values=Ni(h,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Xy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let u=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let h=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let p=o.times.length-1,v;if(r<=o.times[0]){let m=u,_=d-u;v=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*d+u,_=m+d-u;v=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),v=m.resultBuffer.slice()}l==="quaternion"&&new Xe().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let _=0;_<f;_+=4){let M=m*f+_;Xe.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let _=m*f+h,M=f-h*2;for(let y=0;y<M;++y)c.values[_+y]-=v[y]}}return s.blendMode=Zd,s}var Wh=class{static convertArray(t,e){return Ni(t,e)}static isTypedArray(t){return _x(t)}static hasTangents(t){return ba(t)}static getKeyframeOrder(t){return Ix(t)}static sortedArray(t,e,n){return Rp(t,e,n)}static flattenJSON(t,e,n,i){Lx(t,e,n,i)}static subclip(t,e,n,i,r=30){return Wy(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return Xy(t,e,n,i)}},Rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hs:r=t,o=2*e-n;break;case Ea:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hs:a=t,l=2*n-e;break;case Ea:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,_=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,M=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+_*a[c+A]+M*a[l+A]+y*a[d+A];return r}},to=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},$l=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends Rs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*h+p*2,_=d[m],M=d[m+1],y=t*h+p*2,A=u[y],b=u[y+1],x=jy(n,e,_,A,i);r[p]=Dx(x,v,M,b,g)}return r}};function Dx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function qy(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function jy(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Dx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=qy(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ni(e,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ni(t.times,Array),values:Ni(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ba(t.settings)&&(n.settings={inTangents:Ni(t.settings.inTangents,Array),outTangents:Ni(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ba(this.settings)&&(n0(this.settings.inTangents,t),n0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ba(this.settings)&&(i0(this.settings.inTangents,t),i0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&_x(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function n0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function i0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=hl;var ns=class extends qn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Aa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};eo.prototype.ValueTypeName="color";var Br=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};Br.prototype.ValueTypeName="number";var Ql=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gr=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends qn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Aa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="vector";var $s=class{constructor(t="",e=-1,n=[],i=Qc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Zy(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Ix(l);l=Rp(l,1,u),c=Rp(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Br(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Yy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Br;case"vector":case"vector2":case"vector3":case"vector4":return no;case"color":return eo;case"quaternion":return Gr;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Zy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Yy(s.type);if(s.times===void 0){let n=[],i=[];Lx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ba(s.settings)&&(e.settings={inTangents:Ni(s.settings.inTangents,Float32Array),outTangents:Ni(s.settings.outTangents,Float32Array)}),e}var ki={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(s0(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!s0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function s0(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var io=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sm=new io,Nn=class{constructor(t){this.manager=t!==void 0?t:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms={},Cp=class extends Error{constructor(t,e){super(t),this.response=e}},Si=class extends Nn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ki.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ms[t]!==void 0){Ms[t].push({onLoad:e,onProgress:n,onError:i});return}Ms[t]=[],Ms[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Gt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ms[t],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,v=0,g=new ReadableStream({start(m){_();function _(){d.read().then(({done:M,value:y})=>{if(M)m.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let b=0,x=u.length;b<x;b++){let S=u[b];S.onProgress&&S.onProgress(A)}m.enqueue(y),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Cp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ki.add(`file:${t}`,c);let u=Ms[t];delete Ms[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ms[t];if(u===void 0)throw this.manager.itemError(t),c;delete Ms[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Si(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):se(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=$s.parse(t[n]);e.push(i)}return e}},qh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Nr,l=new Si(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(d){l.load(t[d],function(h){let f=r.parse(h,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=He),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let d=0,h=t.length;d<h;++d)u(d);else l.load(t,function(d){let h=r.parse(d,!0);if(h.isCubemap){let f=h.mipmaps.length/h.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let v=0;v<h.mipmapCount;v++)a[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+v]),a[p].format=h.format,a[p].width=h.width,a[p].height=h.height}o.image=a}else o.image.width=h.width,o.image.height=h.height,o.mipmaps=h.mipmaps;h.mipmapCount===1&&(o.minFilter=He),o.format=h.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},xa=new WeakMap,Js=class extends Nn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ki.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=xa.get(a);d===void 0&&(d=[],xa.set(a,d)),d.push({onLoad:e,onError:i})}return a}let o=Pa("img");function l(){u(),e&&e(this);let d=xa.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}xa.delete(this),r.manager.itemEnd(t)}function c(d){u(),i&&i(d),ki.remove(`image:${t}`);let h=xa.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}xa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},jh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=new Ys;r.colorSpace=vn;let a=new Js(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(u){r.images[c]=u,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Yh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new rn,o=new Si(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(u){i!==void 0?i(u):se(u);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new rn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:In,t.wrapT=e.wrapT!==void 0?e.wrapT:In,t.magFilter=e.magFilter!==void 0?e.magFilter:He,t.minFilter=e.minFilter!==void 0?e.minFilter:He,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=jn),e.mipmapCount===1&&(t.minFilter=He),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Zh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=new Ye,a=new Js(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Bi=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tc=class extends Bi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gp=new he,r0=new z,a0=new z,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;r0.setFromMatrixPosition(t.matrixWorld),e.position.copy(r0),a0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(a0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){gp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ph=new z,mh=new Xe,Ji=new z,Cs=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ph,mh,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ph,mh,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,Ji.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Bs=new z,o0=new ct,l0=new ct,nn=class extends Cs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,o0,l0),e.subVectors(l0,o0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pp=class extends Vr{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Cr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ec=class extends Bi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},zp=class extends Vr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},nc=class extends Bi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hr=class extends Cs{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ip=class extends Vr{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends Bi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Ip}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},sc=class extends Bi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},rc=class extends Bi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},so=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new z)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},ac=class extends Bi{constructor(t=new so,e=1){super(void 0,e),Ln('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},c0={},oc=class s extends Nn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new Si(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):se(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Vl,SpriteMaterial:Na,RawShaderMaterial:Ka,ShaderMaterial:Je,PointsMaterial:Fa,MeshPhysicalMaterial:Hl,MeshStandardMaterial:$a,MeshPhongMaterial:Wl,MeshToonMaterial:Xl,MeshNormalMaterial:ql,MeshLambertMaterial:jl,MeshDepthMaterial:Ja,MeshDistanceMaterial:Qa,MeshBasicMaterial:ts,MeshMatcapMaterial:Yl,LineDashedMaterial:Zl,LineBasicMaterial:En,Material:dn,...c0}[t],i;return n===void 0?(Ln(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new dn):i=new n,i}static registerMaterial(t,e){c0[t]=e}},ro=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ss=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},lc=class extends Lr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},cc=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Si(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):se(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),_=Sa(g.type,m),M;return g.isInstancedInterleavedBuffer?M=new lc(_,g.stride,g.meshPerAttribute):M=new Lr(_,g.stride),M.uuid=g.uuid,g.usage!==void 0&&M.setUsage(g.usage),e[p]=M,M}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=t.isInstancedBufferGeometry?new ss:new fe;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let f=Sa(o.type,o.array);a.setIndex(new de(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],v;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);v=new js(g,p.itemSize,p.offset,p.normalized)}else{let g=Sa(p.type,p.array);p.isInstancedBufferAttribute?v=new yn(g,p.itemSize,p.normalized,p.meshPerAttribute):v=new de(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(f,v)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],v=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],M;if(_.isInterleavedBufferAttribute){let y=i(t.data,_.data);M=new js(y,_.itemSize,_.offset,_.normalized)}else{let y=Sa(_.type,_.array);M=new de(y,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),_.gpuType!==void 0&&(M.gpuType=_.gpuType),v.push(M)}a.morphAttributes[f]=v}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let v=d[f],g=v.count===null?1/0:v.count;a.addGroup(v.start,g,v.materialIndex)}let h=t.data.boundingSphere;return h!==void 0&&(a.boundingSphere=new un().fromJSON(h)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},xp={},Kh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?ro.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Si(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),se("ObjectLoader: Can't parse "+t+".",d.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),se("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?ro.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Si(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),u=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),e!==void 0){let d=!1;for(let h in a)if(a[h].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){xp[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Ks().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new vl().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new cc;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in t0?o=t0[l.type].fromJSON(l,e):l.type in xp?o=xp[l.type].fromJSON(l,e):Gt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new oc;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=$s.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(u)}else return l.data?{data:Sa(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new io(e);r=new Js(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=t.length;c<u;c++){let d=t[c],h=d.url;if(Array.isArray(h)){let f=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new rn(m.data,m.width,m.height)))}i[d.uuid]=new li(f)}else{let f=o(d.url);i[d.uuid]=new li(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Sa(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Js(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new rn(p.data,p.width,p.height)))}n[l.uuid]=new li(u)}else{let u=await r(l.url);n[l.uuid]=new li(u)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Gt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Gt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Gt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,u;Array.isArray(c)?(u=new Ys,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new rn:u=new Ye,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=n(o.mapping,Ky)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=n(o.wrap[0],u0),u.wrapT=n(o.wrap[1],u0)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=n(o.minFilter,h0)),o.magFilter!==void 0&&(u.magFilter=n(o.magFilter,h0)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.normalized!==void 0&&(u.normalized=o.normalized),o.userData!==void 0&&(u.userData=o.userData),i[o.uuid]=u}return i}parseObject(t,e,n,i,r){let a;function o(h){return e[h]===void 0&&Gt("ObjectLoader: Undefined geometry",h),e[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let f=[];for(let p=0,v=h.length;p<v;p++){let g=h[p];n[g]===void 0&&Gt("ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[h]===void 0&&Gt("ObjectLoader: Undefined material",h),n[h]}}function c(h){return i[h]===void 0&&Gt("ObjectLoader: Undefined texture",h),i[h]}let u,d;switch(t.type){case"Scene":a=new en,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new jt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new pl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new fl(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new nn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Hr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new sc(t.color,t.intensity);break;case"DirectionalLight":a=new ic(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new nc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new rc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new ec(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new tc(t.color,t.groundColor,t.intensity);break;case"LightProbe":let h=new so().fromArray(t.sh);a=new ac(h,t.intensity);break;case"SkinnedMesh":u=o(t.geometry),d=l(t.material),a=new xl(u,d),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":u=o(t.geometry),d=l(t.material),a=new Te(u,d);break;case"InstancedMesh":u=o(t.geometry),d=l(t.material);let f=t.count,p=t.instanceMatrix,v=t.instanceColor;a=new Dr(u,d,f),a.instanceMatrix=new yn(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new yn(new Float32Array(v.array),v.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":u=o(t.geometry),d=l(t.material),a=new _l(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),a.geometry=u,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new _n().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new un().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=t.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new un().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new _n().fromJSON(t.boundingBox));break;case"LOD":a=new gl;break;case"Line":a=new Oi(o(t.geometry),l(t.material));break;case"LineLoop":a=new yl(o(t.geometry),l(t.material));break;case"LineSegments":a=new ci(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Xn(o(t.geometry),l(t.material));break;case"Sprite":a=new ml(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new Ui;break;case"Bone":a=new Ua;break;default:a=new Oe}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new z().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let h=t.children;for(let f=0;f<h.length;f++)a.add(this.parseObject(h[f],e,n,i,r))}if(t.animations!==void 0){let h=t.animations;for(let f=0;f<h.length;f++){let p=h[f];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let h=t.levels;for(let f=0;f<h.length;f++){let p=h[f],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Gt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Oe}})}},Ky={UVMapping:gc,CubeReflectionMapping:bi,CubeRefractionMapping:as,EquirectangularReflectionMapping:qr,EquirectangularRefractionMapping:jr},u0={RepeatWrapping:Qi,ClampToEdgeWrapping:In,MirroredRepeatWrapping:Ta},h0={NearestFilter:We,NearestMipmapNearestFilter:co,NearestMipmapLinearFilter:xc,LinearFilter:He,LinearMipmapNearestFilter:Vd,LinearMipmapLinearFilter:jn},vp=new WeakMap,$h=class extends Nn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Gt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Gt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ki.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{vp.has(a)===!0?(i&&i(vp.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),vp.set(l,c),ki.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});ki.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gh,ao=class{static getContext(){return gh===void 0&&(gh=new(window.AudioContext||window.webkitAudioContext)),gh}static setContext(t){gh=t}},Jh=class extends Nn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Si(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),u=ao.getContext(),d=t+"#decode";r.manager.itemStart(d),u.decodeAudioData(c,function(h){e(h),r.manager.itemEnd(d)}).catch(function(h){o(h),r.manager.itemEnd(d)})}catch(c){o(c)}},n,i);function o(l){i?i(l):se(l),r.manager.itemError(t)}}},d0=new he,f0=new he,Mr=new he,Qh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new nn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new nn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Mr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(Er*e.fov*.5)/e.zoom,o,l;f0.elements[12]=-i,d0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,Mr.elements[0]=2*e.near/(l-o),Mr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Mr),o=-a*e.aspect-r,l=a*e.aspect-r,Mr.elements[0]=2*e.near/(l-o),Mr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Mr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(f0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(d0),this.cameraR.matrixWorldNeedsUpdate=!0}},va=-90,_a=1,Ps=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(va,_a,t,e);i.layers=this.layers,this.add(i);let r=new nn(va,_a,t,e);r.layers=this.layers,this.add(r);let a=new nn(va,_a,t,e);a.layers=this.layers,this.add(a);let o=new nn(va,_a,t,e);o.layers=this.layers,this.add(o);let l=new nn(va,_a,t,e);l.layers=this.layers,this.add(l);let c=new nn(va,_a,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},hc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=$y.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $y(){this._document.hidden===!1&&this.reset()}var Sr=new z,_p=new Xe,Jy=new z,br=new z,wr=new z,td=class extends Oe{constructor(){super(),this.type="AudioListener",this.context=ao.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new hc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Sr,_p,Jy),br.set(0,0,-1).applyQuaternion(_p),wr.set(0,1,0).applyQuaternion(_p),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Sr.x,n),e.positionY.linearRampToValueAtTime(Sr.y,n),e.positionZ.linearRampToValueAtTime(Sr.z,n),e.forwardX.linearRampToValueAtTime(br.x,n),e.forwardY.linearRampToValueAtTime(br.y,n),e.forwardZ.linearRampToValueAtTime(br.z,n),e.upX.linearRampToValueAtTime(wr.x,n),e.upY.linearRampToValueAtTime(wr.y,n),e.upZ.linearRampToValueAtTime(wr.z,n)}else e.setPosition(Sr.x,Sr.y,Sr.z),e.setOrientation(br.x,br.y,br.z,wr.x,wr.y,wr.z)}},dc=class extends Oe{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Gt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Gt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Gt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Gt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Gt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Gt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Gt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Gt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Tr=new z,p0=new Xe,Qy=new z,Ar=new z,ed=class extends dc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Tr,p0,Qy),Ar.set(0,0,1).applyQuaternion(p0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Tr.x,n),e.positionY.linearRampToValueAtTime(Tr.y,n),e.positionZ.linearRampToValueAtTime(Tr.z,n),e.orientationX.linearRampToValueAtTime(Ar.x,n),e.orientationY.linearRampToValueAtTime(Ar.y,n),e.orientationZ.linearRampToValueAtTime(Ar.z,n)}else e.setPosition(Tr.x,Tr.y,Tr.z),e.setOrientation(Ar.x,Ar.y,Ar.z)}},nd=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},fc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Xe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;Xe.multiplyQuaternionsFlat(t,a,t,e,t,n),Xe.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},bm="\\[\\]\\.:\\/",t1=new RegExp("["+bm+"]","g"),wm="[^"+bm+"]",e1="[^"+bm.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",wm),i1=/(WCOD+)?/.source.replace("WCOD",e1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wm),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wm),a1=new RegExp("^"+n1+i1+s1+r1+"$"),o1=["material","materials","bones","map"],xh=["__proto__","constructor","prototype"],Lp=class{constructor(t,e,n){let i=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t1,"")}static parseTrackName(t){let e=a1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);o1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xh.includes(n)||xh.includes(e.objectIndex)||xh.includes(i)||xh.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Lp;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var id=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ti(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let u=0,d=arguments.length;u!==d;++u){let h=arguments[u],f=h.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(h);for(let v=0,g=a;v!==g;++v)r[v].push(new Ve(h,n[v],i[v]))}else if(p<c){o=t[p];let v=--c,g=t[v];e[g.uuid]=p,t[p]=g,e[f]=v,t[v]=h;for(let m=0,_=a;m!==_;++m){let M=r[m],y=M[v],A=M[p];M[p]=y,A===void 0&&(A=new Ve(h,n[m],i[m])),M[v]=A}}else t[p]!==o&&se("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,u=e[c];if(u!==void 0&&u>=r){let d=r++,h=t[d];e[h.uuid]=u,t[u]=h,e[c]=d,t[d]=l;for(let f=0,p=i;f!==p;++f){let v=n[f],g=v[d],m=v[u];v[u]=g,v[d]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],u=c.uuid,d=e[u];if(d!==void 0)if(delete e[u],d<r){let h=--r,f=t[h],p=--a,v=t[p];d!==h&&(e[f.uuid]=d),t[d]=f,h!==p&&(e[v.uuid]=h),t[h]=v,t.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],M=_[h],y=_[p];_[d]=M,_[h]=y,_.pop()}}else{let h=--a,f=t[h];d!==h&&(e[f.uuid]=d),t[d]=f,t.pop();for(let p=0,v=i;p!==v;++p){let g=n[p];g[d]=g[h],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,d=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(d);for(let h=u,f=l.length;h!==f;++h){let p=l[h];d[h]=new Ve(p,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},pc=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Vs,endingEnd:Vs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=rm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Zd:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Qc:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===am;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===sm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Hs,i.endingEnd=Hs):(t?i.endingStart=this.zeroSlopeAtStart?Hs:Vs:i.endingStart=Ea,e?i.endingEnd=this.zeroSlopeAtEnd?Hs:Vs:i.endingEnd=Ea),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},l1=new Float32Array(1),sd=class extends Qn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let d=0;d!==r;++d){let h=i[d],f=h.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=e&&e._propertyBindings[d].binding.parsedPath;p=new fc(Ve.create(n,f,v),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let d=o.actionByRoot,h=(t._localRoot||this._root).uuid;d.delete(h),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new to(new Float32Array(2),new Float32Array(2),1,l1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?$s.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Qc),l!==void 0){let d=l.actionByRoot.get(r);if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new pc(this,a,e,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?$s.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,e[u]=d,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},rd=class extends Ia{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ws(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},ad=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},c1=0,od=class extends Qn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:c1++}),this.name="",this.usage=tu,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},ld=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},m0=new he,cd=class{constructor(t,e,n=0,i=1/0){this.ray=new Ts(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return m0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m0),this}intersectObject(t,e=!0,n=[]){return Dp(t,this,n,e),n.sort(g0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Dp(t[i],this,n,e);return n.sort(g0),n}};function g0(s,t){return s.distance-t.distance}function Dp(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Dp(r[a],t,e,!0)}}var ud=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Gt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},hd=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},dd=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},fd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},x0=new ct,mc=class{constructor(t=new ct(1/0,1/0),e=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=x0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,x0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},v0=new z,vh=new z,ya=new z,Ma=new z,yp=new z,u1=new z,h1=new z,pd=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){v0.subVectors(t,this.start),vh.subVectors(this.end,this.start);let n=vh.dot(vh);if(n===0)return 0;let r=vh.dot(v0)/n;return e&&(r=_e(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=u1,n=h1){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,u=t.end;ya.subVectors(c,o),Ma.subVectors(u,l),yp.subVectors(o,l);let d=ya.dot(ya),h=Ma.dot(Ma),f=Ma.dot(yp);if(d<=i&&h<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(d<=i)r=0,a=f/h,a=_e(a,0,1);else{let p=ya.dot(yp);if(h<=i)a=0,r=_e(-p/d,0,1);else{let v=ya.dot(Ma),g=d*h-v*v;g!==0?r=_e((v*f-p*h)/g,0,1):r=0,a=(v*r+f)/h,a<0?(a=0,r=_e(-p/d,0,1)):a>1&&(a=1,r=_e((v-p)/d,0,1))}}return e.copy(o).addScaledVector(ya,r),n.copy(l).addScaledVector(Ma,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},_0=new z,md=class extends Oe{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new fe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,u=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new $t(i,3));let r=new En({fog:!1,toneMapped:!1});this.cone=new ci(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),_0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(_0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Gs=new z,_h=new he,Mp=new he,gd=class extends ci{constructor(t){let e=Nx(t),n=new fe,i=[],r=[];for(let c=0;c<e.length;c++){let u=e[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new $t(i,3)),n.setAttribute("color",new $t(r,3));let a=new En({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new jt(255),l=new jt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Mp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(_h.multiplyMatrices(Mp,o.matrixWorld),Gs.setFromMatrixPosition(_h),i.setXYZ(a,Gs.x,Gs.y,Gs.z),_h.multiplyMatrices(Mp,o.parent.matrixWorld),Gs.setFromMatrixPosition(_h),i.setXYZ(a+1,Gs.x,Gs.y,Gs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Nx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...Nx(s.children[e]));return t}var xd=class extends Te{constructor(t,e,n){let i=new Es(e,4,2),r=new ts({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},d1=new z,y0=new jt,M0=new jt,vd=class extends Oe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Za(e);i.rotateY(Math.PI*.5),this.material=new ts({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new de(a,3)),this.add(new Te(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");y0.copy(this.light.color),M0.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?y0:M0;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(d1.setFromMatrixPosition(this.light.matrixWorld).negate())}},_d=class extends ci{constructor(t=10,e=10,n=4473924,i=8947848){n=new jt(n),i=new jt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let h=0,f=0,p=-o;h<=e;h++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=h===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let u=new fe;u.setAttribute("position",new $t(l,3)),u.setAttribute("color",new $t(c,3));let d=new En({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},yd=class extends ci{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new jt(r),a=new jt(a);let o=[],l=[];if(e>1)for(let d=0;d<e;d++){let h=d/e*(Math.PI*2),f=Math.sin(h)*t,p=Math.cos(h)*t;o.push(0,0,0),o.push(f,0,p);let v=d&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let d=0;d<n;d++){let h=d&1?r:a,f=t-t/n*d;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f;o.push(g,0,m),l.push(h.r,h.g,h.b),v=(p+1)/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f,o.push(g,0,m),l.push(h.r,h.g,h.b)}}let c=new fe;c.setAttribute("position",new $t(o,3)),c.setAttribute("color",new $t(l,3));let u=new En({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},S0=new z,yh=new z,b0=new z,Md=class extends Oe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new fe;i.setAttribute("position",new $t([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new En({fog:!1,toneMapped:!1});this.lightPlane=new Oi(i,r),this.add(this.lightPlane),i=new fe,i.setAttribute("position",new $t([0,0,0,0,0,1],3)),this.targetLine=new Oi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),S0.setFromMatrixPosition(this.light.matrixWorld),yh.setFromMatrixPosition(this.light.target.matrixWorld),b0.subVectors(yh,S0),this.lightPlane.lookAt(yh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(yh),this.targetLine.scale.z=b0.length()}},Mh=new z,an=new Cs,Sd=class extends ci{constructor(t){let e=new fe,n=new En({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new $t(i,3)),e.setAttribute("color",new $t(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new jt(16755200),u=new jt(16711680),d=new jt(43775),h=new jt(16777215),f=new jt(3355443);this.setColors(c,u,d,h,f)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(an.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Jn)r=-1,a=1;else if(this.camera.coordinateSystem===Ws)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);ln("c",e,t,an,0,0,r),ln("t",e,t,an,0,0,a),ln("n1",e,t,an,-n,-i,r),ln("n2",e,t,an,n,-i,r),ln("n3",e,t,an,-n,i,r),ln("n4",e,t,an,n,i,r),ln("f1",e,t,an,-n,-i,a),ln("f2",e,t,an,n,-i,a),ln("f3",e,t,an,-n,i,a),ln("f4",e,t,an,n,i,a),ln("u1",e,t,an,n*.7,i*1.1,r),ln("u2",e,t,an,-n*.7,i*1.1,r),ln("u3",e,t,an,0,i*2,r),ln("cf1",e,t,an,-n,0,a),ln("cf2",e,t,an,n,0,a),ln("cf3",e,t,an,0,-i,a),ln("cf4",e,t,an,0,i,a),ln("cn1",e,t,an,-n,0,r),ln("cn2",e,t,an,n,0,r),ln("cn3",e,t,an,0,-i,r),ln("cn4",e,t,an,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ln(s,t,e,n,i,r,a){Mh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],Mh.x,Mh.y,Mh.z)}}var Sh=new _n,bd=class extends ci{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new fe;r.setIndex(new de(n,1)),r.setAttribute("position",new de(i,3)),super(r,new En({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Sh.setFromObject(this.object),Sh.isEmpty())return;let t=Sh.min,e=Sh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},wd=class extends ci{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new fe;r.setIndex(new de(n,1)),r.setAttribute("position",new $t(i,3)),super(r,new En({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Td=class extends Oi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new fe;a.setAttribute("position",new $t(r,3)),a.computeBoundingSphere(),super(a,new En({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new fe;l.setAttribute("position",new $t(o,3)),l.computeBoundingSphere(),this.add(new Te(l,new ts({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},w0=new z,bh,Sp,Ad=class extends Oe{constructor(t=new z(0,0,1),e=new z(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",bh===void 0&&(bh=new fe,bh.setAttribute("position",new $t([0,0,0,0,1,0],3)),Sp=new Va(.5,1,5,1),Sp.translate(0,-.5,0)),this.position.copy(e),this.line=new Oi(bh,new En({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Te(Sp,new ts({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{w0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(w0,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ed=class extends ci{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new fe;i.setAttribute("position",new $t(e,3)),i.setAttribute("color",new $t(n,3));let r=new En({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new jt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Rd=class{constructor(){this.type="ShapePath",this.color=new jt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Zs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],v=c[f];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(u=!u)}return u}function e(l,c){let u=c.getCenter(new ct);if(t(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let v=l[p],g=l[(p+1)%f];if(v.y>d!=g.y>d){let m=v.x+(d-v.y)*(g.x-v.x)/(g.y-v.y);h.push(m)}}return h.length>1&&(h.sort((p,v)=>p-v),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Gt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=vi.area(c);if(u===0)continue;let d=new mc;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ks;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new Zs;u.curves=l.subPath.curves,c.holes.push(u)}return a}},Cd=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Ss=f1();function f1(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function p1(s){Math.abs(s)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),s=_e(s,-65504,65504),Ss.floatView[0]=s;let t=Ss.uint32View[0],e=t>>23&511;return Ss.baseTable[e]+((t&8388607)>>Ss.shiftTable[e])}function m1(s){let t=s>>10;return Ss.uint32View[0]=Ss.mantissaTable[Ss.offsetTable[t]+(s&1023)]+Ss.exponentTable[t],Ss.floatView[0]}var Qs=class{static toHalfFloat(t){return p1(t)}static fromHalfFloat(t){return m1(t)}};function g1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function x1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function v1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function ef(s,t,e,n){let i=_1(n);switch(e){case jd:return s*t;case sr:return s*t/i.components*i.byteLength;case uo:return s*t/i.components*i.byteLength;case Is:return s*t*2/i.components*i.byteLength;case Mc:return s*t*2/i.components*i.byteLength;case Yd:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case Sc:return s*t*4/i.components*i.byteLength;case ho:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ac:return Math.max(s,16)*Math.max(t,8)/4;case bc:case Tc:return Math.max(s,8)*Math.max(t,8)/2;case Ec:case Rc:case Pc:case zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cc:case go:case Ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jc:case Yc:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Kc:case $c:return Math.ceil(s/4)*Math.ceil(t/4)*8;case xo:case Jc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _1(s){switch(s){case Yn:case Hd:return{byteLength:1,components:1};case Yr:case Wd:case Rn:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case Zn:case vc:case on:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Pd=class{static contain(t,e){return g1(t,e)}static cover(t,e){return x1(t,e)}static fill(t){return v1(t)}static getByteLength(t,e,n,i){return ef(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function iv(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function y1(s){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let p=1;p<h.length;p++){let v=h[f],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var M1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S1=`#ifdef USE_ALPHAHASH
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
#endif`,b1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
#endif`,P1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D1=`#ifdef USE_IRIDESCENCE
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
#endif`,N1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W1=`#define PI 3.141592653589793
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
} // validated`,X1=`vec3 transformedNormal = objectNormal;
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
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",$1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tM=`#ifdef USE_ENVMAP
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
#endif`,eM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nM=`#ifdef USE_ENVMAP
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
#endif`,iM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oM=`#ifdef USE_GRADIENTMAP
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
}`,lM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dM=`#ifdef USE_ANISOTROPY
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
#endif`,fM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xM=`PhysicalMaterial material;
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
#endif`,vM=`uniform sampler2D dfgLUT;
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
}`,_M=`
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
#endif`,yM=`#if defined( RE_IndirectDiffuse )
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PM=`#if defined( USE_POINTS_UV )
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
#endif`,zM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,DM=`#if defined( USE_MORPHCOLORS )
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
#endif`,NM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UM=`#ifdef USE_MORPHTARGETS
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
#endif`,kM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,HM=`#ifdef USE_NORMALMAP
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
#endif`,WM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rS=`float getShadowMask() {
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
}`,aS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,lS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,uS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MS=`uniform sampler2D t2D;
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
}`,SS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`uniform float backgroundBlurriness;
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`#include <common>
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
}`,ES=`#if DEPTH_PACKING == 3200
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
}`,RS=`#define DISTANCE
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
}`,CS=`#define DISTANCE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`uniform float scale;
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
}`,LS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,NS=`uniform vec3 diffuse;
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
}`,US=`#define LAMBERT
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
}`,kS=`#define LAMBERT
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
}`,FS=`#define MATCAP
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
}`,OS=`#define MATCAP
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
}`,BS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,VS=`#define PHONG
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
}`,HS=`#define PHONG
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
}`,WS=`#define STANDARD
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
}`,XS=`#define STANDARD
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
}`,qS=`#define TOON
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
}`,jS=`#define TOON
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
}`,YS=`uniform float size;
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
}`,ZS=`uniform vec3 diffuse;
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
}`,KS=`#include <common>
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
}`,$S=`uniform vec3 color;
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
}`,JS=`uniform float rotation;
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
}`,QS=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:M1,alphahash_pars_fragment:S1,alphamap_fragment:b1,alphamap_pars_fragment:w1,alphatest_fragment:T1,alphatest_pars_fragment:A1,aomap_fragment:E1,aomap_pars_fragment:R1,batching_pars_vertex:C1,batching_vertex:P1,begin_vertex:z1,beginnormal_vertex:I1,bsdfs:L1,iridescence_fragment:D1,bumpmap_pars_fragment:N1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:F1,clipping_planes_vertex:O1,color_fragment:B1,color_pars_fragment:G1,color_pars_vertex:V1,color_vertex:H1,common:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:q1,displacementmap_vertex:j1,emissivemap_fragment:Y1,emissivemap_pars_fragment:Z1,colorspace_fragment:K1,colorspace_pars_fragment:$1,envmap_fragment:J1,envmap_common_pars_fragment:Q1,envmap_pars_fragment:tM,envmap_pars_vertex:eM,envmap_physical_pars_fragment:dM,envmap_vertex:nM,fog_vertex:iM,fog_pars_vertex:sM,fog_fragment:rM,fog_pars_fragment:aM,gradientmap_pars_fragment:oM,lightmap_pars_fragment:lM,lights_lambert_fragment:cM,lights_lambert_pars_fragment:uM,lights_pars_begin:hM,lights_toon_fragment:fM,lights_toon_pars_fragment:pM,lights_phong_fragment:mM,lights_phong_pars_fragment:gM,lights_physical_fragment:xM,lights_physical_pars_fragment:vM,lights_fragment_begin:_M,lights_fragment_maps:yM,lights_fragment_end:MM,lightprobes_pars_fragment:SM,logdepthbuf_fragment:bM,logdepthbuf_pars_fragment:wM,logdepthbuf_pars_vertex:TM,logdepthbuf_vertex:AM,map_fragment:EM,map_pars_fragment:RM,map_particle_fragment:CM,map_particle_pars_fragment:PM,metalnessmap_fragment:zM,metalnessmap_pars_fragment:IM,morphinstance_vertex:LM,morphcolor_vertex:DM,morphnormal_vertex:NM,morphtarget_pars_vertex:UM,morphtarget_vertex:kM,normal_fragment_begin:FM,normal_fragment_maps:OM,normal_pars_fragment:BM,normal_pars_vertex:GM,normal_vertex:VM,normalmap_pars_fragment:HM,clearcoat_normal_fragment_begin:WM,clearcoat_normal_fragment_maps:XM,clearcoat_pars_fragment:qM,iridescence_pars_fragment:jM,opaque_fragment:YM,packing:ZM,premultiplied_alpha_fragment:KM,project_vertex:$M,dithering_fragment:JM,dithering_pars_fragment:QM,roughnessmap_fragment:tS,roughnessmap_pars_fragment:eS,shadowmap_pars_fragment:nS,shadowmap_pars_vertex:iS,shadowmap_vertex:sS,shadowmask_pars_fragment:rS,skinbase_vertex:aS,skinning_pars_vertex:oS,skinning_vertex:lS,skinnormal_vertex:cS,specularmap_fragment:uS,specularmap_pars_fragment:hS,tonemapping_fragment:dS,tonemapping_pars_fragment:fS,transmission_fragment:pS,transmission_pars_fragment:mS,uv_pars_fragment:gS,uv_pars_vertex:xS,uv_vertex:vS,worldpos_vertex:_S,background_vert:yS,background_frag:MS,backgroundCube_vert:SS,backgroundCube_frag:bS,cube_vert:wS,cube_frag:TS,depth_vert:AS,depth_frag:ES,distance_vert:RS,distance_frag:CS,equirect_vert:PS,equirect_frag:zS,linedashed_vert:IS,linedashed_frag:LS,meshbasic_vert:DS,meshbasic_frag:NS,meshlambert_vert:US,meshlambert_frag:kS,meshmatcap_vert:FS,meshmatcap_frag:OS,meshnormal_vert:BS,meshnormal_frag:GS,meshphong_vert:VS,meshphong_frag:HS,meshphysical_vert:WS,meshphysical_frag:XS,meshtoon_vert:qS,meshtoon_frag:jS,points_vert:YS,points_frag:ZS,shadow_vert:KS,shadow_frag:$S,sprite_vert:JS,sprite_frag:QS},rr=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ys(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ei});r.uniforms.tEquirect.value=e;let a=new Te(i,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=He),new Ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},rf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Te(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=kx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ux(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ux(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function af(s,t,e){return new rr(s,{minFilter:jn,generateMipmaps:t,type:Rn,colorSpace:Ra,depthBuffer:e})}function _o(s,t,e){return new Je({name:s,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:fn,blending:ei,depthTest:!1,depthWrite:!1})}function Ux(s){return _o(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kx(s){return _o(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tb=256,Fx=256,eb=512,Em=class{constructor(t){this._cubeMapGenerator=new rf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(eu(6/r),16),tb),o=Math.min(2*a,Fx),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=af(a,!1,!1),n.texture.minFilter=He);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=nb());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===bi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(eu(i),Fx),eb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=af(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function nb(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Wi={basic:{uniforms:Bn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Bn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Bn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Bn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Bn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Bn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Bn([qt.points,qt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Bn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Bn([qt.common,qt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Bn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Bn([qt.sprite,qt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Bn([qt.common,qt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Bn([qt.lights,qt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Wi.physical={uniforms:Bn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var nf={r:0,b:0,g:0},ib=new he,sv=new ye;sv.set(-1,0,0,0,1,0,0,0,1);function sb(s,t,e,n,i,r){let a=new jt(0),o=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===bi||x===as||x===qr||x===jr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=t.get(b)}return b}function g(A){let b=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Em(s)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(A){let b=!1,x=v(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(A,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Te(new Mi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Zr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sv),c.material.toneMapped=ze.getTransfer(x.colorSpace)!==Be,(u!==x||d!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Te(new Dn(2,2),new Je({name:"BackgroundMaterial",uniforms:Zr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ze.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,b){A.getRGB(nf,ym(s)),e.buffers.color.setClear(nf.r,nf.g,nf.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:m,addToRenderList:_,dispose:y}}function rb(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(L,O,U,V,G){let et=!1,X=d(L,V,U,O);r!==X&&(r=X,c(r.object)),et=f(L,V,U,G),et&&p(L,V,U,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,y(L,O,U,V),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function u(L){return s.deleteVertexArray(L)}function d(L,O,U,V){let G=V.wireframe===!0,et=n[O.id];et===void 0&&(et={},n[O.id]=et);let X=L.isInstancedMesh===!0?L.id:0,C=et[X];C===void 0&&(C={},et[X]=C);let N=C[U.id];N===void 0&&(N={},C[U.id]=N);let B=N[G];return B===void 0&&(B=h(l()),N[G]=B),B}function h(L){let O=[],U=[],V=[];for(let G=0;G<e;G++)O[G]=0,U[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:V,object:L,attributes:{},index:null}}function f(L,O,U,V){let G=r.attributes,et=O.attributes,X=0,C=U.getAttributes();for(let N in C)if(C[N].location>=0){let it=G[N],lt=et[N];if(lt===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor)),it===void 0||it.attribute!==lt||lt&&it.data!==lt.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function p(L,O,U,V){let G={},et=O.attributes,X=0,C=U.getAttributes();for(let N in C)if(C[N].location>=0){let it=et[N];it===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let lt={};lt.attribute=it,it&&it.data&&(lt.data=it.data),G[N]=lt,X++}r.attributes=G,r.attributesNum=X,r.index=V}function v(){let L=r.newAttributes;for(let O=0,U=L.length;O<U;O++)L[O]=0}function g(L){m(L,0)}function m(L,O){let U=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;U[L]=1,V[L]===0&&(s.enableVertexAttribArray(L),V[L]=1),G[L]!==O&&(s.vertexAttribDivisor(L,O),G[L]=O)}function _(){let L=r.newAttributes,O=r.enabledAttributes;for(let U=0,V=O.length;U<V;U++)O[U]!==L[U]&&(s.disableVertexAttribArray(U),O[U]=0)}function M(L,O,U,V,G,et,X){X===!0?s.vertexAttribIPointer(L,O,U,G,et):s.vertexAttribPointer(L,O,U,V,G,et)}function y(L,O,U,V){v();let G=V.attributes,et=U.getAttributes(),X=O.defaultAttributeValues;for(let C in et){let N=et[C];if(N.location>=0){let B=G[C];if(B===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let it=B.normalized,lt=B.itemSize,Lt=t.get(B);if(Lt===void 0)continue;let H=Lt.buffer,ht=Lt.type,_t=Lt.bytesPerElement,Mt=ht===s.INT||ht===s.UNSIGNED_INT||B.gpuType===vc;if(B.isInterleavedBufferAttribute){let rt=B.data,St=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,re=B.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Rt=0;Rt<N.locationSize;Rt++)m(N.location+Rt,rt.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<N.locationSize;Rt++)g(N.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let Rt=0;Rt<N.locationSize;Rt++)M(N.location+Rt,lt/N.locationSize,ht,it,St*_t,(re+lt/N.locationSize*Rt)*_t,Mt)}else{if(B.isInstancedBufferAttribute){for(let rt=0;rt<N.locationSize;rt++)m(N.location+rt,B.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let rt=0;rt<N.locationSize;rt++)g(N.location+rt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let rt=0;rt<N.locationSize;rt++)M(N.location+rt,lt/N.locationSize,ht,it,lt*_t,lt/N.locationSize*rt*_t,Mt)}}else if(X!==void 0){let it=X[C];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(N.location,it);break;case 3:s.vertexAttrib3fv(N.location,it);break;case 4:s.vertexAttrib4fv(N.location,it);break;default:s.vertexAttrib1fv(N.location,it)}}}}_()}function A(){R();for(let L in n){let O=n[L];for(let U in O){let V=O[U];for(let G in V){let et=V[G];for(let X in et)u(et[X].object),delete et[X];delete V[G]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let U in O){let V=O[U];for(let G in V){let et=V[G];for(let X in et)u(et[X].object),delete et[X];delete V[G]}}delete n[L.id]}function x(L){for(let O in n){let U=n[O];for(let V in U){let G=U[V];if(G[L.id]===void 0)continue;let et=G[L.id];for(let X in et)u(et[X].object),delete et[X];delete G[L.id]}}}function S(L){for(let O in n){let U=n[O],V=L.isInstancedMesh===!0?L.id:0,G=U[V];if(G!==void 0){for(let et in G){let X=G[et];for(let C in X)u(X[C].object),delete X[C];delete G[et]}delete U[V],Object.keys(U).length===0&&delete n[O]}}}function R(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function ab(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ob(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==hn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==on&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:b}}function lb(s){let t=this,e=null,n=0,i=!1,r=!1,a=new xi,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,M=_*4,y=m.clippingState||null;l.value=y,y=u(p,h,M,f);for(let A=0;A!==M;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ox=256,cb=3,ub=20,rv=256,av=16,hb=3,db=new z,fb=new jt,su=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=db}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(fb));let g=new Ps(n,i,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ox,eu(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===as?this._setSize(t.image.length===0?Ox:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=af(t,!1,!1),n=Math.log2(t)-cb;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pb(),this._integrationMaterial=mb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/av);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-hb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rv*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function pb(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rv}u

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
	`)}function mb(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:av}},`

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
	`)}function gb(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ub}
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
	`)}function xb(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===qr||f===jr)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new rr(p.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===qr||f===jr,v=f===bi||f===as;if(p||v){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new su(s)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new su(s)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===qr?h.mapping=bi:f===jr&&(h.mapping=as),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function vb(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ln("WebGLRenderer: "+n+" extension not supported."),i}}}function _b(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,M=g.count>=65535?Da:La,y=new M(Math.ceil(_/3)*6,1),A=y.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,R=0;S<_;S+=3){let E=x[S+0],L=x[S+1],O=x[S+2];A[R++]=E,A[R++]=L,A[R++]=L,A[R++]=O,A[R++]=O,A[R++]=E}}else{m=g.version;for(let x=0,S=0;x<_;x+=3){let R=x+0,E=x+1,L=x+2;A[S++]=R,A[S++]=E,A[S++]=E,A[S++]=L,A[S++]=L,A[S++]=R}}y.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function yb(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sb(s,t,e){let n=new WeakMap,i=new Re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*d),x=new Pr(b,y,A,d);x.type=on,x.needsUpdate=!0;let S=M*4;for(let E=0;E<d;E++){let L=g[E],O=m[E],U=_[E],V=y*A*4*E;for(let G=0;G<L.count;G++){let et=G*S;f===!0&&(i.fromBufferAttribute(L,G),b[V+et+0]=i.x,b[V+et+1]=i.y,b[V+et+2]=i.z,b[V+et+3]=0),p===!0&&(i.fromBufferAttribute(O,G),b[V+et+4]=i.x,b[V+et+5]=i.y,b[V+et+6]=i.z,b[V+et+7]=0),v===!0&&(i.fromBufferAttribute(U,G),b[V+et+8]=i.x,b[V+et+9]=i.y,b[V+et+10]=i.z,b[V+et+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new ct(y,A)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function bb(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var wb={[Nd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[kd]:"CINEON_TONE_MAPPING",[Fd]:"ACES_FILMIC_TONE_MAPPING",[Bd]:"AGX_TONE_MAPPING",[Gd]:"NEUTRAL_TONE_MAPPING",[Od]:"CUSTOM_TONE_MAPPING"};function Tb(s,t,e,n,i,r){let a=new $e(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new fe;u.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $t([0,2,0,0,2,0],2));let d=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(u,d),f=new Hr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,M=[],y=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let R=M[S];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new $e(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new yi(x,S),r===!0&&(c.format=Hi,c.type=ir)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(x,S),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===Vi&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,R=x.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let R=a,E=o;for(let L=0;L<M.length;L++){let O=M[L];O.enabled!==!1&&(O.render(b,E,R,S),O.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},ze.getTransfer(p)===Be&&(d.defines.SRGB_TRANSFER="");let L=wb[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(h,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ov=new Ye,lv=new yi(1,1),cv=new Oa(1),uv=new Pr,hv=new ws,dv=new Ys,Bx=[],Gx=[],Vx=new Float32Array(16),Hx=new Float32Array(9),Wx=new Float32Array(4);function yo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Bx[i];if(r===void 0&&(r=new Float32Array(i),Bx[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Mn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function of(s,t){let e=Gx[t];e===void 0&&(e=new Int32Array(t),Gx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ab(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;s.uniform2fv(this.addr,t),Sn(e,t)}}function Rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;s.uniform3fv(this.addr,t),Sn(e,t)}}function Cb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;s.uniform4fv(this.addr,t),Sn(e,t)}}function Pb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Wx.set(n),s.uniformMatrix2fv(this.addr,!1,Wx),Sn(e,n)}}function zb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Hx.set(n),s.uniformMatrix3fv(this.addr,!1,Hx),Sn(e,n)}}function Ib(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Vx.set(n),s.uniformMatrix4fv(this.addr,!1,Vx),Sn(e,n)}}function Lb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Db(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;s.uniform2iv(this.addr,t),Sn(e,t)}}function Nb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;s.uniform3iv(this.addr,t),Sn(e,t)}}function Ub(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;s.uniform4iv(this.addr,t),Sn(e,t)}}function kb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;s.uniform2uiv(this.addr,t),Sn(e,t)}}function Ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;s.uniform3uiv(this.addr,t),Sn(e,t)}}function Bb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;s.uniform4uiv(this.addr,t),Sn(e,t)}}function lf(s){return s.version===0&&(s.compareFunction=Jd,s.needsUpdate=!0),s}function Gb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lf(lv):r=ov,e.setTexture2D(t||r,i)}function Vb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hv,i)}function Hb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lf(cv):r=dv,e.setTextureCube(t||r,i)}function Wb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||uv,i)}function Xb(s){switch(s){case 5126:return Ab;case 35664:return Eb;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return zb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return Nb;case 35669:case 35673:return Ub;case 5125:return kb;case 36294:return Fb;case 36295:return Ob;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Wb}}function qb(s,t){s.uniform1fv(this.addr,t)}function jb(s,t){let e=yo(t,this.size,2);s.uniform2fv(this.addr,e)}function Yb(s,t){let e=yo(t,this.size,3);s.uniform3fv(this.addr,e)}function Zb(s,t){let e=yo(t,this.size,4);s.uniform4fv(this.addr,e)}function Kb(s,t){let e=yo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $b(s,t){let e=yo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jb(s,t){let e=yo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qb(s,t){s.uniform1iv(this.addr,t)}function tw(s,t){s.uniform2iv(this.addr,t)}function ew(s,t){s.uniform3iv(this.addr,t)}function nw(s,t){s.uniform4iv(this.addr,t)}function iw(s,t){s.uniform1uiv(this.addr,t)}function sw(s,t){s.uniform2uiv(this.addr,t)}function rw(s,t){s.uniform3uiv(this.addr,t)}function aw(s,t){s.uniform4uiv(this.addr,t)}function ow(s,t,e){let n=this.cache,i=t.length,r=of(e,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lf(lv):a=ov;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function lw(s,t,e){let n=this.cache,i=t.length,r=of(e,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||hv,r[a])}function cw(s,t,e){let n=this.cache,i=t.length,r=of(e,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lf(cv):a=dv;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function uw(s,t,e){let n=this.cache,i=t.length,r=of(e,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||uv,r[a])}function hw(s){switch(s){case 5126:return qb;case 35664:return jb;case 35665:return Yb;case 35666:return Zb;case 35674:return Kb;case 35675:return $b;case 35676:return Jb;case 5124:case 35670:return Qb;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return sw;case 36295:return rw;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return uw}}var Rm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xb(e.type)}},Cm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hw(e.type)}},Pm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Tm=/(\w+)(\])?(\[|\.)?/g;function Xx(s,t){s.seq.push(t),s.map[t.id]=t}function dw(s,t,e){let n=s.name,i=n.length;for(Tm.lastIndex=0;;){let r=Tm.exec(n),a=Tm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Xx(e,c===void 0?new Rm(o,s,t):new Cm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Pm(o),Xx(e,d)),e=d}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);dw(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function qx(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var fw=37297,pw=0;function mw(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jx=new ye;function gw(s){ze._getMatrix(jx,ze.workingColorSpace,s);let t=`mat3( ${jx.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(s)){case Ca:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Yx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mw(s.getShaderSource(t),o)}else return r}function xw(s,t){let e=gw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vw={[Nd]:"Linear",[Ud]:"Reinhard",[kd]:"Cineon",[Fd]:"ACESFilmic",[Bd]:"AgX",[Gd]:"Neutral",[Od]:"Custom"};function _w(s,t){let e=vw[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sf=new z;function yw(){ze.getLuminanceCoefficients(sf);let s=sf.x.toFixed(4),t=sf.y.toFixed(4),e=sf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(iu).join(`
`)}function Sw(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bw(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function iu(s){return s!==""}function Zx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ww=/^[ \t]*#include +<([\w\d./]+)>/gm;function zm(s){return s.replace(ww,Tw)}function Tw(s,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zm(e)}var Aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $x(s){return s.replace(Aw,Ew)}function Ew(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jx(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Rw={[oo]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function Cw(s){return Rw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pw={[as]:"ENVMAP_MODE_REFRACTION"};function zw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Pw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iw={[lo]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[nm]:"ENVMAP_BLENDING_ADD"};function Lw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Iw[s.combine]||"ENVMAP_BLENDING_NONE"}function Dw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zw(e),d=Lw(e),h=Mw(e),f=Sw(r),p=i.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(iu).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(iu).join(`
`),g.length>0&&(g+=`
`)):(v=[Jx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(iu).join(`
`),g=[Jx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Vi?_w("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,xw("linearToOutputTexel",e.outputColorSpace),yw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(iu).join(`
`)),a=zm(a),a=Zx(a,e),a=Kx(a,e),o=zm(o),o=Zx(o,e),o=Kx(o,e),a=$x(a),o=$x(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,M=m+g+o,y=qx(i,i.VERTEX_SHADER,_),A=qx(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(y)||"",U=i.getShaderInfoLog(A)||"",V=L.trim(),G=O.trim(),et=U.trim(),X=!0,C=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,A);else{let N=Yx(i,y,"vertex"),B=Yx(i,A,"fragment");se("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+N+`
`+B)}else V!==""?Gt("WebGLProgram: Program Info Log:",V):(G===""||et==="")&&(C=!1);C&&(E.diagnostics={runnable:X,programLog:V,vertexShader:{log:G,prefix:v},fragmentShader:{log:et,prefix:g}})}i.deleteShader(y),i.deleteShader(A),x=new vo(i,p),S=bw(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,fw)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var Nw=0,Im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lm(t),e.set(t,n)),n}},Lm=class{constructor(t){this.id=Nw++,this.code=t,this.usedTimes=0}};function Uw(s){return s===Is||s===go||s===xo}function kw(s,t,e,n,i,r){let a=new zr,o=new Im,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,E,L,O){let U=E.fog,V=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,et=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||G,et),C=h[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let B=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=B!==void 0?B.length:0,lt=0;V.morphAttributes.position!==void 0&&(lt=1),V.morphAttributes.normal!==void 0&&(lt=2),V.morphAttributes.color!==void 0&&(lt=3);let Lt,H,ht,_t;if(C){let Ft=Wi[C];Lt=Ft.vertexShader,H=Ft.fragmentShader}else{Lt=x.vertexShader,H=x.fragmentShader;let Ft=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,Ft,be),ht=Ft.id,_t=be.id}let Mt=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),St=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Rt=!!x.map,Pt=!!x.matcap,ee=!!X,$=ee&&X.isPMREMTexture===!0,ot=!!x.aoMap,xt=!!x.lightMap,yt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Zt=!!x.displacementMap,kt=!!x.emissiveMap,ae=!!x.metalnessMap,ue=!!x.roughnessMap,Me=x.anisotropy>0,k=x.clearcoat>0,De=x.diffuseRoughness>0,ge=x.dispersion>0,Ie=x.retroreflectivity>0,At=x.iridescence>0,Ne=x.sheen>0,Vt=x.transmission>0,ne=Me&&!!x.anisotropyMap,P=k&&!!x.clearcoatMap,w=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,dt=De&&!!x.diffuseRoughnessMap,at=At&&!!x.iridescenceMap,Tt=At&&!!x.iridescenceThicknessMap,Ct=Ne&&!!x.sheenColorMap,nt=Ne&&!!x.sheenRoughnessMap,st=!!x.specularMap,Y=!!x.specularColorMap,Xt=!!x.specularIntensityMap,D=Vt&&!!x.transmissionMap,Q=Vt&&!!x.thicknessMap,vt=!!x.gradientMap,bt=!!x.alphaMap,wt=x.alphaTest>0,Dt=!!x.alphaHash,le=!!x.extensions,gt=Vi;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(gt=s.toneMapping);let xe=$?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,te={shaderID:C,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:H,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Pt,envMap:ee,envMapMode:ee&&X.mapping,envMapPMREM:$,envMapMaxLod:$?xe.length-1:null,envMapSize:$?xe[0].width:null,aoMap:ot,lightMap:xt,bumpMap:yt,normalMap:mt,displacementMap:Zt,emissiveMap:kt,normalMapObjectSpace:mt&&x.normalMapType===lm,normalMapTangentSpace:mt&&x.normalMapType===os,packedNormalMap:mt&&x.normalMapType===os&&Uw(x.normalMap.format),metalnessMap:ae,roughnessMap:ue,anisotropy:Me,anisotropyMap:ne,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:De,diffuseRoughnessMap:dt,dispersion:ge,retroreflection:Ie,iridescence:At,iridescenceMap:at,iridescenceThicknessMap:Tt,sheen:Ne,sheenColorMap:Ct,sheenRoughnessMap:nt,specularMap:st,specularColorMap:Y,specularIntensityMap:Xt,transmission:Vt,transmissionMap:D,thicknessMap:Q,gradientMap:vt,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:wt,alphaHash:Dt,combine:x.combine,mapUv:Rt&&f(x.map.channel),aoMapUv:ot&&f(x.aoMap.channel),lightMapUv:xt&&f(x.lightMap.channel),bumpMapUv:yt&&f(x.bumpMap.channel),normalMapUv:mt&&f(x.normalMap.channel),displacementMapUv:Zt&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:ae&&f(x.metalnessMap.channel),roughnessMapUv:ue&&f(x.roughnessMap.channel),anisotropyMapUv:ne&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:st&&f(x.specularMap.channel),specularColorMapUv:Y&&f(x.specularColorMap.channel),specularIntensityMapUv:Xt&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:bt&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(mt||Me),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Rt||bt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&ze.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=h[x.type],R;if(S){let E=Wi[S];R=Mm.clone(E.uniforms)}else R=x.uniforms;return R}function M(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new Dw(s,S,x,i),c.push(R),u.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function Fw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ow(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Qx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tv(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,g,m){let _=s[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},s[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=g,_.group=m),t++,_}function l(h,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(h,f,p,v,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(h,f,p,v,g,m){let _=o(h,f,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||Ow),n.length>1&&n.sort(f||Qx),i.length>1&&i.sort(f||Qx)}function d(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function Bw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new tv,s.set(n,[a])):i>=r.length?(a=new tv,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Gw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new jt};break;case"SpotLight":e={position:new z,direction:new z,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function Vw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Hw=0;function Ww(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xw(s){let t=new Gw,e=Vw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new he,a=new he;function o(c){let u=0,d=0,h=0,f=0,p=0,v=0,g=0,m=0,_=0,M=0,y=0,A=0,b=0,x=0,S=0,R=0;c.sort(Ww);for(let L=0,O=c.length;L<O;L++){let U=c[L],V=U.color,G=U.intensity,et=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Is?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=V.r*G,d+=V.g*G,h+=V.b*G;else if(U.isSunLight){let C=t.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let N=U.shadow,B=e.get(U);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=B,n.sunShadowMap[p]=X;let it=N.getViewportCount();for(let lt=0;lt<it;lt++)n.sunShadowMatrix[v+lt]=N.getMatrix(lt),n.sunShadowCascade[v+lt]=N._cascadeData[lt];v+=it,p++}n.sun[f]=C,f++}else if(U.isDirectionalLight){let C=t.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let N=U.shadow,B=e.get(U);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=U.shadow.matrix,A++}n.directional[g]=C,g++}else if(U.isSpotLight){let C=t.get(U);C.position.setFromMatrixPosition(U.matrixWorld),C.color.copy(V).multiplyScalar(G),C.distance=et,C.coneCos=Math.cos(U.angle),C.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),C.decay=U.decay,n.spot[_]=C;let N=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,N.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[_]=N.matrix,U.castShadow){let B=e.get(U);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=X,x++}_++}else if(U.isRectAreaLight){let C=t.get(U);C.color.copy(V).multiplyScalar(G),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=C,M++}else if(U.isPointLight){let C=t.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),C.distance=U.distance,C.decay=U.decay,U.castShadow){let N=U.shadow,B=e.get(U);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=U.shadow.matrix,b++}n.point[m]=C,m++}else if(U.isHemisphereLight){let C=t.get(U);C.skyColor.copy(U.color).multiplyScalar(G),C.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[y]=C,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=S,n.version=Hw++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),h++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ev(s){let t=new Xw(s),e=[],n=[],i=[];function r(d){u.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new ev(s),t.set(i,[o])):r>=a.length?(o=new ev(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yw=`uniform sampler2D shadow_pass;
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
}`,Zw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Kw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],nv=new he,nu=new z,Am=new z;function $w(s,t,e){let n=new es,i=new ct,r=new ct,a=new Re,o=new Ja,l=new Qa,c={},u=e.maxTextureSize,d={[Gi]:fn,[fn]:Gi,[pn]:pn},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:jw,fragmentShader:Yw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Fp&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(G=>G.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,G=b.length;V<G;V++){let et=b[V],X=et.shadow;if(X===void 0){Gt("WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let C=X.getFrameExtents();i.multiply(C),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/C.x),i.x=r.x*C.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/C.y),i.y=r.y*C.y,X.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=N,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wr){if(et.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new $e(i.x,i.y,{format:Is,type:Rn,minFilter:He,magFilter:He,generateMipmaps:!1}),X.map.texture.name=et.name+".shadowMap",X.map.depthTexture=new yi(i.x,i.y,on),X.map.depthTexture.name=et.name+".shadowMapDepth",X.map.depthTexture.format=Fi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=We,X.map.depthTexture.magFilter=We}else et.isPointLight?(X.map=new rr(i.x),X.map.depthTexture=new Oa(i.x,Zn)):(X.map=new $e(i.x,i.y),X.map.depthTexture=new yi(i.x,i.y,Zn)),X.map.depthTexture.name=et.name+".shadowMap",X.map.depthTexture.format=Fi,this.type===oo?(X.map.depthTexture.compareFunction=N?$d:Kd,X.map.depthTexture.minFilter=He,X.map.depthTexture.magFilter=He):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=We,X.map.depthTexture.magFilter=We);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let B=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();et.isPointLight!==!0&&X.updateMatrices(et,S);let it=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let lt=0;lt<B;lt++){let Lt=X.getCamera(lt);if(et.isPointLight){let H=X.camera,ht=X.matrix,_t=et.distance||H.far;_t!==H.far&&(H.far=_t,H.updateProjectionMatrix()),nu.setFromMatrixPosition(et.matrixWorld),H.position.copy(nu),Am.copy(H.position),Am.add(Zw[lt]),H.up.copy(Kw[lt]),H.lookAt(Am),H.updateMatrixWorld(),ht.makeTranslation(-nu.x,-nu.y,-nu.z),nv.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X._frustum.setFromProjectionMatrix(nv,H.coordinateSystem,H.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(X.map),s.clear());let H=X.getViewport(lt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),O.viewport(a)}n=X.getFrustum(lt),y(x,S,Lt,et,it,this.type)}X.isPointLightShadow!==!0&&this.type===Wr&&_(X,S),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,E,L)};function _(b,x){let S=t.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new $e(i.x,i.y,{format:Is,type:Rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,h,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,v,null)}function M(b,x,S,R){let E=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=E.uuid,U=x.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let G=V[U];G===void 0&&(G=E.clone(),V[U]=G,x.addEventListener("dispose",A)),E=G}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Wr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=s.properties.get(E);O.light=S}return E}function y(b,x,S,R,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Wr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let V=t.update(b),G=b.material;if(Array.isArray(G)){let et=V.groups;for(let X=0,C=et.length;X<C;X++){let N=et[X],B=G[N.materialIndex];if(B&&B.visible){let it=M(b,B,R,L);b.onBeforeShadow(s,b,x,S,V,it,N),s.renderBufferDirect(S,null,V,it,b,N),b.onAfterShadow(s,b,x,S,V,it,N)}}}else if(G.visible){let et=M(b,G,R,L);b.onBeforeShadow(s,b,x,S,V,et,null),s.renderBufferDirect(S,null,V,et,b,null),b.onAfterShadow(s,b,x,S,V,et,null)}}let U=b.children;for(let V=0,G=U.length;V<G;V++)y(U[V],x,S,R,E,L)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let R=c[S],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Jw(s,t){function e(){let D=!1,Q=new Re,vt=null,bt=new Re(0,0,0,0);return{setMask:function(wt){vt!==wt&&!D&&(s.colorMask(wt,wt,wt,wt),vt=wt)},setLocked:function(wt){D=wt},setClear:function(wt,Dt,le,gt,xe){xe===!0&&(wt*=gt,Dt*=gt,le*=gt),Q.set(wt,Dt,le,gt),bt.equals(Q)===!1&&(s.clearColor(wt,Dt,le,gt),bt.copy(Q))},reset:function(){D=!1,vt=null,bt.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,vt=null,bt=null,wt=null;return{setReversed:function(Dt){if(Q!==Dt){let le=t.get("EXT_clip_control");Dt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),Q=Dt;let gt=wt;wt=null,this.setClear(gt)}},getReversed:function(){return Q},setTest:function(Dt){Dt?rt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Dt){vt!==Dt&&!D&&(s.depthMask(Dt),vt=Dt)},setFunc:function(Dt){if(Q&&(Dt=wx[Dt]),bt!==Dt){switch(Dt){case sl:s.depthFunc(s.NEVER);break;case rl:s.depthFunc(s.ALWAYS);break;case al:s.depthFunc(s.LESS);break;case Rr:s.depthFunc(s.LEQUAL);break;case ol:s.depthFunc(s.EQUAL);break;case ll:s.depthFunc(s.GEQUAL);break;case cl:s.depthFunc(s.GREATER);break;case ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=Dt}},setLocked:function(Dt){D=Dt},setClear:function(Dt){wt!==Dt&&(wt=Dt,Q&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){D=!1,vt=null,bt=null,wt=null,Q=!1}}}function i(){let D=!1,Q=null,vt=null,bt=null,wt=null,Dt=null,le=null,gt=null,xe=null;return{setTest:function(te){D||(te?rt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(te){Q!==te&&!D&&(s.stencilMask(te),Q=te)},setFunc:function(te,Ft,be){(vt!==te||bt!==Ft||wt!==be)&&(s.stencilFunc(te,Ft,be),vt=te,bt=Ft,wt=be)},setOp:function(te,Ft,be){(Dt!==te||le!==Ft||gt!==be)&&(s.stencilOp(te,Ft,be),Dt=te,le=Ft,gt=be)},setLocked:function(te){D=te},setClear:function(te){xe!==te&&(s.clearStencil(te),xe=te)},reset:function(){D=!1,Q=null,vt=null,bt=null,wt=null,Dt=null,le=null,gt=null,xe=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,M=null,y=null,A=null,b=null,x=null,S=new jt(0,0,0),R=0,E=!1,L=null,O=null,U=null,V=null,G=null,et=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,C=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=C>=1):N.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=C>=2);let B=null,it={},lt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),H=new Re().fromArray(lt),ht=new Re().fromArray(Lt);function _t(D,Q,vt,bt){let wt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(D,Dt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let le=0;le<vt;le++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Q+le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return Dt}let Mt={};Mt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Rr),mt(!1),Zt(zd),rt(s.CULL_FACE),xt(ei);function rt(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function St(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function re(D,Q){return D===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===Q&&h[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),h[s.DRAW_FRAMEBUFFER]=Q,h[s.READ_FRAMEBUFFER]=Q,!0):h[D]===Q?!1:(s.bindFramebuffer(D,Q),h[D]=Q,!0)}function Rt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),h[D]||null}function Pt(D,Q){let vt=p,bt=!1;if(D){vt=f.get(Q),vt===void 0&&(vt=[],f.set(Q,vt));let wt=D.textures;if(vt.length!==wt.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,le=wt.length;Dt<le;Dt++)vt[Dt]=s.COLOR_ATTACHMENT0+Dt;vt.length=wt.length,bt=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,bt=!0);bt&&s.drawBuffers(vt)}function ee(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let $={[er]:s.FUNC_ADD,[Op]:s.FUNC_SUBTRACT,[Bp]:s.FUNC_REVERSE_SUBTRACT};$[Gp]=s.MIN,$[Vp]=s.MAX;let ot={[Hp]:s.ZERO,[Xr]:s.ONE,[Wp]:s.SRC_COLOR,[Dd]:s.SRC_ALPHA,[Kp]:s.SRC_ALPHA_SATURATE,[Yp]:s.DST_COLOR,[qp]:s.DST_ALPHA,[Xp]:s.ONE_MINUS_SRC_COLOR,[nr]:s.ONE_MINUS_SRC_ALPHA,[Zp]:s.ONE_MINUS_DST_COLOR,[jp]:s.ONE_MINUS_DST_ALPHA,[$p]:s.CONSTANT_COLOR,[Jp]:s.ONE_MINUS_CONSTANT_COLOR,[Qp]:s.CONSTANT_ALPHA,[tm]:s.ONE_MINUS_CONSTANT_ALPHA};function xt(D,Q,vt,bt,wt,Dt,le,gt,xe,te){if(D===ei){g===!0&&(St(s.BLEND),g=!1);return}if(g===!1&&(rt(s.BLEND),g=!0),D!==tr){if(D!==m||te!==E){if((_!==er||A!==er)&&(s.blendEquation(s.FUNC_ADD),_=er,A=er),te)switch(D){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rs:s.blendFunc(s.ONE,s.ONE);break;case Id:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ld:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",D);break}else switch(D){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Id:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ld:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",D);break}M=null,y=null,b=null,x=null,S.set(0,0,0),R=0,m=D,E=te}return}wt=wt||Q,Dt=Dt||vt,le=le||bt,(Q!==_||wt!==A)&&(s.blendEquationSeparate($[Q],$[wt]),_=Q,A=wt),(vt!==M||bt!==y||Dt!==b||le!==x)&&(s.blendFuncSeparate(ot[vt],ot[bt],ot[Dt],ot[le]),M=vt,y=bt,b=Dt,x=le),(gt.equals(S)===!1||xe!==R)&&(s.blendColor(gt.r,gt.g,gt.b,xe),S.copy(gt),R=xe),m=D,E=!1}function yt(D,Q){D.side===pn?St(s.CULL_FACE):rt(s.CULL_FACE);let vt=D.side===fn;Q&&(vt=!vt),mt(vt),D.blending===zs&&D.transparent===!1?xt(ei):xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let bt=D.stencilWrite;o.setTest(bt),bt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function Zt(D){D!==Up?(rt(s.CULL_FACE),D!==O&&(D===zd?s.cullFace(s.BACK):D===kp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),O=D}function kt(D){D!==U&&(X&&s.lineWidth(D),U=D)}function ae(D,Q,vt){D?(rt(s.POLYGON_OFFSET_FILL),(V!==Q||G!==vt)&&(V=Q,G=vt,a.getReversed()&&(Q=-Q,vt=-vt),s.polygonOffset(Q,vt))):St(s.POLYGON_OFFSET_FILL)}function ue(D){D?rt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function Me(D){D===void 0&&(D=s.TEXTURE0+et-1),B!==D&&(s.activeTexture(D),B=D)}function k(D,Q,vt){vt===void 0&&(B===null?vt=s.TEXTURE0+et-1:vt=B);let bt=it[vt];bt===void 0&&(bt={type:void 0,texture:void 0},it[vt]=bt),(bt.type!==D||bt.texture!==Q)&&(B!==vt&&(s.activeTexture(vt),B=vt),s.bindTexture(D,Q||Mt[D]),bt.type=D,bt.texture=Q)}function De(){let D=it[B];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ge(){try{s.compressedTexImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Ie(){try{s.compressedTexImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function At(){try{s.texSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function ne(){try{s.compressedTexSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){se("WebGLState:",D)}}function w(){try{s.texStorage3D(...arguments)}catch(D){se("WebGLState:",D)}}function W(){try{s.texImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function dt(){try{s.texImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function at(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function Tt(D,Q){d[D]!==Q&&(s.pixelStorei(D,Q),d[D]=Q)}function Ct(D){H.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function nt(D){ht.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ht.copy(D))}function st(D,Q){let vt=c.get(Q);vt===void 0&&(vt=new WeakMap,c.set(Q,vt));let bt=vt.get(D);bt===void 0&&(bt=s.getUniformBlockIndex(Q,D.name),s.uniformBlockBinding(Q,bt,bt),vt.set(D,bt))}function Y(D,Q,vt){let wt=c.get(Q).get(D);l[wt]!==vt&&(s.bindBufferBase(s.UNIFORM_BUFFER,wt,vt),l[wt]=vt)}function Xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},B=null,it={},h={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,M=null,y=null,A=null,b=null,x=null,S=new jt(0,0,0),R=0,E=!1,L=null,O=null,U=null,V=null,G=null,H.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:St,bindFramebuffer:re,getBoundFramebuffer:Rt,drawBuffers:Pt,useProgram:ee,setBlending:xt,setMaterial:yt,setFlipSided:mt,setCullFace:Zt,setLineWidth:kt,setPolygonOffset:ae,setScissorTest:ue,activeTexture:Me,bindTexture:k,unbindTexture:De,compressedTexImage2D:ge,compressedTexImage3D:Ie,texImage2D:W,texImage3D:dt,pixelStorei:Tt,getParameter:at,updateUBOMapping:st,uniformBlockBinding:Y,texStorage2D:P,texStorage3D:w,texSubImage2D:At,texSubImage3D:Ne,compressedTexSubImage2D:Vt,compressedTexSubImage3D:ne,scissor:Ct,viewport:nt,reset:Xt}}function Qw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return g?new OffscreenCanvas(P,w):Pa("canvas")}function _(P,w,W){let dt=1,at=ne(P);if((at.width>W||at.height>W)&&(dt=W/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Tt=Math.floor(dt*at.width),Ct=Math.floor(dt*at.height);h===void 0&&(h=m(Tt,Ct));let nt=w?m(Tt,Ct):h;return nt.width=Tt,nt.height=Ct,nt.getContext("2d").drawImage(P,0,0,Tt,Ct),Gt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Tt+"x"+Ct+")."),nt}else return"data"in P&&Gt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function M(P){return P.type===on&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){s.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,w,W,dt,at,Tt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ct;dt&&(Ct=t.get("EXT_texture_norm16"),Ct||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=w;if(w===s.RED&&(W===s.FLOAT&&(nt=s.R32F),W===s.HALF_FLOAT&&(nt=s.R16F),W===s.UNSIGNED_BYTE&&(nt=s.R8),W===s.UNSIGNED_SHORT&&Ct&&(nt=Ct.R16_EXT),W===s.SHORT&&Ct&&(nt=Ct.R16_SNORM_EXT)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.R8UI),W===s.UNSIGNED_SHORT&&(nt=s.R16UI),W===s.UNSIGNED_INT&&(nt=s.R32UI),W===s.BYTE&&(nt=s.R8I),W===s.SHORT&&(nt=s.R16I),W===s.INT&&(nt=s.R32I)),w===s.RG&&(W===s.FLOAT&&(nt=s.RG32F),W===s.HALF_FLOAT&&(nt=s.RG16F),W===s.UNSIGNED_BYTE&&(nt=s.RG8),W===s.UNSIGNED_SHORT&&Ct&&(nt=Ct.RG16_EXT),W===s.SHORT&&Ct&&(nt=Ct.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RG8UI),W===s.UNSIGNED_SHORT&&(nt=s.RG16UI),W===s.UNSIGNED_INT&&(nt=s.RG32UI),W===s.BYTE&&(nt=s.RG8I),W===s.SHORT&&(nt=s.RG16I),W===s.INT&&(nt=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),W===s.UNSIGNED_INT&&(nt=s.RGB32UI),W===s.BYTE&&(nt=s.RGB8I),W===s.SHORT&&(nt=s.RGB16I),W===s.INT&&(nt=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),W===s.UNSIGNED_INT&&(nt=s.RGBA32UI),W===s.BYTE&&(nt=s.RGBA8I),W===s.SHORT&&(nt=s.RGBA16I),W===s.INT&&(nt=s.RGBA32I)),w===s.RGB&&(W===s.UNSIGNED_SHORT&&Ct&&(nt=Ct.RGB16_EXT),W===s.SHORT&&Ct&&(nt=Ct.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),w===s.RGBA){let st=Tt?Ca:ze.getTransfer(at);W===s.FLOAT&&(nt=s.RGBA32F),W===s.HALF_FLOAT&&(nt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(nt=st===Be?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&Ct&&(nt=Ct.RGBA16_EXT),W===s.SHORT&&Ct&&(nt=Ct.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(P,w){let W;return P?w===null||w===Zn||w===ir?W=s.DEPTH24_STENCIL8:w===on?W=s.DEPTH32F_STENCIL8:w===Yr&&(W=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zn||w===ir?W=s.DEPTH_COMPONENT24:w===on?W=s.DEPTH_COMPONENT32F:w===Yr&&(W=s.DEPTH_COMPONENT16),W}function S(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==He?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);n.get(P).__ref=w,p.add(w),v.register(P,w,w)}function E(P){let w=n.get(P).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function L(P){U(P.target)}function O(P){V(P.target)}function U(P){P.removeEventListener("dispose",L),E(P),et(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function V(P){P.removeEventListener("dispose",O),E(P),C(P)}function G(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):U(w))}p.clear(),d.clear()}function et(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,dt=f.get(W);if(dt){let at=dt[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&X(P),Object.keys(dt).length===0&&f.delete(W)}n.remove(P)}function X(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let W=P.source,dt=f.get(W);delete dt[w.__cacheKey],a.memory.textures--}function C(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&U(W),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let Tt=0;Tt<w.__webglFramebuffer[at].length;Tt++)s.deleteFramebuffer(w.__webglFramebuffer[at][Tt]);else s.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)s.deleteFramebuffer(w.__webglFramebuffer[at]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let dt=P.textures;for(let at=0,Tt=dt.length;at<Tt;at++){let Ct=n.get(dt[at]);Ct.__webglTexture&&(s.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(dt[at])}n.remove(P)}let N=0;function B(){N=0}function it(){return N}function lt(P){N=P}function Lt(){let P=N;return P>=i.maxTextures&&Gt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,P}function H(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ht(P,w){let W=n.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let dt=P.image;if(dt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function _t(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){xt(W,P,w);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function Mt(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){xt(W,P,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function rt(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){yt(W,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let St={[Qi]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[Ta]:s.MIRRORED_REPEAT},re={[We]:s.NEAREST,[co]:s.NEAREST_MIPMAP_NEAREST,[xc]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[Vd]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},Rt={[um]:s.NEVER,[Jd]:s.ALWAYS,[hm]:s.LESS,[Kd]:s.LEQUAL,[dm]:s.EQUAL,[$d]:s.GEQUAL,[fm]:s.GREATER,[pm]:s.NOTEQUAL};function Pt(P,w){let W=w.magFilter,dt=w.minFilter;if(w.type===on&&w.format!==Fi&&w.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((W!==We||dt!==We&&dt!==co)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=We,dt=dt!==We&&dt!==He&&w.mipmaps.length>0?co:We),s.texParameteri(P,s.TEXTURE_WRAP_S,St[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,St[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,St[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,re[W]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,re[dt]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===We||w.minFilter!==xc&&w.minFilter!==jn||w.type===on&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ee(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),R(w));let dt=w.source,at=f.get(dt);at===void 0&&(at={},f.set(dt,at));let Tt=H(w);if(Tt!==P.__cacheKey){at[Tt]===void 0&&(at[Tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[Tt].usedTimes++;let Ct=at[P.__cacheKey];Ct!==void 0&&(at[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&X(w)),P.__cacheKey=Tt,P.__webglTexture=at[Tt].texture}return W}function $(P,w,W){return Math.floor(Math.floor(P/W)/w)}function ot(P,w,W,dt){let Tt=P.updateRanges;if(Tt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,W,dt,w.data);else{Tt.sort((Xt,D)=>Xt.start-D.start);let Ct=0;for(let Xt=1;Xt<Tt.length;Xt++){let D=Tt[Ct],Q=Tt[Xt],vt=D.start+D.count,bt=$(Q.start,w.width,4),wt=$(D.start,w.width,4);Q.start<=vt+1&&bt===wt&&$(Q.start+Q.count-1,w.width,4)===bt?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++Ct,Tt[Ct]=Q)}Tt.length=Ct+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),Y=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Xt=0,D=Tt.length;Xt<D;Xt++){let Q=Tt[Xt],vt=Math.floor(Q.start/4),bt=Math.ceil(Q.count/4),wt=vt%w.width,Dt=Math.floor(vt/w.width),le=bt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,wt,Dt,le,gt,W,dt,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,Y)}}function xt(P,w,W){let dt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(dt=s.TEXTURE_3D);let at=ee(P,w),Tt=w.source;e.bindTexture(dt,P.__webglTexture,s.TEXTURE0+W);let Ct=n.get(Tt);if(Tt.version!==Ct.__version||at===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let gt=ze.getPrimaries(ze.workingColorSpace),xe=w.colorSpace===wi?null:ze.getPrimaries(w.colorSpace),te=w.colorSpace===wi||gt===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let st=_(w.image,!1,i.maxTextureSize);st=Vt(w,st);let Y=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type),D=b(w.internalFormat,Y,Xt,w.normalized,w.colorSpace,w.isVideoTexture);Pt(dt,w);let Q,vt=w.mipmaps,bt=w.isVideoTexture!==!0,wt=Ct.__version===void 0||at===!0,Dt=Tt.dataReady,le=S(w,st);if(w.isDepthTexture)D=x(w.format===Hi,w.type),wt&&(bt?e.texStorage2D(s.TEXTURE_2D,1,D,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,D,st.width,st.height,0,Y,Xt,null));else if(w.isDataTexture)if(vt.length>0){bt&&wt&&e.texStorage2D(s.TEXTURE_2D,le,D,vt[0].width,vt[0].height);for(let gt=0,xe=vt.length;gt<xe;gt++)Q=vt[gt],bt?Dt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Q.width,Q.height,Y,Xt,Q.data):e.texImage2D(s.TEXTURE_2D,gt,D,Q.width,Q.height,0,Y,Xt,Q.data);w.generateMipmaps=!1}else bt?(wt&&e.texStorage2D(s.TEXTURE_2D,le,D,st.width,st.height),Dt&&ot(w,st,Y,Xt)):e.texImage2D(s.TEXTURE_2D,0,D,st.width,st.height,0,Y,Xt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){bt&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,D,vt[0].width,vt[0].height,st.depth);for(let gt=0,xe=vt.length;gt<xe;gt++)if(Q=vt[gt],w.format!==hn)if(Y!==null)if(bt){if(Dt)if(w.layerUpdates.size>0){let te=ef(Q.width,Q.height,w.format,w.type);for(let Ft of w.layerUpdates){let be=Q.data.subarray(Ft*te/Q.data.BYTES_PER_ELEMENT,(Ft+1)*te/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Ft,Q.width,Q.height,1,Y,be)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,Q.width,Q.height,st.depth,Y,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,D,Q.width,Q.height,st.depth,0,Q.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,Q.width,Q.height,st.depth,Y,Xt,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,D,Q.width,Q.height,st.depth,0,Y,Xt,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{bt&&wt&&e.texStorage2D(s.TEXTURE_2D,le,D,vt[0].width,vt[0].height);for(let gt=0,xe=vt.length;gt<xe;gt++)Q=vt[gt],w.format!==hn?Y!==null?bt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,Q.width,Q.height,Y,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,D,Q.width,Q.height,0,Q.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Dt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Q.width,Q.height,Y,Xt,Q.data):e.texImage2D(s.TEXTURE_2D,gt,D,Q.width,Q.height,0,Y,Xt,Q.data)}else if(w.isDataArrayTexture)if(bt){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,D,st.width,st.height,st.depth),Dt)if(w.layerUpdates.size>0){let gt=ef(st.width,st.height,w.format,w.type);for(let xe of w.layerUpdates){let te=st.data.subarray(xe*gt/st.data.BYTES_PER_ELEMENT,(xe+1)*gt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,st.width,st.height,1,Y,Xt,te)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Y,Xt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,st.width,st.height,st.depth,0,Y,Xt,st.data);else if(w.isData3DTexture)bt?(wt&&e.texStorage3D(s.TEXTURE_3D,le,D,st.width,st.height,st.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Y,Xt,st.data)):e.texImage3D(s.TEXTURE_3D,0,D,st.width,st.height,st.depth,0,Y,Xt,st.data);else if(w.isFramebufferTexture){if(wt)if(bt)e.texStorage2D(s.TEXTURE_2D,le,D,st.width,st.height);else{let gt=st.width,xe=st.height;for(let te=0;te<le;te++)e.texImage2D(s.TEXTURE_2D,te,D,gt,xe,0,Y,Xt,null),gt>>=1,xe>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let gt=s.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==gt){gt.appendChild(st),d.add(w),gt.onpaint=be=>{let je=be.changedElements;for(let zn of d)je.includes(zn.image)&&(zn.needsUpdate=!0)},gt.requestPaint();return}let xe;try{xe=gt.getElementImageDefaultSize(st)}catch(be){if(be.name!=="InvalidStateError")throw be;gt.requestPaint();return}let te=Math.ceil(xe.width),Ft=Math.ceil(xe.height);if(te===0||Ft===0)return;(wt||P.__width!==te||P.__height!==Ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,te,Ft,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=te,P.__height=Ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:te,height:Ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(bt&&wt){let gt=ne(vt[0]);e.texStorage2D(s.TEXTURE_2D,le,D,gt.width,gt.height)}for(let gt=0,xe=vt.length;gt<xe;gt++)Q=vt[gt],bt?Dt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Y,Xt,Q):e.texImage2D(s.TEXTURE_2D,gt,D,Y,Xt,Q);w.generateMipmaps=!1}else if(bt){if(wt){let gt=ne(st);e.texStorage2D(s.TEXTURE_2D,le,D,gt.width,gt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,Xt,st)}else e.texImage2D(s.TEXTURE_2D,0,D,Y,Xt,st);M(w)&&w.mipmapsAutoUpdate===!0&&y(dt),Ct.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function yt(P,w,W){if(w.image.length!==6)return;let dt=ee(P,w),at=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let Tt=n.get(at);if(at.version!==Tt.__version||dt===!0){e.activeTexture(s.TEXTURE0+W);let Ct=ze.getPrimaries(ze.workingColorSpace),nt=w.colorSpace===wi?null:ze.getPrimaries(w.colorSpace),st=w.colorSpace===wi||Ct===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Y=w.isCompressedTexture||w.image[0].isCompressedTexture,Xt=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Ft=0;Ft<6;Ft++)!Y&&!Xt?D[Ft]=_(w.image[Ft],!0,i.maxCubemapSize):D[Ft]=Xt?w.image[Ft].image:w.image[Ft],D[Ft]=Vt(w,D[Ft]);let Q=D[0],vt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),wt=b(w.internalFormat,vt,bt,w.normalized,w.colorSpace),Dt=w.isVideoTexture!==!0,le=Tt.__version===void 0||dt===!0,gt=at.dataReady,xe=S(w,Q);Pt(s.TEXTURE_CUBE_MAP,w);let te;if(w.isDepthTexture){if(wt=x(w.format===Hi,w.type),le)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,wt,Q.width,Q.height,0,vt,bt,null)}else if(Y){Dt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xe,wt,Q.width,Q.height);for(let Ft=0;Ft<6;Ft++){te=D[Ft].mipmaps;for(let be=0;be<te.length;be++){let je=te[be];w.format!==hn?vt!==null?Dt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,je.width,je.height,vt,je.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,wt,je.width,je.height,0,je.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,je.width,je.height,vt,bt,je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,wt,je.width,je.height,0,vt,bt,je.data)}}}else{if(te=w.mipmaps,Dt&&le){te.length>0&&xe++;let Ft=ne(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xe,wt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Xt){Dt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,D[Ft].width,D[Ft].height,vt,bt,D[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,wt,D[Ft].width,D[Ft].height,0,vt,bt,D[Ft].data);for(let be=0;be<te.length;be++){let zn=te[be].image[Ft].image;Dt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,zn.width,zn.height,vt,bt,zn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,wt,zn.width,zn.height,0,vt,bt,zn.data)}}else{Dt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,vt,bt,D[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,wt,vt,bt,D[Ft]);for(let be=0;be<te.length;be++){let je=te[be];Dt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,vt,bt,je.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,wt,vt,bt,je.image[Ft])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Tt.__version=at.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function mt(P,w,W,dt,at,Tt){let Ct=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),st=b(W.internalFormat,Ct,nt,W.normalized,W.colorSpace),Y=n.get(w),Xt=n.get(W);if(Xt.__renderTarget=w,!Y.__hasExternalTextures){let D=Math.max(1,w.width>>Tt),Q=Math.max(1,w.height>>Tt);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,Tt,st,D,Q,w.depth,0,Ct,nt,null):e.texImage2D(at,Tt,st,D,Q,0,Ct,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),At(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,at,Xt.__webglTexture,0,Ie(w)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,at,Xt.__webglTexture,Tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(P,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let dt=w.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,Tt=x(w.stencilBuffer,at),Ct=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;At(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(w),Tt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(w),Tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,P)}else{let dt=w.textures;for(let at=0;at<dt.length;at++){let Tt=dt[at],Ct=r.convert(Tt.format,Tt.colorSpace),nt=r.convert(Tt.type),st=b(Tt.internalFormat,Ct,nt,Tt.normalized,Tt.colorSpace);At(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(w),st,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(w),st,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,st,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(P,w,W){let dt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(w.depthTexture);at.__renderTarget=w;let Tt=dt?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||Tt.width!==w.width||Tt.height!==w.height)&&(Tt.width=w.width,Tt.height=w.height,w.depthTexture.needsUpdate=!0),dt?rt(w.depthTexture,0):ht(w.depthTexture,0);let Ct=at.__webglTexture,nt=Ie(w),st=dt?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Y=w.depthTexture.format===Hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fi)At(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,st,Ct,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,Y,st,Ct,0);else if(w.depthTexture.format===Hi)At(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,st,Ct,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,Y,st,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),dt){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=dt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)kt(w.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?kt(w.__webglFramebuffer[0],P,0):kt(w.__webglFramebuffer,P,0);else if(W){w.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[dt]),w.__webglDepthbuffer[dt]===void 0)w.__webglDepthbuffer[dt]=s.createRenderbuffer(),Zt(w.__webglDepthbuffer[dt],P,!1);else{let at=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,Tt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Zt(w.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,Tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(P,w,W){let dt=n.get(P);w!==void 0&&mt(dt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ae(P)}function Me(P){let w=P.texture,W=n.get(P),dt=n.get(w);P.addEventListener("dispose",O),R(P);let at=P.textures,Tt=P.isWebGLCubeRenderTarget===!0,Ct=at.length>1;if(Ct||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=w.version,a.memory.textures++),Tt){W.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0){W.__webglFramebuffer[nt]=[];for(let st=0;st<w.mipmaps.length;st++)W.__webglFramebuffer[nt][st]=s.createFramebuffer()}else W.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)W.__webglFramebuffer[nt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let nt=0,st=at.length;nt<st;nt++){let Y=n.get(at[nt]);Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&At(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let st=at[nt];W.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[nt]);let Y=r.convert(st.format,st.colorSpace),Xt=r.convert(st.type),D=b(st.internalFormat,Y,Xt,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),Q=Ie(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,W.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)mt(W.__webglFramebuffer[nt][st],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else mt(W.__webglFramebuffer[nt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);M(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let nt=0,st=at.length;nt<st;nt++){let Y=at[nt],Xt=n.get(Y),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Xt.__webglTexture),Pt(D,Y),mt(W.__webglFramebuffer,P,Y,s.COLOR_ATTACHMENT0+nt,D,0),M(Y)&&y(D)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),Pt(nt,w),w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)mt(W.__webglFramebuffer[st],P,w,s.COLOR_ATTACHMENT0,nt,st);else mt(W.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,nt,0);M(w)?y(nt):w.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ae(P)}function k(P){let w=P.textures;for(let W=0,dt=w.length;W<dt;W++){let at=w[W];if(M(at)&&at.mipmapsAutoUpdate===!0){let Tt=A(P),Ct=n.get(at).__webglTexture;e.bindTexture(Tt,Ct),y(Tt),e.unbindTexture()}}}let De=[];function ge(P){if(P.samples>0){if(At(P)===!1){let w=P.textures,W=P.width,dt=P.height,at=s.COLOR_BUFFER_BIT,Tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(P),nt=w.length>1;if(nt)for(let Y=0;Y<w.length;Y++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Y=0;Y<w.length;Y++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Y]);let Xt=n.get(w[Y]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,W,dt,0,0,W,dt,at,s.NEAREST),l===!0&&(De.length=0,De.push(s.COLOR_ATTACHMENT0+Y),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&De.push(Tt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let Y=0;Y<w.length;Y++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Y]);let Xt=n.get(w[Y]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ie(P){return Math.min(i.maxSamples,P.samples)}function At(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Vt(P,w){let W=P.colorSpace,dt=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ra&&W!==wi&&(ze.getTransfer(W)===Be?(dt!==hn||at!==Yn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",W)),w}function ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=B,this.getTextureUnits=it,this.setTextureUnits=lt,this.setTexture2D=ht,this.setTexture2DArray=_t,this.setTexture3D=Mt,this.setTextureCube=rt,this.rebindTextures=ue,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=At,this.dispose=G}function fv(s,t){function e(n,i=wi){let r,a=ze.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===_c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return s.BYTE;if(n===Wd)return s.SHORT;if(n===Yr)return s.UNSIGNED_SHORT;if(n===vc)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===jd)return s.ALPHA;if(n===Yd)return s.RGB;if(n===hn)return s.RGBA;if(n===Fi)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===sr)return s.RED;if(n===uo)return s.RED_INTEGER;if(n===Is)return s.RG;if(n===Mc)return s.RG_INTEGER;if(n===Sc)return s.RGBA_INTEGER;if(n===ho||n===fo||n===po||n===mo)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===wc||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Rc||n===Cc||n===Pc||n===zc||n===go||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Rc)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===kc||n===Fc||n===Oc||n===Bc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===Yc||n===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jc)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===$c||n===xo||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var tT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eT=`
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

}`,Dm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:tT,fragmentShader:eT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nm=class extends Qn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Dm,m={},_=e.getContextAttributes(),M=null,y=null,A=[],b=[],x=new ct,S=null,R=null,E=new nn;E.viewport=new Re;let L=new nn;L.viewport=new Re;let O=[E,L],U=new uc,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ht=A[H];return ht===void 0&&(ht=new Ir,A[H]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(H){let ht=A[H];return ht===void 0&&(ht=new Ir,A[H]=ht),ht.getGripSpace()},this.getHand=function(H){let ht=A[H];return ht===void 0&&(ht=new Ir,A[H]=ht),ht.getHandSpace()};function et(H){let ht=b.indexOf(H.inputSource);if(ht===-1)return;let _t=A[ht];_t!==void 0&&(_t.update(H.inputSource,H.frame,c||a),_t.dispatchEvent({type:H.type,data:H.inputSource}))}function X(){i.removeEventListener("select",et),i.removeEventListener("selectstart",et),i.removeEventListener("selectend",et),i.removeEventListener("squeeze",et),i.removeEventListener("squeezestart",et),i.removeEventListener("squeezeend",et),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",C);for(let H=0;H<A.length;H++){let ht=b[H];ht!==null&&(b[H]=null,A[H].disconnect(ht))}V=null,G=null,g.reset();for(let H in m)delete m[H];if(t.setRenderTarget(M),f=null,h=null,d=null,i=null,y=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",et),i.addEventListener("selectstart",et),i.addEventListener("selectend",et),i.addEventListener("squeeze",et),i.addEventListener("squeezestart",et),i.addEventListener("squeezeend",et),i.addEventListener("end",X),i.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Mt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=_.stencil?Hi:Fi,Mt=_.stencil?ir:Zn);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(St),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new $e(h.textureWidth,h.textureHeight,{format:hn,type:Yn,depthTexture:new yi(h.textureWidth,h.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _t={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $e(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Lt.setContext(i),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(H){for(let ht=0;ht<H.removed.length;ht++){let _t=H.removed[ht],Mt=b.indexOf(_t);Mt>=0&&(b[Mt]=null,A[Mt].disconnect(_t))}for(let ht=0;ht<H.added.length;ht++){let _t=H.added[ht],Mt=b.indexOf(_t);if(Mt===-1){for(let St=0;St<A.length;St++)if(St>=b.length){b.push(_t),Mt=St;break}else if(b[St]===null){b[St]=_t,Mt=St;break}if(Mt===-1)break}let rt=A[Mt];rt&&rt.connect(_t)}}function N(H,ht){ht===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ht.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let ht=H.near,_t=H.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),U.near=L.near=E.near=ht,U.far=L.far=E.far=_t,(V!==U.near||G!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,G=U.far),U.layers.mask=H.layers.mask|6,E.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Mt=H.parent,rt=U.cameras;N(U,Mt);for(let St=0;St<rt.length;St++)N(rt[St],Mt);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),B(H,U,Mt)};function B(H,ht,_t){_t===null?H.matrix.copy(ht.matrixWorld):(H.matrix.copy(_t.matrixWorld),H.matrix.invert(),H.matrix.multiply(ht.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ht.projectionMatrix),H.projectionMatrixInverse.copy(ht.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Cr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(H){return m[H]};let it=null;function lt(H,ht){if(u=ht.getViewerPose(c||a),p=ht,u!==null){let _t=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Mt=!1;_t.length!==U.cameras.length&&(U.cameras.length=0,Mt=!0);for(let Rt=0;Rt<_t.length;Rt++){let Pt=_t[Rt],ee=null;if(f!==null)ee=f.getViewport(Pt);else{let ot=d.getViewSubImage(h,Pt);ee=ot.viewport,Rt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let $=O[Rt];$===void 0&&($=new nn,$.layers.enable(Rt),$.viewport=new Re,O[Rt]=$),$.matrix.fromArray(Pt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Pt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ee.x,ee.y,ee.width,ee.height),Rt===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Mt===!0&&U.cameras.push($)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Rt=d.getDepthInformation(_t[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,i.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<_t.length;Rt++){let Pt=_t[Rt].camera;if(Pt){let ee=m[Pt];ee||(ee=new Ba,m[Pt]=ee);let $=d.getCameraImage(Pt);ee.sourceTexture=$}}}}for(let _t=0;_t<A.length;_t++){let Mt=b[_t],rt=A[_t];Mt!==null&&rt!==void 0&&rt.update(Mt,ht,c||a)}it&&it(H,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Lt=new iv;Lt.setAnimationLoop(lt),this.setAnimationLoop=function(H){it=H},this.dispose=function(){}}},nT=new he,pv=new ye;pv.set(-1,0,0,0,1,0,0,0,1);function iT(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ym(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(nT.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pv),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sT(s,t,e,n){let i={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function o(_,M){let y=i[_.id];y===void 0&&(p(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",g));let A=M.program;n.updateUBOMapping(_,A);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=s.createBuffer(),y=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)u(S[R],b,R,A);else u(S,b,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,M,y,A){if(h(_,M,y,A)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let E=x[R],L=v(E,!0);d(E,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function d(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,A){let b=_.value,x=M+"_"+y;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let S=A[x],R=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(R=!0);return R}return f(b,A,x)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let A=M[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,A=16;for(let x=0,S=M.length;x<S;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,L=R.length;E<L;E++){let O=R[E],U=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(M[x])||Array.isArray(O.value),G=y;for(let X=0,C=U.length;X<C;X++){let N=U[X],B=v(N,V),it=y%A,lt=it%B.boundary,Lt=it+lt;y+=lt,Lt!==0&&A-Lt<B.storage&&(y+=A-Lt),X===0&&(G=y),y+=B.storage}let et=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new et((y-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let b=y%A;return b>0&&(y+=A-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var rT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function aT(){return ls===null&&(ls=new rn(rT,16,16,Is,Rn),ls.name="DFG_LUT",ls.minFilter=He,ls.magFilter=He,ls.wrapS=In,ls.wrapT=In,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var ru=class{constructor(t={}){let{canvas:e=mm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([Sc,Mc,uo]),m=new Set([Yn,Zn,Yr,ir,_c,yc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,O=null,U=null,V=null,G=null;this._outputColorSpace=vn;let et=0,X=0,C=null,N=-1,B=null,it=new Re,lt=new Re,Lt=null,H=new jt(0),ht=0,_t=e.width,Mt=e.height,rt=1,St=null,re=null,Rt=new Re(0,0,_t,Mt),Pt=new Re(0,0,_t,Mt),ee=!1,$=new es,ot=new ka,xt=!1,yt=!1,mt=new he,Zt=new z,kt=new Re,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function Me(){return C===null?rt:1}let k=n;function De(T,F){return e.getContext(T,F)}let ge,Ie,At,Ne,Vt,ne,P,w,W,dt,at,Tt,Ct,nt,st,Y,Xt,D,Q,vt,bt,wt,Dt;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),k===null){let F="webgl2";if(k=De(F,T),k===null)throw De(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(T){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),se("WebGLRenderer: "+T.message),T}function le(){ge=new vb(k),ge.init(),bt=new fv(k,ge),Ie=new ob(k,ge,t,bt),At=new Jw(k,ge),Ie.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),U=k.createFramebuffer(),V=k.createFramebuffer(),G=k.createFramebuffer(),Ne=new Mb(k),Vt=new Fw,ne=new Qw(k,ge,At,Vt,Ie,bt,Ne),P=new xb(E),w=new y1(k),wt=new rb(k,w),W=new _b(k,w,Ne,wt),dt=new bb(k,W,w,wt,Ne),D=new Sb(k,Ie,ne),st=new lb(Vt),at=new kw(E,P,ge,Ie,wt,st),Tt=new iT(E,Vt),Ct=new Bw,nt=new qw(ge),Xt=new sb(E,P,At,dt,p,l),Y=new $w(E,dt,Ie),Dt=new sT(k,Ne,Ie,At),Q=new ab(k,ge,Ne),vt=new yb(k,ge,Ne),Ne.programs=at.programs,E.capabilities=Ie,E.extensions=ge,E.properties=Vt,E.renderLists=Ct,E.shadowMap=Y,E.state=At,E.info=Ne}v!==Yn&&(R=new Tb(v,e.width,e.height,o,i,r));let gt=new Nm(E,k);this.xr=gt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T===void 0||T===rt||(rt=T,this.setSize(_t,Mt,!1))},this.getSize=function(T){return T.set(_t,Mt)},this.setSize=function(T,F,tt=!0){if(gt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=T,Mt=F,e.width=Math.floor(T*rt),e.height=Math.floor(F*rt),tt===!0&&(e.style.width=T+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(_t*rt,Mt*rt).floor()},this.setDrawingBufferSize=function(T,F,tt){_t=T,Mt=F,rt=tt,e.width=Math.floor(T*tt),e.height=Math.floor(F*tt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(v===Yn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Rt)},this.setViewport=function(T,F,tt,q){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,F,tt,q),At.viewport(it.copy(Rt).multiplyScalar(Me()).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,F,tt,q){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,F,tt,q),At.scissor(lt.copy(Pt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){At.setScissorTest(ee=T)},this.setOpaqueSort=function(T){St=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,tt=!0){let q=0;if(T){let Z=!1;if(C!==null){let Nt=C.texture.format;Z=g.has(Nt)}if(Z){let Nt=C.texture.type,Qt=m.has(Nt),Ut=Xt.getClearColor(),pt=Xt.getClearAlpha(),Yt=Ut.r,Ot=Ut.g,ie=Ut.b;Qt?(_[0]=Yt,_[1]=Ot,_[2]=ie,_[3]=pt,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=Yt,M[1]=Ot,M[2]=ie,M[3]=pt,k.clearBufferiv(k.COLOR,0,M))}else q|=k.COLOR_BUFFER_BIT}F&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),R!==null&&R.dispose(),Xt.dispose(),Ct.dispose(),nt.dispose(),ne.dispose(),Vt.dispose(),P.dispose(),dt.dispose(),W.dispose(),wt.dispose(),Dt.dispose(),at.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",$r),gt.removeEventListener("sessionend",Jr),Hn.stop()};function xe(T){T.preventDefault(),za("WebGLRenderer: Context Lost."),L=!0}function te(){za("WebGLRenderer: Context Restored."),L=!1;let T=Ne.autoReset,F=Y.enabled,tt=Y.autoUpdate,q=Y.needsUpdate,Z=Y.type;le(),Ne.autoReset=T,Y.enabled=F,Y.autoUpdate=tt,Y.needsUpdate=q,Y.type=Z}function Ft(T){se("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let F=T.target;F.removeEventListener("dispose",be),je(F)}function je(T){zn(T),Vt.remove(T)}function zn(T){let F=Vt.get(T).programs;F!==void 0&&(F.forEach(function(tt){at.releaseProgram(tt)}),(T.isShaderMaterial||T.isNodeMaterial)&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,tt,q,Z,Nt){F===null&&(F=ae);let Qt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ut=Ae(T,F,tt,q,Z);At.setMaterial(q,Qt);let pt=tt.index,Yt=1;if(q.wireframe===!0){if(pt=W.getWireframeAttribute(tt),pt===void 0)return;Yt=2}let Ot=tt.drawRange,ie=tt.attributes.position,Wt=Ot.start*Yt,Bt=(Ot.start+Ot.count)*Yt;Nt!==null&&(Wt=Math.max(Wt,Nt.start*Yt),Bt=Math.min(Bt,(Nt.start+Nt.count)*Yt)),pt!==null?(Wt=Math.max(Wt,0),Bt=Math.min(Bt,pt.count)):ie!=null&&(Wt=Math.max(Wt,0),Bt=Math.min(Bt,ie.count));let ke=Bt-Wt;if(ke<0||ke===1/0)return;wt.setup(Z,q,Ut,tt,pt);let oe,Pe=Q;if(pt!==null&&(oe=w.get(pt),Pe=vt,Pe.setIndex(oe)),Z.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*Me()),Pe.setMode(k.LINES)):Pe.setMode(k.TRIANGLES);else if(Z.isLine){let tn=q.linewidth;tn===void 0&&(tn=1),At.setLineWidth(tn*Me()),Z.isLineSegments?Pe.setMode(k.LINES):Z.isLineLoop?Pe.setMode(k.LINE_LOOP):Pe.setMode(k.LINE_STRIP)}else Z.isPoints?Pe.setMode(k.POINTS):Z.isSprite&&Pe.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let tn=Z._multiDrawStarts,Kt=Z._multiDrawCounts,Ze=Z._multiDrawCount,we=pt?w.get(pt).bytesPerElement:1,Ri=Vt.get(q).currentProgram.getUniforms();for(let gn=0;gn<Ze;gn++)Ri.setValue(k,"_gl_DrawID",gn),Pe.render(tn[gn]/we,Kt[gn])}else if(Z.isInstancedMesh)Pe.renderInstances(Wt,ke,Z.count);else if(tt.isInstancedBufferGeometry){let tn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Kt=Math.min(tt.instanceCount,tn);Pe.renderInstances(Wt,ke,Kt)}else Pe.render(Wt,ke)};function Ns(T,F,tt,q){O!==null&&T.isNodeMaterial&&O.setObject(q,T),xt===!0&&st.setState(T,tt,!1),T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,zt(T,F,q),T.side=Gi,T.needsUpdate=!0,zt(T,F,q),T.side=pn):zt(T,F,q)}this.compile=function(T,F,tt=null){tt===null&&(tt=T),O!==null&&O.renderStart(T,F,tt),b=nt.get(tt),b.init(F),S.push(b),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),T!==tt&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),yt=this.localClippingEnabled,xt=st.init(this.clippingPlanes,yt),xt===!0&&st.setGlobalState(this.clippingPlanes,F),O!==null&&Y.render(b.state.shadowsArray,tt,F);let q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Nt=Z.material;if(Nt)if(Array.isArray(Nt))for(let Qt=0;Qt<Nt.length;Qt++){let Ut=Nt[Qt];Ns(Ut,tt,F,Z),q.add(Ut)}else Ns(Nt,tt,F,Z),q.add(Nt)}),b=S.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(T,F,tt=null){let q=this.compile(T,F,tt);return new Promise(Z=>{function Nt(){if(q.forEach(function(Qt){let pt=Vt.get(Qt).currentProgram;(pt===void 0||pt.isReady())&&q.delete(Qt)}),q.size===0){Z(T);return}setTimeout(Nt,10)}ge.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ii=null;function dr(T){ii&&ii(T)}function $r(){Hn.stop()}function Jr(){Hn.start()}let Hn=new iv;Hn.setAnimationLoop(dr),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(T){ii=T,gt.setAnimationLoop(T),T===null?Hn.stop():Hn.start()},gt.addEventListener("sessionstart",$r),gt.addEventListener("sessionend",Jr),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,F);let tt=gt.enabled===!0&&gt.isPresenting===!0,q=R!==null&&(C===null||tt)&&R.begin(E,C);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,F,C),b=nt.get(T,S.length),b.init(F),b.state.textureUnits=ne.getTextureUnits(),S.push(b),mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ot.setFromArrayCamera(F):$.setFromProjectionMatrix(mt,Jn,F.reversedDepth),yt=this.localClippingEnabled,xt=st.init(this.clippingPlanes,yt),A=Ct.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Qt=E.xr.getDepthSensingMesh();Qt!==null&&J(Qt,F,-1/0,E.sortObjects)}J(T,F,0,E.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),E.sortObjects===!0&&A.sort(St,re),ue=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ue&&Xt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),xt===!0&&st.beginShadows();let Z=b.state.shadowsArray;if(Y.render(Z,T,F),xt===!0&&st.endShadows(),(q&&R.hasRenderPass())===!1){let Qt=A.opaque,Ut=A.transmissive;if(b.setupLights(),F.isArrayCamera){let pt=F.cameras;if(Ut.length>0)for(let Yt=0,Ot=pt.length;Yt<Ot;Yt++){let ie=pt[Yt];j(Qt,Ut,T,ie)}ue&&Xt.render(T);for(let Yt=0,Ot=pt.length;Yt<Ot;Yt++){let ie=pt[Yt];I(A,T,ie,ie.viewport)}}else Ut.length>0&&j(Qt,Ut,T,F),ue&&Xt.render(T),I(A,T,F)}C!==null&&X===0&&(ne.updateMultisampleRenderTarget(C),ne.updateRenderTargetMipmap(C)),q&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,F),wt.resetDefaultState(),N=-1,B=null,S.pop(),S.length>0?(b=S[S.length-1],ne.setTextureUnits(b.state.textureUnits),xt===!0&&st.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function J(T,F,tt,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Qt=F.isArrayCamera?ot:$;if(!T.frustumCulled||T.intersectsFrustum(Qt)){q&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);let Ut=dt.update(T),pt=T.material;pt.visible&&A.push(T,Ut,pt,tt,kt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Qt=F.isArrayCamera?ot:$;if(!T.frustumCulled||T.intersectsFrustum(Qt)){let Ut=dt.update(T),pt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),kt.copy(Ut.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(pt)){let Yt=Ut.groups;for(let Ot=0,ie=Yt.length;Ot<ie;Ot++){let Wt=Yt[Ot],Bt=pt[Wt.materialIndex];Bt&&Bt.visible&&A.push(T,Ut,Bt,tt,kt.z,Wt,F)}}else pt.visible&&A.push(T,Ut,pt,tt,kt.z,null,F)}}}let Nt=T.children;for(let Qt=0,Ut=Nt.length;Qt<Ut;Qt++)J(Nt[Qt],F,tt,q)}function I(T,F,tt,q){let{opaque:Z,transmissive:Nt,transparent:Qt}=T;b.setupLightsView(tt),xt===!0&&st.setGlobalState(E.clippingPlanes,tt),q&&At.viewport(it.copy(q)),Z.length>0&&ut(Z,F,tt),Nt.length>0&&ut(Nt,F,tt),Qt.length>0&&ut(Qt,F,tt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function j(T,F,tt,q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Wt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new $e(1,1,{generateMipmaps:!0,type:Wt?Rn:Yn,minFilter:jn,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Nt=b.state.transmissionRenderTarget[q.id],Qt=q.viewport||it;Nt.setSize(Qt.z*E.transmissionResolutionScale,Qt.w*E.transmissionResolutionScale);let Ut=E.getRenderTarget(),pt=E.getActiveCubeFace(),Yt=E.getActiveMipmapLevel();E.setRenderTarget(Nt),E.getClearColor(H),ht=E.getClearAlpha(),ht<1&&E.setClearColor(16777215,.5),E.clear(),ue&&Xt.render(tt);let Ot=E.toneMapping;E.toneMapping=Vi;let ie=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),xt===!0&&st.setGlobalState(E.clippingPlanes,q),ut(T,tt,q),ne.updateMultisampleRenderTarget(Nt),ne.updateRenderTargetMipmap(Nt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Bt=0,ke=F.length;Bt<ke;Bt++){let oe=F[Bt],{object:Pe,geometry:tn,material:Kt,group:Ze}=oe;if(Kt.side===pn&&Pe.layers.test(q.layers)){let we=Kt.side;Kt.side=fn,Kt.needsUpdate=!0,ft(Pe,tt,q,tn,Kt,Ze),Kt.side=we,Kt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ne.updateMultisampleRenderTarget(Nt),ne.updateRenderTargetMipmap(Nt))}E.setRenderTarget(Ut,pt,Yt),E.setClearColor(H,ht),ie!==void 0&&(q.viewport=ie),E.toneMapping=Ot}function ut(T,F,tt){let q=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,Nt=T.length;Z<Nt;Z++){let Qt=T[Z],{object:Ut,geometry:pt,group:Yt}=Qt,Ot=Qt.material;Ot.allowOverride===!0&&q!==null&&(Ot=q),Ut.layers.test(tt.layers)&&ft(Ut,F,tt,pt,Ot,Yt)}}function ft(T,F,tt,q,Z,Nt){O!==null&&Z.isNodeMaterial&&O.setObject(T,Z),T.onBeforeRender(E,F,tt,q,Z,Nt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(E,F,tt,q,T,Nt),Z.transparent===!0&&Z.side===pn&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,E.renderBufferDirect(tt,F,q,Z,T,Nt),Z.side=Gi,Z.needsUpdate=!0,E.renderBufferDirect(tt,F,q,Z,T,Nt),Z.side=pn):E.renderBufferDirect(tt,F,q,Z,T,Nt),T.onAfterRender(E,F,tt,q,Z,Nt)}function Ht(T){let F=0;for(let tt of T)tt.texture!==null&&F++;return F}function zt(T,F,tt){F.isScene!==!0&&(F=ae);let q=Vt.get(T),Z=b.state.lights,Nt=b.state.shadowsArray,Qt=Z.state.version,Ut=at.getParameters(T,Z.state,Nt,F,tt,b.state.lightProbeGridArray),pt=at.getProgramCacheKey(Ut),Yt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=P.get(T.envMap||q.environment,Ot),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",be),Yt=new Map,q.programs=Yt,q.programVariants=new Map);let ie=Yt.get(pt);if(ie!==void 0){if(q.currentProgram===ie&&q.lightsStateVersion===Qt)return me(T,Ut),ie}else Ut.uniforms=at.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,tt,Ut),T.onBeforeCompile(Ut,E),ie=at.acquireProgram(Ut,pt),Yt.set(pt,ie),q.uniforms=Ut.uniforms;let Wt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=st.uniform),me(T,Ut),q.needsLights=Ee(T),q.lightsStateVersion=Qt,q.needsLights&&(Wt.ambientLightColor.value=Z.state.ambient,Wt.sunLights.value=Z.state.sun,Wt.sunLightShadows.value=Z.state.sunShadow,Wt.directionalLights.value=Z.state.directional,Wt.directionalLightShadows.value=Z.state.directionalShadow,Wt.spotLights.value=Z.state.spot,Wt.spotLightShadows.value=Z.state.spotShadow,Wt.rectAreaLights.value=Z.state.rectArea,Wt.ltc_1.value=Z.state.rectAreaLTC1,Wt.ltc_2.value=Z.state.rectAreaLTC2,Wt.pointLights.value=Z.state.point,Wt.pointLightShadows.value=Z.state.pointShadow,Wt.hemisphereLights.value=Z.state.hemi,Wt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Wt.sunShadowCascade.value=Z.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Z.state.spotLightMatrix,Wt.spotLightMap.value=Z.state.spotLightMap,Wt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Ht(b.state.lightProbeGridArray),q.currentProgram=ie,q.uniformsList=null,ie}function pe(T,F,tt,q,Z){let Nt=Vt.get(T),Qt=Nt.currentProgram.id+","+q+","+Z,Ut=Nt.programVariants.get(Qt);return Ut===void 0?(Ut=zt(T,F,tt),Nt.programVariants.set(Qt,Ut)):(Nt.currentProgram=Ut,Nt.uniformsList=null,Nt.outputColorSpace=q,Nt.toneMapping=Z),Ut}function It(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=vo.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function me(T,F){let tt=Vt.get(T);tt.outputColorSpace=F.outputColorSpace,tt.batching=F.batching,tt.batchingColor=F.batchingColor,tt.instancing=F.instancing,tt.instancingColor=F.instancingColor,tt.instancingMorph=F.instancingMorph,tt.skinning=F.skinning,tt.morphTargets=F.morphTargets,tt.morphNormals=F.morphNormals,tt.morphColors=F.morphColors,tt.morphTargetsCount=F.morphTargetsCount,tt.numClippingPlanes=F.numClippingPlanes,tt.numIntersection=F.numClipIntersection,tt.vertexAlphas=F.vertexAlphas,tt.vertexTangents=F.vertexTangents,tt.toneMapping=F.toneMapping}function Ae(T,F,tt,q,Z){F.isScene!==!0&&(F=ae),ne.resetTextureUnits();let Nt=F.fog,Qt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Ut=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ze.workingColorSpace,pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Yt=P.get(q.envMap||Qt,pt),Ot=q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ie=!!tt.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Wt=!!tt.morphAttributes.position,Bt=!!tt.morphAttributes.normal,ke=!!tt.morphAttributes.color,oe=Vi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(oe=E.toneMapping);let Pe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,tn=Pe!==void 0?Pe.length:0,Kt=Vt.get(q),Ze=b.state.lights;if(xt===!0&&(yt===!0||T!==B)){let Ke=T===B&&q.id===N;st.setState(q,T,Ke)}let we=!1,Ri=!1;q.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Ze.state.version||Z.isBatchedMesh&&Kt.batching===!1||!Z.isBatchedMesh&&Kt.batching===!0||Z.isBatchedMesh&&Kt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Kt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Kt.instancing===!1||!Z.isInstancedMesh&&Kt.instancing===!0||Z.isSkinnedMesh&&Kt.skinning===!1||!Z.isSkinnedMesh&&Kt.skinning===!0||Z.isInstancedMesh&&Kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Kt.instancingMorph===!1&&Z.morphTexture!==null||Kt.envMap!==Yt||q.fog===!0&&Kt.fog!==Nt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==st.numPlanes||Kt.numIntersection!==st.numIntersection)||Kt.vertexAlphas!==Ot||Kt.vertexTangents!==ie||Kt.morphTargets!==Wt||Kt.morphNormals!==Bt||Kt.morphColors!==ke||Kt.morphTargetsCount!==tn||Kt.numLightProbeGrids!==Ht(b.state.lightProbeGridArray)?we=!0:(Kt.outputColorSpace!==Ut||Kt.toneMapping!==oe)&&(Ri=!0):(we=!0,Kt.__version=q.version);let gn=Kt.currentProgram;(we===!0||Ri===!0)&&(gn=Ri===!0?pe(q,F,Z,Ut,oe):zt(q,F,Z),O&&q.isNodeMaterial&&O.onUpdateProgram(q,gn,Kt));let si=!1,ri=!1,fr=!1,Fe=gn.getUniforms(),An=Kt.uniforms;if(At.useProgram(gn.program)&&(si=!0,ri=!0,fr=!0),q.id!==N&&(N=q.id,ri=!0),si||B!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Fe.setValue(k,"projectionMatrix",T.projectionMatrix),Fe.setValue(k,"viewMatrix",T.matrixWorldInverse);let xn=Fe.map.cameraPosition;xn!==void 0&&xn.setValue(k,Zt.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&Fe.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Fe.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,ri=!0,fr=!0)}if(Kt.needsLights&&(Ze.state.sunShadowMap.length>0&&Fe.setValue(k,"sunShadowMap",Ze.state.sunShadowMap,ne),Ze.state.directionalShadowMap.length>0&&Fe.setValue(k,"directionalShadowMap",Ze.state.directionalShadowMap,ne),Ze.state.spotShadowMap.length>0&&Fe.setValue(k,"spotShadowMap",Ze.state.spotShadowMap,ne),Ze.state.pointShadowMap.length>0&&Fe.setValue(k,"pointShadowMap",Ze.state.pointShadowMap,ne)),Z.isSkinnedMesh){Fe.setOptional(k,Z,"bindMatrix"),Fe.setOptional(k,Z,"bindMatrixInverse");let Ke=Z.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Fe.setValue(k,"boneTexture",Ke.boneTexture,ne))}Z.isBatchedMesh&&(Fe.setOptional(k,Z,"batchingTexture"),Fe.setValue(k,"batchingTexture",Z._matricesTexture,ne),Fe.setOptional(k,Z,"batchingIdTexture"),Fe.setValue(k,"batchingIdTexture",Z._indirectTexture,ne),Fe.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Fe.setValue(k,"batchingColorTexture",Z._colorsTexture,ne));let Ci=tt.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&D.update(Z,tt,gn),(ri||Kt.receiveShadow!==Z.receiveShadow)&&(Kt.receiveShadow=Z.receiveShadow,Fe.setValue(k,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=aT()),ri){if(Fe.setValue(k,"toneMappingExposure",E.toneMappingExposure),Kt.needsLights&&Se(An,fr),Nt&&q.fog===!0&&Tt.refreshFogUniforms(An,Nt),Tt.refreshMaterialUniforms(An,q,rt,Mt,b.state.transmissionRenderTarget[T.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ke=y,xn=0;for(let ji of b.state.lightProbeGridArray)ji.texture!==null&&(Ke.textures[xn]=ji.texture,Ke.min[xn]=ji.boundingBox.min,Ke.max[xn]=ji.boundingBox.max,Ke.resolution[xn]=ji.resolution,Ke.intensity[xn]=ji.intensity,xn++);for(let ji in Ke)Ke[ji].length=xn;An.probesSH.value=Ke.textures,An.probesMin.value=Ke.min,An.probesMax.value=Ke.max,An.probesResolution.value=Ke.resolution,An.probesIntensity.value=Ke.intensity}vo.upload(k,It(Kt),An,ne)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(vo.upload(k,It(Kt),An,ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Fe.setValue(k,"center",Z.center),Fe.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Fe.setValue(k,"normalMatrix",Z.normalMatrix),Fe.setValue(k,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ke=q.uniformsGroups;for(let xn=0,ji=Ke.length;xn<ji;xn++){let Qm=Ke[xn];Dt.update(Qm,gn),Dt.bind(Qm,gn)}}return gn}function Se(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ee(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,tt){let q=Vt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=F,Vt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:tt,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let tt=Vt.get(T);tt.__webglFramebuffer=F,tt.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,tt=0){C=T,et=F,X=tt;let q=null,Z=!1,Nt=!1;if(T){let Ut=Vt.get(T);if(Ut.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(k.FRAMEBUFFER,Ut.__webglFramebuffer),it.copy(T.viewport),lt.copy(T.scissor),Lt=T.scissorTest,At.viewport(it),At.scissor(lt),At.setScissorTest(Lt),N=-1;return}else if(Ut.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(Ut.__hasExternalTextures)ne.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(Ut.__boundDepthTexture!==Ot){if(Ot!==null&&Vt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let pt=T.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Nt=!0);let Yt=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?q=Yt[F][tt]:q=Yt[F],Z=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?q=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[tt]:q=Yt,it.copy(T.viewport),lt.copy(T.scissor),Lt=T.scissorTest}else it.copy(Rt).multiplyScalar(rt).round(),lt.copy(Pt).multiplyScalar(rt).round(),Lt=ee;if(tt!==0&&(q=U),At.bindFramebuffer(k.FRAMEBUFFER,q)&&At.drawBuffers(T,q),At.viewport(it),At.scissor(lt),At.setScissorTest(Lt),Z){let Ut=Vt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ut.__webglTexture,tt)}else if(Nt){let Ut=F;for(let pt=0;pt<T.textures.length;pt++){let Yt=Vt.get(T.textures[pt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+pt,Yt.__webglTexture,tt,Ut)}}else if(T!==null&&tt!==0){let Ut=Vt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,tt)}N=-1};function Ue(T){let F=Vt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ie.textureFormatReadable(T.format),F.__typeReadable=Ie.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,tt,q,Z,Nt,Qt,Ut=0){if(!(T&&T.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Qt!==void 0&&(pt=pt[Qt]),Array.isArray(pt)&&(pt=pt[0]),pt){let Yt=At.getBoundFramebuffer(k.READ_FRAMEBUFFER);At.bindFramebuffer(k.READ_FRAMEBUFFER,pt);try{let Ot=T.textures[Ut],ie=Ot.format,Wt=Ot.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let Bt=Ue(Ot);if(Bt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&tt>=0&&tt<=T.height-Z&&k.readPixels(F,tt,q,Z,bt.convert(ie),bt.convert(Wt),Nt)}finally{At.bindFramebuffer(k.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,F,tt,q,Z,Nt,Qt,Ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Qt!==void 0&&(pt=pt[Qt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(F>=0&&F<=T.width-q&&tt>=0&&tt<=T.height-Z){let Yt=At.getBoundFramebuffer(k.READ_FRAMEBUFFER);At.bindFramebuffer(k.READ_FRAMEBUFFER,pt);let Ot=T.textures[Ut],ie=Ot.format,Wt=Ot.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let Bt=Ue(Ot);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(F,tt,q,Z,bt.convert(ie),bt.convert(Wt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(k.READ_FRAMEBUFFER,Yt);let oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await bx(k,oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ke),k.deleteSync(oe),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,tt=0){let q=Math.pow(2,-tt),Z=Math.floor(T.image.width*q),Nt=Math.floor(T.image.height*q),Qt=F!==null?F.x:0,Ut=F!==null?F.y:0;ne.setTexture2D(T,0),At.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,tt,0,0,Qt,Ut,Z,Nt),At.unbindTexture()},this.copyTextureToTexture=function(T,F,tt=null,q=null,Z=0,Nt=0){let Qt,Ut,pt,Yt,Ot,ie,Wt,Bt,ke,oe=T.isCompressedTexture?T.mipmaps[Nt]:T.image;if(tt!==null)Qt=tt.max.x-tt.min.x,Ut=tt.max.y-tt.min.y,pt=tt.isBox3?tt.max.z-tt.min.z:1,Yt=tt.min.x,Ot=tt.min.y,ie=tt.isBox3?tt.min.z:0;else{let Fe=Math.pow(2,-Z);Qt=Math.floor(T.width*Fe),Ut=Math.floor(T.height*Fe),T.isDataArrayTexture?pt=oe.depth:T.isData3DTexture?pt=Math.floor(oe.depth*Fe):pt=1,Yt=0,Ot=0,ie=0}q!==null?(Wt=q.x,Bt=q.y,ke=q.z):(Wt=0,Bt=0,ke=0);let Pe=bt.convert(F.format),tn=bt.convert(F.type),Kt;F.isData3DTexture?(ne.setTexture3D(F,0),Kt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ne.setTexture2DArray(F,0),Kt=k.TEXTURE_2D_ARRAY):(ne.setTexture2D(F,0),Kt=k.TEXTURE_2D),At.activeTexture(k.TEXTURE0),At.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),At.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),At.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Ze=At.getParameter(k.UNPACK_ROW_LENGTH),we=At.getParameter(k.UNPACK_IMAGE_HEIGHT),Ri=At.getParameter(k.UNPACK_SKIP_PIXELS),gn=At.getParameter(k.UNPACK_SKIP_ROWS),si=At.getParameter(k.UNPACK_SKIP_IMAGES);At.pixelStorei(k.UNPACK_ROW_LENGTH,oe.width),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe.height),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Yt),At.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),At.pixelStorei(k.UNPACK_SKIP_IMAGES,ie);let ri=T.isDataArrayTexture||T.isData3DTexture,fr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Fe=Vt.get(T),An=Vt.get(F),Ci=Vt.get(Fe.__renderTarget),Ke=Vt.get(An.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,Ci.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let xn=0;xn<pt;xn++)ri&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,Z,ie+xn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(F).__webglTexture,Nt,ke+xn)),k.blitFramebuffer(Yt,Ot,Yt+Qt,Ot+Ut,Wt,Bt,Wt+Qt,Bt+Ut,k.DEPTH_BUFFER_BIT,k.NEAREST);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Vt.has(T)){let Fe=Vt.get(T),An=Vt.get(F);At.bindFramebuffer(k.READ_FRAMEBUFFER,V),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Ci=0;Ci<pt;Ci++)ri?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,Z,ie+Ci):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,Z),fr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,An.__webglTexture,Nt,ke+Ci):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,An.__webglTexture,Nt),Z!==0?k.blitFramebuffer(Yt,Ot,Yt+Qt,Ot+Ut,Wt,Bt,Wt+Qt,Bt+Ut,k.COLOR_BUFFER_BIT,k.NEAREST):fr?k.copyTexSubImage3D(Kt,Nt,Wt,Bt,ke+Ci,Yt,Ot,Qt,Ut):k.copyTexSubImage2D(Kt,Nt,Wt,Bt,Yt,Ot,Qt,Ut);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fr?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Kt,Nt,Wt,Bt,ke,Qt,Ut,pt,Pe,tn,oe.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Kt,Nt,Wt,Bt,ke,oe.width,oe.height,pt,Pe,oe.data):k.texSubImage3D(Kt,Nt,Wt,Bt,ke,Qt,Ut,pt,Pe,tn,oe):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,Wt,Bt,Qt,Ut,Pe,tn,oe.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,Wt,Bt,oe.width,oe.height,Pe,oe.data):k.texSubImage2D(k.TEXTURE_2D,Nt,Wt,Bt,Qt,Ut,Pe,tn,oe);At.pixelStorei(k.UNPACK_ROW_LENGTH,Ze),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Ri),At.pixelStorei(k.UNPACK_SKIP_ROWS,gn),At.pixelStorei(k.UNPACK_SKIP_IMAGES,si),Nt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Kt),At.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){et=0,X=0,C=null,At.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var cs=`
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float sz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*sz(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float sz3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,ni="vec3 ton(vec3 c){c=max(c,0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}",mv=`precision highp float;varying vec2 vUv;${cs}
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
 gl_FragColor=vec4(c*.9,clamp(pyl*.95,0.,1.));}`,Um="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",km="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",gv=`precision highp float;varying vec3 vD;uniform sampler2D mapa;uniform vec3 oko;uniform mat3 uklad;uniform float sila,ziarno;uniform bool surowe;${ni}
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
 c*=sila;gl_FragColor=surowe?vec4(c,1.):vec4(ton(c),1.);}`,xv=`precision highp float;varying vec3 vD;uniform samplerCube kub;uniform float moc;${ni}void main(){vec3 c=textureCube(kub,normalize(vD)).rgb*.17;float l=dot(c,vec3(.3,.55,.15));c=mix(vec3(l),c,.8)*smoothstep(-.03,.13,l);gl_FragColor=vec4(ton(c)*moc,moc);}`,vv=`attribute float mag,ci;uniform vec3 oko;uniform float px,moc,zero;varying vec3 vK;varying float vS;
vec3 bv(float c){c=clamp(c,-.3,1.9);return c<.4?mix(vec3(.62,.75,1.),vec3(1.,.98,.95),(c+.3)/.7):mix(vec3(1.,.98,.95),vec3(1.,.62,.36),(c-.4)/1.5);}
void main(){vec3 d=position-oko;float r=length(d);float m=mag+5.*log(max(r,1e-4)/10.)/2.302585;float f=pow(10.,-.4*(m-zero));
 float s=clamp(1.35+2.3*pow(f,.36),1.35,26.);vS=s;vK=bv(ci)*clamp(pow(f,.52)*1.15,0.,1.)*moc;
 gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d/r,1.);gl_PointSize=s*px;if(m>11.5)gl_Position=vec4(2.,2.,2.,1.);}`,_v="precision mediump float;varying vec3 vK;varying float vS;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float g=vS<2.4?1.-r*.6:exp(-r*7.)*1.2+exp(-r*42.)*1.5;gl_FragColor=vec4(vK*g*(vS<2.4?1.:(1.-r)),1.);}",yv=`attribute vec3 kolor;attribute float roz;uniform vec3 oko;uniform float px,moc,skala,maks;varying vec3 vK;
void main(){vec3 d=(position-oko)/skala;vec4 v=viewMatrix*vec4(d,0.);v.w=1.;gl_Position=projectionMatrix*v;float s=roz*px/max(.05,length(d))*maks;gl_PointSize=clamp(s,1.*px,9.*px);vK=kolor*moc*min(1.,s/px);}`,Mv=`attribute float a,faza,wys,jas;uniform vec3 oko;uniform float px,moc,skala,lata;varying vec3 vK;
void main(){float t=faza+6.2831853*mod(lata/pow(a,1.5),1.);vec3 p=vec3(cos(t)*a,wys*sin(t+faza*3.),-sin(t)*a);vec3 d=(p-oko)/skala;vec4 v=viewMatrix*vec4(d,0.);v.w=1.;gl_Position=projectionMatrix*v;gl_PointSize=px*(1.+jas);vK=vec3(.86,.78,.66)*(.25+.75*jas)*moc;}`,cf="precision mediump float;varying vec3 vK;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4(vK*(1.-r*.75),1.);}",Sv=`attribute vec3 nast;attribute float bok,udz;uniform vec3 oko;uniform float skala,grub;uniform vec2 ekran;varying float vU,vB;
void main(){vec4 a=projectionMatrix*viewMatrix*vec4((position-oko)/skala,1.),b=projectionMatrix*viewMatrix*vec4((nast-oko)/skala,1.);vU=udz;vB=bok;
 if(a.w<.02||b.w<.02){gl_Position=vec4(3.,3.,3.,1.);return;}vec2 d=(b.xy/b.w-a.xy/a.w)*ekran;float l=length(d);d=l<1e-5?vec2(1.,0.):d/l;a.xy+=vec2(-d.y,d.x)*bok*grub/ekran*a.w;gl_Position=a;}`,bv="precision mediump float;varying float vU,vB;uniform vec3 kolor;uniform float moc,ogon,kresk;void main(){float a=moc*mix(1.,.16+.84*pow(1.-vU,1.6),ogon);if(kresk>0.&&fract(vU*kresk)>.5)discard;gl_FragColor=vec4(kolor*a*(1.-vB*vB*.35),a);}",uf="varying vec3 vN,vP;varying vec2 vUv;",au=`${uf}void main(){vUv=uv;vN=normalize(position);vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,wv=`precision highp float;${uf}uniform sampler2D mapa,pmapa;uniform vec3 slon;/*lokalnie*/uniform float jas,pier,moc;${ni}
void main(){vec3 n=normalize(vN);float l=dot(n,slon);float d=smoothstep(-.03,1.,l)*1.02+max(l,0.)*.35;vec3 c=texture2D(mapa,vUv).rgb;
 if(pier>0.&&abs(slon.y)>.001){float t=-n.y/slon.y;if(t>0.){vec3 q=n+slon*t;float r=length(q.xz);if(r>1.24&&r<2.27)d*=1.-.82*texture2D(pmapa,vec2((r-1.24)/1.03,.5)).a;}}
 gl_FragColor=vec4(ton(c*d*jas*moc+c*.004),1.);}`,Tv="varying vec3 vL;void main(){vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Av=`precision highp float;varying vec3 vL;uniform sampler2D pmapa;uniform vec3 slon;uniform float moc;${ni}void main(){float r=length(vL.xz);if(r<1.24||r>2.27)discard;vec4 t=texture2D(pmapa,vec2((r-1.24)/1.03,.5));float b=dot(vL,slon);float o=length(vL-slon*b);float c=b<0.?smoothstep(.97,1.02,o):1.;gl_FragColor=vec4(ton(t.rgb*(.04+c*(.35+.65*abs(slon.y)*2.))*1.1*moc),t.a);}`,Ev=`precision highp float;${uf}uniform float czas,moc;uniform vec3 barwa;uniform vec3 cam;${cs}${ni}
void main(){vec3 n=normalize(vN);float t=czas*.05;float g=sz3(n*26.+t)*.5+sz3(n*58.-t*1.7)*.32+sz3(n*120.+t*2.)*.18;float pl=smoothstep(.71,.8,sz3(n*4.2+9.)*.72+sz3(n*13.)*.3)*smoothstep(.62,.2,abs(n.y));
 float mu=max(dot(normalize(cam-vP),normalize(vP-(modelMatrixP))),0.);float brz=.32+.68*pow(mu,.55);vec3 c=mix(barwa*vec3(1.,.55,.22),barwa,brz)*brz*(.55+.95*g)*(1.-.82*pl);gl_FragColor=vec4(ton(c*c*vec3(.34,.3,.26)*moc),1.);}`.replace("uniform vec3 cam;","uniform vec3 cam,sr;").replace("(modelMatrixP)","sr"),Rv="precision highp float;varying vec2 vUv;uniform vec3 barwa;uniform float moc,rdz;void main(){vec2 p=vUv*2.-1.;float r=length(p);if(r>1.)discard;float x=max(r-rdz,0.)/(1.-rdz);float g=pow(1.-x,3.)*(.05/(x+.055))*smoothstep(1.,.55,r);gl_FragColor=vec4(barwa*g*moc,1.);}",Cv="varying vec2 vUv;void main(){vUv=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}",Pv=`precision highp float;${uf}uniform sampler2D dzien,noc,chm,rel,prog;uniform vec3 slon,cam;uniform float poziom,sztucz,obl,czas,moc,morze,lod,ludz;uniform mat3 doLok;${cs}${ni}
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
 if(ludz>.002){float rz=.62+.62*max(dot(normalize(n+(e*r.x+pn*r.y)*1.7*lad),normalize(v+pn*.8-e*.7)),0.);vec3 k=mix(vec3(.012,.026,.045),vec3(.046,.044,.038),lad)*rz;k*=.35+.65*smoothstep(0.,.55,dot(n,v));c=mix(c,k,ludz);}gl_FragColor=vec4(ton(c*moc),1.);}`,zv=`precision highp float;varying vec3 vP;uniform vec3 cam,sr,slon;uniform float R,moc,sztucz;${ni}
void main(){vec3 d=normalize(vP-cam),o=cam-sr;float b=dot(o,d);float h=length(o-d*b)/R;if(h<1.&&b<0.){float q=1.-h;gl_FragColor=vec4(0.);return;}
 vec3 p=normalize(o-d*b);float g=exp(-max(h-1.,0.)/.0105),g2=exp(-max(h-1.,0.)/.0032);float l=dot(p,slon);float dz=mix(smoothstep(-.24,.32,l),.8,sztucz);float zach=smoothstep(-.25,-.02,l)*smoothstep(.32,.02,l)*(1.-sztucz);float mi=pow(max(dot(d,slon),0.),9.);
 vec3 c=(vec3(.16,.4,1.)*g+vec3(.4,.66,1.)*g2*.3)*dz+vec3(1.,.36,.1)*zach*(g2*1.1+g*.25)+vec3(1.,.7,.45)*g*mi*1.6*smoothstep(-.5,.1,l);
 gl_FragColor=vec4(ton(c*moc)*smoothstep(1.075,1.03,h),1.);}`,Iv=`uniform vec3 kKs,kSl;uniform float aKs,aSl;varying vec3 vN,vP;varying float vH;float p2(float c){return 1.5*c*c-.5;}
void main(){vec3 n=normalize(position);vH=aKs*p2(dot(n,kKs))+aSl*p2(dot(n,kSl));vec4 p=modelMatrix*vec4(n*(1.09+vH),1.);vP=p.xyz;vN=n;gl_Position=projectionMatrix*viewMatrix*p;}`,Lv="precision highp float;varying vec3 vN,vP;varying float vH;uniform vec3 cam;uniform float moc;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float f=pow(1.-abs(dot(normalize(cam-vP),n)),1.7);float pas=smoothstep(.8,1.,abs(fract(vH*55.)*2.-1.));float a=(.1+f*.75+pas*.13+max(vH,0.)*1.1)*moc;gl_FragColor=vec4(mix(vec3(.1,.42,.75),vec3(.45,.9,1.),f+pas*.4)*a,a*.6);}";var Dv="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Nv=`precision highp float;precision highp sampler2D;varying vec2 vUv;uniform sampler2D S,Z;uniform float dx,dt,g,man,mu,zanik,mokro;uniform vec2 px;
float zz(vec2 u){float z=texture2D(Z,u).r;return mokro>.5?z:max(z,0.);}
float gl(vec4 s,float z){return max(0.,s.r+max(-z,0.));}`,lT=`${Nv}uniform float lim;
float bok(vec4 a,vec4 b,float za,float zb,float u,float un,float ud,float v,float up,float dn,bool ok){float ha=gl(a,za),hb=gl(b,zb),ea=za+ha,eb=zb+hb,hf=max(ea,eb)-max(za,zb);if(hf<.02||(ha<.02&&hb<.02))return 0.;
 float adv=0.;if(ok)adv=u*(u>0.?u-ud:un-u)+v*(v>0.?u-dn:up-u);float w=u-dt/dx*(adv+g*(eb-ea));float m=length(vec2(w,v));w/=1.+dt*g*man*man*m/pow(max(hf,.05),1.3333);if(mu>0.){float d=dt*g*mu;w=abs(w)<d?0.:w-sign(w)*d;}return clamp(w,-lim,lim);}
void main(){vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);vec4 c=texture2D(S,vUv),e=texture2D(S,vUv+X),n=texture2D(S,vUv+Y),w=texture2D(S,vUv-X),s=texture2D(S,vUv-Y);float zc=zz(vUv),ze=zz(vUv+X),zn=zz(vUv+Y);
 vec4 es=texture2D(S,vUv+X-Y),nw=texture2D(S,vUv+Y-X);bool ok=gl(c,zc)>.3;
 float vb=.25*(c.b+e.b+s.b+es.b),ub=.25*(c.g+n.g+w.g+nw.g);
 float u=vUv.x+px.x>1.?0.:bok(c,e,zc,ze,c.g,e.g,w.g,vb,n.g,s.g,ok&&gl(e,ze)>.3);float v=vUv.y+px.y>1.?0.:bok(c,n,zc,zn,c.b,n.b,s.b,ub,e.b,w.b,ok&&gl(n,zn)>.3);gl_FragColor=vec4(c.r,u,v,c.a);}`,cT=`${Nv}uniform vec4 zr;uniform float fala,brzeg,tt;
// ten sam kszta\u0142t co profilFali w fizyka.js, przesuni\u0119ty w czasie, by fala sz\u0142a skosem od po\u0142udniowego zachodu
float prof(float t){if(t<=0.)return 0.;float x=t/760.,o=exp(-max(0.,x-.9)*.9)*min(1.,x*4.);return x<.42?-.38*sin(3.14159*x/.42):o*sin(6.28318*(x-.42)/1.1)*(x>.97?.7:1.);}
void main(){vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);vec4 c=texture2D(S,vUv),e=texture2D(S,vUv+X),n=texture2D(S,vUv+Y),w=texture2D(S,vUv-X),s=texture2D(S,vUv-Y);float zc=zz(vUv);
 float h=gl(c,zc),he=gl(e,zz(vUv+X)),hn=gl(n,zz(vUv+Y)),hw=gl(w,zz(vUv-X)),hs=gl(s,zz(vUv-Y));
 float fe=c.g*(c.g>0.?h:he),fw=vUv.x<px.x?0.:w.g*(w.g>0.?hw:h),fn=c.b*(c.b>0.?h:hn),fs=vUv.y<px.y?0.:s.b*(s.b>0.?hs:h);
 float H=max(0.,h-dt/dx*(fe-fw+fn-fs));if(zanik>0.)H*=exp(-dt*zanik);if(zr.w>0.){float d=length((vUv-zr.xy)/px)*dx;H+=dt*zr.w*smoothstep(zr.z,zr.z*.35,d);}
 float r=H-max(-zc,0.);
 // otwarty brzeg: zadana fala na zachodzie i po\u0142udniu, reszta wyt\u0142umiana
 if(brzeg>.5&&zc<-1.){float b=min(vUv.x/px.x,vUv.y/px.y);float o=min((1.-vUv.x)/px.x,(1.-vUv.y)/px.y);if(b<3.)r=mix(r,fala*prof(tt-dot(vUv/px*dx,vec2(.83,.56))/31.),.4);if(o<8.)r*=1.-.06*(8.-o)/8.;}
 gl_FragColor=vec4(r,c.g,c.b,max(c.a,r));}`,So=class{constructor(t,e,n,i,r={}){this.r=t,this.N=e,this.dx=n;let a=!!t.extensions.get("EXT_color_buffer_float")&&!r.pol,o={type:a?on:Rn,format:hn,minFilter:a&&!t.extensions.get("OES_texture_float_linear")?We:He,magFilter:a&&!t.extensions.get("OES_texture_float_linear")?We:He,depthBuffer:!1,generateMipmaps:!1};this.fl=a,this.a=new $e(e,e,o),this.b=new $e(e,e,o),this.g=r.g??9.81,this.cfl=r.cfl??60,this.lim=r.lim??30;let l=()=>({S:{value:null},Z:{value:i},dx:{value:n},dt:{value:0},g:{value:this.g},man:{value:r.man??.028},mu:{value:r.mu??0},zanik:{value:r.zanik??0},mokro:{value:r.mokro===!1?0:1},px:{value:new ct(1/e,1/e)},lim:{value:this.lim},zr:{value:new Re(0,0,1,0)},fala:{value:0},tt:{value:0},brzeg:{value:r.brzeg?1:0}}),c=u=>new Je({vertexShader:Dv,fragmentShader:u,uniforms:l(),depthTest:!1,depthWrite:!1,blending:ei});this.m1=c(lT),this.m2=c(cT),this.s=new en,this.q=new Te(new Dn(2,2),this.m1),this.q.frustumCulled=!1,this.s.add(this.q),this.k=new Cs,this.dtMax=.42*n/(Math.SQRT2*this.cfl),this.zero()}zero(t){let e=this.N;if(t){let n=new rn(t,e,e,hn,on);n.needsUpdate=!0;let i=new Je({vertexShader:Dv,fragmentShader:"precision highp float;varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}",uniforms:{t:{value:n}},depthTest:!1,blending:ei});this.rys(i,this.a),i.dispose(),n.dispose()}else{let n=this.r.getClearColor(new jt),i=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let r of[this.a,this.b])this.r.setRenderTarget(r),this.r.clear();this.r.setRenderTarget(null),this.r.setClearColor(n,i)}this.t=0}rys(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.k),this.r.setRenderTarget(null)}krok(t,e,n=14){let i=Math.min(n,Math.ceil(t/this.dtMax));if(!i)return;let r=Math.min(t/i,this.dtMax);for(;i--;){e?.(this.m2.uniforms,this.t);for(let a of[this.m1,this.m2])a.uniforms.dt.value=r,a.uniforms.S.value=this.a.texture,this.rys(a,this.b),[this.a,this.b]=[this.b,this.a];this.t+=r}}get tex(){return this.a.texture}async czytaj(){let t=this.N,e=this.fl?new Float32Array(t*t*4):new Uint16Array(t*t*4);return await this.r.readRenderTargetPixelsAsync(this.a,0,0,t,t,e),this.fl?e:Float32Array.from(e,Qs.fromHalfFloat)}usun(){this.a.dispose(),this.b.dispose(),this.m1.dispose(),this.m2.dispose()}};var Fm=s=>new z(...s),ou=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Uv=(s,t,e)=>{let n=1.8*(1-ou(5.2,6.6,s));return[(t.og[0]+.86*n)/t.km+.5,.5-(t.og[1]+.5*n)/t.km,750+s*90,e>260&&e<2300&&.5+.5*Math.sin(e/90)>.35?Math.max(0,s-3.4)**1.1*1.17:0]},Xi={wulkan:{p:"wezuwiusz",n:"Wezuwiusz",la:40.79,lo:14.4,km:44,og:[2.05,-3.45],oh:13.5,L:4.83,L0:3.75,yaw:-2.1,pitch:.2,slon:[-.62,.42,.55],mgla:[.56,.66,.78],gora:[.07,.2,.5],gest:.0042},tsunami:{p:"lizbona",n:"Lizbona",la:38.67,lo:-9.24,km:30,og:[-.6,-.9],oh:0,L:4.13,L0:3.45,yaw:-2.2,pitch:.36,slon:[-.55,.5,.35],mgla:[.7,.77,.83],gora:[.16,.36,.66],gest:.0085},tornado:{p:"oklahoma",n:"R\xF3wniny Oklahomy",la:35.45,lo:-98.05,km:24,og:[0,0],oh:.3,L:3.3,L0:2.95,yaw:-1.2,pitch:.075,slon:[-.75,.3,.42],mgla:[.62,.6,.47],gora:[.13,.16,.17],gest:.035}},bo=`uniform vec3 slon,mgla,gora;uniform float burza;
vec3 niebo(vec3 d){float h=max(d.y,0.);vec3 c=mix(mgla,gora,1.-exp(-h*4.2));float s=max(dot(d,slon),0.);c+=vec3(1.,.72,.42)*(pow(s,7.)*.16+pow(s,90.)*.35)*(1.-burza*.6);if(burza>0.)c=mix(c,vec3(.75,.66,.42),burza*.5*exp(-h*14.)*smoothstep(-.4,.8,dot(normalize(d.xz+1e-5),normalize(slon.xz))));return c;}`,uT="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",hT=`uniform sampler2D W,S;uniform float km,przew;uniform bool warstwa;varying vec3 vP;varying vec2 vU;varying float vQ;
void main(){vU=uv;float z=texture2D(W,uv).r;float q=0.;vQ=0.;vec3 p=vec3((uv.x-.5)*km,z*.001*przew,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,dT=`precision highp float;uniform sampler2D W,Z,S;uniform float km,przew,gest,tryb,popiol,czas,kropW;uniform vec3 oko;uniform vec4 slad,wiatr;uniform vec2 slad2;varying vec3 vP;varying vec2 vU;${bo}${cs}${ni}
void main(){float e=1./kropW;float a=texture2D(W,vU+vec2(e,0.)).r-texture2D(W,vU-vec2(e,0.)).r,b=texture2D(W,vU+vec2(0.,e)).r-texture2D(W,vU-vec2(0.,e)).r;float sk=1./(2.*e*km*1000.)*(tryb>2.5?2.5:1.6)*przew;vec3 n=normalize(vec3(-a*sk,1.,b*sk));float z=texture2D(W,vU).r;
 float D=length(vP-oko);vec3 c=texture2D(Z,vU).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12)*1.75;vec2 m=vP.xz*1000.;
 float bl=smoothstep(9.,.6,D);c*=1.+bl*.55*(sz(m*.11)*.5+sz(m*.37)*.3+sz(m*.9)*.2-.5);
 if(tryb<1.5){vec4 s=texture2D(S,vU);float mok=smoothstep(.15,.6,s.a)*step(.5,z);c=mix(c,vec3(.13,.095,.06)*(.75+.5*sz(m*.02)),mok*.72);}
 else if(tryb<2.5){vec4 s=texture2D(S,vU);float d=smoothstep(.25,2.,s.a);vec3 pop=vec3(.2,.185,.17)*(.8+.4*sz(m*.006));c=mix(c,pop,d*.93);vec2 w=vP.xz-wiatr.xy;float al=dot(w,wiatr.zw),po=dot(w,vec2(-wiatr.w,wiatr.z));float op=popiol*exp(-pow(po/(3.5+max(al,0.)*.33),2.))*smoothstep(-6.-popiol*3.,3.,al);c=mix(c,vec3(.27,.26,.245),clamp(op,0.,.9)*(.75+.25*sz(m*.003)));
  float kr=length(w);c=mix(c,vec3(.12,.1,.09),smoothstep(1.1,.2,kr)*.7);}
 else{vec2 p=vP.xz-slad.xy,k=slad.zw-slad.xy;float L=max(length(k),1e-4);k/=L;float al=dot(p,k),po=abs(dot(p,vec2(-k.y,k.x))+(sz(vec2(al*3.,1.))-.5)*slad2.x*.9);float t=smoothstep(slad2.x*(1.25+.5*sz(m*.01)),slad2.x*.4,po)*step(0.,al)*smoothstep(L+slad2.x*.3,L-slad2.x*.3,al);c=mix(c,vec3(.2,.13,.075)*(.6+.8*sz(m*.05)),t*slad2.y);c*=.62;}
 float li=max(dot(n,slon),0.);float am=.42+.2*n.y;vec3 sw=tryb>2.5?vec3(.78,.76,.7):vec3(1.12,1.,.86);c=c*(li*sw*(tryb>2.5?.75:1.15)+am*mix(gora,vec3(.6),.6));
 float f=1.-exp(-pow(D*gest,1.5));c=mix(c,niebo(normalize(vec3(vP.x-oko.x,.02,vP.z-oko.z))),f);gl_FragColor=vec4(ton(c),1.);}`,fT=`precision highp float;uniform sampler2D W,S;uniform float km,przew,tryb,czas,kropS;varying vec3 vP;varying vec2 vU;varying float vH;varying float vB;${cs}
void main(){vU=uv;float z=texture2D(W,uv).r;vec4 s=texture2D(S,uv);float y;if(tryb<1.5){vH=s.r+max(-z,0.);y=(max(z,0.)+s.r)*.001*przew;if(vH<.12)y=z*.001*przew-.004;vB=0.;}
 else{vH=s.r;vec2 m=uv*km;float v=length(s.gb);float g=smoothstep(.05,5.,s.r);float n=sz3(vec3(m*.95,czas*.2))*.6+sz3(vec3(m*2.1,czas*.42))*.3+sz3(vec3(m*4.4,czas*.8))*.1;vB=n;y=max(z,0.)*.001+(pow(g,.6)*(.12+1.15*n*n)*(.5+min(v/55.,1.)*.6)-.012)*step(.02,s.r);if(s.r<.03)y=z*.001-.05;}
 vec3 p=vec3((uv.x-.5)*km,y,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,pT=`precision highp float;uniform sampler2D W,Z,S;uniform float km,przew,gest,tryb,czas,kropS;uniform vec3 oko;varying vec3 vP;varying vec2 vU;varying float vH,vB;${bo}${cs}${ni}
void main(){float D=length(vP-oko);vec3 v=normalize(oko-vP),c;float al=1.;
 if(tryb<1.5){if(vH<.14)discard;float e=1./kropS;vec4 s=texture2D(S,vU);float zz=texture2D(W,vU).r;
  float hx=texture2D(S,vU+vec2(e,0.)).r-texture2D(S,vU-vec2(e,0.)).r,hy=texture2D(S,vU+vec2(0.,e)).r-texture2D(S,vU-vec2(0.,e)).r;float sk=przew/(2.*e*km*1000.);vec2 m=vP.xz*1000.;
  float fal=smoothstep(26.,2.,D);vec2 r=vec2(sz(m*.035+czas*.5)-sz(m*.035+vec2(9.,czas*.4)),sz(m*.05-czas*.45)-sz(m*.05+vec2(czas*.6,4.)))*.05+vec2(sz(m*.16+czas)-.5,sz(m*.17-czas)-.5)*.05*fal;vec3 n=normalize(vec3(-hx*sk*9.+r.x,1.,hy*sk*9.+r.y));
  float ld=step(.5,zz),gl=clamp(vH/45.,0.,1.),pr=length(s.gb);vec3 zd=texture2D(Z,vU).rgb;float mul=max(ld,smoothstep(2.5,8.,pr)*.5);vec3 w=mix(mix(vec3(.02,.1,.12),vec3(.005,.03,.062),gl),zd*.9,.3*(1.-ld));w=mix(w,vec3(.17,.135,.085),mul*.8);
  float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 rf=niebo(reflect(-v,n)*vec3(1.,sign(reflect(-v,n).y),1.));c=w*(.55+.75*max(dot(n,slon),0.))*1.5;c=mix(c,rf,min(fr,.75));c+=vec3(1.,.86,.62)*pow(max(dot(n,normalize(v+slon)),0.),240.)*.9;
  float str=length(vec2(hx,hy))*sk*1000.;float plz=smoothstep(12.,2.,vH-s.r);float pn=smoothstep(9.,46.,str)*(.55+.5*plz)+smoothstep(5.,13.,pr)*.4+ld*smoothstep(1.2,.2,vH)*smoothstep(1.2,4.,pr)*.55;float t=fbm(m*vec2(.016,.016)+czas*.05)*.6+fbm(m*.075-czas*.12)*.4;pn=smoothstep(.55,1.,pn*.8+(t-.18)*.75)*smoothstep(.03,.4,pn);c=mix(c,vec3(.86,.88,.86),clamp(pn,0.,.95));
  if(s.r>0.&&ld<.5)c+=vec3(.025,.075,.075)*clamp(s.r/14.,0.,1.);al=mix(.94,smoothstep(.14,.9,vH)*.95,ld);}
 else{if(vH<.05)discard;vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.y<0.)n=-n;vec2 m=vP.xz;float d=sz3(vec3(m*22.,vP.y*20.-czas*1.2))*.6+sz3(vec3(m*51.,vP.y*40.))*.4;float li=dot(n,slon)*.5+.5;c=mix(vec3(.035,.03,.027),vec3(.27,.225,.185),li*li*(.3+.95*vB*vB)*(.5+.75*d));c+=vec3(1.,.25,.04)*smoothstep(1.9,.3,length(vP.xz-vec2(2.05,-3.45)))*.5*d;al=smoothstep(.05,1.2,vH);}
 float f=1.-exp(-pow(D*gest,1.5));c=mix(c,niebo(normalize(vec3(-v.x,.02,-v.z))),f);gl_FragColor=vec4(ton(c),al);}`,mT="varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",gT=`precision highp float;varying vec3 vP;uniform float km,gest,czas,tryb;uniform vec3 oko;${bo}${cs}${ni}
void main(){vec2 p=vP.xz;float r=max(abs(p.x),abs(p.y))/km;float n=fbm(p*.22+czas*.004);float a=smoothstep(.36,.485,r+(n-.5)*.16);if(a<.01)discard;float D=length(vP-oko);float g=fbm(p*.5+n*2.);vec3 c=mix(mgla*.82,vec3(1.,.98,.95)*(tryb>2.5?.5:1.02),g*1.1);vec3 v=normalize(vP-oko);c=mix(c,niebo(normalize(vec3(v.x,.02,v.z))),1.-exp(-pow(D*gest*.9,1.4)));gl_FragColor=vec4(ton(c),a);}`,xT=`precision highp float;varying vec2 vUv;uniform mat4 odw;uniform vec3 oko;uniform float czas,tryb;${bo}${cs}${ni}
void main(){vec4 q=odw*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w);vec3 c=niebo(d);if(d.y>0.){vec2 p=d.xz/(d.y+(tryb>2.5?.3:.09));float n=fbm(p*(tryb>2.5?.9:.55)+czas*.003);if(tryb<2.5){float a=smoothstep(.52,.8,n)*smoothstep(0.,.18,d.y)*.55;c=mix(c,vec3(1.,.97,.93)*(.8+.3*fbm(p*1.7)),a);}else{float a=smoothstep(.09,.24,d.y+(n-.5)*.12);vec3 ch=mix(vec3(.02,.027,.032),vec3(.11,.13,.135),n*n*1.6);c=mix(c,ch,a*.96);}}gl_FragColor=vec4(ton(c),1.);}`,vT=`precision highp float;precision highp sampler3D;varying vec2 vUv;uniform sampler2D gleb;uniform sampler3D szum;uniform mat4 odw,kamP;uniform vec3 oko;uniform float czas,tryb,gest,ziarno;uniform vec4 A,B,C1,D1;${bo}${ni}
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
 float al=1.-Tr;gl_FragColor=vec4(al>.001?ton(c/al)*al:vec3(0.),al);}`,_T=`attribute vec3 poz;attribute vec4 cechy;uniform vec4 slad;uniform vec2 slad2;uniform float czas,v,y0;varying vec3 vN,vP,vK;attribute vec3 kol;
void main(){vec2 k=slad.zw-slad.xy;float L=max(length(k),1e-4);k/=L;vec2 q=poz.xz-slad.xy;float al=dot(q,k),po=abs(dot(q,vec2(-k.y,k.x)));float w=v*min(1.,slad2.x/max(po,1e-3));float zn=smoothstep(-.02,.1,L-al)*step(0.,al)*smoothstep(cechy.w-4.,cechy.w+8.,w);float cs=cos(cechy.x),sn=sin(cechy.x);vec3 p=position*vec3(cechy.y,cechy.z,cechy.y);p.y*=1.-.93*zn;p.xz*=1.+zn*.5;p=vec3(p.x*cs-p.z*sn,p.y,p.x*sn+p.z*cs);
 float dd=length(poz.xz-slad.zw);float ugi=(1.-zn)*min(.6,v*.006*slad2.x/max(dd,slad2.x))*(1.+.3*sin(czas*9.+poz.x*40.));if(cechy.w<46.)p.xz+=normalize(vec2(-(poz.z-slad.w),poz.x-slad.z)+1e-5)*p.y*ugi;
 vN=vec3(normal.x*cs-normal.z*sn,normal.y,normal.x*sn+normal.z*cs);vK=mix(kol*(normal.y>.4?.75:1.),vec3(.2,.14,.09),zn*.8);vec3 P=p+poz;vP=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,yT=`precision highp float;varying vec3 vN,vP,vK;uniform vec3 oko;uniform float gest;${bo}${ni}void main(){vec3 n=normalize(vN);vec3 c=vK*(max(dot(n,slon),0.)*.95+.3+.15*n.y);float D=length(vP-oko);c=mix(c,niebo(normalize(vec3(vP.x-oko.x,.02,vP.z-oko.z))),1.-exp(-pow(D*gest,1.5)));gl_FragColor=vec4(ton(c),1.);}`,MT="attribute vec4 los;uniform vec4 slad;uniform vec2 slad2;uniform float czas,v,y0,px,zb;varying float vA;varying vec3 vK;void main(){float zy=fract(czas*(.035+.05*los.w)+los.x);float h=zy*zb*(.25+.75*los.y)*min(1.,v/95.);float r=slad2.x*(.35+los.z*1.9+h*.9);float a=los.x*40.+czas*v*.001/max(r,slad2.x)*1.4;vec3 p=vec3(slad.z+cos(a)*r,y0+h+.004,slad.w+sin(a)*r);vA=smoothstep(0.,.08,zy)*smoothstep(1.,.75,zy)*step(los.w,(v-24.)/70.);vK=mix(vec3(.16,.12,.09),vec3(.42,.38,.33),step(.72,los.y));vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*(.0035+.009*pow(los.w,5.))/-q.z,1.,14.);if(vA<.01)gl_Position=vec4(3.);}",kv="precision mediump float;varying float vA;varying vec3 vK;void main(){vec2 p=gl_PointCoord*2.-1.;if(abs(p.x)+abs(p.y)*.7>1.)discard;gl_FragColor=vec4(vK,vA);}",ST="attribute vec4 los;uniform float czas,moc,px;uniform vec3 zr;varying vec3 vK;void main(){float T=1.6+los.x*2.6,t=fract(czas/T*.5+los.y)*T*2.;float vy=(.1+.3*los.z)*moc,a=los.w*6.2832,vr=(.012+.075*los.x)*moc;vec3 p=zr+vec3(cos(a)*vr*t,vy*t-.055*t*t,sin(a)*vr*t);vK=mix(vec3(1.,.72,.3),vec3(.85,.13,.02),smoothstep(0.,T*1.2,t))*step(.01,moc);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*.022/-q.z,1.5,7.);if(moc<.01||p.y<zr.y-.35)gl_Position=vec4(3.);}",bT=`precision highp float;varying vec2 vUv;uniform float moc,czas,asp;${cs}void main(){vec2 p=(vUv-.5)*vec2(asp,1.);float r=length(p);float n=fbm(p*3./(1.+czas*.0)+vec2(czas*.12,0.)),m=fbm(p*1.3-czas*.07+n);float a=clamp(moc*1.75-.75+(m-.45)*1.5*(1.-moc*.6)+moc*moc*.5,0.,1.);gl_FragColor=vec4(mix(vec3(.72,.77,.83),vec3(.97,.97,.96),n*.9+.25),a);}`;function Fv(){let t=new Uint8Array(262144),e=12345,n=()=>(e=e*48271%2147483647)/2147483647,i=l=>{let c=new Float32Array(l**3*3);for(let u=0;u<c.length;u++)c[u]=n();return(u,d,h)=>{let f=u*l,p=d*l,v=h*l,g=f|0,m=p|0,_=v|0,M=9;for(let y=-1;y<2;y++)for(let A=-1;A<2;A++)for(let b=-1;b<2;b++){let x=(g+y+l)%l,S=(m+A+l)%l,R=(_+b+l)%l,E=((x*l+S)*l+R)*3,L=g+y+c[E]-f,O=m+A+c[E+1]-p,U=_+b+c[E+2]-v,V=L*L+O*O+U*U;V<M&&(M=V)}return 1-Math.min(1,Math.sqrt(M))}},r=i(4),a=i(8),o=i(15);for(let l=0,c=0;c<64;c++)for(let u=0;u<64;u++)for(let d=0;d<64;d++)t[l++]=255*Math.min(1,(r(d/64,u/64,c/64)*.58+a(d/64,u/64,c/64)*.28+o(d/64,u/64,c/64)*.14)*1.12);return t}var wT=()=>new Promise(s=>{let t=()=>s(Fv());try{let e=URL.createObjectURL(new Blob([`postMessage((${Fv})())`],{type:"text/javascript"})),n=new Worker(e);n.onmessage=i=>{s(i.data),n.terminate(),URL.revokeObjectURL(e)},n.onerror=t}catch{t()}});function TT(s){let e=new ws(s,64,64,64);return e.format=sr,e.minFilter=e.magFilter=He,e.wrapS=e.wrapT=e.wrapR=Qi,e.unpackAlignment=1,e.needsUpdate=!0,e}function Ov(s,t,e){let n=new nn(42,1,.01,400),i=new Dn(2,2),r=t?320:640,a=t?256:512,o={},l={k:null,sila:0,t:0,faza:0,info:{},blysk:0,tb:0},c,u,d,h=null,f=1,p=1,v=1,g=0,m=wT(),_=()=>new Promise(C=>setTimeout(C,30)),M=new Dn(1,1,r-1,r-1),y=C=>Object.fromEntries(Object.entries(C).map(([N,B])=>[N,{value:B}])),A=(C,N,B={})=>{let it=new Te(i,new Je({vertexShader:uT,fragmentShader:C,uniforms:N,depthTest:!1,depthWrite:!1,...B}));it.frustumCulled=!1;let lt=new en;return lt.add(it),lt.m=it.material,lt},b=A("uniform sampler2D a;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(a,vUv).rgb,1.);}",y({a:null})),x=A("uniform sampler2D a;varying vec2 vUv;void main(){gl_FragColor=texture2D(a,vUv);}",y({a:null}),{transparent:!0,blending:tr,blendSrc:Xr,blendDst:nr}),S=A(bT,y({moc:0,czas:0,asp:1}),{transparent:!0}),R=async(C,N)=>{let B=await fetch(C);if(!B.ok)throw Error("Brak pliku "+C);return createImageBitmap(await B.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...N})};async function E(C){return o[C]?o[C]:o[C]=(async()=>{let N=Xi[C],[B,it]=await Promise.all([R(`miejsca/${N.p}-w.webp`),R(`miejsca/${N.p}${t?"-m":""}.webp`,{imageOrientation:"flipY"})]),lt=B.width,Lt=new OffscreenCanvas(lt,lt),H=Lt.getContext("2d",{willReadFrequently:!0});H.drawImage(B,0,0);let ht=H.getImageData(0,0,lt,lt).data,_t=new Float32Array(lt*lt),Mt=new Uint16Array(lt*lt);for(let $=0;$<lt;$++)for(let ot=0;ot<lt;ot++){let xt=($*lt+ot)*4,yt=(ht[xt]*256+ht[xt+1])/65535*1800-200;_t[(lt-1-$)*lt+ot]=yt,Mt[(lt-1-$)*lt+ot]=Qs.toHalfFloat(yt)}let rt=new rn(Mt,lt,lt,sr,Rn);rt.minFilter=rt.magFilter=He,rt.needsUpdate=!0;let St=new Ye(it);St.flipY=!1,St.colorSpace=vn,St.anisotropy=e,St.generateMipmaps=!0,St.minFilter=jn,St.needsUpdate=!0,s.initTexture(St),s.initTexture(rt);let re=await m;c??=TT(re),s.initTexture(c),await _();let Rt=O(C,N,rt,St,_t,lt);await _();let Pt=($,ot)=>{s.setRenderTarget(ot);let xt=s.compileAsync($,n);return s.setRenderTarget(null),xt},ee=Rt.p&&[Rt.p.m1,Rt.p.m2].map($=>{let ot=new en;return ot.add(new Te(i,$)),Pt(ot,Rt.p.a)});return await Promise.all([Pt(Rt.niebo,u),Pt(Rt.s,u),Pt(Rt.s2,u),...Rt.obl?[Pt(Rt.obl,d)]:[],...ee||[],Pt(b,null),Pt(x,null),Pt(S,null)]),await _(),Rt.w=_t,Rt.n=lt,G(Rt,0,[0,3,0]),et(Rt,n),Rt})().catch(N=>{throw delete o[C],N})}let L=(C,N,B)=>{let it=C.M,lt=Math.min(C.n-1,Math.max(0,Math.round((N/it.km+.5)*C.n))),Lt=Math.min(C.n-1,Math.max(0,Math.round((.5-B/it.km)*C.n)));return Math.max(0,C.w[Lt*C.n+lt])/1e3*C.przew};function O(C,N,B,it,lt,Lt){let H={k:C,M:N,w:lt,n:Lt,przew:C==="tsunami"?2:1,s:new en,s2:new en},ht={tsunami:1,wulkan:2,tornado:3}[C],_t={slon:Fm(N.slon).normalize(),mgla:Fm(N.mgla),gora:Fm(N.gora),burza:C==="tornado"?1:0},Mt=H.wsp=y({..._t,W:B,Z:it,S:null,km:N.km,przew:H.przew,gest:N.gest,tryb:ht,czas:0,oko:new z,popiol:0,kropW:Lt,kropS:a,slad:new Re,slad2:new ct(.1,1),wiatr:new Re(N.og[0],N.og[1],.86,.5),odw:new he,v:0,y0:0,px:1,zb:.6,moc:0,zr:new z});H.niebo=A(xT,Mt);let rt=($,ot,xt={})=>new Je({vertexShader:$,fragmentShader:ot,uniforms:Mt,...xt}),St=($,ot=H.s)=>($.frustumCulled=!1,ot.add($),$);St(new Te(M,rt(hT,dT))),ht<3&&St(new Te(M,rt(fT,pT,{transparent:!0,side:pn})),H.s2);let re=St(new Te(new Dn(1,1,1,1).rotateX(-Math.PI/2),rt(mT,gT,{transparent:!0,depthWrite:!0})),H.s2);re.scale.set(N.km*9,1,N.km*9),re.position.y=C==="wulkan"?.42:C==="tsunami"?.3:.5,H.mg=re;let Rt=$=>{let ot=$;return()=>(ot=ot*48271%2147483647)/2147483647},Pt=Rt(77),ee=($,ot,xt)=>{let yt=new fe,mt=new Float32Array($*4).map(Pt);yt.setAttribute("position",new de(new Float32Array($*3),3)),yt.setAttribute("los",new de(mt,4)),St(new Xn(yt,ot),xt)};if(ht===1&&(H.p=new So(s,a,N.km*1e3/a,B,{brzeg:!0,cfl:42,lim:26,man:.026})),ht===2){H.p=new So(s,a,N.km*1e3/a,B,{mokro:!1,g:5.2,cfl:105,lim:125,man:.014,mu:.025,zanik:.0015});let $=-1,[ot,xt]=N.og;for(let yt=0;yt<Lt;yt+=1)for(let mt=0;mt<Lt;mt++){let Zt=((mt+.5)/Lt-.5)*N.km,kt=(.5-(yt+.5)/Lt)*N.km;Math.hypot(Zt-ot,kt-xt)<1.6&&lt[yt*Lt+mt]>$&&($=lt[yt*Lt+mt],H.szcz=[Zt,kt])}H.y0=$/1e3-.12,Mt.zr.value.set(ot,H.y0,xt),ee(t?500:1400,rt(ST,kv.replace("varying float vA;","").replace("vA)","1.)"),{transparent:!0,blending:rs,depthWrite:!1}),H.s2)}if(ht===3){let $=new Mi(1,1,1).translate(0,.5,0),ot=new Fr(.5,1).translate(0,.55,0),xt=(mt,Zt,kt)=>{let ae=new ss;ae.index=mt.index,ae.setAttribute("position",mt.attributes.position),ae.setAttribute("normal",mt.attributes.normal);let ue=new Float32Array(Zt*3),Me=new Float32Array(Zt*4),k=new Float32Array(Zt*3);for(let De=0;De<Zt;De++){let[ge,Ie,At]=kt(De);ge[1]=L(H,ge[0],ge[2])-5e-4,ue.set(ge,De*3),Me.set(Ie,De*4),k.set(At,De*3)}ae.setAttribute("poz",new yn(ue,3)),ae.setAttribute("cechy",new yn(Me,4)),ae.setAttribute("kol",new yn(k,3)),ae.instanceCount=Zt,St(new Te(ae,rt(_T,yT)))},yt=Array.from({length:150},()=>{let mt=(Pt()-.5)*11,Zt=(Pt()-.5)*7;return[mt,Zt,Pt()*6.28]});xt($,640,mt=>{let Zt=yt[mt%150],kt=Pt()*6.28,ae=.012+Pt()*.05,ue=mt<150?.016:.008+Pt()*.016,Me=Pt();return[[Zt[0]+Math.cos(kt)*ae,0,Zt[1]+Math.sin(kt)*ae],[Zt[2]+(Pt()<.5?0:1.571),ue,.0055+Pt()*.004,50+Pt()*26],Me<.35?[.8,.78,.72]:Me<.6?[.55,.2,.14]:[.5,.5,.48]]}),xt(ot,t?1500:5200,mt=>{let Zt=yt[mt%150],kt=mt<1500,ae=Pt()*6.28,ue=.03+Pt()**2*.13,Me=.007+Pt()*.009,k=.6+Pt()*.5;return[[kt?Zt[0]+Math.cos(ae)*ue:(Pt()-.5)*14,0,kt?Zt[1]+Math.sin(ae)*ue:Math.round((Pt()-.5)*11)*.805+(Pt()-.5)*.02],[ae,Me,Me*1.25,32+Pt()*13],[.055*k,.088*k,.032*k]]}),ee(t?1500:5e3,rt(MT,kv,{transparent:!0,depthWrite:!1}),H.s2)}return ht>1&&(H.obl=A(vT,{...Mt,...y({gleb:null,szum:null,ziarno:0,A:new Re,B:new Re,C1:new Re,D1:new Re})},{defines:{KROKI:ht===3?t?44:84:t?44:96,...ht===3?{TORNADO:1}:{}}}),H.obl.m.uniforms.szum.value=c),H.t=0,H.sim=0,H.sila=0,H.x=0,H.wsp=Mt,H}function U(C){C.t=0,C.sim=0,C.popiol=0,C.hc=0,C.p?.zero(),C.info={},C.odczyt=null}function V(C,N){let B=o[C+"_"];l.zadana=N,B&&(B.sila=N)}function G(C,N,B){let it=C.wsp,lt=C.k,Lt=C.sila;if(C.x+=N,it.czas.value=C.x,it.oko.value.set(...B),l.blysk*=Math.exp(-N*9),lt==="tsunami"){let H=C.t>3400?0:58;C.sim=H;let ht=N*H;C.t+=ht,ht&&C.p.krok(ht,(_t,Mt)=>{_t.fala.value=Lt,_t.tt.value=Mt},t?8:12),it.S.value=C.p.tex}else if(lt==="wulkan"){C.sim=22,C.t+=N*22;let H=Nf(Lt),ht=Lt>2.2;C.hc+=((Lt<.05?.3:H)*(1-Math.exp(-C.t/170))-C.hc)*Math.min(1,N*1.6),C.popiol=Math.min(1,(C.popiol||0)+N*Math.max(0,Lt-2.5)*.012),it.popiol.value=C.popiol,it.moc.value=Math.min(1.5,Lt*.3),C.p.krok(N*22,(St,re)=>St.zr.value.set(...Uv(Lt,C.M,re)),t?8:14),it.S.value=C.p.tex;let _t=C.obl.m.uniforms,Mt=it.wiatr.value,rt=Math.max(.5,C.hc*.2+(C.hc>7?Math.min(1.05,.2+(C.t/1100)**.6)*C.hc*.7:0));if(_t.A.value.set(C.M.og[0],C.M.og[1],C.hc,rt),_t.B.value.set(Mt.z*.75,Mt.w*.75,Math.min(1.2,Lt*.3),Math.min(1,.16+Lt*.4)),_t.D1.value.set(C.y0,C.x,0,0),Lt>3.4&&Math.random()<N*(Lt-2.8)*.55){l.blysk=1.6;let St=C.hc*(.08+Math.random()*.55);_t.C1.value.set(C.M.og[0]+(Math.random()-.5)*St*.25+Mt.z*St*.1,C.y0+St,C.M.og[1]+(Math.random()-.5)*St*.25,0)}_t.C1.value.w=l.blysk}else{C.sim=1,C.t+=N;let H=150,ht=C.t%H/H,_t=-4.2+8.4*ht,Mt=C.obl.m.uniforms,rt=[_t,Math.sin(_t*.55)*.5+.2],St=Lt*ou(0,.045,ht)*ou(1,.965,ht),re=Oo(Lt)/1e3,Rt=[-4.2,Math.sin(-4.2*.55)*.5+.2];C.poz=rt,C.rc=re;let Pt=L(C,...rt);C.y=C.y==null||!N?Pt:C.y+(Pt-C.y)*Math.min(1,N*2),it.y0.value=C.y,it.slad.value.set(rt[0]-9*(rt[0]-Rt[0])/9,Rt[1]+(rt[1]-Rt[1])*0,rt[0],rt[1]),it.slad2.value.set(re,Math.min(1,Math.max(0,(Lt-30)/30))),it.v.value=St,Mt.A.value.set(rt[0],rt[1],re,St),Mt.B.value.set(.62,Math.min(1.2,Math.max(0,St-22)/55),-.16,.1),Mt.D1.value.set(C.y,0,0,0),Math.random()<N*.22&&(l.blysk=1.1,Mt.C1.value.set(rt[0]+(Math.random()-.5)*6,C.y+.9,rt[1]+(Math.random()-.5)*6,0)),Mt.C1.value.w=l.blysk}if(C.p&&C.x-(C.xo||0)>1.1&&!C.czyta&&N){C.xo=C.x,C.czyta=!0;let H=C.t;C.p.czytaj().then(ht=>{let _t=0,Mt=0,rt=0,St=(C.M.km/a)**2;for(let re=2;re<a-2;re++)for(let Rt=2;Rt<a-2;Rt++){let Pt=(re*a+Rt)*4,ee=C.w[((re+.5)/a*C.n|0)*C.n+((Rt+.5)/a*C.n|0)];if(ee>.5&&ht[Pt+3]>.3){_t+=St,lt==="tsunami"&&ee+ht[Pt]>Mt&&ht[Pt]>.3&&(Mt=ee+ht[Pt]);let $=Math.hypot(((Rt+.5)/a-.5)*C.M.km-C.M.og[0],(.5-(re+.5)/a)*C.M.km-C.M.og[1]);$>rt&&(rt=$)}}if(C.info={km:_t,mx:Math.max(C.info.mx||0,Mt),dal:rt,t:H},lt==="wulkan")for(let[re,Rt,Pt]of[["Pompeje",7.3,4.5],["Neapol",-11.8,-7]]){let ee=Math.round((Rt/C.M.km+.5)*a),$=Math.round((.5-Pt/C.M.km)*a),ot=ht[($*a+ee)*4+3]>.3;C.dot??={},H<40&&(C.dot={}),ot&&!C.dot[re]&&(C.dot[re]=H)}C.czyta=!1}).catch(()=>C.czyta=!1)}}function et(C,N){let B=C.wsp;if(!u)return;C.wsp.px.value=p*v/(2*Math.tan(N.fov*Math.PI/360));let it=new he().copy(N.projectionMatrix).invert();it.premultiply(new he().makeRotationFromQuaternion(N.quaternion)),B.odw.value.copy(it),s.setRenderTarget(u),s.clear(),s.render(C.niebo,N),s.render(C.s,N),C.s2.children.forEach((lt,Lt)=>lt.renderOrder=Lt),s.render(C.s2,N),C.obl&&(s.setRenderTarget(d),s.setClearColor(0,0),s.clear(),C.obl.m.uniforms.gleb.value=u.depthTexture,s.render(C.obl,N),s.setClearColor(0,1)),s.setRenderTarget(null),s.clear(),b.m.uniforms.a.value=u.texture,s.render(b,N),C.obl&&(x.m.uniforms.a.value=d.texture,s.render(x,N))}function X(C,N,B){f=C,p=N,v=B;let it=Math.max(2,C*B|0),lt=Math.max(2,N*B|0);if(u&&u.width===it&&u.height===lt)return;u?.dispose(),d?.dispose(),u=new $e(it,lt,{samples:t?2:4,depthTexture:new yi(it,lt,Zn)});let Lt=t?.42:.5;d=new $e(Math.max(2,it*Lt|0),Math.max(2,lt*Lt|0),{depthBuffer:!1}),S.m.uniforms.asp.value=C/N}return{rozgrzej:()=>Promise.all([S,b,x].map(C=>s.compileAsync(C,n))),zrodlo:Uv,MIEJSCA:Xi,st:l,cam:n,welon:S,rozmiar:X,wczytaj:E,wys:L,zeruj:U,rysuj:et,ruszaj:G,obiekt:C=>h?.k===C?h:null,ustawAkt:C=>{h=C},get akt(){return h},Plyn:So,T:Mo,klatka(C,N,B,it,lt,Lt,H){h=C;let ht=C.M,_t=10**(B-3),Mt=C.k==="tornado"&&C.poz?C.poz:ht.og,rt=lt+(1.36-lt)*ou(ht.L+.35,5.45,B);if(C.k==="tornado"){C.kx=C.kx??Mt[0];let ot=Math.min(1,N*1.2)||1;Math.abs(Mt[0]-C.kx)>2&&(C.kx=Mt[0],C.kz=Mt[1]),C.kx+=(Mt[0]-C.kx)*ot,C.kz=(C.kz??Mt[1])+(Mt[1]-(C.kz??Mt[1]))*ot}let St=C.k==="tornado"?C.kx:Mt[0],re=C.k==="tornado"?C.kz:Mt[1],Rt=L(C,St,re)*(C.k==="wulkan"?.3:1)+ht.oh*(1-ou(ht.L+.3,5.4,B))*(C.k==="wulkan"?.45+.55*Math.min(1,(C.hc||0)/26):1),Pt=Math.cos(rt),ee=[St+_t*Pt*Math.cos(it),Rt+_t*Math.sin(rt),re-_t*Pt*Math.sin(it)];C.k==="tornado"&&(ee[1]=Math.max(ee[1]-ht.oh*.8,0));let $=L(C,ee[0],ee[2])+(C.k==="tornado"?.035:.16);ee[1]<$&&(ee[1]=$),G(C,N,ee),n.fov=Lt,n.aspect=f/p,n.position.set(...ee),n.up.set(0,1,0),rt>1.3&&n.up.set(-Math.cos(it)*.3,1,Math.sin(it)*.3).normalize(),n.lookAt(St,Rt,re),n.near=C.k==="tornado"?.012:.05,n.far=Math.max(400,_t*4),H[0]||H[1]?n.setViewOffset(f,p,-H[0]*f,-H[1]*p,f,p):n.clearViewOffset(),n.updateProjectionMatrix(),n.updateMatrixWorld(),n.position.set(...ee),et(C,n)},rzut(C,N,B){let it=new z(C,N,B).project(n);return it.z>1||it.z<-1?null:[(it.x*.5+.5)*f,(.5-it.y*.5)*p,1]},welonRys(C,N){S.m.uniforms.moc.value=C,S.m.uniforms.czas.value=N,s.render(S,n)}}}var AT=s=>1950+s*5,Bv=Math.log(.001),ET=Math.log(2e6),RT=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Om=s=>{let t=Math.exp(Bv+s/65535*(ET-Bv));return t<.00101?0:t},Gv=(()=>{let s=Array.from({length:21},(e,n)=>.07*Math.exp(-n/2.2)+.26*Math.exp(-(((n-5)/2)**2))+.02*Math.exp(-(((n-9)/5)**2))),t=s.reduce((e,n)=>e+n);return s.map(e=>e/t)})();function Vv(s,t){let e=s.length/651,n=Float64Array.from(s,Om);return{n:e,P:n,W:t,p:(i,r,a)=>n[(i*31+r)*21+a],tfr:(i,r)=>t[(i*31+r)*4],mac:(i,r)=>t[(i*31+r)*4+1],mig:(i,r)=>t[(i*31+r)*4+2]}}function hf(s,t,e={}){let n=s.P.slice(t*31*21,(t+1)*31*21),i=n.slice();if(e.tfr==null&&e.dTfr==null&&e.mig==null)return n;for(let r=15;r<30;r++){let a=r*21,o=a+21,l=RT(2025,2035,AT(r)+2.5),c=s.mig(t,r)*5,u=e.mig!=null?c+(e.mig*5-c)*l:c,d=m=>Gv[m]+(m===1?Gv[0]*.5:0);for(let m=1;m<21;m++){let _=m<20?i[a+m-1]:i[a+21-2]+i[a+21-1],M=m<20?n[a+m-1]:n[a+21-2]+n[a+21-1],y=_>0?Math.max(0,i[o+m]-c*d(m)):0,A=i[o+m]-y;n[o+m]=Math.max(0,(_>0?M*y/_:0)+A+(u-c)*d(m))}let h=(s.mac(t,r)-2.5)/5,f=0,p=0;for(let m=3;m<10;m++){let _=Math.exp(-(((m-h)/1.13)**2)/2);f+=_*(i[a+m]+i[o+m]),p+=_*(n[a+m]+n[o+m])}let v=s.tfr(t,r),g=e.dTfr!=null?v+e.dTfr*(e.odRazu?Math.min(1,.5+(r-15)*.3):l):e.tfr!=null?v+(e.tfr-v)*l:v;n[o]=f>0?i[o]*(p/f)*(g/v):0}return n}var Cn=(s,t)=>{let e=0;for(let n=0;n<21;n++)e+=s[t*21+n];return e};function df(s,t){let e=t*21,n=Cn(s,t),i=0,r=0,a=0,o=0,l=0;for(let c=0;c<21;c++){let u=s[e+c];c>12?i+=u:c>3?r+=u:a+=u,o<n/2&&o+u>=n/2&&(l=(c+(n/2-o)/u)*5),o+=u}return{razem:n,starsi:i/n,naSeniora:r/i,mlodzi:a/n,mediana:l}}var lu=(s,t)=>{let e=Math.min(29.9999,Math.max(0,(t-1950)/5)),n=e|0,i=Cn(s,n),r=Cn(s,n+1);return i+(r-i)*(e-n)};var cu=Math.PI/180,ui=(s,t)=>[Math.cos(s*cu)*Math.cos(t*cu),Math.sin(s*cu),-Math.cos(s*cu)*Math.sin(t*cu)];var uu=(s,t,e)=>{let n=Math.acos(Math.max(-1,Math.min(1,s[0]*t[0]+s[1]*t[1]+s[2]*t[2]))),i=Math.sin(n);if(i<1e-7)return s;let r=Math.sin((1-e)*n)/i,a=Math.sin(e*n)/i;return[0,1,2].map(o=>s[o]*r+t[o]*a)};function Hv(s,t,e){let n=Array(s).fill(1/0),i=Array(s).fill(-1),r=Array(s).fill(!1);for(n[e]=0;;){let a=-1;for(let o=0;o<s;o++)!r[o]&&n[o]<1/0&&(a<0||n[o]<n[a])&&(a=o);if(a<0)return{D:n,P:i};r[a]=!0;for(let[o,l,c]of t[a])n[a]+l<n[o]&&(n[o]=n[a]+l,i[o]=[a,c])}}var Wv=s=>2*s/204+4;var CT=`uniform vec2 ekran;uniform float grub,moc,prog,czas,fala;attribute vec3 a,b;attribute vec4 kol;attribute vec2 inf;varying vec4 vK;varying float vU,vB;
void main(){vK=kol;vU=inf.x+position.x*.02;vB=position.y;mat4 M=projectionMatrix*modelViewMatrix;vec4 A=M*vec4(a,1.),B=M*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*ekran;d=length(d)>1e-4?normalize(d):vec2(1.,0.);vec4 p=mix(A,B,position.x);p.xy+=vec2(-d.y,d.x)*position.y*grub/ekran*p.w;gl_Position=p;if(inf.y<prog||kol.a<=0.)gl_Position=vec4(3.);}`,PT="precision mediump float;uniform float moc,czas,fala;varying vec4 vK;varying float vU,vB;void main(){float f=fala>0.?.55+2.2*pow(fract(vU*.32-czas*.22),14.):1.;gl_FragColor=vec4(vK.rgb*f,vK.a*moc*(1.-vB*vB*.4));}",zT=`uniform sampler2D fk;uniform float moc,jest;attribute vec3 n;attribute vec2 dane;varying vec3 vK;
void main(){vec4 f=texelFetch(fk,ivec2(int(dane.y+.5),0),0);float p=dane.x*f.r;vec3 e=normalize(vec3(n.z,0.,-n.x)+1e-6),q=cross(n,e);float h=.00042*pow(max(p,0.),.6)*moc;float s=.0021*smoothstep(0.,.4,p);vec3 P=n*(1.0005+h*position.y)+(e*position.x+q*position.z)*s*(1.+h*position.y);
 float z=log2(max(f.g,.01));vec3 k=vec3(1.,.70,.10);k=z<0.?mix(k,vec3(.12,.42,1.),clamp(-z*1.25,0.,1.)):mix(k,vec3(1.,.10,.05),clamp(z*.72,0.,1.));float gl=.34+.66*pow(position.y,.8);gl*=mix(1.,normal.x+normal.z>.5?.72:normal.y>.5?1.25:1.,.8);gl*=mix(.42+.58*f.b,1.,1.-jest);vK=k*gl;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);if(p<=.02||moc<.01)gl_Position=vec4(3.);}`,IT="uniform float czas,moc,prog,px,wys;attribute vec3 a,b;attribute vec4 los;varying float vA;void main(){float w=acos(clamp(dot(a,b),-1.,1.)),t=fract(los.x+czas*.0235*los.y/max(w,.02)),s=max(sin(w),1e-4);vec3 p=(a*sin((1.-t)*w)+b*sin(t*w))/s;p=normalize(p)*(1.0015+(.006+.05*w/3.14)*4.*t*(1.-t));vA=smoothstep(0.,.04,t)*smoothstep(1.,.96,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=los.w*px;if(los.z<prog)gl_Position=vec4(3.);}",LT="uniform float px,moc;attribute vec4 kol;attribute float roz;varying vec4 vK;void main(){vK=kol;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=roz*px;if(kol.a<=0.)gl_Position=vec4(3.);}",DT="precision mediump float;uniform float moc;varying vec4 vK;void main(){float r=length(gl_PointCoord*2.-1.);float a=smoothstep(1.,.7,r);if(a<.02)discard;gl_FragColor=vec4(vK.rgb,vK.a*a*moc);}",To=[["suez","Suez",30.5,32.45],["panama","Panama",9,-79.7],["malakka","Malakka",3,100.9],["gibraltar","Gibraltar",35.95,-5.5],["ormuz","Ormuz",26.4,56.3]],wo=[["Szanghaj","Gda\u0144sk",[31,122.3],[54.5,18.9]],["Szanghaj","Rotterdam",[31,122.3],[52,3.9]],["Szanghaj","Nowy Jork",[31,122.3],[40.4,-73.8]],["Zatoka Perska","Rotterdam",[27,50.4],[52,3.9]],["Szanghaj","Los Angeles",[31,122.3],[33.7,-118.4]],["Santos","Szanghaj",[-24.2,-46.2],[31,122.3]],["Houston","Tokio",[29.2,-94.5],[35.1,139.8]],["Bombaj","Pireus",[18.9,72.6],[37.8,23.5]]],Ao=[["Morze Czerwone",21,38.2],["P\xF3\u0142nocny Atlantyk",46,-35],["Po\u0142udniowy Atlantyk",-6,-27],["Pacyfik",36,180],["Cie\u015Bnina Luzon",20.6,120.8]],Gm=[["Warszawa","Nowy Jork"],["Warszawa","Bombaj"],["Nowy Jork","Tokio"],["S\xE3o Paulo","Kapsztad"],["Singapur","Tokio"]],Xv=25.93,ff=[1,.77,.14],pf=[1,.2,.1],Bm=[.96,.93,.86];function qv(s,t,e){let n=new Ui,i={tryb:null,moc:{ludzie:0,loty:0,statki:0,kable:0},t:0,prog:0,mapa:0},r={value:new ct(1,1)},a={value:0},o=null,l=null,c=M=>Object.fromEntries(Object.entries(M).map(([y,A])=>[y,{value:A}])),u=(M,y,A=5)=>(M.frustumCulled=!1,M.renderOrder=A,M.userData.k=y,n.add(M),M),d=new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]);function h(M,y,A,b={}){let x=new ss;x.setAttribute("position",new de(d,3)),x.setIndex([0,1,2,0,2,3]);for(let[L,O]of[["a",3],["b",3],["kol",4],["inf",2]])x.setAttribute(L,new yn(new Float32Array(M*O),O));x.instanceCount=0;let S=u(new Te(x,new Je({vertexShader:CT,fragmentShader:PT,uniforms:{...c({grub:A,moc:0,prog:0,fala:b.fala?1:0}),ekran:r,czas:a},transparent:!0,depthWrite:!1,side:pn,blending:b.dodaj?rs:zs})),y,b.ro),R=0,E=x.attributes;return S.grub=A,S.zero=()=>{R=0,x.instanceCount=0},S.dodaj=(L,O,U,V=0,G=1e6)=>{R>=M||(E.a.array.set(L,R*3),E.b.array.set(O,R*3),E.kol.array.set(U,R*4),E.inf.array[R*2]=V,E.inf.array[R*2+1]=G,x.instanceCount=++R)},S.gotowe=()=>{for(let L in E)E[L].needsUpdate=!0},S}function f(M,y,A=7){let b=new fe;for(let[S,R]of[["position",3],["kol",4],["roz",1]])b.setAttribute(S,new de(new Float32Array(M*R),R));let x=u(new Xn(b,new Je({vertexShader:LT,fragmentShader:DT,uniforms:c({px:1,moc:0}),transparent:!0,depthWrite:!1})),y,A);return x.ustaw=(S,R,E,L,O=1.002)=>{b.attributes.position.array.set(R.map(U=>U*O),S*3),b.attributes.kol.array.set(E,S*4),b.attributes.roz.array[S]=L},x.gotowe=()=>{for(let S in b.attributes)b.attributes[S].needsUpdate=!0},x}let p=(M,y)=>M.map(A=>A*y),v=()=>new Promise(M=>setTimeout(M,0)),g=(M,y=1.0013)=>{let A=[],b=[];for(let x=0;x<M.length;x+=2)M[x]===32767?(A.push([b,M[x+1]]),b=[]):b.push(ui(M[x]/360,M[x+1]/180));return A};async function m(){return l??=(async()=>{let M=async(I,j)=>{let ut=await fetch("ludzie/"+I);if(!ut.ok)throw Error("Brak pliku "+I);return j==="j"?ut.json():ut.arrayBuffer()},y=(I,j)=>new j(I),[A,b,x,S,R,E,L,O,U,V,G,et,X,C]=await Promise.all([M("wiek.bin"),M("wsk.bin"),M("kraje.json","j"),M("komorki.bin"),M("granice.bin"),M("granice.json","j"),M("woda.json","j"),M("loty.bin"),M("lotniska.json","j"),M("kable.bin"),M("kable.json","j"),M("szlaki.bin"),M("porty.json","j"),fetch("ludzie/kraje.png").then(I=>I.blob()).then(I=>createImageBitmap(I,{colorSpaceConversion:"none"}))]),N=Vv(y(A,Uint16Array),y(b,Float32Array)),B={D:N,kraje:x};{let I=new OffscreenCanvas(C.width,C.height),j=I.getContext("2d",{willReadFrequently:!0});j.drawImage(C,0,0);let ut=j.getImageData(0,0,C.width,C.height).data;B.kto=(ft,Ht)=>{for(let zt=0;zt<5;zt++)for(let pe=-zt;pe<=zt;pe++)for(let It=-zt;It<=zt;It++){if(Math.max(Math.abs(pe),Math.abs(It))!==zt)continue;let me=Math.min(C.height-1,Math.max(0,(90-ft)/180*C.height+pe|0)),Ae=(((Ht+180)/360*C.width+It|0)+C.width)%C.width,Se=ut[(me*C.width+Ae)*4];if(Se)return Se-1}return-1}}let it=S.byteLength/7,lt=new Int16Array(S,0,it),Lt=new Int16Array(S,it*2,it),H=new Uint16Array(S,it*4,it),ht=new Uint8Array(S,it*6,it),_t=t?Math.min(16e3,it):it,Mt=new Mi(2,1,2).translate(0,.5,0),rt=new ss,St=new Float32Array(_t*3),re=new Float32Array(_t*2);for(let I=0;I<_t;I++)St.set(ui(lt[I]/360,Lt[I]/180),I*3),re[I*2]=Om(H[I]),re[I*2+1]=ht[I];rt.setAttribute("position",Mt.attributes.position),rt.setAttribute("normal",Mt.attributes.normal),rt.setIndex(Array.from(Mt.index.array).filter((I,j)=>j<18||j>=24)),rt.setAttribute("n",new yn(St,3)),rt.setAttribute("dane",new yn(re,2)),rt.instanceCount=_t;let Rt=new rn(new Float32Array(256*4),256,1,hn,on);B.fk=Rt,B.slupy=u(new Te(rt,new Je({vertexShader:zT,fragmentShader:"precision mediump float;varying vec3 vK;void main(){gl_FragColor=vec4(vK,1.);}",uniforms:c({fk:Rt,moc:0,jest:0})})),"ludzie",2),await v();let Pt=new Int16Array(R),ee=[];{let I=null;for(let j=0;j<Pt.length;j+=2){if(Pt[j]===32767){I=null;continue}let ut=ui(Pt[j+1]/360,Pt[j]/180);I&&ee.push([I,ut,j/2]),I=ut}}let $=h(ee.length,"mapa",.8,{ro:1});for(let[I,j]of ee)$.dodaj(p(I,1.0011),p(j,1.0011),[...Bm,.34]);$.gotowe();let ot=h(6e3,"ludzie",t?1.6:2.2,{ro:6});B.zaznacz=I=>{ot.zero();let j=E[I];if(I>=0&&j)for(let[ut,ft,Ht]of ee)Ht>=j[0]&&Ht<j[1]&&ot.dodaj(p(ut,1.0016),p(ft,1.0016),[1,1,1,.95]);ot.gotowe()},await v();let xt=new Uint16Array(O,0,2),yt=xt[0],mt=xt[1],Zt=new Int16Array(O,4,yt*2),kt=new Uint16Array(O,4+yt*4,mt*2),ae=new Uint8Array(O,4+yt*4+mt*4,mt),ue=Array.from({length:yt},(I,j)=>ui(Zt[j*2]/360,Zt[j*2+1]/180)),Me=t?2600:9e3,k=t?9:14,De=h(Me*k,"loty",t?.8:.75,{dodaj:!0,ro:5});for(let I=0;I<Me;I++){let j=ue[kt[I*2]],ut=ue[kt[I*2+1]],ft=Math.acos(Math.max(-1,Math.min(1,j[0]*ut[0]+j[1]*ut[1]+j[2]*ut[2]))),Ht=It=>p(uu(j,ut,It),1.0015+(.006+.05*ft/3.14)*4*It*(1-It)),zt=(t?.16:.085)+Math.min(.1,ae[I]*.008),pe=Ht(0);for(let It=1;It<=k;It++){let me=Ht(It/k);De.dodaj(pe,me,[1,.62,.16,zt],0,Math.min(kt[I*2],kt[I*2+1])),pe=me}}De.gotowe(),B.luki=De,await v();{let I=t?2600:9500,j=new fe,ut=new Float32Array(I*3),ft=new Float32Array(I*3),Ht=new Float32Array(I*4);for(let zt=0;zt<I;zt++){let pe=zt<mt?zt:Math.random()*3e3|0,It=Math.random()<.5?0:1,me=kt[pe*2+It],Ae=kt[pe*2+1-It];ut.set(ue[me],zt*3),ft.set(ue[Ae],zt*3),Ht.set([Math.random(),.92+Math.random()*.16,Math.min(me,Ae),1.5+Math.random()*.9],zt*4)}j.setAttribute("position",new de(ut,3)),j.setAttribute("a",new de(ut,3)),j.setAttribute("b",new de(ft,3)),j.setAttribute("los",new de(Ht,4)),B.sam=u(new Xn(j,new Je({vertexShader:IT,fragmentShader:"precision mediump float;uniform float moc;varying float vA;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(1.,.97,.88,vA*moc*smoothstep(1.,.5,r));}",uniforms:{...c({moc:0,prog:0,px:1}),czas:a},transparent:!0,depthWrite:!1})),"loty",6)}let ge=f(yt,"loty");B.lotn=I=>{for(let j=0;j<yt;j++)ge.ustaw(j,ue[j],j<I?[...pf,1]:[...ff,j<120?.95:.5],j<I?8:j<40?5:j<300?3.2:1.8,j<I?1.004:1.002);ge.gotowe(),B.luki.material.uniforms.prog.value=B.sam.material.uniforms.prog.value=I},B.lotn(0),B.LV=Zt,B.nazL=U;let Ie=Array.from({length:yt},()=>[]);for(let I=0;I<mt;I++)Ie[kt[I*2]].push(kt[I*2+1]),Ie[kt[I*2+1]].push(kt[I*2]);let At=U.at(-1)[1],Ne={};B.siecLotow=I=>Ne[I]??=(()=>{let j=0;for(let It=0;It<mt;It++)Math.min(kt[It*2],kt[It*2+1])>=I&&j++;let ut=new Int32Array(yt).fill(-1),ft=(It,me,Ae)=>{let Se=[It];ut[It]=0,me[It]=1;let Ee=0;for(let Ue=0;Ue<Se.length;Ue++)for(let T of Ie[Se[Ue]])T>=I&&!me[T]&&(me[T]=1,ut[T]=ut[Se[Ue]]+1,Ae&&(Ee+=ut[T]),Se.push(T));return[Se.length,Ee/Math.max(1,Se.length-1)]},Ht=new Uint8Array(yt),zt=0;for(let It=I;It<yt;It++)Ht[It]||(zt=Math.max(zt,ft(It,Ht)[0]));let pe=At>=I?ft(At,new Uint8Array(yt),1):null;return{strata:1-j/mt,odciete:yt-I-zt,waw:pe&&{ile:pe[0]-1,sr:pe[1]}}})(),await v();let Vt=g(new Int16Array(et)),ne=Vt.reduce((I,j)=>I+j[0].length,0),P=h(ne,"statki",.8,{ro:3});for(let[I,j]of Vt)for(let ut=1;ut<I.length;ut++)P.dodaj(p(I[ut-1],1.0012),p(I[ut],1.0012),[.5,.72,.85,[.34,.2,.12][j]]);P.gotowe();let w=f(X.length,"statki",4);X.forEach(([I,j,ut],ft)=>w.ustaw(ft,ui(I,j),[.62,.8,.9,.75],ut<5?3.4:2.2)),w.gotowe();let W=new Worker("trasy.js"),dt=new Map,at=0;W.onmessage=({data:{id:I,t:j}})=>{dt.get(I)[0](j),dt.delete(I)},W.onerror=I=>{for(let j of dt.values())j[1](Error("Trasy: "+I.message));dt.clear()},W.postMessage({wod:L});let Tt=h(6e3,"statki",t?2:2.6,{ro:6}),Ct=h(6e3,"statki",t?1:1.3,{ro:5}),nt=f(500,"statki",8),st=f(5,"statki",9),Y={};B.dni=I=>I/Xv/24;let Xt=[],D=0,Q=[],vt=(I,j,ut)=>Y[I+"|"+j.join()+ut]??=new Promise((ft,Ht)=>{dt.set(++at,[ft,Ht]),W.postMessage({id:at,A:wo[I][2],Z:wo[I][3],zamk:j,arktyka:ut})}),bt=(I,j)=>Promise.all(wo.map((ut,ft)=>vt(ft,I,j)));Q.push(...await bt([],!1)),B.bazaR=Q,B.statki=async I=>{let j=++D,ut=await bt(To.filter((ft,Ht)=>I>>Ht&1).map(ft=>ft[0]),!!(I&32));if(j===D)return Xt=ut,Tt.zero(),Ct.zero(),ut.forEach((ft,Ht)=>{let zt=!ft||Math.abs(ft.km-Q[Ht].km)>60,pe=(It,me,Ae)=>{let Se=me.map(Ue=>ui(...Ue)),Ee=0;for(let Ue=1;Ue<Se.length;Ue++)It===Ct&&Ue%2||It.dodaj(p(Se[Ue-1],1.0018),p(Se[Ue],1.0018),Ae,Ee+=.1)};zt&&pe(Ct,Q[Ht].p,[...Bm,.55]),ft&&pe(Tt,ft.p,zt?[...pf,1]:[...ff,.9])}),Tt.gotowe(),Ct.gotowe(),To.forEach(([,,ft,Ht],zt)=>st.ustaw(zt,ui(ft,Ht),I>>zt&1?[...pf,1]:[...ff,1],I>>zt&1?15:10,1.003)),st.gotowe(),B.wynikR=ut,ut},B.plyn=I=>{let j=0;for(let ut of Xt){if(!ut)continue;ut.w??=ut.p.map(zt=>ui(...zt));let ft=ut.w.length-1,Ht=Math.max(2,Math.round(ut.km/1500));for(let zt=0;zt<Ht&&j<500;zt++,j++){let pe=(zt/Ht+I*Xv*12/ut.km)%1*ft,It=Math.min(ft-1,pe|0);nt.ustaw(j,uu(ut.w[It],ut.w[It+1],pe-It),[1,1,1,1],5,1.0024)}}for(;j<500;j++)nt.ustaw(j,[0,1,0],[0,0,0,0],0);nt.gotowe()},await B.statki(0),bt(["suez"],!1).catch(()=>0);let wt=g(new Int16Array(V)),Dt=wt.reduce((I,j)=>I+j[0].length,0),le=h(Dt,"kable",t?1.3:1.5,{fala:!0,ro:5}),gt=f(G.wezly.length,"kable"),xe=h(3e3,"kable",t?2.6:3.4,{ro:6,fala:!0}),te=f(Ao.length,"kable",9),Ft=G.kr.filter(I=>I[3]>=0),be=I=>G.wezly.findIndex(j=>j[0]===I);G.wezly.forEach((I,j)=>gt.ustaw(j,ui(I[1],I[2]),j<G.ile?[...Bm,.95]:[1,1,1,0],4.5)),gt.gotowe();let je=null;B.systemy=G.nazwy.length;let zn=[[1,.72,.16],[.35,.8,1],[1,.45,.3],[.62,.95,.6],[.93,.9,.82]];B.kable=I=>{le.zero(),xe.zero();let j=0,ut=new Set;wt.forEach(([It],me)=>{let[,,,Ae,Se]=Ft[me],Ee=!!(Se&I);Ee&&(j++,ut.add(Ae));let Ue=me*.37;for(let T=1;T<It.length;T++)le.dodaj(p(It[T-1],1.0014+Ae%9*1e-4),p(It[T],1.0014+Ae%9*1e-4),Ee?[.75,.1,.06,.5]:[...zn[Ae%5],.8],Ue+=.02)});let ft=G.wezly.map(()=>[]);G.kr.forEach(([It,me,Ae,,Se],Ee)=>{Se&I||(ft[It].push([me,Ae,Ee]),ft[me].push([It,Ae,Ee]))});let Ht=Gm.map(([It,me])=>{let{D:Ae,P:Se}=Hv(G.wezly.length,ft,be(It)),Ee=be(me);if(!isFinite(Ae[Ee]))return null;let Ue=[];for(let T=Ee;Se[T]!==-1;T=Se[T][0])Ue.push(Se[T][1]);return{ms:Wv(Ae[Ee]),kr:Ue}});je??=Ht;let zt=new Set(Ht.flatMap((It,me)=>It&&Math.abs(It.ms-je[me].ms)>1?It.kr:[])),pe=-1;return G.kr.forEach((It,me)=>{if(It[3]>=0&&pe++,!!zt.has(me))if(It[3]>=0){let Ae=wt[pe][0],Se=0;for(let Ee=1;Ee<Ae.length;Ee++)xe.dodaj(p(Ae[Ee-1],1.0028),p(Ae[Ee],1.0028),[1,1,1,.95],Se+=.02)}else{let Ae=ui(...G.wezly[It[0]].slice(1)),Se=ui(...G.wezly[It[1]].slice(1)),Ee=16;for(let Ue=0;Ue<Ee;Ue++)xe.dodaj(p(uu(Ae,Se,Ue/Ee),1.0028),p(uu(Ae,Se,(Ue+1)/Ee),1.0028),[1,1,1,.7],Ue*.02)}}),le.gotowe(),xe.gotowe(),Ao.forEach(([,It,me],Ae)=>te.ustaw(Ae,ui(It,me),I>>Ae&1?[...pf,1]:[...ff,0],16,1.004)),te.gotowe(),{wyn:Ht,baza:je,systemy:ut.size,odcinki:j}},B.kable(0);let Ns=N.n,ii=Array.from({length:Ns},(I,j)=>hf(N,j)),dr=I=>{let j=new Float64Array(651);for(let ut of I)for(let ft=0;ft<j.length;ft++)j[ft]+=ut[ft];return j},$r=dr(ii),Jr=ii.map(I=>Cn(I,15)),Hn=ii;B.ONZ=I=>I<0?$r:ii[I],B.licz=(I,j,ut)=>j==null&&ut==null?(Hn=ii,B.ONZ(I)):I<0?(Hn=ii.map((ft,Ht)=>hf(N,Ht,{tfr:j})),dr(Hn)):(Hn=ii.slice(),Hn[I]=hf(N,I,{tfr:j,mig:ut})),B.rok=(I,j)=>{let ut=Rt.image.data;for(let ft=0;ft<Ns;ft++){let Ht=lu(Hn[ft],I)/Jr[ft];ut[ft*4]=Ht,ut[ft*4+1]=Ht,ut[ft*4+2]=j===ft?1:0}Rt.needsUpdate=!0,B.slupy.material.uniforms.jest.value=j>=0?1:0},B.rok(2025,-1);for(let I of n.children)I.visible=!0;let J=n.visible;return n.visible=!0,await e?.(n),n.visible=J,o=B,B})().catch(M=>{throw l=null,M})}function _(M,y,A,b,x){i.pauza||(a.value+=M),r.value.set(A*x,b*x);let S=0;for(let E in i.moc){let L=i.tryb===E&&o?1:0;i.moc[E]+=(L-i.moc[E])*(1-Math.exp(-M*(L?2.6:6))),i.moc[E]<.004&&!L&&(i.moc[E]=0),S=Math.max(S,i.moc[E])}let R=i.tryb?1:0;if(i.mapa+=(R-i.mapa)*(1-Math.exp(-M*3)),n.visible=S>0&&y.visible,!!n.visible){n.position.copy(y.position),n.scale.copy(y.scale),n.quaternion.copy(y.quaternion);for(let E of n.children){let L=E.userData.k,O=L==="mapa"?S:i.moc[L],U=E.material.uniforms;E.visible=O>.004,U.moc.value=O,U.px&&(U.px.value=x),E.grub&&(U.grub.value=E.grub*x)}i.moc.statki>0&&(i.pauza||(i.t+=M),o.plyn(i.t))}}return{gr:n,st:i,wczytaj:m,klatka:_,get dane(){return o},miary:df,przy:lu,suma:Cn}}var{AU:Eo,PC:mf,RAD:Gn}=ea,du=mf*1e3,qe=s=>new z(...s),Vm=Math.log10,Ge=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),us={blending:rs,transparent:!0,depthWrite:!1},Pn={slonce:{n:"S\u0142o\u0144ce",R:6957e5,ob:609,b:[286.13,63.87],k:[1,.86,.6]},merkury:{n:"Merkury",R:2439700,ob:1407.6,b:[281,61.4],k:[.78,.7,.62]},wenus:{n:"Wenus",R:6051800,ob:-5832,b:[272.8,67.2],k:[1,.88,.64]},ziemia:{n:"Ziemia",R:6371e3,k:[.45,.68,1]},mars:{n:"Mars",R:3389500,ob:24.62,b:[317.7,52.9],k:[1,.5,.3]},jowisz:{n:"Jowisz",R:69911e3,ob:9.93,b:[268.06,64.5],k:[.95,.78,.58]},saturn:{n:"Saturn",R:58232e3,ob:10.66,b:[40.59,83.54],k:[.95,.85,.6]},uran:{n:"Uran",R:25362e3,ob:-17.24,b:[257.31,-15.18],k:[.6,.88,.92]},neptun:{n:"Neptun",R:24622e3,ob:16.11,b:[299.4,42.95],k:[.4,.55,1]},ksiezyc:{n:"Ksi\u0119\u017Cyc",R:1737400,k:[.85,.84,.8]}},fu=Object.keys(Pn),ar=s=>qe(Pi(s)),gf=(s,t)=>{let e=t.clone().normalize(),n=new z().crossVectors(s,e).normalize(),i=new z().crossVectors(e,n);return new Xe().setFromRotationMatrix(new he().makeBasis(i,e,n))},NT=new Xe,pu=gf(ar(Yi),ar(ps)),xf=gf(ar([1,0,0]),ar(mr([0,0,1]))),UT=(s,t)=>gf(ar(ms(s+90,0)),ar(ms(s,t)));async function jv(s,t,e,n){let i=new ru({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1});i.autoClear=!1,i.setClearColor(0,1);let r=i.capabilities.maxTextureSize,a=Math.min(8,i.capabilities.getMaxAnisotropy()),o=new nn(42,1,.01,2e3),l=new rn(new Uint8Array([0,0,0,255]),1,1);l.needsUpdate=!0;let c=0,u=0;async function d(J,I=!0){u++;let j=await fetch("mapy/"+J+".webp");if(!j.ok)throw Error("Brak mapy "+J);let ut=await createImageBitmap(await j.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),ft=new Ye(ut);return ft.flipY=!1,ft.colorSpace=I?vn:wi,ft.anisotropy=a,ft.wrapS=Qi,ft.generateMipmaps=!0,ft.minFilter=jn,ft.needsUpdate=!0,i.initTexture(ft),c++,n?.(c/u),ft}let h=(J,I,j,ut={})=>new Je({vertexShader:J,fragmentShader:I,uniforms:j,...ut}),f=J=>Object.fromEntries(Object.entries(J).map(([I,j])=>[I,{value:j}])),p=new Es(1,e?96:160,e?64:100),v=new Dn(2,2),g=new Es(10,32,16),m=e?1024:2048,_=new $e(m,m,{generateMipmaps:!0,minFilter:jn,anisotropy:a,depthBuffer:!1});{let J=new en,I=new Te(v,h(Um,mv,{},{depthTest:!1,blending:ei}));I.frustumCulled=!1,J.add(I),i.setRenderTarget(_),i.render(J,o),i.setRenderTarget(null),I.material.dispose()}let M=new ye().setFromMatrix4(new he().makeRotationFromQuaternion(pu.clone().invert())),y=new z(-8.2,.02,0),A=f({mapa:_.texture,oko:y.clone(),uklad:M,sila:1,ziarno:0,surowe:!1}),b=h(km,gv,A,{side:fn,depthTest:!1,depthWrite:!1,defines:{KROKI:e?34:56}}),x=new Te(g,b),S=new en;x.frustumCulled=!1,S.add(x);let R=new rr(e?768:1280,{type:Rn,generateMipmaps:!1}),E=new Ps(.1,100,R);b.defines.KROKI=120,A.surowe.value=!0,E.update(i,S),A.surowe.value=!1,b.defines.KROKI=e?34:56,b.needsUpdate=!0;let L=f({kub:R.texture,moc:1}),O=new en,U=new Te(g,h(km,xv,L,{side:fn,depthTest:!1,depthWrite:!1,transparent:!0,blending:tr,blendSrc:Xr,blendDst:nr}));U.frustumCulled=!1,O.add(U);let V=new $e(4,4,{depthBuffer:!1}),G=new en,et=new Te(v,h(Um,"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);}",f({t:V.texture}),{depthTest:!1,depthWrite:!1}));et.frustumCulled=!1,G.add(et);let X=(J,I)=>{let j=new Float32Array(J*3),ut=new Float32Array(J*3),ft=new Float32Array(J);for(let zt=0;zt<J;zt++){let[pe,It,me]=I(zt);j.set(pe,zt*3),ut.set(It,zt*3),ft[zt]=me}let Ht=new fe;return Ht.setAttribute("position",new de(j,3)),Ht.setAttribute("kolor",new de(ut,3)),Ht.setAttribute("roz",new de(ft,1)),Ht},C=7,N=()=>(C=C*16807%2147483647,C/2147483647),B=()=>Math.sqrt(-2*Math.log(N()+1e-9))*Math.cos(6.2832*N()),it=(J,I,j)=>{let ut=new Xn(J,h(yv,cf,f({oko:new z,px:1,moc:1,skala:1,maks:j}),{...us,depthTest:!1}));return ut.frustumCulled=!1,I.add(ut),ut},lt=new en,Lt=it(X(e?28e3:7e4,()=>{let J,I;for(;;){if(J=-Math.log(1-N())*4.6,J>16)continue;I=N()*6.2832;let zt=I+Math.log(Math.max(J,.3)/4)/Math.tan(.27),pe=Math.pow(.5+.5*Math.cos(2*zt+.55),3)+.55*Math.pow(.5+.5*Math.cos(2*zt+3.69),5);if(N()<.1+pe||J<2.4)break}let j=N(),ut=J<3||N()<.45,ft=ut?[1,.78,.52]:[.6,.76,1],Ht=.1+.5*j**5;return[[J*Math.cos(I)+B()*.22,B()*(.09+(J<2.6?.4*(1-J/2.6):0)),-(J*Math.sin(I))+B()*.22],ft.map(zt=>zt*Ht),.35+1.4*j**8]}),lt,14);Lt.quaternion.copy(pu),Lt.material.vertexShader=Lt.material.vertexShader.replace("viewMatrix*vec4(d,0.)","viewMatrix*vec4(mat3(modelMatrix)*d,0.)");let H=new en,ht=[],_t=new Dr(new Dn(1,1),h("varying vec2 vUv;varying vec3 vC;attribute vec3 kol;void main(){vUv=uv;vC=kol;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*instanceMatrix*vec4(position,1.);}","precision mediump float;varying vec2 vUv;varying vec3 vC;uniform float moc;void main(){float r=length(vUv*2.-1.);if(r>1.)discard;gl_FragColor=vec4(vC*(exp(-r*4.5)*.75+exp(-r*16.)*.8)*(1.-r)*moc,1.);}",f({moc:1}),{...us,depthTest:!1,side:pn}),e?500:1100);{let J=new Float32Array(_t.count*3),I=new Oe;for(let j=0;j<_t.count;j++){let ut=qe([B(),B(),B()]).normalize(),ft=.035+.22*N()**9;I.position.copy(ut).multiplyScalar(8),I.lookAt(0,0,0),I.rotateZ(N()*6.3),I.scale.set(ft,ft*(.22+.7*N()),1),I.updateMatrix(),_t.setMatrixAt(j,I.matrix);let Ht=N(),zt=.25+.75*N()**2;J.set([zt*(.7+.3*Ht),zt*.75,zt*(1-.45*Ht)],j*3)}_t.geometry.setAttribute("kol",new yn(J,3)),_t.frustumCulled=!1,H.add(_t)}let Mt=ar(ms(10.68,41.27)).multiplyScalar(780*du),rt=new Te(new Dn(1,1),h("varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*modelMatrix*vec4(position,1.);}","precision mediump float;uniform sampler2D t;uniform float moc;varying vec2 vUv;void main(){vec4 c=texture2D(t,vUv);float r=length(vUv-.5)*36.;vec3 k=c.rgb*(1.-c.a*.6)*2.4+vec3(1.,.78,.5)*exp(-r*.8)*1.3;gl_FragColor=vec4(k*moc*smoothstep(18.,13.,r),1.);}",f({t:_.texture,moc:1}),{...us,depthTest:!1,side:pn}));rt.frustumCulled=!1,H.add(rt);let St=t.gwiazdy,re=St.length/5,Rt=new Float32Array(re*3),Pt=new Float32Array(re),ee=new Float32Array(re);for(let J=0;J<re;J++)Rt.set(Pi(mr([St[J*5],St[J*5+1],St[J*5+2]])),J*3),Pt[J]=St[J*5+3],ee[J]=St[J*5+4];let $=new fe;$.setAttribute("position",new de(Rt,3)),$.setAttribute("mag",new de(Pt,1)),$.setAttribute("ci",new de(ee,1));let ot=new en,xt=new Xn($,h(vv,_v,f({zero:2.2,oko:new z,px:1,moc:1}),{...us,depthTest:!1}));xt.frustumCulled=!1,ot.add(xt);let yt=new en,mt=(J,I)=>{let j=new fe,ut=[0,1,2,3].map(()=>new Float32Array(J));for(let Ht=0;Ht<J;Ht++)I(Ht).forEach((zt,pe)=>ut[pe][Ht]=zt);j.setAttribute("position",new de(new Float32Array(J*3),3)),["a","faza","wys","jas"].forEach((Ht,zt)=>j.setAttribute(Ht,new de(ut[zt],1)));let ft=new Xn(j,h(Mv,cf,f({oko:new z,px:1,moc:1,skala:1,lata:0}),{...us,depthTest:!1}));return ft.frustumCulled=!1,yt.add(ft),ft},Zt=mt(e?3500:8e3,()=>{let J;do J=2.75+B()*.33;while(J<2.06||J>3.4||[2.5,2.82,2.96].some(I=>Math.abs(J-I)<.022));return[J,N()*6.2832,B()*.09*J,.8*N()**5]}),kt=mt(e?3500:9e3,()=>{let J=42.5+B()*3.6+(N()<.15?N()*25:0);return[Math.max(33,J),N()*6.2832,B()*.09*J,.7*N()**5]}),ae=it(X(e?5e3:12e3,()=>{let J=qe([B(),B(),B()]).normalize(),I=2500*Math.exp(N()*3.6),j=N();return[[J.x*I,J.y*I,J.z*I],[.5,.62,.8].map(ut=>ut*(.16+.5*j**6)),1]}),yt,1),ue=(J,I,j={})=>{let ut=new fe,ft=new Float32Array(J*6),Ht=new Float32Array(J*6),zt=new Float32Array(J*2),pe=new Float32Array(J*2),It=[];for(let Ae=0;Ae<J;Ae++)if(zt[Ae*2]=-1,zt[Ae*2+1]=1,Ae<J-1){let Se=Ae*2;It.push(Se,Se+1,Se+2,Se+1,Se+3,Se+2)}ut.setAttribute("position",new de(ft,3)),ut.setAttribute("nast",new de(Ht,3)),ut.setAttribute("bok",new de(zt,1)),ut.setAttribute("udz",new de(pe,1)),ut.setIndex(It);let me=new Te(ut,h(Sv,bv,f({oko:new z,skala:1,grub:1.2,ekran:new ct(1,1),kolor:qe(I),moc:1,ogon:0,kresk:0}),{...us,depthTest:!!j.gleb,side:pn}));return me.frustumCulled=!1,me.ustaw=Ae=>{let Se=Ae(0);for(let Ee=0;Ee<J;Ee++){let Ue=Ee<J-1?Ae(Ee+1):Se,T=Ee<J-1?Ue:[2*Se[0]-me.pop[0],2*Se[1]-me.pop[1],2*Se[2]-me.pop[2]];for(let F of[Ee*6,Ee*6+3])ft.set(Se,F),Ht.set(T,F);pe[Ee*2]=pe[Ee*2+1]=Ee/(J-1),me.pop=Se,Se=Ue}for(let Ee of["position","nast","udz"])ut.attributes[Ee].needsUpdate=!0},me},Me=mi.map(J=>{let I=ue(360,Pn[J].k);return I.material.uniforms.ogon.value=1,yt.add(I),I}),k=mi.map(()=>{let J=ue(200,[.75,.75,.75]);return J.material.uniforms.kresk.value=60,yt.add(J),J});function De(J,I){if(!isFinite(I.R))return;let j=359;if(I.e===1/0)return J.ustaw(ft=>Pi(I.r.map((Ht,zt)=>Ht+I.v[zt]*(6-ft/j*12))));let ut=ft=>{let Ht=I.p/(1+I.e*Math.cos(ft));return Pi([0,1,2].map(zt=>Ht*(Math.cos(ft)*I.P[zt]+Math.sin(ft)*I.Q[zt])))};if(I.e<1)J.ustaw(ft=>ut(I.nu-ft/J.n*2*Math.PI));else{let ft=Math.acos(-1/I.e)-.03,Ht=Math.min(ft,Math.acos(Math.max(-1,Math.min(1,(I.p/400-1)/I.e))));J.ustaw(zt=>ut(Ht-zt/j*2*Ht))}}k.forEach(J=>J.n=199),Me.forEach(J=>J.n=359);let ge=new fe;ge.setAttribute("position",new de(new Float32Array(30),3)),ge.setAttribute("kolor",new de(new Float32Array(fu.flatMap(J=>Pn[J].k)),3)),ge.setAttribute("roz",new de(new Float32Array(10),1));let Ie=new Xn(ge,h("attribute vec3 kolor;attribute float roz;varying vec3 vK;uniform float px;void main(){vK=kolor*min(1.,roz);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_PointSize=max(roz,.01)*px;if(roz<=0.)gl_Position=vec4(3.);}",cf,f({px:1}),{...us,depthTest:!1}));Ie.frustumCulled=!1;let At=new en;At.add(Ie);let Ne=new en,Vt={};for(let J of fu)Vt[J]={n:J,d:Pn[J],poz:[0,0,0],q:Pn[J].b?UT(...Pn[J].b):new Xe,moc:1};let ne=f({dzien:l,noc:l,chm:l,rel:l,prog:l,slon:qe([1,0,0]),cam:new z,doLok:new ye,poziom:0,sztucz:0,obl:1,czas:0,moc:1,morze:0,lod:0,ludz:0});for(let J of fu){let I=Vt[J];J==="slonce"?I.m=h(au,Ev,f({czas:0,moc:1,barwa:qe([1,.86,.6]),cam:new z,sr:new z})):J==="ziemia"?I.m=h(au,Pv,ne):I.m=h(au,wv,f({mapa:l,pmapa:l,slon:qe([1,0,0]),jas:J==="ksiezyc"?1.5:1.15,pier:J==="saturn"?1:0,moc:1})),I.o=new Te(p,I.m),I.o.frustumCulled=!1,Ne.add(I.o)}let P=new Te(new Or(1.2,2.3,180,1).rotateX(-Math.PI/2),h(Tv,Av,f({pmapa:l,slon:qe([1,0,0]),moc:1}),{transparent:!0,side:pn,depthWrite:!1}));P.frustumCulled=!1,Ne.add(P);let w=new Te(p,h(au,zv,f({cam:new z,sr:new z,slon:qe([1,0,0]),R:1,moc:1,sztucz:0}),{...us,side:fn}));w.frustumCulled=!1,Ne.add(w);let W=new Te(p,h(Iv,Lv,f({kKs:qe([1,0,0]),kSl:qe([1,0,0]),aKs:0,aSl:0,cam:new z,moc:0}),{...us,side:Gi}));W.frustumCulled=!1,Ne.add(W);let dt=ue(2,[1,.77,.14],{gleb:!0}),at=ue(40,[.55,.8,1],{gleb:!0});at.material.uniforms.kresk.value=60,Ne.add(dt,at);let Tt=new Te(v,h(Cv,Rv,f({barwa:qe([1,.82,.55]),moc:1,rdz:0}),{...us,depthTest:!1}));Tt.frustumCulled=!1;let Ct=new en;Ct.add(Tt);let nt=Ov(i,e,a),st=qv(i,e,J=>i.compileAsync(J,o,Ne).catch(()=>0));Ne.add(st.gr);let Y={miejsce:null,lok:null,yawL:0,pitchL:.3,dtL:0,L:21.3,yaw:0,pitch:.6,q:new Xe,dist:1,cel:"ziemia",lata:Fo(Date.now()),m:1,uklad:null,mk:1,tilt:null,plyw:0,poziom:0,sztucz:0,obl:1,pasy:1,blk:1,przes:[0,0],czas:0},Xt=1,D=1,Q=1;function vt(J,I,j){Xt=J,D=I,Q=j,i.setPixelRatio(j),i.setSize(J,I,!1),o.aspect=J/I,o.fov=J/I<.8?56:42,nt.rozmiar(J,I,j);let ut=e?.5:.62;V.setSize(Math.max(2,J*j*ut|0),Math.max(2,I*j*ut|0))}let bt=[0,0,0],wt=[0,0,0],Dt=new z,le=new Xe,gt=new z,xe=J=>Dt.set(J[0]-wt[0],J[1]-wt[1],J[2]-wt[2]);function te(J,I){return I.copy(NT),(Y.cel==="ziemia"||Y.cel==="ksiezyc")&&I.slerp(xf,(1-Ge(8.7,10.3,J))*(1-Ge(0,1,Y.plyw))),I.slerp(pu,Ge(15.5,18.6,J))}let Ft=ar(Yi).multiplyScalar(8.2*du).toArray();function be(){let J=Y.uklad,I=J[0],j=J[1],ut=J[2];mi.forEach((Ht,zt)=>{let pe=(zt+1)*6;Vt[Ht].poz=Pi([J[pe]-I,J[pe+1]-j,J[pe+2]-ut]).map(It=>It*Eo)});let ft=Pi(Df(Y.lata));Vt.ksiezyc.wz=ft,Vt.ksiezyc.poz=ft.map((Ht,zt)=>Ht+Vt.ziemia.poz[zt])}function je(J){let I=[0,0,0],j=Y.cel,ut=Ge(19.4,20.9,J);if(j!=="slonce"){let ft=j==="ksiezyc"?"ziemia":j,Ht=Vt[ft].poz,zt=Vm(Math.hypot(...Ht)),pe=1-Ge(zt-1.5,zt+.15,J);for(let It=0;It<3;It++)I[It]+=Ht[It]*pe;if(j==="ksiezyc"){let It=1-Ge(7.9,9,J);for(let me=0;me<3;me++)I[me]+=Vt.ksiezyc.wz[me]*It}}for(let ft=0;ft<3;ft++)I[ft]+=(Ft[ft]-I[ft])*ut;return I}let zn=J=>(280.46+360.98564737*(J*Qr))%360*Gn,Ns=-1;function ii(J){Y.czas+=J;let I=Y.L,j=Y.dist=10**I;be(),te(I,le);let ut=Math.cos(Y.pitch),ft=qe([ut*Math.cos(Y.yaw),Math.sin(Y.pitch),-ut*Math.sin(Y.yaw)]).applyQuaternion(le),Ht=qe([0,1,0]).applyQuaternion(le),zt=je(I);if(Y.ogn=zt,Y.miejsce){let pt=Xi[Y.miejsce],Yt=1-Ge(6.9,7.9,I);if(Y.lokalnie=I<5.55&&!!Y.lok){nt.klatka(Y.lok,Y.dtL,I,Y.yawL,Y.pitchL,o.fov,Y.przes);let Bt=Math.exp(-(((I-5.55)/.4)**2));Bt>.02&&nt.welonRys(Bt,Y.czas);return}let Ot=new Xe().setFromAxisAngle(qe([1,0,0]),-(Y.tilt??23.44)*Gn),ie=qe([0,1,0]).applyQuaternion(Ot),Wt=qe([Math.cos(pt.la*Gn)*Math.cos(pt.lo*Gn),Math.sin(pt.la*Gn),-Math.cos(pt.la*Gn)*Math.sin(pt.lo*Gn)]).applyQuaternion(Ot.multiply(new Xe().setFromAxisAngle(qe([0,1,0]),zn(Y.lata))));for(let Bt=0;Bt<3;Bt++)zt[Bt]+=Wt.getComponent(Bt)*Pn.ziemia.R*Yt;ft.lerp(Wt,Yt).normalize(),Ht.lerp(ie.addScaledVector(Wt,-ie.dot(Wt)).normalize(),Yt).normalize()}else Y.lokalnie=!1;for(let pt=0;pt<3;pt++)wt[pt]=zt[pt]+ft.getComponent(pt)*j;o.position.set(0,0,0),o.up.copy(Ht),o.lookAt(-ft.x,-ft.y,-ft.z),Y.przes[0]||Y.przes[1]?o.setViewOffset(Xt,D,-Y.przes[0]*Xt,-Y.przes[1]*D,Xt,D):o.clearViewOffset(),o.updateMatrixWorld();let pe=(pt,Yt)=>{o.near=pt,o.far=Yt,o.updateProjectionMatrix()},It=Y.blk;pe(.05,100),i.setRenderTarget(null);let me=Ge(18.3,19.1,I),Ae=qe(wt).multiplyScalar(1/du).applyQuaternion(pu.clone().invert()).add(y);A.oko.value.copy(Ae),A.sila.value=It*(.1+.07*(1-Ge(18.3,19.1,I))+.9*Ge(19.5,20.9,I)**1.6),me>0?(i.setRenderTarget(V),i.clear(),i.render(S,o),i.setRenderTarget(null),i.clear(),i.render(G,o)):i.clear();let Se=1-.55*(1-Ge(7.2,8.6,I));if(me<1&&(L.moc.value=(1-me)*(me>0,1)*It*(.55+.45*Se),U.material.blending=me>0?tr:ei,i.render(O,o)),I>19.4){let pt=Ge(19.4,20.8,I)*It;_t.material.uniforms.moc.value=pt,rt.material.uniforms.moc.value=pt,xe(Mt.toArray());let Yt=Dt.length()/du;rt.position.copy(Dt).normalize().multiplyScalar(9),rt.quaternion.copy(pu),rt.rotateX(1.15),rt.rotateZ(.5),rt.scale.setScalar(468/Yt),i.render(H,o)}if(me>0){let pt=Lt.material.uniforms;pt.oko.value.copy(Ae),pt.skala.value=j/du,pt.px.value=Q,pt.moc.value=me*It*.9,pt.maks.value=1.1,i.render(lt,o)}if(I<20.2){let pt=xt.material.uniforms;pt.oko.value.set(wt[0]/mf,wt[1]/mf,wt[2]/mf),pt.px.value=Q,pt.zero.value=2.2+.9*Ge(8,10,I)+3.1*Ge(14,16.8,I),pt.moc.value=(1-Ge(19.3,20.2,I))*It*Se,i.render(ot,o)}gt.set(wt[0]/Eo,wt[1]/Eo,wt[2]/Eo);let Ee=j/Eo,Ue=Ge(10.1,11,I)*(1-Ge(14,15.2,I))*It,T=[Xt*Q,D*Q];if(I>9.8&&I<18){let pt=Math.abs(Y.m-1)>.001?1:0;for(let Ot of[Zt,kt]){let ie=Ot.material.uniforms;ie.oko.value.copy(gt),ie.skala.value=Ee,ie.px.value=Q*1.15,ie.lata.value=Y.lata,ie.moc.value=Y.pasy*It*(Ot===Zt?.62*Ge(10.6,11.3,I)*(1-Ge(12.6,13.4,I)):.55*Ge(11.6,12.5,I)*(1-Ge(13.8,14.8,I))),Ot.visible=ie.moc.value>.004}{let Ot=ae.material.uniforms;Ot.oko.value.copy(gt),Ot.skala.value=Ee,Ot.px.value=Q*1.2,Ot.moc.value=1.5*It*Ge(14,15.3,I)*(1-Ge(16,16.8,I)),ae.visible=Ot.moc.value>.004}let Yt=Y.czas;Ue>0&&(Yt-Ns>.04||Y.brud)&&(Ns=Yt,mi.forEach((Ot,ie)=>{let Wt=pr(Y.uklad,ie,Y.m);Vt[Ot].orb=Wt,De(Me[ie],Wt),Y.brud&&Y.baza&&De(k[ie],pr(Y.baza,ie,1))}),Y.brud=!1),mi.forEach((Ot,ie)=>{let Wt=Me[ie].material.uniforms,Bt=k[ie].material.uniforms;for(let oe of[Wt,Bt])oe.oko.value.copy(gt),oe.skala.value=Ee,oe.ekran.value.set(...T);let ke=Ge(0,.6,Vm(j)-Vm(Eo*[.39,.72,1,1.5,5.2,9.5,19,30][ie])+1.5);Wt.moc.value=Ue*1.15*ke,Wt.grub.value=(e?1.1:1.5)*Q,Bt.moc.value=pt*Ue*.42*ke,Bt.grub.value=.9*Q,k[ie].visible=pt&&Bt.moc.value>.01,Me[ie].visible=Wt.moc.value>.01}),pe(.02,1e3),i.render(yt,o)}let F=D*Q/(2*Math.tan(o.fov*Gn/2)),tt=ge.attributes,q=1,Z=xe(bt).clone(),Nt=Z.length(),Qt=Z.clone().normalize(),Ut=Pn.slonce.R*(Y.m>0?Y.m**.8:1);if(I<19){fu.forEach((Bt,ke)=>{let oe=Vt[Bt],Pe=Bt==="slonce"?Ut:oe.d.R;xe(oe.poz);let tn=Dt.length(),Kt=Pe/tn*F;oe.kt=Kt;let Ze=tn/j,we=Dt.clone().multiplyScalar(1/j);Ze>300&&(we.multiplyScalar(300/Ze),Ze=300),oe.o.position.copy(we),oe.o.scale.setScalar(Pe/tn*Ze),oe.o.visible=Kt>.7&&!(Bt==="slonce"&&Y.m<=0)&&!(Bt==="ksiezyc"&&Y.mk<=0),Bt==="ksiezyc"&&Y.mk>0&&oe.o.scale.multiplyScalar(Y.mk**(1/3)),tt.position.setXYZ(ke,we.x/Ze*5,we.y/Ze*5,we.z/Ze*5);let Ri=Bt==="ksiezyc"?(1-Ge(9.7,10.2,I))*(Y.mk>0?1:0):Bt==="slonce"?0:1-Ge(13.4,14.2,I);tt.roz.setX(ke,Kt<2.6?Ri*(e?3.6:4.4)*(1-.35*Ge(12.5,13.5,I))*It*Math.max(.25,Y.m>0?1:.55):0);let gn=qe(oe.poz).multiplyScalar(-1).normalize();if(oe.sw=gn,Bt==="ziemia"){let si=Y.tilt??23.43928,ri=new Xe().setFromAxisAngle(qe([1,0,0]),-si*Gn);oe.o.quaternion.copy(ri).multiply(new Xe().setFromAxisAngle(qe([0,1,0]),zn(Y.lata))),oe.osQ=ri}else if(Bt==="ksiezyc"){let si=qe(oe.wz).multiplyScalar(-1).normalize();oe.o.quaternion.copy(gf(si,qe([0,1,0])))}else oe.o.quaternion.copy(oe.q).multiply(new Xe().setFromAxisAngle(qe([0,1,0]),Y.lata*Qr*24/oe.d.ob%1*6.28318));if(oe.m.uniforms.slon&&oe.m.uniforms.slon.value.copy(gn).applyQuaternion(oe.o.quaternion.clone().invert()),oe.m.uniforms.moc.value=It*(Bt!=="slonce"&&Y.m<=0?.035:1),Bt!=="slonce"&&oe.o.visible){let si=Dt.dot(Qt);if(si>0&&si<Nt){let ri=Math.sqrt(Math.max(0,tn*tn-si*si));q=Math.min(q,Ge(Pe*.985,Pe*1.012,ri))}}}),tt.position.needsUpdate=tt.roz.needsUpdate=!0;let pt=Vt.slonce,Yt=Y.barwa||[1,.86,.6];Object.assign(pt.m.uniforms.sr,{value:pt.o.position}),pt.m.uniforms.czas.value=Y.czas,pt.m.uniforms.barwa.value.set(...Yt);let Ot=Vt.ziemia;ne.doLok.value.setFromMatrix4(new he().makeRotationFromQuaternion(Ot.o.quaternion.clone().invert())),ne.poziom.value=Y.poziom,ne.sztucz.value=Y.sztucz,ne.obl.value=Y.obl,ne.czas.value=Y.czas,ne.lod.value=Math.max(0,Y.poziom)/66,ne.ludz.value=st.st.mapa,st.klatka(J,Ot.o,Xt,D,Q),w.visible=Ot.kt>8,w.position.copy(Ot.o.position),w.scale.copy(Ot.o.scale).multiplyScalar(1.08),Object.assign(w.material.uniforms.sr,{value:Ot.o.position}),w.material.uniforms.R.value=Ot.o.scale.x,w.material.uniforms.slon.value.copy(Ot.sw),w.material.uniforms.moc.value=It*(Y.m<=0?.03:1),w.material.uniforms.sztucz.value=Y.sztucz;let ie=Vt.saturn;if(P.visible=ie.o.visible,P.position.copy(ie.o.position),P.scale.copy(ie.o.scale),P.quaternion.copy(ie.o.quaternion),P.material.uniforms.slon.value.copy(ie.m.uniforms.slon.value),P.material.uniforms.moc.value=It*(Y.m<=0?.035:1),W.visible=dt.visible=at.visible=Y.plyw>.01&&Ot.kt>8,W.visible){let Bt=W.material.uniforms,ke=.15;W.position.copy(Ot.o.position),W.scale.copy(Ot.o.scale),Bt.kKs.value.copy(qe(Vt.ksiezyc.wz).normalize()),Bt.kSl.value.copy(Ot.sw),Bt.aKs.value=ke*Y.mk,Bt.aSl.value=ke*.46,Bt.moc.value=Y.plyw*It;let oe=Ot.o.position,Pe=Ot.o.scale.x,tn=qe([0,1,0]).applyQuaternion(Ot.osQ),Kt=Bt.kKs.value,Ze=Math.hypot(...Vt.ksiezyc.wz)/j;dt.ustaw(we=>oe.clone().addScaledVector(tn,Pe*(we?1.75:-1.75)).toArray()),at.ustaw(we=>oe.clone().addScaledVector(Kt,Pe*1.3+(Ze-Pe*1.3)*we/39).toArray()),at.visible=Y.mk>0;for(let[we,Ri]of[[dt,1.8],[at,1.1]])we.material.uniforms.ekran.value.set(...T),we.material.uniforms.grub.value=Ri*Q,we.material.uniforms.moc.value=Y.plyw*It*.9}Ie.material.uniforms.px.value=Q,pe(.05,100),i.render(At,o);let Wt=1;for(let Bt of fu)Vt[Bt].o.visible&&(Wt=Math.min(Wt,Vt[Bt].o.position.length()-Vt[Bt].o.scale.x*(Bt==="saturn"?2.3:1.08)));if(pe(Math.max(.002,Math.min(.5,Wt*.5)),700),i.clearDepth(),i.render(Ne,o),Y.m>0){let Bt=Ut/Nt*F,ke=Math.min(1.6,.7+.3*Y.m),oe=Math.max(Bt*5.5,(e?24:34)*Q*(1-.55*Ge(13,17,I))*(1+.9*(1-Ge(12,13,I))))*Math.sqrt(ke);Tt.position.copy(Qt).multiplyScalar(5),Tt.scale.setScalar(oe/F*5);let Pe=Tt.material.uniforms;Pe.rdz.value=Bt*.93/oe,Pe.barwa.value.set(Yt[0],Yt[1]*.95,Yt[2]*.92),Pe.moc.value=q*It*(Bt>40*Q?1.1:1.5)*(1-Ge(18.4,19,I)),pe(.05,100),i.render(Ct,o)}}if(Y.miejsce&&I<6.9){let pt=Math.exp(-(((I-5.55)/.4)**2));pt>.02&&nt.welonRys(pt,Y.czas)}}let dr=J=>{let I=xe(J).clone(),j=I.length();return I.multiplyScalar(5/j).applyMatrix4(o.matrixWorldInverse),I.z>-.01?null:(I.applyMatrix4(o.projectionMatrix),[(I.x*.5+.5)*Xt,(.5-I.y*.5)*D,j])};function $r(J,I){let j=Vt.ziemia,ut=qe([Math.cos(J*Gn)*Math.cos(I*Gn),Math.sin(J*Gn),-Math.cos(J*Gn)*Math.sin(I*Gn)]).applyQuaternion(j.o.quaternion),ft=j.poz.map((zt,pe)=>zt+ut.getComponent(pe)*Pn.ziemia.R),Ht=xe(ft).clone().normalize();return ut.dot(Ht)>-.12?null:dr(ft)}function Jr(J,I){let j=new z(J/Xt*2-1,1-I/D*2,.5).unproject(o).normalize(),ut=Vt.ziemia.o,ft=j.dot(ut.position),Ht=ut.position.lengthSq()-ut.scale.x**2,zt=ft*ft-Ht;if(zt<0)return null;let pe=j.multiplyScalar(ft-Math.sqrt(zt)).sub(ut.position).normalize().applyQuaternion(ut.quaternion.clone().invert());return[Math.asin(pe.y)/Gn,Math.atan2(-pe.z,pe.x)/Gn]}return{zyw:nt,lud:st,podKursorem:Jr,r:i,cam:o,stan:Y,C:Vt,klatka:ii,rozmiar:vt,rzut:dr,naZiemi:$r,wczytaj:async()=>{let J=(I,j,ut)=>d(I,ut).then(j).catch(ft=>console.error(ft));await Promise.all([J(!e&&r>=8192?"ziemia":"ziemia-m",I=>ne.dzien.value=I),J("noc",I=>ne.noc.value=I,!1),J("chmury",I=>ne.chm.value=I,!1),J("rzezba",I=>ne.rel.value=I,!1),J("prog",I=>{ne.prog.value=I},!1),...["merkury","wenus","mars","jowisz","saturn","uran","neptun","ksiezyc"].map(I=>J(I,j=>Vt[I].m.uniforms.mapa.value=j)),J("pierscien",I=>{I.wrapS=In,Vt.saturn.m.uniforms.pmapa.value=I,P.material.uniforms.pmapa.value=I})])},ukladKam:te,obrotZ:zn,POZ_A:Mt.toArray(),GC:Ft,kompiluj:()=>{for(let J of[S,G,O,lt,H,ot,yt,At,Ne,Ct])i.compile(J,o)}}}var kT=(s,t,e,n)=>s===1?t:s%10>1&&s%10<5&&(s%100<12||s%100>14)?e:n,or=s=>(s>=100||s>=10?Math.round(s):Math.round(s*10)/10).toLocaleString("pl-PL");function mu(s){if(s>=94607e11*.95){let e=s/94607e11;if(e<1e3){let n=or(e),i=+n.replace(",",".");return n+"\xA0"+(Number.isInteger(i)?kT(i,"rok \u015Bw.","lata \u015Bw.","lat \u015Bw."):"roku \u015Bw.")}return or(e/1e3)+" tys. lat \u015Bw.".replaceAll(" ","\xA0")}let t=s/1e3;return t<1?or(s)+"\xA0m":t<1e6?t<1e3?or(t)+"\xA0km":or(t/1e3)+"\xA0tys.\xA0km":t<1e9?or(t/1e6)+"\xA0mln\xA0km":t<1e12?or(t/1e9)+"\xA0mld\xA0km":or(t/1e12)+"\xA0bln\xA0km"}function Yv(s,t){let e=s.querySelector("canvas"),n=e.getContext("2d"),i,r,a,o,l=null,c=Math.log10(94607e11),u=[];for(let m=0;m<16;m++)u.push([m,mu(10**m).split("\xA0"),0]);for(let m=0;m<9;m++)u.push([c+m,m<6?mu(94607e11*10**m).split("\xA0"):[String(10**(m-6)),"mln","lat \u015Bw."],1]);function d(){a=Math.min(2,devicePixelRatio),i=s.clientWidth,r=s.clientHeight,e.width=i*a,e.height=r*a,o=Math.max(84,Math.min(128,r/7)),l=null}let h=m=>r/2-(m-f)*o,f=0;function p(m){if(f=m,l!==null&&Math.abs(m-l)<2e-4)return;l=m,n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,i,r),n.fillStyle="#16130b";let _=i<80,M=(y,A,b)=>{let x=h(y);x>-9&&x<r+9&&n.fillRect(0,x-b/2,A,b)};for(let[y,A,b]of u){if(y<m-r/o||y>m+r/o||!(b||y<15))continue;M(y,_?20:34,3);let S=y===14?c-14:1;for(let L=2;L<10;L++){let O=Math.log10(L);O<S&&M(y+O,L===5?_?14:24:_?9:14,L===5?2:1.3)}let R=h(y);n.textAlign="right",n.fillStyle=b&&y<c+.5?"#b3200d":"#16130b",n.font=`900 ${_?24:38}px Waska`,n.fillText(A[0],i-(_?6:12),R+(_?4:8)),n.font=`750 ${_?13:18}px Waska`;let E=A.slice(1).join(" ");_&&E.length>9?(n.fillText(A[1],i-6,R+17),n.fillText(A.slice(2).join(" "),i-6,R+30)):n.fillText(E,i-(_?6:12),R+(_?17:26)),n.fillStyle="#16130b"}}let v=null,g=0;s.addEventListener("pointerdown",m=>{m.target.closest("button")||(v=m.clientY,s.setPointerCapture(m.pointerId))}),s.addEventListener("pointermove",m=>{v!==null&&(t((m.clientY-v)/o),v=m.clientY)});for(let m of["pointerup","pointercancel"])s.addEventListener(m,()=>v=null);return{rozmiar:d,rysuj:p,y:m=>h(m),get H(){return r},get W(){return i}}}var Ro="\xA0",mn=s=>document.querySelector(s),xu=(s,t=1)=>s.toLocaleString("pl-PL",{maximumFractionDigits:t,minimumFractionDigits:t}).replace("-","\u2212"),gu=s=>s>=1e6?xu(s/1e6,2)+Ro+"mld":s>=1e4?xu(s/1e3,1)+Ro+"mln":s>=1e3?xu(s/1e3,2)+Ro+"mln":Math.round(s)+Ro+"tys.";function Zv({lud:s,naKraj:t,zmiana:e}){let n={k:-1,tfr:null,mig:null,rok:1950,gra:!0,R:null,B:null},i=mn("#wyk"),r=mn("#kraj"),a=360,o=106,l=x=>(x-1950)/150*a,c=null,u=1,d=x=>o-4-x/u*(o-22),h=x=>Array.from({length:31},(S,R)=>(R?"L":"M")+l(1950+R*5).toFixed(1)+" "+d(Cn(x,R)).toFixed(1)).join("");function f(){c=s.dane;let x=c.kraje.map((R,E)=>[E,R[1]]).sort((R,E)=>R[1].localeCompare(E[1],"pl")),S=c.kraje.findIndex(R=>R[0]==="POL");r.innerHTML=`<option value="-1">Ca\u0142y \u015Bwiat</option><option value="${S}">Polska</option><optgroup label="Wszystkie kraje">`+x.filter(R=>R[0]!==S).map(([R,E])=>`<option value="${R}">${E}</option>`).join("")+"</optgroup>",r.onchange=()=>v(+r.value,!0),mn("#rok").oninput=R=>{n.gra=!1,n.rok=+R.target.value,y(),e()},mn("#mig").oninput=R=>{n.mig=+R.target.value,p(),g(),e(!0)},mn("#mig0").onclick=()=>{n.mig=null,g(),e(!0)}}let p=()=>{n.rok<2025&&(n.rok=2025,n.gra=!0)};function v(x,S){n.k=x,n.mig=null,n.tfr=null,r.value=x,c.zaznacz(x);let R=mn("#mig"),E=x>=0?Math.max(5,Math.ceil(c.D.p(x,15,0)*0+Cn(c.ONZ(x),15)*.012/5)*5):5;R.min=-E,R.max=E,R.step=E>200?5:1,mn("#migr").hidden=x<0,g(),S&&t(x),e(!0)}function g(){n.B=c.ONZ(n.k),n.R=c.licz(n.k,n.tfr,n.mig),u=1;for(let L=0;L<31;L++)u=Math.max(u,Cn(n.B,L),Cn(n.R,L));let x=n.tfr!=null||n.mig!=null,S=[1,2,2.5,5,10].map(L=>L*10**Math.floor(Math.log10(u/2))).filter(L=>L<u*.93).pop(),R=d(Cn(n.R,30)),E=d(Cn(n.B,30));mn("#wyk-s").innerHTML=`<rect x="${l(2025)}" width="${a-l(2025)}" height="${o}" fill="#e6dcc2"/>${S?`<path d="M0 ${d(S)}H${a}" stroke="#16130b2b"/><text x="2" y="${d(S)-5}">${gu(S).replace(/,0+(?=\D)/,"")}</text>`:""}<path d="M0 ${o-4}H${a}" stroke="#16130b" stroke-width="2"/>${x?`<path d="${h(n.R)}" stroke="#d8321c" stroke-width="3.2" fill="none" stroke-linejoin="round"/>`:""}<path d="${h(n.B)}" stroke="#16130b" stroke-width="${x?2:3}" ${x?'stroke-dasharray="5 5"':""} fill="none" stroke-linejoin="round"/><g id="wyk-k"><path d="M0 0V${o}" stroke="#16130b" stroke-width="1.5"/><circle r="5.5" fill="${x?"#d8321c":"#16130b"}" stroke="#f4eedd" stroke-width="2"/></g>`,mn("#wyk-l").hidden=!x,mn("#mig-w").textContent=n.mig==null?"jak w prognozie ONZ":_(n.mig),mn("#mig").value=n.mig??(n.k<0?0:m(n.k)),mn("#mig0").hidden=n.mig==null,y(!0)}let m=x=>{let S=0;for(let R=17;R<30;R++)S+=c.D.mig(x,R);return S/13},_=x=>Math.abs(x)<.5?"tyle samo os\xF3b przyje\u017Cd\u017Ca i wyje\u017Cd\u017Ca":(x>0?"przybywa ":"ubywa ")+gu(Math.abs(x)).replace(/,0+(?=\D)/,"")+" os\xF3b rocznie",M=-1;function y(x){if(!c||!n.R||!x&&Math.abs(M-n.rok)<.2)return;M=n.rok,c.rok(n.rok,n.k);let S=Math.min(30,Math.round((n.rok-1950)/5)),R=lu(n.R,n.rok),E=mn("#wyk-k");E&&(E.setAttribute("transform",`translate(${l(n.rok).toFixed(1)} 0)`),E.lastChild.setAttribute("cy",d(R).toFixed(1))),mn("#wyk-t").innerHTML=`<b>${gu(R)}</b><span>${Math.round(n.rok)} rok</span>`,mn("#rok").value=n.rok,mn("#rok").setAttribute("aria-valuetext",`${Math.round(n.rok)} rok, ${gu(R)}`);let L=0,O=Math.max(0,Math.min(1,(n.rok-1950)/5-Math.floor((n.rok-1950)/5))),U=Math.min(30,Math.floor((n.rok-1950)/5)),V=Math.min(30,U+1),G=Array.from({length:21},(N,B)=>n.R[U*21+B]*(1-O)+n.R[V*21+B]*O),et=G.reduce((N,B)=>N+B);for(let N of G)L=Math.max(L,N);let X=G.slice(13).reduce((N,B)=>N+B)/et,C=G.slice(0,3).reduce((N,B)=>N+B)/et;mn("#wiek").innerHTML=G.map((N,B)=>`<i class="${B<3?"m":B>12?"s":""}" style="height:${(N/L*100).toFixed(1)}%"></i>`).join(""),mn("#wiek").setAttribute("aria-label",`Struktura wieku: dzieci ${Math.round(C*100)}%, seniorzy ${Math.round(X*100)}%`),mn("#wiek-o").innerHTML=`<span>Dzieci ${Math.round(C*100)}%</span><span>15\u201364 lata ${100-Math.round(C*100)-Math.round(X*100)}%</span><span>65+ ${Math.round(X*100)}%</span>`}function A(x,S){!n.R||S||!n.gra||n.rok>=2100||(n.rok=Math.min(2100,n.rok+x*5),y())}function b(){let x=n.R,S=Math.min(30,Math.round((n.rok-1950)/5)),R=df(x,S),E=n.tfr!=null||n.mig!=null,L=Cn(x,30),O=Cn(n.B,30),U=Cn(x,15),V=15;for(let X=15;X<31;X++)Cn(x,X)>Cn(x,V)&&(V=X);let G=L/U;return[E?Math.abs(L-O)<O*.005?"To niemal dok\u0142adnie prognoza ONZ.":`W 2100 roku by\u0142oby tu o ${gu(Math.abs(L-O))} ludzi ${L>O?"wi\u0119cej":"mniej"}, ni\u017C przewiduje ONZ.`:n.k<0?"Wed\u0142ug ONZ ludzi b\u0119dzie przybywa\u0107 do oko\u0142o "+(1950+V*5)+" roku, a potem zacznie ich ubywa\u0107.":G<.97?`Wed\u0142ug ONZ w 2100 roku zostanie tu ${Math.round(G*100)}% dzisiejszej liczby mieszka\u0144c\xF3w.`:G>1.03?`Wed\u0142ug ONZ w 2100 roku b\u0119dzie tu ${xu(G,1)} raza wi\u0119cej ludzi ni\u017C dzi\u015B.`:"Wed\u0142ug ONZ liczba mieszka\u0144c\xF3w w 2100 roku b\u0119dzie podobna jak dzi\u015B.",[["Po\u0142owa ludzi ma mniej ni\u017C",Math.round(R.mediana)+Ro+(Math.round(R.mediana)%10>1&&Math.round(R.mediana)%10<5&&(Math.round(R.mediana)<12||Math.round(R.mediana)>14)?"lata":"lat")],["Na jednego seniora przypada",xu(R.naSeniora)+Ro+"osoby 20\u201364"]]]}return{u:n,podlacz:f,kraj:v,licz:g,pokaz:y,krok:A,opis:b,ruszono:p,ustawTfr:x=>{n.tfr=x,x!=null&&p(),g()},domTfr:()=>n.k<0?2.25:c?c.kraje[n.k][4]:2.25,umiesc:()=>{let x=innerWidth>=1240&&innerHeight>=640;(x?document.body:mn("#wyk-tel")).append(i),i.classList.toggle("osobno",x)}}}var Et=s=>document.querySelector(s),{AU:i_,PC:Kv,RAD:wu,ROK:Af}=ea,qi=Math.log10,$v=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Le="\xA0",Tn=document.body,zo=matchMedia("(prefers-reduced-motion:reduce)").matches,Tu=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<800,s_=[.39,.72,1,1.52,5.2,9.54,19.2,30.1].map(s=>qi(s*i_)),di=(s,t=1)=>s.toLocaleString("pl-PL",{maximumFractionDigits:t,minimumFractionDigits:t}).replace("-","\u2212"),bf=s=>{Et("#blad").textContent=s,Et("#blad").hidden=!1},FT=[[20.25,"Droga Mleczna","Kilkaset miliard\xF3w gwiazd. Jedn\u0105 z nich jest S\u0142o\u0144ce, oko\u0142o 27 tysi\u0119cy lat \u015Bwietlnych od \u015Brodka."],[18.5,"Rami\u0119 Oriona","Nasza okolica w Galaktyce. \u015Awiat\u0142o potrzebuje tysi\u0119cy lat, \u017Ceby przelecie\u0107 przez ten kadr."],[16.6,"S\u0105siednie gwiazdy","To prawdziwe gwiazdy, ka\u017Cda na swoim miejscu. Najbli\u017Csza, Proxima Centauri, jest 4,2 roku \u015Bwietlnego od nas."],[14.4,"Ob\u0142ok Oorta","Prawdopodobnie otacza nas chmura lodowych bry\u0142, z kt\xF3rej przylatuj\u0105 komety. Nikt jej jeszcze nie zobaczy\u0142."],[12.45,"Uk\u0142ad S\u0142oneczny","Rozmiary i odleg\u0142o\u015Bci s\u0105 prawdziwe, dlatego z planet zosta\u0142y punkty. Kliknij dowoln\u0105, \u017Ceby do niej polecie\u0107."],[10.2,"Planety skaliste","Merkury, Wenus, Ziemia i Mars kr\u0105\u017C\u0105 najbli\u017Cej S\u0142o\u0144ca. Dalej zaczyna si\u0119 pas planetoid."],[8.35,"Ziemia i Ksi\u0119\u017Cyc","Pusto, prawda? W t\u0119 przerw\u0119 zmie\u015Bci\u0142yby si\u0119 obok siebie wszystkie pozosta\u0142e planety."],[0,"Ziemia","Na nocnej stronie wida\u0107 \u015Bwiat\u0142a miast. Obr\xF3\u0107 j\u0105, a potem sprawd\u017A, co si\u0119 stanie, gdy co\u015B zmienisz."]],OT={slonce:"Zawiera 99,8% masy ca\u0142ego Uk\u0142adu S\u0142onecznego. Ziemia zmie\u015Bci\u0142aby si\u0119 w nim ponad milion razy.",merkury:"Rok trwa tu 88 dni, a mi\u0119dzy dniem i noc\u0105 jest ponad 600 stopni r\xF3\u017Cnicy.",wenus:"Pod chmurami jest oko\u0142o 460 \xB0C. To najgor\u0119tsza planeta, cho\u0107 nie le\u017Cy najbli\u017Cej S\u0142o\u0144ca.",mars:"Doba trwa tu prawie tyle co u nas, ale atmosfera jest ponad sto razy rzadsza.",jowisz:"Jest ponad dwa razy ci\u0119\u017Cszy ni\u017C wszystkie inne planety razem wzi\u0119te.",saturn:"Pier\u015Bcienie maj\u0105 ponad 270 tysi\u0119cy kilometr\xF3w \u015Brednicy, a zwykle tylko oko\u0142o 10 metr\xF3w grubo\u015Bci.",uran:"Le\u017Cy na boku. Przy biegunach dzie\u0144 i noc trwaj\u0105 po kilkadziesi\u0105t lat.",neptun:"Jeden rok trwa tu 165 ziemskich lat. Odwiedzi\u0142a go tylko jedna sonda, Voyager 2.",ksiezyc:"Oddala si\u0119 od nas o prawie 4 centymetry rocznie i zawsze pokazuje nam t\u0119 sam\u0105 stron\u0119."},Jt,K,cr,Ds,pi=0,qm=0,bn=null;var Kn=!1,ce=null,r_=!1,vu=[0,0];var Ai={yaw:0,pitch:0},a_=0,Qe={L:21.3,przes:[0,0],plyw:0,poziom:0,sztucz:0,obl:1,pasy:1,tilt:23.44},wn={slonce:1,ksiezyc:1,morza:0,mln:0,wulkan:0,tsunami:0,tornado:90,ludzie:0,loty:0,statki:0,kable:0},BT=()=>K.miejsce?Xi[K.miejsce].L0:qi(Pn[K.cel].R*(Ls(ce)?1.27:1.45)),Km=s=>Math.min(21.5,Math.max(BT(),s)),o_=[["Droga Mleczna",21.25],["S\u0105siednie gwiazdy",17.35],["Ob\u0142ok Oorta",15.75],["Uk\u0142ad S\u0142oneczny",13.12],["Planety skaliste",11.82],["Ziemia i Ksi\u0119\u017Cyc",9.08],["Ziemia",7.42],["\u017Bywio\u0142y",4.66]],Co=[[7.6,1500],[9,15e4],[10.5,8e5],[12,45e5],[13.1,16e6]],Jv=s=>{if(s<=Co[0][0])return Co[0][1];for(let t=1;t<Co.length;t++)if(s<Co[t][0]){let[e,n]=Co[t-1],[i,r]=Co[t];return 10**(qi(n)+(s-e)/(i-e)*(qi(r)-qi(n)))}return 16e6};function Ei(s,t={}){let e=t.cel??K.cel,n=null;if(e!==K.cel){let a=[e,K.cel].every(l=>l==="ziemia"||l==="ksiezyc"),o=l=>l==="slonce"?9.4:s_[mi.indexOf(l==="ksiezyc"?"ziemia":l)];n=a?9.35:Math.max(o(e),o(K.cel))+.45,K.L>n&&(K.cel=e,n=null)}let i=t.miejsce??null;i!==K.miejsce&&K.L<8&&(n=Math.max(n??0,8.1)),i!==K.miejsce&&K.L>=8&&n===null&&(K.miejsce=i),i&&(s=Math.max(s,Xi[i].L0),HT(i));let r=n===null?Math.abs(s-K.L):n-K.L+Math.abs(n-s);bn={nm:i,t:0,L0:K.L,L1:s,szczyt:n,nc:e,yaw0:K.yaw,pitch0:K.pitch,yaw:t.yaw,pitch:t.pitch,dop:t.dop,po:t.po,T:zo?.01:t.T??Math.min(24,1.6+r*1.42)},Tn.classList.add("lot")}var GT=s=>s<.16?s*s/(2*.16*(1-.16)):s>1-.16?1-(1-s)**2/(2*.16*(1-.16)):(s-.16/2)/(1-.16);function VT(s){let t=bn;if(t.nm&&K.miejsce===t.nm&&!K.lok&&K.L<5.8)return;let n=t.t;if(t.t=Math.min(1,t.t+s/t.T),K.miejsce!==t.nm&&K.L>7.95&&(K.miejsce=t.nm,K.lok=t.nm?Io[t.nm]??null:null),t.dl){let a=o=>$v(t.dt0,Math.min(1,t.dt0+(t.nm?t.dt0<.05?.25:.13:.38)),o);K.lata+=t.dl*(a(t.t)-a(n))}let i=GT(t.t);if(t.szczyt!==null){let a=t.szczyt-t.L0,o=t.szczyt-t.L1,l=i*(a+o);l<a?K.L=t.szczyt-(a-l):(K.cel!==t.nc&&(K.cel=t.nc),K.L=t.szczyt-(l-a));let c=.3,u=Math.abs(l-a);u<c&&(K.L-=(c-u)**2/(2*c)*.6)}else K.L=t.L0+(t.L1-t.L0)*i,K.cel=t.nc;t.dop&&K.cel===t.nc&&K.L<9.9&&(t.dop(t),t.dop=null,t.zeg=1);let r=$v(.25,1,t.t);if(t.yaw!=null){let a=(t.yaw-t.yaw0)%6.28318;a>Math.PI&&(a-=6.28318),a<-Math.PI&&(a+=6.28318),K.yaw=t.yaw0+a*r}if(t.pitch!=null&&(K.pitch=t.pitch0+(t.pitch-t.pitch0)*r),Qe.L=K.L,t.t>=1){let a=t.po;bn=null,Tn.classList.remove("lot"),a?.()}}var Ef=(s,t)=>e=>{let n=Jt.C.ziemia.sw.clone().applyQuaternion(xf.clone().invert()),r=Math.atan2(-n.z,n.x)+t,o=((r-s*wu-Jt.obrotZ(K.lata))%6.28318+6.28318)%6.28318/6.30039;e.dl=(o>.5?o-.9973:o)/Af,e.dt0=Math.min(e.t,.9),e.t<1?(e.yaw0=K.yaw,e.yaw=r):K.yaw=r},Au=(s={})=>Ei(7.42+pi,{cel:"ziemia",pitch:.52,dop:Ef(17,.78),...s});function yf(s){if(s==="ziemia")return Au();hs(),Ei(qi(Pn[s].R*(s==="saturn"?7.6:4))+pi,{cel:s,pitch:s==="saturn"?.42:.22,dop:s==="slonce"?null:t=>{let e=Jt.C[s].sw,n=s==="ksiezyc"?new z(...Jt.C.ksiezyc.wz).normalize().applyQuaternion(xf.clone().invert()):e;t.yaw0=K.yaw,t.yaw=Math.atan2(-n.z,n.x)+(s==="ksiezyc"?Math.PI:-.85)}})}function wf(s){K.m=s,K.uklad=K.baza.slice(),K.brud=!0;let t=[[0,[.2,.2,.2]],[.3,[1,.42,.2]],[.7,[1,.66,.36]],[1,[1,.86,.6]],[1.5,[1,.97,.9]],[2,[.82,.9,1]],[3,[.6,.75,1]]];for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e],o=(s-n)/(r-n);K.barwa=i.map((l,c)=>l+(a[c]-l)*o);break}a_=0}var Io={};function HT(s){Jt.zyw.wczytaj(s).then(t=>{Io[s]=t,K.miejsce===s&&(K.lok=t)}).catch(t=>{if(console.error(t),bn?.nm===s||K.miejsce===s){hs(),Au();let e=Et("#blad");bf("Nie uda\u0142o si\u0119 wczyta\u0107 terenu. Sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie."),setTimeout(()=>e.hidden=!0,6e3)}})}function WT(s){if(K.miejsce&&K.L<7.95){Et("#tempo").dataset.v=0;return}let t=K.L>14.3?1e4:bn?bn.zeg?bn.nm?60:1500:Math.min(25e5,Jv(K.L)):Jv(K.L)*(ce==="ksiezyc"?3.2:1);if(Et("#tempo").dataset.v=t,Kn||ce==="morza"||Ls(ce))return;let e=s*t/(Af*86400);K.lata+=e,Cu(K.uklad,K.m,e),Cu(K.baza,1,e),K.m!==1&&(a_+=e),(K.lata>400||Math.hypot(K.uklad[18]-K.uklad[0],K.uklad[19]-K.uklad[1])>4e3)&&(K.lata=Fo(Date.now()),K.baza=Ru(K.lata),wf(K.m))}var Hm=(s,t,e,n)=>s===1?t:s%10>1&&s%10<5&&(s%100<12||s%100>14)?e:n,hr={slonce:{t:"Ile ma wa\u017Cy\u0107 S\u0142o\u0144ce?",min:0,max:3,kr:.05,pre:[["Brak",0],["Po\u0142owa",.5],["Dzi\u015B",1],["2\xD7 ci\u0119\u017Csze",2],["3\xD7",3]],u:"Zak\u0142adamy zwyk\u0142\u0105 gwiazd\u0119 o tej masie: ci\u0119\u017Csza \u015Bwieci znacznie mocniej i bielej. Przerywane linie to dzisiejsze orbity.",start:()=>Ei(11.86+pi,{cel:K.cel==="ksiezyc"?"ziemia":K.cel,pitch:.72}),wsp:s=>s===0?"Brak<small>S\u0142o\u0144ca</small>":di(s,2).replace(/0$/,"")+"<small>dzisiejszej masy</small>",licz:s=>{let t=pr(K.uklad,2,s),e=mi.filter((a,o)=>pr(K.uklad,o,s).wolna).length,n=Pf(s),i=t.wolna?null:zf(n,t.a,t.e);return[s===0?"Planety lec\u0105 prosto przed siebie, w ciemno\u015B\u0107. Nic ich ju\u017C nie trzyma.":t.wolna?"S\u0142o\u0144ce jest za lekkie. Ziemia odlatuje i zamarza, bo leci zbyt szybko, \u017Ceby da\u0142o si\u0119 j\u0105 zatrzyma\u0107.":Math.abs(s-1)<.001?"Tak jest teraz. Przesu\u0144 suwak i zobacz, jak krucha jest ta r\xF3wnowaga.":i>100?"Oceany wr\u0105. Ziemia spada bli\u017Cej gwiazdy, kt\xF3ra \u015Bwieci du\u017Co mocniej ni\u017C dzi\u015B.":i>40?"Wi\u0119kszo\u015B\u0107 l\u0105d\xF3w nie nadaje si\u0119 do \u017Cycia, a oceany zaczynaj\u0105 parowa\u0107.":i>22?"Lodowce znikaj\u0105, a rok jest wyra\u017Anie kr\xF3tszy.":i>5?"Klimat si\u0119 zmienia, ale oceany pozostaj\u0105 p\u0142ynne.":"Oceany zamarzaj\u0105 od biegun\xF3w po r\xF3wnik.",[["Rok na Ziemi",t.wolna?"nie ma ko\u0144ca":t.rok>3?di(t.rok)+Le+"roku":Math.round(t.rok*Af)+Le+"dni"],["Odleg\u0142o\u015B\u0107 od S\u0142o\u0144ca",t.wolna?"coraz wi\u0119ksza":`${Math.round(t.min*149.6)}\u2013${Math.round(t.max*149.6)}${Le}mln${Le}km`],["\u015Arednia temperatura",i===null?"ci\u0105gle spada":Math.round(i).toLocaleString("pl-PL").replace("-","\u2212")+Le+"\xB0C"],["Uciekaj\u0105ce planety",e+" z 8"]]]},zm:s=>wf(s),st:()=>wf(1)},ksiezyc:{t:"Ile ma wa\u017Cy\u0107 Ksi\u0119\u017Cyc?",min:0,max:3,kr:.1,pre:[["Zabierz go",0],["Dzi\u015B",1],["2\xD7 ci\u0119\u017Cszy",2],["3\xD7",3]],u:"Niebieska pow\u0142oka to p\u0142ywy oceanu, na rysunku ogromnie powi\u0119kszone. \u017B\xF3\u0142ta linia to o\u015B Ziemi.",start:()=>Ei(7.6+pi,{cel:"ziemia",pitch:.2,dop:s=>{let t=Jt.C.ziemia.sw;s.yaw0=K.yaw,s.yaw=t.x>0?0:Math.PI}}),wsp:s=>s===0?"Brak<small>Ksi\u0119\u017Cyca</small>":di(s)+"<small>dzisiejszej masy</small>",licz:s=>{let t=If(s),e=Lf(wn.mln,s);return Qe.tilt=e,[s===0?wn.mln>3?e>38?"O\u015B mocno si\u0119 przechyli\u0142a. Lato przy biegunach jest upalne, a zima trwa w ciemno\u015Bci.":e<15?"O\u015B prawie si\u0119 wyprostowa\u0142a i pory roku niemal znikn\u0119\u0142y.":"O\u015B Ziemi si\u0119 chwieje, bo nic jej ju\u017C nie stabilizuje.":"P\u0142ywy s\u0142abn\u0105 do jednej trzeciej, bo zostaje tylko S\u0142o\u0144ce. Przesu\u0144 czas i zobacz, co zrobi o\u015B Ziemi.":s>1.05?"Przyp\u0142ywy s\u0105 znacznie wy\u017Csze i wdzieraj\u0105 si\u0119 g\u0142\u0119biej w l\u0105d.":s<.95?"P\u0142ywy s\u0142abn\u0105, a przybrze\u017Cne ekosystemy trac\u0105 sw\xF3j rytm.":"Ksi\u0119\u017Cyc podnosi oceany i pomaga utrzyma\u0107 o\u015B Ziemi. Spr\xF3buj go zabra\u0107.",[["Najwi\u0119kszy p\u0142yw na oceanie",Math.round(t.razem*100)+Le+"cm"],["Nachylenie osi",di(e)+"\xB0"],["Najja\u015Bniejsza noc",s===0?"tylko gwiazdy":"pe\u0142nia Ksi\u0119\u017Cyca"]]]},zm:s=>{K.mk=s,s>0&&(wn.mln=0,Et("#suwak2").value=0),Et("#czasowy").hidden=s>0},st:()=>{K.mk=1,wn.mln=0,Et("#suwak2").value=0,Qe.tilt=23.44}},wulkan:{t:"Jak silny ma by\u0107 wybuch?",min:0,max:7,kr:.5,pre:[["Spok\xF3j",0],["Rok 1944",3],["Pompeje, 79 r.",5],["Tambora",7]],u:"VEI to skala si\u0142y erupcji. Ka\u017Cdy kolejny stopie\u0144 oznacza oko\u0142o 10 razy wi\u0119cej wyrzuconego materia\u0142u. Czas p\u0142ynie 22 razy szybciej.",start:()=>Wm("wulkan"),wsp:s=>s<1?"Drzemie":di(s,s%1?1:0)+"<small>w skali VEI</small>",licz:s=>{let t=Io.wulkan,e=t?.info||{},n=Math.round(e.km||0),i=t?.dot||{},r=t?.hc||0;return[s<1?"Wezuwiusz \u015Bpi od 1944 roku. U jego st\xF3p i w okolicach Neapolu \u017Cyj\u0105 oko\u0142o 3 miliony ludzi.":s<3?"Ma\u0142y wybuch. Popi\xF3\u0142 opada blisko krateru, a mieszka\u0144cy maj\u0105 czas na ucieczk\u0119.":s<4.5?"Popi\xF3\u0142 zasypuje okoliczne miasteczka i zamyka lotniska we W\u0142oszech.":i.Neapol?"Rozgrzana chmura dotar\u0142a do Neapolu. Na ucieczk\u0119 by\u0142o kilkana\u015Bcie minut.":i.Pompeje?"Rozgrzany popi\xF3\u0142 i gaz dotar\u0142y do Pompej\xF3w. Tak zgin\u0119\u0142o miasto w 79 roku.":s<6?"Kolumna si\u0119ga stratosfery. Gdy zacznie si\u0119 zapada\u0107, po zboczach rusz\u0105 chmury o temperaturze setek stopni.":"Taki wybuch och\u0142adza klimat ca\u0142ej Ziemi. Po erupcji Tambory nadszed\u0142 rok bez lata.",[["Kolumna popio\u0142u",di(r)+Le+"km"],["Wyrzucony materia\u0142",s<2?"\u015Bladowy":(ta(s)<1?di(ta(s),ta(s)<.1?3:1):Math.round(ta(s)))+Le+"km\xB3"],["Sp\u0142ywy zaj\u0119\u0142y",n+Le+"km\xB2"],["Pompeje",i.Pompeje?"zasypane po "+Math.round(i.Pompeje/60)+Le+"min":"stoj\u0105"]]]},zm:s=>Po("wulkan",s),st:()=>Po("wulkan",0)},tsunami:{t:"Jak wysoka ma by\u0107 fala?",min:0,max:30,kr:1,pre:[["Spok\xF3j",0],["3 m",3],["Rok 1755",7],["15 m",15],["30 m",30]],u:"Wysoko\u015B\u0107 na skraju mapy, oko\u0142o 20 km od miasta. Wysoko\u015Bci na rysunku s\u0105 podwojone, a czas p\u0142ynie 58 razy szybciej.",start:()=>Wm("tsunami"),wsp:s=>s?s+"<small>m na otwartym morzu</small>":"Spok\xF3j<small>na morzu</small>",licz:s=>{let t=Io.tsunami,e=t?.info||{},n=t?t.t/60:0,i=e.km||0;return[s?n<5.5?"Morze najpierw si\u0119 cofa. To ostatni moment, \u017Ceby uciec na wzg\xF3rza.":i<1?"Fala zwalnia na p\u0142yci\u017Anie i ro\u015Bnie. Zaraz dotrze do brzegu.":s<5?"Woda zalewa pla\u017Ce i nabrze\u017Ca. Pr\u0105dy w porcie niszcz\u0105 \u0142odzie.":s<12?"Woda wdziera si\u0119 na nisko po\u0142o\u017Cone brzegi i p\u0142ynie w g\xF3r\u0119 rzeki.":"Fala przechodzi przez ca\u0142e przybrze\u017Cne dzielnice. Bezpieczne s\u0105 tylko wzg\xF3rza.":"Uj\u015Bcie Tagu i Lizbona. W 1755 roku po trz\u0119sieniu ziemi przysz\u0142y tu trzy wielkie fale.",[["Czas od nadej\u015Bcia",Math.round(n)+Le+"min"],["Zalany l\u0105d",di(i)+Le+"km\xB2"],["Woda si\u0119ga na wysoko\u015B\u0107",Math.round(e.mx||0)+Le+"m n.p.m."],["Pr\u0119dko\u015B\u0107 na oceanie","ok. 700"+Le+"km/h"]]]},zm:s=>Po("tsunami",s),st:()=>Po("tsunami",0)},tornado:{t:"Jak mocno ma wia\u0107?",min:90,max:500,kr:10,pre:[["120",120],["200",200],["300",300],["El Reno 2013",480]],u:"Lej to skroplona para. Si\u0119ga ziemi dopiero wtedy, gdy ci\u015Bnienie w \u015Brodku spada wystarczaj\u0105co mocno. Czas p\u0142ynie normalnie.",start:()=>Wm("tornado"),wsp:s=>s+"<small>km/h</small>",licz:s=>{let t=s/3.6,e=Ff(t),n=Oo(t)/1e3;return[e===null?"Silny wiatr \u0142amie ga\u0142\u0119zie, ale to jeszcze nie jest tornado.":e===0?"Odpadaj\u0105 dach\xF3wki i \u0142ami\u0105 si\u0119 ga\u0142\u0119zie.":e===1?"Wiatr zrywa dachy i przewraca przyczepy.":e===2?"Znikaj\u0105 ca\u0142e dachy, a du\u017Ce drzewa wylatuj\u0105 z korzeniami.":e===3?"P\u0119kaj\u0105 \u015Bciany dom\xF3w, a samochody odrywaj\u0105 si\u0119 od ziemi.":e===4?"Solidne domy zostaj\u0105 zr\xF3wnane z ziemi\u0105. Auta lec\u0105 setki metr\xF3w.":"Po domach zostaj\u0105 same fundamenty. Schroni\u0107 mo\u017Cna si\u0119 tylko pod ziemi\u0105.",[["Skala zniszcze\u0144",e===null?"poni\u017Cej EF0":"EF"+e],["Ci\u015Bnienie w \u015Brodku","\u2212"+Math.round(Uf(t))+Le+"hPa"],["Pas najsilniejszego wiatru",Math.round(n*2e3)+Le+"m"],["Lej",kf(0,620,n*1e3,t)>0?"si\u0119ga ziemi":"wisi w powietrzu"]]]},zm:s=>Po("tornado",s),st:()=>Po("tornado",90)},ludzie:{t:"Ile b\u0119dzie nas na Ziemi?",min:0,max:7,kr:.1,pre:[["Prognoza ONZ","onz"],["1 dziecko",1],["2,1",2.1],["3",3],["5",5]],u:"Kliknij kraj na globie, \u017Ceby go wybra\u0107. Przy 2,1 dziecka na kobiet\u0119 ludno\u015B\u0107 na d\u0142u\u017Csz\u0105 met\u0119 si\u0119 nie zmienia.",start:()=>_f(30,.42),wsp:()=>{let s=ve.u.tfr;return di(s??ve.domTfr())+`<small>dziecka na kobiet\u0119${s==null?" dzi\u015B":""}</small>`},licz:()=>Jt.lud.dane?ve.opis():vf,zm:()=>0,st:()=>0},loty:{t:"Ile najwi\u0119kszych lotnisk zamkn\u0105\u0107?",min:0,max:50,kr:1,pre:[["\u017Badnego",0],["5",5],["10",10],["25",25],["50",50]],u:"Rozk\u0142ad lot\xF3w z oko\u0142o 2014 roku, bo nowszych otwartych danych nie ma. Punkty lec\u0105 znacznie szybciej ni\u017C prawdziwe samoloty.",start:()=>_f(12,.62),wsp:s=>s?s+`<small>${Hm(s,"lotnisko zamkni\u0119te","lotniska zamkni\u0119te","lotnisk zamkni\u0119tych")}</small>`:"Wszystkie<small>dzia\u0142aj\u0105</small>",licz:s=>{if(!Jt.lud.dane)return vf;let t=Jt.lud.dane.siecLotow(s),e=Math.round(t.strata*100);return[(s?s<=5?"Zamkn\u0105\u0142e\u015B zaledwie "+s+" z ponad 3 tysi\u0119cy lotnisk.":s<20?"Znikaj\u0105 g\u0142\xF3wne w\u0119z\u0142y przesiadkowe. Podr\xF3\u017Cni musz\u0105 kr\u0105\u017Cy\u0107 przez mniejsze lotniska.":"Bez g\u0142\xF3wnych w\u0119z\u0142\xF3w ca\u0142e regiony trac\u0105 \u0142atwe po\u0142\u0105czenie ze \u015Bwiatem.":"\u015Awiat po\u0142\u0105czony w kilku krokach. Zamknij par\u0119 najwi\u0119kszych lotnisk i zobacz, jak szybko sie\u0107 si\u0119 rwie.").replace("Zamkn\u0105\u0142e\u015B zaledwie "+s,"Zamkni\u0119te jest zaledwie "+s),[["Znikn\u0119\u0142o po\u0142\u0105cze\u0144",e+"%"],["Lotniska odci\u0119te od \u015Bwiata",t.odciete-Jt.lud.dane.siecLotow(0).odciete],["Dok\u0105d dolecisz z Warszawy",t.waw?t.waw.ile.toLocaleString("pl-PL")+Le+Hm(t.waw.ile,"lotnisko","lotniska","lotnisk"):"donik\u0105d"],["\u015Arednio lot\xF3w po drodze",t.waw?di(t.waw.sr):"brak"]]]},zm:s=>Jt.lud.dane?.lotn(s),st:()=>Jt.lud.dane?.lotn(0)},statki:{t:"Kt\xF3r\u0119dy pop\u0142ynie towar?",min:0,max:63,kr:1,prz:[...To.map((s,t)=>[s[1],1<<t]),["Arktyka bez lodu",32]],pyt:"Zamknij przej\u015Bcie",u:"Trasy liczymy od nowa po ka\u017Cdej zmianie, jako najkr\xF3tsze drogi morzem. Czas dotyczy statku p\u0142yn\u0105cego 14 w\u0119z\u0142\xF3w bez postoj\xF3w.",start:()=>_f(48,.3),wsp:()=>"",licz:s=>{let t=Jt.lud.dane;if(!t?.wynikR)return vf;let e=t.wynikR,n=t.bazaR,i=[0,1,2,3,4,7],r=e.filter((c,u)=>!c||c.km>n[u].km+60).length,a=e.some(c=>!c),o=e.some((c,u)=>c&&c.km<n[u].km-60);return[s?a?"Ormuz to jedyne wyj\u015Bcie z Zatoki Perskiej. Bez niego ropa z Kuwejtu i Kataru nie wyp\u0142ynie.":s&1&&s&2?"Oba kana\u0142y zamkni\u0119te. Statki zn\xF3w op\u0142ywaj\u0105 ca\u0142e kontynenty, jak w XIX wieku.":s&32&&o?"Droga przez Arktyk\u0119 jest du\u017Co kr\xF3tsza. Otwiera j\u0105 topniej\u0105cy l\xF3d.":s&1?"Bez Suezu statki z Azji op\u0142ywaj\u0105 Afryk\u0119. Tak by\u0142o w 2021 roku, gdy kana\u0142 zablokowa\u0142 Ever Given.":s&2?"Bez Panamy trzeba p\u0142yn\u0105\u0107 przez Suez albo wok\xF3\u0142 Ameryki Po\u0142udniowej.":s&4?"Statki omijaj\u0105 Malakk\u0119 przez cie\u015Bniny Indonezji. Trac\u0105 niewiele, ale robi si\u0119 tam ciasno.":s&8?"Morze \u015Ar\xF3dziemne traci wyj\u015Bcie na Atlantyk, wi\u0119c droga do p\xF3\u0142nocnej Europy si\u0119 wyd\u0142u\u017Ca.":r?"Trasy si\u0119 wyd\u0142u\u017Caj\u0105.":"Na tych trasach nic si\u0119 nie zmienia.":"Wi\u0119kszo\u015B\u0107 towar\xF3w z Azji p\u0142ynie do nas przez kilka w\u0105skich przej\u015B\u0107. Zamknij jedno z nich.",i.map(c=>{let u=e[c],d=u?Math.round(t.dni(u.km)-t.dni(n[c].km)):0;return[wo[c][0]+" \u2013 "+wo[c][1],u?Math.round(t.dni(u.km))+Le+"dni"+(d?` <em class="${d>0?"gorzej":"lepiej"}">${d>0?"+":"\u2212"}${Math.abs(d)}</em>`:""):'<em class="gorzej">brak drogi</em>']})]},zm:s=>{Jt.lud.dane?.statki(s).then(ds)},st:()=>Jt.lud.dane?.statki(0)},kable:{t:"Kt\xF3re kable przeci\u0105\u0107?",min:0,max:31,kr:1,prz:Ao.map((s,t)=>[s[0],1<<t]),pyt:"Przetnij wszystkie kable",u:"Pokazujemy 72 wa\u017Cne systemy, a na \u015Bwiecie jest ich ponad 500. Miasta ko\u0144cowe s\u0105 prawdziwe, a przebieg po dnie przybli\u017Cony. Czas liczymy z drogi \u015Bwiat\u0142a w obie strony.",start:()=>_f(8,.45),wsp:()=>"",licz:s=>{let t=Jt.lud.dane,e=Qv;if(!t||!e)return vf;let n=e.wyn.filter(a=>!a).length,i=e.wyn.some((a,o)=>a&&a.ms>e.baza[o].ms+1);return[s?n?"Cz\u0119\u015Bci po\u0142\u0105cze\u0144 nie da si\u0119 ju\u017C poprowadzi\u0107 po dnie ani l\u0105dem. Zostaj\u0105 satelity, o wiele za wolne na ca\u0142y ruch.":i?"Dane znajduj\u0105 objazd. Bia\u0142e linie to nowa, d\u0142u\u017Csza droga.":"Dane na tych trasach i tak p\u0142yn\u0105 inn\u0105 drog\u0105, ale zapas po\u0142\u0105cze\u0144 jest mniejszy.":"Prawie ca\u0142y internet mi\u0119dzy kontynentami p\u0142ynie takimi kablami po dnie morza, nie przez satelity.",[...Gm.map(([a,o],l)=>{let c=e.wyn[l],u=c?Math.round(c.ms-e.baza[l].ms):0;return[a+" \u2013 "+o,c?Math.round(c.ms)+Le+"ms"+(u?` <em class="gorzej">+${u}</em>`:""):'<em class="gorzej">brak drogi</em>']}),["Przeci\u0119te systemy",e.systemy+" z "+t.systemy]]]},zm:s=>{Jt.lud.dane&&(Qv=Jt.lud.dane.kable(s))},st:()=>Jt.lud.dane?.kable(0)},morza:{t:"Jak wysoko ma si\u0119ga\u0107 morze?",min:-130,max:70,kr:1,pre:[["Epoka lodowa",-120],["Dzi\u015B",0],["+1 m",1],["+7 m",7],["Ca\u0142y l\xF3d",66]],u:"Mapa ma oczka po oko\u0142o 9 km i pomija wa\u0142y oraz tamy. Nie oceniaj po niej konkretnego adresu.",start:()=>Ei((Tu?7.24:7.06)+pi*.7,{cel:"ziemia",pitch:.9,dop:Ef(15,.5)}),wsp:s=>(s>0?"+":s<0?"\u2212":"")+Math.abs(s)+"<small>"+(s?"m wzgl\u0119dem dzi\u015B":"m, czyli jak dzi\u015B")+"</small>",licz:s=>{let t=s>0?Ds.morza.zal[s]:0,e=s<0?Ds.morza.ods[-s]:0,n=Ds.morza.miasta.filter(r=>s>0&&Math.max(1,r.t)<=s);return[s===0?"Tak wygl\u0105da dzisiejsze wybrze\u017Ce. Przesu\u0144 suwak w dowoln\u0105 stron\u0119.":s<-60?"Do Anglii da si\u0119 doj\u015B\u0107 such\u0105 stop\u0105, a Azja \u0142\u0105czy si\u0119 z Ameryk\u0105.":s<0?"Morze si\u0119 cofa i ods\u0142ania p\u0142ytkie dno.":s<3?"Na globusie prawie nic si\u0119 nie zmienia, ale na nisko po\u0142o\u017Conych wybrze\u017Cach mieszkaj\u0105 setki milion\xF3w ludzi.":s<12?"Pod wod\u0105 s\u0105 \u017Bu\u0142awy i znaczna cz\u0119\u015B\u0107 Holandii. Tyle da\u0142by stopiony l\xF3d Grenlandii.":s<50?"Ba\u0142tyk wchodzi w g\u0142\u0105b Polski, a delty wielkich rzek znikaj\u0105.":"Stopnia\u0142 prawie ca\u0142y l\xF3d na Ziemi. P\xF3\u0142nocna Polska jest dnem morza.",[s<0?["Ods\u0142oni\u0119te dno",di(e)+Le+"mln"+Le+"km\xB2"]:["Zalany l\u0105d",di(t)+Le+"mln"+Le+"km\xB2"],["To jak",s?Math.round((t+e)/.3127)+Le+Hm(Math.round((t+e)/.3127),"Polska","Polski","Polsk"):"nic"],["Miasta pod wod\u0105",s<0?"\u017Cadne":n.length+" z "+Ds.morza.miasta.length]]]},zm:s=>{Qe.poziom=s},st:()=>{Qe.poziom=0}}},vf=["Wczytuj\u0119 dane o \u015Bwiecie\u2026",[]],ve=null,Qv=null,_f=(s,t)=>Ei((Tu?7.36:7.3)+pi*.8,{cel:"ziemia",pitch:t,dop:Ef(s,.5)});function XT(s){let t=Jt.lud.dane;if(s<0)return Ei(7.3+pi*.8,{cel:"ziemia"});let[,,e,n]=t.kraje[s];if(e==null)return;let i=qT(s);Ei((i>3e5?7.12:i>6e4?7.05:7)+pi*.7,{cel:"ziemia",pitch:Math.max(-.9,Math.min(1.05,e*wu-(e>-5?.05:-.05))),yaw:n*wu+Jt.obrotZ(K.lata),T:zo?.01:1.8})}var qT=s=>{let t=0;for(let e=0;e<21;e++)t+=Jt.lud.dane.D.p(s,15,e);return t};function $m(){let s=ve.u,t=Jt.lud.dane?.kraje[s.k]?.[0];history.replaceState(null,"","#ludzie="+(s.tfr??"onz")+(t?"&kraj="+t:"")+(s.mig!=null?"&migracje="+s.mig:""))}async function jT(s,t){try{if(await Jt.lud.wczytaj(),ve.gotowe||(ve.gotowe=1,ve.podlacz(),$T()),ce!==s)return;Et("#panel").classList.remove("czeka"),Jt.lud.st.tryb=s,s==="ludzie"?(ve.u.rok=zo?2025:1950,ve.u.gra=!zo,ve.kraj(t?.kraj?Jt.lud.dane.kraje.findIndex(e=>e[0]===t.kraj):-1,!!t?.kraj),t?.mig!=null&&(ve.u.mig=t.mig,ve.ruszono()),t?.tfr!=null?ve.ustawTfr(t.tfr):ve.licz(),Et("#suwak").value=ve.u.tfr??ve.domTfr(),$m()):hr[s].zm(wn[s]),ds()}catch(e){if(console.error(e),ce!==s)return;hs(),bf("Nie uda\u0142o si\u0119 wczyta\u0107 danych o \u015Bwiecie. Sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie."),setTimeout(()=>Et("#blad").hidden=!0,6e3)}}var Ls=s=>s==="ludzie"||s==="loty"||s==="statki"||s==="kable",jm=s=>s in Xi,Rf={slonce:1,ksiezyc:1,morza:0,wulkan:0,tsunami:0,tornado:90,ludzie:0,loty:0,statki:0,kable:0},YT={...Rf,statki:1,kable:1,wulkan:5,tsunami:15,tornado:300};function Po(s,t){let e=Io[s],n=s==="tornado"?t/3.6:t;l_[s]=n,e&&(e.sila!==n&&s!=="tornado"&&Jt.zyw.zeruj(e),e.sila=n)}var l_={};function Wm(s){let t=Xi[s];Mf=!1,Ei(t.L+pi*.9,{cel:"ziemia",miejsce:s,dop:Ef(t.lo,.55),T:zo?void 0:Math.min(22,5.5+Math.abs(K.L-8.1)*.75+3.5*1.2)})}var Mf=!1,ZT=()=>K.L<5.4;function ds(){if(!ce)return;let s=hr[ce],t=wn[ce];Et("#p-w").innerHTML=s.wsp(t);let[e,n]=s.licz(t);Et("#p-z").textContent!==e&&(Et("#p-z").textContent=e),Et("#p-d").innerHTML=n.map(([i,r])=>`<div><dt>${i}</dt><dd>${r}</dd></div>`).join(""),Et("#p-w2").textContent=wn.mln<.01?"0 lat":di(wn.mln,wn.mln%1?1:0)+Le+"mln lat",Et("#suwak").setAttribute("aria-valuetext",Et("#p-w").textContent),document.querySelectorAll("#presety button").forEach(i=>i.setAttribute("aria-pressed",s.prz?!!(t&+i.dataset.b):ce==="ludzie"?i.dataset.v===(ve.u.tfr==null?"onz":String(ve.u.tfr)):+i.dataset.v===t))}function Lo(s){let t=hr[ce];if(ce==="ludzie")return Jt.lud.dane?(s=s==="onz"?null:Math.round(s*10)/10,ve.ustawTfr(s),Et("#suwak").value=s??ve.domTfr(),$m(),ds()):void 0;s=Math.round(s/t.kr)*t.kr,s=+s.toFixed(2),wn[ce]=s,Et("#suwak").value=s,t.zm(s),ds(),history.replaceState(null,"","#"+ce+"="+s)}function bu(s,t,e){if(!r_)return;Et("#blad").hidden=!0,ce&&(hr[ce].st(),wn[ce]=Rf[ce]),Tn.classList.remove("start"),Tn.classList.add("eks"),ce=s;let n=hr[s],i=Et("#suwak");Et("#p-t").textContent=n.t,Et("#p-u").textContent=n.u,i.min=n.min,i.max=n.max,i.step=n.kr,Et("#pyt").hidden=!n.pyt,Et("#pyt").textContent=n.pyt||"",Et("#presety").classList.toggle("prz",!!n.prz),i.hidden=Et("#p-w").hidden=!!n.prz,Tn.classList.toggle("ludzie",s==="ludzie"),Et("#wyk").hidden=Et("#kto").hidden=s!=="ludzie",Et("#migr").hidden=!0,Et("#panel").classList.toggle("czeka",Ls(s)&&!Jt.lud.dane),Jt.lud.st.tryb=Ls(s)&&Jt.lud.dane?s:null,u_(tA(s)),Et("#presety").innerHTML=n.prz?n.prz.map(([r,a])=>`<button data-b="${a}">${r}</button>`).join(""):n.pre.map(([r,a])=>`<button data-v="${a}">${r}</button>`).join(""),Et("#czasowy").hidden=!0,Et("#panel").hidden=!1,Et("#panel").scrollTop=0,Qe.plyw=s==="ksiezyc"?1:0,Qe.sztucz=s==="morza"||Ls(s)?1:0,Qe.obl=s==="morza"||Ls(s)?0:s==="ksiezyc"?.5:1,Qe.pasy=s==="slonce"?.25:1,Cf(),Et("#czas").classList.toggle("nie",s==="morza"||Ls(s)&&s!=="ludzie"),i.setAttribute("aria-label",s==="ludzie"?"Liczba dzieci na kobiet\u0119":n.t),s==="ludzie"?ds():Lo(t??YT[s]),n.start(),Ls(s)&&jT(s,e)}function hs(){if(!ce)return;hr[ce].st(),wn[ce]=Rf[ce];let s=ce;ce=null,Tn.classList.remove("eks","ludzie"),Et("#panel").hidden=Et("#wyk").hidden=!0,Jt.lud.st.tryb=null,Object.assign(Qe,{plyw:0,sztucz:0,obl:1,pasy:1,poziom:0,tilt:23.44}),Cf(),Et("#czas").classList.remove("nie"),history.replaceState(null,"",location.pathname+location.search),Et(`[data-eks=${s}]`).focus({preventScroll:!0})}function Cf(){let s=innerWidth<=760;Qe.przes=Tn.classList.contains("start")?s?[-.06,-.14]:[.16,-.03]:s?ce?[0,-.27]:[-.07,-.12]:ce==="ludzie"&&innerWidth>=1240?[.02,0]:ce?[.12,0]:[0,0]}var ur=[];function Vn(s,t,e,n,i,r=1,a=null){let o=document.createElement(i?"button":"span");return o.className="et "+t,o.textContent=s,i&&(o.onclick=i,o.tabIndex=-1),Et("#etykiety").append(o),ur.push({e:o,poz:e,wid:n,pri:r,w:0,lok:a}),o}function KT(){Vn("Tu jeste\u015Bmy","tu",()=>Jt.rzut([0,0,0]),t=>t>18.7,null,9),Vn("S\u0142o\u0144ce","kl",()=>Jt.C.slonce.kt>60?null:Jt.rzut([0,0,0]),t=>t>9.6&&t<18.7&&K.m>0,()=>yf("slonce"),8),mi.forEach((t,e)=>Vn(Pn[t].n,"kl",()=>Jt.C[t].kt>90?null:Jt.rzut(Jt.C[t].poz),n=>n>(t==="ziemia"?7.9:9.4)&&n<14.1&&n<s_[e]+1.75,()=>yf(t),t==="ziemia"?7:6)),Vn("Ksi\u0119\u017Cyc","kl",()=>Jt.C.ksiezyc.kt>90?null:Jt.rzut(Jt.C.ksiezyc.poz),t=>t<9.75&&K.mk>0,()=>yf("ksiezyc"),5);let s=Pi(ms(259,12.4)).map(t=>t*173*i_);Vn("Voyager 1, najdalszy wytw\xF3r cz\u0142owieka","gw",()=>Jt.rzut(s),t=>t>13.5&&t<14.9&&!ce,null,4),Vn("Galaktyka Andromedy","gw",()=>Jt.rzut(Jt.POZ_A),t=>t>20.6&&!Tn.classList.contains("start"),null,3);for(let[t,...e]of Ds.nazwy){let n=Pi(mr(e)).map(r=>r*Kv),i=Math.hypot(...e);Vn(t,"gw",()=>Jt.rzut(n),r=>r>15.2&&r<18.9&&r<qi(i*Kv)+1.7,null,i<9?3:2)}for(let t of Ds.morza.miasta){let e=Vn(t.n,"mi",()=>Jt.naZiemi(t.la,t.lo),n=>ce==="morza"&&n<8,null,["Gda\u0144sk","Warszawa","Londyn","Amsterdam","Nowy Jork"].includes(t.n)?5:3);t.e=e}for(let[t,e,n,i]of[["wulkan","Neapol",-11.8,-7],["wulkan","Pompeje",7.3,4.5],["tsunami","Lizbona",8.6,-4.6],["tsunami","Bel\xE9m",2.8,-2.6],["tsunami","Almada",7.3,-.9],["tsunami","Caparica",.6,2.9],["tornado","El Reno",8.4,-8.8]])Vn(e,"mi",()=>{let r=K.lok;return r&&Jt.zyw.rzut(n,Jt.zyw.wys(r,n,i)+.03,i)},r=>r<5.1,null,5,t);ur.sort((t,e)=>e.pri-t.pri)}var Kr=(s,t)=>Jt.naZiemi(s,t);function $T(){let s=Jt.lud.dane;To.forEach(([,i,r,a],o)=>Vn(i,"mi zl",()=>Kr(r,a),()=>ce==="statki",()=>Lo(wn.statki^1<<o),9)),Ao.forEach(([i,r,a],o)=>Vn(i,"mi zl",()=>Kr(r,a),()=>ce==="kable",()=>Lo(wn.kable^1<<o),9));for(let[i,r,a]of[["Szanghaj",31,122.3],["Rotterdam",52,3.9],["Gda\u0144sk",54.5,18.9],["Nowy Jork",40.4,-73.8],["Los Angeles",33.7,-118.4],["Bombaj",18.9,72.6],["Santos",-24.2,-46.2],["Houston",29.2,-94.5],["Tokio",35.1,139.8]])Vn(i,"gw",()=>Kr(r,a),()=>ce==="statki",null,4);for(let[i,r,a]of[["Warszawa",52.2,21],["Nowy Jork",40.7,-74.2],["Tokio",35.7,139.7],["Bombaj",19.1,73],["S\xE3o Paulo",-23.5,-46.6],["Kapsztad",-33.9,18.5],["Singapur",1.3,104],["Lizbona",38.5,-9.2],["Marsylia",43.2,5.3],["Sydney",-33.8,151.3]])Vn(i,"gw",()=>Kr(r,a),()=>ce==="kable",null,4);let t={Frankfurt:"Frankfurt",Paris:"Pary\u017C",Istanbul:"Stambu\u0142",Beijing:"Pekin",Munich:"Monachium",Moscow:"Moskwa",Dubai:"Dubaj",London:"Londyn",Rome:"Rzym",Brussels:"Bruksela",Vienna:"Wiede\u0144",Zurich:"Zurych",Copenhagen:"Kopenhaga",Madrid:"Madryt",Shanghai:"Szanghaj","New York":"Nowy Jork",Newark:"Newark",Milano:"Mediolan",Milan:"Mediolan",Guangzhou:"Kanton",Seoul:"Seul",Singapore:"Singapur",Stockholm:"Sztokholm",Dublin:"Dublin",Athens:"Ateny",Geneva:"Genewa",Lisbon:"Lizbona",Philadelphia:"Filadelfia",Prague:"Praga",Tokyo:"Tokio",Duesseldorf:"D\xFCsseldorf",Cairo:"Kair","Hong Kong":"Hongkong",Antwerp:"Antwerpia",Doha:"Doha"},e=new Set;s.nazL.slice(0,50).forEach(([,i],r)=>{let a=t[i]||i;e.has(a)||(e.add(a),Vn(a,"gw",()=>Kr(s.LV[r*2]/360,s.LV[r*2+1]/180),()=>ce==="loty"&&(r<14||r<wn.loty),null,5-r/20))});let n=Vn("","tu",()=>{let i=s.kraje[ve.u.k];return i&&i[2]!=null?Kr(i[2],i[3]):null},()=>ce==="ludzie"&&ve.u.k>=0,null,9);ve.etyk=()=>{n.textContent=s.kraje[ve.u.k]?.[1]||"",ur.find(i=>i.e===n).sz=void 0};for(let i of["POL","CHN","IND","USA","NGA","BRA","DEU","EGY","IDN","JPN","COD","MEX","RUS","AUS","ESP","UKR","IRN","ETH","ZAF","ARG"]){let r=s.kraje.findIndex(o=>o[0]===i),a=s.kraje[r];Vn(a[1],"kl",()=>Kr(a[2],a[3]),()=>ce==="ludzie"&&ve.u.k!==r,()=>ve.kraj(r,!0),i==="POL"?7:4)}ur.sort((i,r)=>r.pri-i.pri)}function JT(){let s=innerWidth,t=innerHeight,e=[...Ym,c_],n=innerWidth<=760?58:104,i=ce&&!Et("#panel").hidden?Et("#panel").getBoundingClientRect():null,r=!ce&&!Tn.classList.contains("start")?Do:null;for(let a of ur){let o=(a.lok?K.lokalnie&&K.miejsce===a.lok:!K.miejsce||K.L>7.2)&&a.wid(K.L)?a.poz():null;if(o&&!Number.isFinite(o[0])&&(o=null),o){a.sz??=a.e.offsetWidth;let l=o[0],c=o[1],u=[l-6,c-15,l+a.sz+6,c+15];l<4||l+a.sz>s-n-4||c<54||c>t-12||e.some(d=>u[0]<d[2]&&u[2]>d[0]&&u[1]<d[3]&&u[3]>d[1])||[i,r].some(d=>d&&u[0]<d.right&&u[2]>d.left&&u[1]<d.bottom&&u[3]>d.top)?o=null:(e.push(u),a.e.style.transform=`translate(${l.toFixed(1)}px,${(c-16).toFixed(1)}px)`)}!!o!==a.w&&(a.w=!!o,a.e.classList.toggle("w",a.w))}if(ce==="statki"||ce==="kable"){for(let a of ur)if(a.e.classList.contains("zl")&&a.w){let o=ce==="statki"?To.map(l=>l[1]):Ao.map(l=>l[0]);a.e.classList.toggle("za",!!(wn[ce]>>o.indexOf(a.e.textContent)&1))}}if(ce==="morza")for(let a of Ds.morza.miasta){let o=K.poziom>=Math.max(1,a.t)-.3;o!==a.z&&(a.z=o,a.e.classList.toggle("za",o),ur.find(l=>l.e===a.e).sz=void 0)}}var Ym=[],c_=[0,0,0,0],Do=null,t_="",Xm=0,QT={wulkan:"Jeden z najgro\u017Aniejszych wulkan\xF3w na \u015Bwiecie. Pod nim le\u017Cy Neapol, a po drugiej stronie ruiny Pompej\xF3w.",tsunami:"Tu Tag wpada do Atlantyku. W 1755 roku trz\u0119sienie ziemi, tsunami i po\u017Car zniszczy\u0142y wi\u0119kszo\u015B\u0107 miasta.",tornado:"Aleja Tornad. W 2013 roku przesz\u0142o t\u0119dy tornado szerokie na ponad 4 kilometry."};function _u(){let[,s,t]=K.miejsce&&K.L<6.6?[0,Xi[K.miejsce].n,QT[K.miejsce]]:FT.find(o=>K.L>=o[0]),e=K.cel,n=e!=="ziemia"&&K.L<Math.min(e==="ksiezyc"?8.3:10.3,qi(Pn[e].R)+2.1),i=n?Pn[e].n:s==="Ziemia"&&e!=="ziemia"?Pn[e].n:s==="Ziemia i Ksi\u0119\u017Cyc"&&e!=="ziemia"&&e!=="ksiezyc"?Pn[e].n:s,r=i===s?t:OT[e]||t;if(i===t_)return;t_=i;let a=Et("#opis");a.classList.add("zm"),clearTimeout(_u.t),_u.t=setTimeout(()=>{a.querySelector("h2").textContent=i,a.querySelector("p").textContent=r,a.classList.remove("zm"),Do=a.getBoundingClientRect()},_u.raz?240:0),_u.raz=1}var tA=s=>Ls(s)?"ludzkosc":jm(s)?"zywioly":"kosmos";function u_(s){document.querySelectorAll("[data-gr]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.gr===s)),document.querySelectorAll("[data-w]").forEach(t=>t.hidden=t.dataset.w!==s),ce||(Do=Et("#opis").getBoundingClientRect())}function Zm(){bn&&(bn.dop=null,bn=null,Tn.classList.remove("lot"),Qe.L=K.L)}function lr(s){Zm(),Tn.classList.contains("start")&&yu(),Qe.L=Km(Qe.L+s)}var yu=()=>{Tn.classList.remove("start"),Cf()},Sf=(s,t)=>{K.lokalnie?(K.yawL+=s,K.pitchL=Math.max(.02,Math.min(1.35,K.pitchL+t))):(K.yaw+=s,K.pitch=Math.max(-1.5,Math.min(1.5,K.pitch+t)))};function Jm(){let s=Et("#scena"),t=new Map,e=0;s.addEventListener("wheel",n=>{n.preventDefault(),lr(Math.max(-90,Math.min(90,n.deltaY*(n.deltaMode?30:1)))*.0024)},{passive:!1}),Et("#tasma").addEventListener("wheel",n=>{n.preventDefault(),lr(Math.sign(n.deltaY)*.2)},{passive:!1}),s.addEventListener("pointerdown",n=>{s.setPointerCapture(n.pointerId),t.set(n.pointerId,[n.clientX,n.clientY]),Ai.yaw=Ai.pitch=0,bn&&t.size>1&&Zm(),e=0,t.klik=t.size===1?[n.clientX,n.clientY,performance.now()]:null}),s.addEventListener("pointermove",n=>{let i=t.get(n.pointerId);if(!i)return;let r=n.clientX-i[0],a=n.clientY-i[1];if(t.set(n.pointerId,[n.clientX,n.clientY]),t.size===2){let[l,c]=[...t.values()],u=Math.hypot(l[0]-c[0],l[1]-c[1]);e&&lr(-qi(u/e)*1.6),e=u;return}bn&&(bn.yaw=bn.pitch=null,bn.dop=null);let o=K.lokalnie?.004:.0052*Math.min(1,Math.max(.16,(K.dist/Pn[K.cel].R-1)*.32));Ai.yaw=-r*o,Ai.pitch=a*o,Sf(Ai.yaw,Ai.pitch),t.t=performance.now()});for(let n of["pointerup","pointercancel"])s.addEventListener(n,i=>{t.delete(i.pointerId);let r=t.klik;if(t.klik=null,r&&n==="pointerup"&&ce==="ludzie"&&Jt.lud.dane&&performance.now()-r[2]<450&&Math.hypot(i.clientX-r[0],i.clientY-r[1])<7){let a=Jt.podKursorem(i.clientX,i.clientY),o=a?Jt.lud.dane.kto(...a):-1;o!==ve.u.k&&ve.kraj(o,o>=0);return}e=0,performance.now()-(t.t||0)>60&&(Ai.yaw=Ai.pitch=0),t.pusty=!t.size});Jm.P=t,addEventListener("keydown",n=>{if(Et("#dane").open||n.target.matches("input")){n.key==="Escape"&&ce&&hs();return}let i={ArrowUp:()=>lr(-.18),ArrowDown:()=>lr(.18),"+":()=>lr(-.18),"-":()=>lr(.18),ArrowLeft:()=>Sf(-.09,0),ArrowRight:()=>Sf(.09,0),Escape:hs}[n.key];i?(n.preventDefault(),i()):n.key===" "&&!n.target.closest("button,a")&&(n.preventDefault(),Et("#pauza").click())}),Et("#lec").onclick=()=>{yu(),Au()},Et("#sam").onclick=()=>{yu(),Et("#scena").focus()},Et("#logo").onclick=()=>{hs(),Ei(21.25,{pitch:.72,T:Math.min(16,2+Math.abs(21.25-K.L))})},document.querySelectorAll("[data-eks]").forEach(n=>n.onclick=()=>bu(n.dataset.eks)),Et("#zamknij").onclick=hs,Et("#suwak").oninput=n=>Lo(+n.target.value),Et("#suwak2").oninput=n=>{wn.mln=+n.target.value,ds()},Et("#presety").onclick=n=>{let i=n.target.closest("button");i&&!Et("#panel").classList.contains("czeka")&&Lo(i.dataset.b?wn[ce]^+i.dataset.b:i.dataset.v==="onz"?"onz":+i.dataset.v)},document.querySelectorAll("[data-gr]").forEach(n=>n.onclick=()=>u_(n.dataset.gr)),Et("#pauza").onclick=()=>{ce==="ludzie"&&ve.gotowe?ve.u.rok>=2100?(ve.u.rok=1950,ve.u.gra=!0,Kn=!1):ve.u.gra?Kn=!Kn:(ve.u.gra=!0,Kn=!1):Kn=!Kn,Et("#pauza").classList.toggle("st",Kn),Et("#pauza").setAttribute("aria-label",Kn?"Wzn\xF3w czas":"Zatrzymaj czas")},Et("#o").onclick=()=>Et("#dane").showModal(),Et("#d-z").onclick=()=>Et("#dane").close(),Et("#dane").onclick=n=>{n.target.id==="dane"&&n.target.close()},Et("#skala").oninput=n=>{Zm(),Tn.classList.contains("start")&&yu(),Qe.L=Km(+n.target.value)};for(let[n,i]of o_){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{hs(),Tn.classList.contains("start")&&yu(),i<5?bu("wulkan"):i<8?Au():Ei(i>20?i:i+pi,{cel:i<10?"ziemia":K.cel,pitch:i>20?.72:i<14&&i>10?.6:null})},Et("#miejsca").append(r)}}var Tf=1,fi=1,Mu=16,Su=0;function e_(){Tf=Math.min(devicePixelRatio,Tu?2:1.75),fi=Math.min(fi,Tf);let s=innerWidth,t=innerHeight;Jt.rozmiar(s,t,fi);let e=Math.tan(Jt.cam.fov*wu/2)*Math.min(1,(s-(s>760?104:58))/t);pi=Math.max(0,qi(.384/e)),qm=qi(2*Math.tan(Jt.cam.fov*wu/2)*s/t),cr.rozmiar(),ve?.umiesc(),Cf(),Do=Et("#opis").getBoundingClientRect(),ur.forEach(n=>n.sz=void 0)}function h_(s){if(bn)VT(s);else{if(K.miejsce&&Qe.L>7.9&&(K.miejsce=K.lok=null,jm(ce)&&hs()),Qe.L=Km(Qe.L),K.L+=(Qe.L-K.L)*(1-Math.exp(-s*7)),!Jm.P.size){Sf(Ai.yaw,Ai.pitch);let i=Math.exp(-s*4.2);Ai.yaw*=i,Ai.pitch*=i}Tn.classList.contains("start")&&!zo&&(K.yaw+=s*.012)}let t=(i,r)=>Math.exp(-s*r);for(let i of["plyw","sztucz","obl","pasy"])K[i==="plyw"?"plyw":i]+=(Qe[i]-K[i])*(1-t(i,2.6));K.poziom+=(Qe.poziom-K.poziom)*(1-Math.exp(-s*5)),K.tilt+=(Qe.tilt-K.tilt)*(1-Math.exp(-s*5));for(let i of[0,1])vu[i]+=(Qe.przes[i]-vu[i])*(1-Math.exp(-s*2.4));if(K.przes=[Math.round(vu[0]*1e4)/1e4,Math.round(vu[1]*1e4)/1e4],Jt.lud.st.pauza=Kn,ce==="ludzie"&&(ve.krok(s,Kn||K.L>7.75||bn&&bn.t<.8&&ve.u.rok<1951),ve.u.rok>=2100&&!ve.kon?(ve.kon=1,ds()):ve.u.rok<2100&&(ve.kon=0)),WT(s),K.lokalnie&&!Mf){Mf=!0;let i=Xi[K.miejsce];K.yawL=i.yaw,K.pitchL=i.pitch,Jt.zyw.zeruj(K.lok),K.lok.sila=l_[K.miejsce]??Rf[K.miejsce]}else K.lokalnie||(Mf=!1);Tn.classList.toggle("dzien",!!K.lokalnie&&ZT()),K.dtL=Kn?0:Math.min(s,.05),Jt.klatka(s),JT(),_u();let e=K.L+qm;if(cr.rysuj(e),Xm+=s,Xm>.09){Xm=0,Et("#wskaz b").textContent=mu(10**e),document.activeElement!==Et("#skala")&&(Et("#skala").value=K.L),Et("#skala").setAttribute("aria-valuetext",mu(10**e)),Et("#data").textContent=new Date(Date.UTC(2e3,0,1,12)+K.lata*Af*864e5).toLocaleDateString("pl-PL",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});let i=+Et("#tempo").dataset.v,r=i/3600,a=i/86400;if(K.lokalnie){let o=K.lok,l=o.t/60;Et("#data").textContent=l<1?Math.round(o.t)+Le+"s symulacji":Math.floor(l)+Le+"min "+String(Math.floor(o.t%60)).padStart(2,"0")+Le+"s",jm(ce)&&ds()}if(Et("#tempo").textContent=Kn?"czas zatrzymany":K.miejsce&&K.L<7.95?K.lokalnie&&K.lok?.sim>1?K.lok.sim+Le+"razy szybciej":"czas rzeczywisty":"1"+Le+"s = "+(r<1?Math.round(i/60)+Le+"min":a<2?Math.round(r)+Le+"godz.":a<60?Math.round(a)+Le+"dni":Math.round(a/30.4)+Le+"mies."),ce==="ludzie"){let o=ve.u.gra&&!Kn&&ve.u.rok<2100;Et("#data").textContent=Math.round(ve.u.rok)+" rok",Et("#tempo").textContent=o?"1"+Le+"s = 5 lat":ve.u.rok>=2100?"obejrzyj od pocz\u0105tku":"zatrzymane",Et("#pauza").classList.toggle("st",!o),o&&ve.gotowe&&ds()}else Et("#pauza").classList.toggle("st",Kn);!ce&&!Tn.classList.contains("start")&&Et("#czas").classList.toggle("nie",K.L>14.3)}Ym=[];let n=innerWidth<=760&&Do?Do.top-16:1e4;if(Su%20===0){let i=Et("#wskaz").getBoundingClientRect();c_=[i.left-8,i.top,i.right,i.bottom]}[...Et("#miejsca").children].forEach((i,r)=>{let a=cr.y(o_[r][1]+(r?pi:0)+qm),o=a<70||a>cr.H-(innerWidth>760?118:60)||Math.abs(a-cr.H/2)<46||a>n;!o&&!ce|innerWidth>760&&(i.sz??=i.offsetWidth,Ym.push([innerWidth-cr.W-i.sz-14,a-16,innerWidth,a+16])),i.classList.toggle("u",o),i.style.transform=`translateY(${(a-23).toFixed(1)}px)`})}var n_=0;function d_(s){if(requestAnimationFrame(d_),window.__stop)return;let t=Math.min(.1,(s-n_)/1e3||.016);n_=s,h_(t),document.visibilityState==="visible"&&t<.1&&(Mu+=(t*1e3-Mu)*.04,++Su>70&&(Mu>25&&fi>.7?(fi=Math.max(.7,fi*.84),Jt.rozmiar(innerWidth,innerHeight,fi),Su=0):Mu<12&&fi<Tf&&Su>400&&(fi=Math.min(Tf,fi*1.12),Jt.rozmiar(innerWidth,innerHeight,fi),Su=0)))}async function eA(){try{let s=o=>fetch(o).then(l=>{if(!l.ok)throw Error(o);return l}),[t,e,n]=await Promise.all([s("dane/gwiazdy.bin").then(o=>o.arrayBuffer()),s("dane/nazwy.json").then(o=>o.json()),s("dane/morza.json").then(o=>o.json()),document.fonts.load("900 38px Waska","0\u017C")]);Ds={gwiazdy:new Float32Array(t),nazwy:e,morza:n},Jt=await jv(Et("#scena"),Ds,Tu,o=>Et("#lec").style.setProperty("--post",o)),K=Jt.stan,K.tilt=23.44,K.baza=Ru(K.lata),wf(1),cr=Yv(Et("#tasma"),o=>lr(o)),ve=Zv({lud:Jt.lud,naKraj:XT,zmiana:o=>{o&&(ve.etyk(),$m(),ce==="ludzie"&&(Et("#suwak").value=ve.u.tfr??ve.domTfr())),ds()}}),fi=Math.min(devicePixelRatio,Tu?1.6:1.5),K.yaw=2.5,K.pitch=.62,KT(),Jm(),e_(),vu=[...Qe.przes],addEventListener("resize",e_),new ResizeObserver(()=>cr.rozmiar()).observe(Et("#tasma")),Jt.kompiluj();let i=()=>{let o=K.L,l=K.plyw;for(let c of[18.7,15.5,12.5,9,7.4])K.L=c,K.plyw=c<8?1:0,Jt.klatka(0);K.L=o,K.plyw=l,K.brud=!0};i(),requestAnimationFrame(d_),Tn.classList.add("zywe"),await Jt.wczytaj(),i(),await Jt.zyw.rozgrzej(),r_=!0,Et("#lec").disabled=!1,Et("#lec span").textContent="Le\u0107 na Ziemi\u0119",Tn.classList.add("gotowe");let r=location.hash.match(/^#ludzie=(onz|[\d.]+)(?:&kraj=([A-Z]{3}))?(?:&migracje=(-?[\d.]+))?$/),a=location.hash.match(/^#(slonce|ksiezyc|morza|wulkan|tsunami|tornado|loty|statki|kable)=(-?[\d.]+)$/);r?bu("ludzie",null,{tfr:r[1]==="onz"?null:Math.min(7,+r[1]),kraj:r[2],mig:r[3]==null?null:+r[3]}):a&&bu(a[1],Math.min(hr[a[1]].max,Math.max(hr[a[1]].min,+a[2]))),window.__S={UI:ve,GOT:Io,S:Jt,st:K,cel:Qe,lec:Ei,otworz:bu,ustaw:Lo,zamknij:hs,doCiala:yf,doZiemi:Au,klatka:h_,wart:wn,get lot(){return bn},get dpr(){return fi},get sr(){return Mu},get dL(){return pi}},Et("#scena").addEventListener("webglcontextlost",o=>{o.preventDefault(),bf("Karta graficzna przerwa\u0142a rysowanie. Od\u015Bwie\u017C stron\u0119, \u017Ceby wr\xF3ci\u0107 do lotu.")})}catch(s){console.error(s),bf(/WebGL/i.test(s.message)?"Ta przegl\u0105darka nie uruchamia grafiki 3D. W\u0142\u0105cz przyspieszenie sprz\u0119towe albo otw\xF3rz stron\u0119 w Chrome, Edge lub Firefoksie.":"Nie uda\u0142o si\u0119 wczyta\u0107 danych. Sprawd\u017A po\u0142\u0105czenie i od\u015Bwie\u017C stron\u0119.")}}eA();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
