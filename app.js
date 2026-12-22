var n_=Object.defineProperty;var Nm=(s,t)=>{for(var e in t)n_(s,e,{get:t[e],enumerable:!0})};var qr={};Nm(qr,{AU:()=>i_,EPS:()=>bo,G0:()=>rh,GAL_C:()=>Vi,GAL_N:()=>ss,GAL_Y:()=>u_,GM:()=>wo,LY:()=>r_,MASY:()=>Rs,PC:()=>s_,PLANETY:()=>Ti,RAD:()=>zn,RO:()=>So,ROK:()=>Xr,doThree:()=>Ai,energia:()=>a_,interp:()=>Bm,jasnosc:()=>o_,kepler:()=>km,kierunek:()=>rs,kolumna:()=>od,krok:()=>oh,ksiezyc:()=>ad,latOdJ2000:()=>To,lej:()=>v_,nachylenie:()=>h_,objetosc:()=>p_,orbita:()=>lh,plywy:()=>c_,predkoscFali:()=>f_,profilFali:()=>d_,promienWiatru:()=>ld,rownik:()=>ar,skalaEF:()=>__,spadekCisnienia:()=>m_,spadekW:()=>x_,stanDnia:()=>ah,temperatura:()=>l_,wiatr:()=>g_,zElementow:()=>Om});var i_=149597870700,s_=0x6da012f95c9e88,r_=9460730472580800,wo=4*Math.PI**2,Xr=365.25,zn=Math.PI/180,bo=23.43928*zn,Fm={merkury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,149472.67411175,.16047689,-.12534081],wenus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,58517.81538729,.00268329,-.27769418],ziemia:[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,19140.30268499,.44441088,-.29257343],jowisz:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,1222.49362201,-.41897216,-.28867794],uran:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,428.48202785,.40805281,.04240589],neptun:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,218.45945325,-.32241464,-.00508664]},Ti=Object.keys(Fm),Rs=[16601e-11,24478e-10,30404e-10,32272e-11,95479e-8,28589e-8,43662e-9,51514e-9],km=(s,t)=>{let e=s+t*Math.sin(s);for(let n=0;n<12;n++){let i=(e-t*Math.sin(e)-s)/(1-t*Math.cos(e));if(e-=i,Math.abs(i)<1e-13)break}return e};function Om(s,t,e,n,i,r,a){let o=km(r,t),l=Math.cos(o),c=Math.sin(o),h=Math.sqrt(1-t*t),f=Math.sqrt(a/s**3),u=1-t*l,d=s*(l-t),p=s*h*c,v=-s*f*c/u,g=s*f*h*l/u,m=Math.cos(n),_=Math.sin(n),M=Math.cos(i),y=Math.sin(i),T=Math.cos(e),S=Math.sin(e),x=[M*m-y*_*T,M*_+y*m*T,y*S],b=[-y*m-M*_*T,-y*_+M*m*T,M*S];return{p:x.map((C,E)=>C*d+b[E]*p),v:x.map((C,E)=>C*v+b[E]*g)}}function ah(s){let t=s/100,e=new Float64Array(54);return Ti.forEach((n,i)=>{let[r,a,o,l,c,h,f,u,d]=Fm[n],p=(c+u*t)*zn,v=(h+d*t)*zn,g=(l+f*t)*zn,m=Om(r,a,o*zn,v,p-v,(g-p)%(2*Math.PI),wo*(1+Rs[i]));e.set([...m.p,...m.v],(i+1)*6)}),e}var is=new Float64Array(27);function Um(s,t){is.fill(0);for(let e=0;e<9;e++)for(let n=e+1;n<9;n++){let i=e*6,r=n*6,a=s[r]-s[i],o=s[r+1]-s[i+1],l=s[r+2]-s[i+2],c=a*a+o*o+l*l,h=wo/(c*Math.sqrt(c)),f=h*(n?Rs[n-1]:t),u=h*(e?Rs[e-1]:t);is[e*3]+=a*f,is[e*3+1]+=o*f,is[e*3+2]+=l*f,is[n*3]-=a*u,is[n*3+1]-=o*u,is[n*3+2]-=l*u}}function oh(s,t,e){let n=0,i=Math.sign(e),r=Math.abs(e),a=0;for(;n<r-1e-15&&a++<4e3;){let o=.02;for(let c=1;c<9;c++){let h=c*6,f=Math.hypot(s[h]-s[0],s[h+1]-s[1],s[h+2]-s[2]);o=Math.min(o,.012*Math.sqrt(f**3/Math.max(t,.05)))}o=Math.min(o,r-n);let l=o*i;Um(s,t);for(let c=0;c<9;c++)for(let h=0;h<3;h++)s[c*6+3+h]+=is[c*3+h]*l/2,s[c*6+h]+=s[c*6+3+h]*l;Um(s,t);for(let c=0;c<9;c++)for(let h=0;h<3;h++)s[c*6+3+h]+=is[c*3+h]*l/2;n+=o}return s}function a_(s,t){let e=0;for(let n=0;n<9;n++){let i=n?Rs[n-1]:t,r=n*6;e+=.5*i*(s[r+3]**2+s[r+4]**2+s[r+5]**2);for(let a=n+1;a<9;a++){let o=a*6;e-=wo*i*Rs[a-1]/Math.hypot(s[r]-s[o],s[r+1]-s[o+1],s[r+2]-s[o+2])}}return e}function lh(s,t,e){let n=(t+1)*6,i=[0,1,2].map(y=>s[n+y]-s[y]),r=[3,4,5].map(y=>s[n+y]-s[y]),a=Math.hypot(...i),o=r[0]**2+r[1]**2+r[2]**2,l=wo*(e+Rs[t]),c=[i[1]*r[2]-i[2]*r[1],i[2]*r[0]-i[0]*r[2],i[0]*r[1]-i[1]*r[0]],h=Math.hypot(...c),f=c.map(y=>y/h);if(e<.001)return{wolna:!0,r:i,v:r,R:a,e:1/0};let u=[0,1,2].map(y=>((o-l/a)*i[y]-(i[0]*r[0]+i[1]*r[1]+i[2]*r[2])*r[y])/l),d=Math.hypot(...u),p=d>1e-6?u.map(y=>y/d):i.map(y=>y/a),v=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],g=o/2-l/a,m=h*h/l,_=-l/(2*g),M=Math.atan2(i[0]*v[0]+i[1]*v[1]+i[2]*v[2],i[0]*p[0]+i[1]*p[1]+i[2]*p[2]);return{wolna:d>=1,a:_,e:d,p:m,P:p,Q:v,nu:M,R:a,r:i,v:r,rok:d<1?Math.sqrt(_**3/(e+Rs[t])):1/0,min:m/(1+d),max:d<1?m/(1-d):1/0}}var o_=s=>s<=0?0:s<.43?.23*s**2.3:s<2?s**4:1.4*s**3.5,l_=(s,t,e)=>254.8*(s/(t*t*Math.sqrt(1-e*e)))**.25+33-273.15,c_=s=>({ksiezyc:.535*s,slonce:.246,razem:.535*s+.246});function h_(s,t){let e=23.44+1.2*Math.sin(s*2*Math.PI/.041)*Math.min(1,s/.02),n=s/100,i=23.44+17*(1-Math.cos(n*7.1))*.5+11*Math.sin(n*15.3)*n**.5+5*Math.sin(n*41)*n**.5,r=Math.max(0,1-t/.5);return(s>3?23.44:e)*(1-r)+i*r}function ad(s){let t=s*Xr,e=(218.316+13.176396*t)*zn,n=(134.963+13.064993*t)*zn,i=(93.272+13.22935*t)*zn,r=e+6.289*zn*Math.sin(n),a=5.128*zn*Math.sin(i),o=385001e3-20905e3*Math.cos(n);return[o*Math.cos(a)*Math.cos(r),o*Math.cos(a)*Math.sin(r),o*Math.sin(a)]}var ar=([s,t,e])=>[s,t*Math.cos(bo)+e*Math.sin(bo),-t*Math.sin(bo)+e*Math.cos(bo)],rs=(s,t)=>ar([Math.cos(t*zn)*Math.cos(s*zn),Math.cos(t*zn)*Math.sin(s*zn),Math.sin(t*zn)]),Vi=rs(266.405,-28.936),ss=rs(192.8595,27.1283),u_=[ss[1]*Vi[2]-ss[2]*Vi[1],ss[2]*Vi[0]-ss[0]*Vi[2],ss[0]*Vi[1]-ss[1]*Vi[0]],Ai=([s,t,e])=>[s,e,-t],To=s=>(s-Date.UTC(2e3,0,1,12))/(Xr*864e5),rh=9.81,Bm=(s,t)=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){let[n,i]=s[e-1],[r,a]=s[e];return i+(a-i)*(t-n)/(r-n)}return s.at(-1)[1]},f_=s=>Math.sqrt(rh*s),d_=s=>{if(s<=0)return 0;let t=760,e=s/t,n=Math.exp(-Math.max(0,e-.9)*.9)*Math.min(1,e*4);return e<.42?-.38*Math.sin(Math.PI*e/.42):n*Math.sin(2*Math.PI*(e-.42)/1.1)*(e>.97?.7:1)},od=s=>Bm([[0,.6],[1,1],[2,3.5],[3,9],[4,17],[5,30],[6,38],[7,45]],s),p_=s=>s<1?1e-5:10**(s-5)*1.6,So=1.12,m_=s=>So*s*s/100,g_=(s,t,e)=>s<t?e*s/t:e*t/s,x_=(s,t,e)=>So*e*e*(s<t?1-.5*(s/t)**2:.5*(t/s)**2),v_=(s,t,e,n)=>{let i=So*rh*Math.max(t-s,1),r=So*n*n;return i>=r?0:i>r/2?e*Math.sqrt(2*(1-i/r)):e*n/Math.sqrt(2*rh*Math.max(t-s,1))},__=s=>{let t=s*3.6;return t<105?null:t<138?0:t<178?1:t<218?2:t<267?3:t<322?4:5},ld=s=>35+Math.max(0,s-28)*1.35;var Br={};Nm(Br,{ACESFilmicToneMapping:()=>xf,AddEquation:()=>Zs,AddOperation:()=>Ap,AdditiveAnimationBlendMode:()=>Rf,AdditiveBlending:()=>$i,AgXToneMapping:()=>_f,AlphaFormat:()=>Af,AlwaysCompare:()=>If,AlwaysDepth:()=>Xo,AlwaysStencilFunc:()=>Lp,AmbientLight:()=>Hl,AnimationAction:()=>Ql,AnimationClip:()=>Ws,AnimationLoader:()=>wu,AnimationMixer:()=>Fu,AnimationObjectGroup:()=>Uu,AnimationUtils:()=>Su,ArcCurve:()=>ul,ArrayCamera:()=>jl,ArrowHelper:()=>rf,AttachedBindMode:()=>iu,Audio:()=>$l,AudioAnalyser:()=>Nu,AudioContext:()=>$a,AudioListener:()=>Lu,AudioLoader:()=>Iu,AxesHelper:()=>af,BackSide:()=>dn,BasicDepthPacking:()=>Ip,BasicShadowMap:()=>cg,BatchedMesh:()=>rl,BezierInterpolant:()=>Fl,Bone:()=>Ea,BooleanKeyframeTrack:()=>ji,Box2:()=>tc,Box3:()=>vn,Box3Helper:()=>nf,BoxGeometry:()=>gi,BoxHelper:()=>ef,BufferAttribute:()=>he,BufferGeometry:()=>pe,BufferGeometryLoader:()=>Zl,ByteType:()=>bf,Cache:()=>Li,Camera:()=>ys,CameraHelper:()=>tf,CanvasTexture:()=>yu,CapsuleGeometry:()=>ll,CatmullRomCurve3:()=>fl,CineonToneMapping:()=>gf,CircleGeometry:()=>Gs,ClampToEdgeWrapping:()=>En,Clock:()=>Vu,Color:()=>ee,ColorKeyframeTrack:()=>qa,ColorManagement:()=>ze,Compatibility:()=>Kg,CompressedArrayTexture:()=>vu,CompressedCubeTexture:()=>_u,CompressedTexture:()=>Ar,CompressedTextureLoader:()=>Tu,ConeGeometry:()=>La,ConstantAlphaFactor:()=>Sp,ConstantColorFactor:()=>Mp,Controls:()=>lf,CubeCamera:()=>Ms,CubeDepthTexture:()=>Pa,CubeReflectionMapping:()=>vi,CubeRefractionMapping:()=>Ji,CubeTexture:()=>Bs,CubeTextureLoader:()=>Au,CubicBezierCurve:()=>Da,CubicBezierCurve3:()=>dl,CubicInterpolant:()=>Nl,CullFaceBack:()=>hf,CullFaceFront:()=>op,CullFaceFrontBack:()=>lg,CullFaceNone:()=>ap,Curve:()=>Kn,CurvePath:()=>ml,CustomBlending:()=>Ys,CustomToneMapping:()=>vf,CylinderGeometry:()=>za,Cylindrical:()=>Wu,Data3DTexture:()=>ps,DataArrayTexture:()=>Mr,DataTexture:()=>Qe,DataTextureLoader:()=>Eu,DataUtils:()=>qs,DecrementStencilOp:()=>Rg,DecrementWrapStencilOp:()=>Pg,DefaultLoadingManager:()=>qp,DepthFormat:()=>Di,DepthStencilFormat:()=>ki,DepthTexture:()=>mi,DetachedBindMode:()=>Ep,DirectionalLight:()=>Vl,DirectionalLightHelper:()=>Qu,DiscreteInterpolant:()=>Ul,DodecahedronGeometry:()=>cl,DoubleSide:()=>$e,DstAlphaFactor:()=>gp,DstColorFactor:()=>vp,DynamicCopyUsage:()=>Wg,DynamicDrawUsage:()=>zf,DynamicReadUsage:()=>Gg,EdgesGeometry:()=>hl,EllipseCurve:()=>Er,EqualCompare:()=>Up,EqualDepth:()=>Yo,EqualStencilFunc:()=>Dg,EquirectangularReflectionMapping:()=>Ur,EquirectangularRefractionMapping:()=>Fr,Euler:()=>di,EventDispatcher:()=>jn,ExternalTexture:()=>Ia,ExtrudeGeometry:()=>_l,FileLoader:()=>xi,Float16BufferAttribute:()=>du,Float32BufferAttribute:()=>se,FloatType:()=>rn,Fog:()=>tl,FogExp2:()=>Qo,FramebufferTexture:()=>xu,FrontSide:()=>ai,Frustum:()=>Zi,FrustumArray:()=>Ra,GLBufferAttribute:()=>Gu,GLSL1:()=>qg,GLSL3:()=>Lf,GreaterCompare:()=>Fp,GreaterDepth:()=>jo,GreaterEqualCompare:()=>Pf,GreaterEqualDepth:()=>Zo,GreaterEqualStencilFunc:()=>kg,GreaterStencilFunc:()=>Ug,GridHelper:()=>$u,Group:()=>zi,HTMLTexture:()=>Mu,HalfFloatType:()=>Tn,HemisphereLight:()=>Ol,HemisphereLightHelper:()=>Ku,IcosahedronGeometry:()=>xs,ImageBitmapLoader:()=>Pu,ImageLoader:()=>Xs,ImageUtils:()=>Jo,IncrementStencilOp:()=>Eg,IncrementWrapStencilOp:()=>Cg,InstancedBufferAttribute:()=>on,InstancedBufferGeometry:()=>ri,InstancedInterleavedBuffer:()=>Yl,InstancedMesh:()=>Tr,Int16BufferAttribute:()=>uu,Int32BufferAttribute:()=>fu,Int8BufferAttribute:()=>lu,IntType:()=>ic,InterleavedBuffer:()=>wr,InterleavedBufferAttribute:()=>Os,Interpolant:()=>_s,InterpolateBezier:()=>su,InterpolateDiscrete:()=>xa,InterpolateLinear:()=>$o,InterpolateSmooth:()=>Oo,InterpolationSamplingMode:()=>jg,InterpolationSamplingType:()=>Zg,InvertStencilOp:()=>Ig,KeepStencilOp:()=>Bo,KeyframeTrack:()=>Vn,LOD:()=>nl,LatheGeometry:()=>yl,Layers:()=>br,LessCompare:()=>Np,LessDepth:()=>qo,LessEqualCompare:()=>Cf,LessEqualDepth:()=>_r,LessEqualStencilFunc:()=>Ng,LessStencilFunc:()=>Lg,Light:()=>Ui,LightProbe:()=>Xl,LightShadow:()=>zr,Line:()=>Ni,Line3:()=>qu,LineBasicMaterial:()=>wn,LineCurve:()=>Na,LineCurve3:()=>pl,LineDashedMaterial:()=>Dl,LineLoop:()=>al,LineSegments:()=>si,LinearFilter:()=>Fe,LinearInterpolant:()=>Xa,LinearMipMapLinearFilter:()=>pg,LinearMipMapNearestFilter:()=>dg,LinearMipmapLinearFilter:()=>Hn,LinearMipmapNearestFilter:()=>Mf,LinearSRGBColorSpace:()=>_a,LinearToneMapping:()=>pf,LinearTransfer:()=>ya,Loader:()=>Cn,LoaderUtils:()=>Ka,LoadingManager:()=>Za,LoopOnce:()=>Rp,LoopPingPong:()=>Pp,LoopRepeat:()=>Cp,MOUSE:()=>ag,Material:()=>un,MaterialBlending:()=>hg,MaterialLoader:()=>ql,MathUtils:()=>rx,Matrix2:()=>Xu,Matrix3:()=>ye,Matrix4:()=>me,MaxEquation:()=>fp,Mesh:()=>Me,MeshBasicMaterial:()=>pi,MeshDepthMaterial:()=>Ha,MeshDistanceMaterial:()=>Wa,MeshLambertMaterial:()=>zl,MeshMatcapMaterial:()=>Ll,MeshNormalMaterial:()=>Il,MeshPhongMaterial:()=>Cl,MeshPhysicalMaterial:()=>Rl,MeshStandardMaterial:()=>Va,MeshToonMaterial:()=>Pl,MinEquation:()=>up,MirroredRepeatWrapping:()=>ga,MixOperation:()=>Tp,MultiplyBlending:()=>ff,MultiplyOperation:()=>to,NearestFilter:()=>Ge,NearestMipMapLinearFilter:()=>fg,NearestMipMapNearestFilter:()=>ug,NearestMipmapLinearFilter:()=>nc,NearestMipmapNearestFilter:()=>eo,NeutralToneMapping:()=>yf,NeverCompare:()=>Dp,NeverDepth:()=>Wo,NeverStencilFunc:()=>zg,NoBlending:()=>$n,NoColorSpace:()=>_i,NoNormalPacking:()=>bg,NoToneMapping:()=>Fi,NormalAnimationBlendMode:()=>kc,NormalBlending:()=>bs,NormalGAPacking:()=>wg,NormalRGPacking:()=>Sg,NotEqualCompare:()=>kp,NotEqualDepth:()=>Ko,NotEqualStencilFunc:()=>Fg,NumberKeyframeTrack:()=>Pr,Object3D:()=>Ue,ObjectLoader:()=>Cu,ObjectSpaceNormalMap:()=>zp,OctahedronGeometry:()=>Ba,OneFactor:()=>Nr,OneMinusConstantAlphaFactor:()=>wp,OneMinusConstantColorFactor:()=>bp,OneMinusDstAlphaFactor:()=>xp,OneMinusDstColorFactor:()=>_p,OneMinusSrcAlphaFactor:()=>js,OneMinusSrcColorFactor:()=>mp,OrthographicCamera:()=>Lr,PCFShadowMap:()=>Qa,PCFSoftShadowMap:()=>lp,PMREMGenerator:()=>Hc,Path:()=>Vs,PerspectiveCamera:()=>en,Plane:()=>ui,PlaneGeometry:()=>fn,PlaneHelper:()=>sf,PointLight:()=>Gl,PointLightHelper:()=>ju,Points:()=>Gn,PointsMaterial:()=>Ca,PolarGridHelper:()=>Ju,PolyhedronGeometry:()=>gs,PositionalAudio:()=>Du,PropertyBinding:()=>Be,PropertyMixer:()=>Jl,QuadraticBezierCurve:()=>Ua,QuadraticBezierCurve3:()=>Fa,Quaternion:()=>Ve,QuaternionKeyframeTrack:()=>Ir,QuaternionLinearInterpolant:()=>kl,R11_EAC_Format:()=>mc,RED_GREEN_RGTC2_Format:()=>lo,RED_RGTC1_Format:()=>Nc,REVISION:()=>rp,RG11_EAC_Format:()=>oo,RGBADepthPacking:()=>_g,RGBAFormat:()=>hn,RGBAIntegerFormat:()=>oc,RGBA_ASTC_10x10_Format:()=>Cc,RGBA_ASTC_10x5_Format:()=>Ac,RGBA_ASTC_10x6_Format:()=>Ec,RGBA_ASTC_10x8_Format:()=>Rc,RGBA_ASTC_12x10_Format:()=>Pc,RGBA_ASTC_12x12_Format:()=>Ic,RGBA_ASTC_4x4_Format:()=>vc,RGBA_ASTC_5x4_Format:()=>_c,RGBA_ASTC_5x5_Format:()=>yc,RGBA_ASTC_6x5_Format:()=>Mc,RGBA_ASTC_6x6_Format:()=>bc,RGBA_ASTC_8x5_Format:()=>Sc,RGBA_ASTC_8x6_Format:()=>wc,RGBA_ASTC_8x8_Format:()=>Tc,RGBA_BPTC_Format:()=>zc,RGBA_ETC2_EAC_Format:()=>pc,RGBA_PVRTC_2BPPV1_Format:()=>uc,RGBA_PVRTC_4BPPV1_Format:()=>hc,RGBA_S3TC_DXT1_Format:()=>so,RGBA_S3TC_DXT3_Format:()=>ro,RGBA_S3TC_DXT5_Format:()=>ao,RGBDepthPacking:()=>yg,RGBFormat:()=>Ef,RGBIntegerFormat:()=>mg,RGB_BPTC_SIGNED_Format:()=>Lc,RGB_BPTC_UNSIGNED_Format:()=>Dc,RGB_ETC1_Format:()=>fc,RGB_ETC2_Format:()=>dc,RGB_PVRTC_2BPPV1_Format:()=>cc,RGB_PVRTC_4BPPV1_Format:()=>lc,RGB_S3TC_DXT1_Format:()=>io,RGDepthPacking:()=>Mg,RGFormat:()=>ws,RGIntegerFormat:()=>ac,RawShaderMaterial:()=>Ga,Ray:()=>ms,Raycaster:()=>Ja,RectAreaLight:()=>Wl,RedFormat:()=>Ss,RedIntegerFormat:()=>no,ReinhardToneMapping:()=>mf,RenderObjectRefreshType:()=>$g,RenderTarget:()=>Sa,RenderTarget3D:()=>ku,RepeatWrapping:()=>Yi,ReplaceStencilOp:()=>Ag,ReverseSubtractEquation:()=>hp,RingGeometry:()=>Cr,SIGNED_R11_EAC_Format:()=>gc,SIGNED_RED_GREEN_RGTC2_Format:()=>Fc,SIGNED_RED_RGTC1_Format:()=>Uc,SIGNED_RG11_EAC_Format:()=>xc,SRGBColorSpace:()=>xn,SRGBTransfer:()=>ke,Scene:()=>tn,ShaderChunk:()=>Pe,ShaderLib:()=>Oi,ShaderMaterial:()=>Xe,ShadowMaterial:()=>El,Shape:()=>Hs,ShapeGeometry:()=>Ml,ShapePath:()=>of,ShapeUtils:()=>fi,ShortType:()=>Sf,Skeleton:()=>sl,SkeletonHelper:()=>Zu,SkinnedMesh:()=>il,Source:()=>ru,Sphere:()=>cn,SphereGeometry:()=>vs,Spherical:()=>Hu,SphericalHarmonics3:()=>ja,SplineCurve:()=>ka,SpotLight:()=>Bl,SpotLightHelper:()=>Yu,Sprite:()=>el,SpriteMaterial:()=>Aa,SrcAlphaFactor:()=>df,SrcAlphaSaturateFactor:()=>yp,SrcColorFactor:()=>pp,StaticCopyUsage:()=>Hg,StaticDrawUsage:()=>Oc,StaticReadUsage:()=>Bg,StereoCamera:()=>zu,StreamCopyUsage:()=>Xg,StreamDrawUsage:()=>Og,StreamReadUsage:()=>Vg,StringKeyframeTrack:()=>Ki,SubtractEquation:()=>cp,SubtractiveBlending:()=>uf,TOUCH:()=>og,TangentSpaceNormalMap:()=>Qi,TetrahedronGeometry:()=>bl,Texture:()=>Ye,TextureLoader:()=>Ru,TextureSource:()=>ii,TextureUtils:()=>cf,Timer:()=>Kl,TimestampQuery:()=>Yg,TorusGeometry:()=>Sl,TorusKnotGeometry:()=>wl,Triangle:()=>ks,TriangleFanDrawMode:()=>vg,TriangleStripDrawMode:()=>xg,TrianglesDrawMode:()=>gg,TubeGeometry:()=>Tl,UVMapping:()=>ec,Uint16BufferAttribute:()=>wa,Uint32BufferAttribute:()=>Ta,Uint8BufferAttribute:()=>cu,Uint8ClampedBufferAttribute:()=>hu,Uniform:()=>Ou,UniformsGroup:()=>Bu,UniformsLib:()=>te,UniformsUtils:()=>Xp,UnsignedByteType:()=>Wn,UnsignedInt101111Type:()=>Tf,UnsignedInt248Type:()=>Ks,UnsignedInt5999Type:()=>wf,UnsignedIntType:()=>Xn,UnsignedShort4444Type:()=>sc,UnsignedShort5551Type:()=>rc,UnsignedShortType:()=>kr,VSMShadowMap:()=>Dr,Vector2:()=>_t,Vector3:()=>z,Vector4:()=>Ce,VectorKeyframeTrack:()=>Ya,VideoFrameTexture:()=>gu,VideoTexture:()=>ol,WebGL3DRenderTarget:()=>ou,WebGLArrayRenderTarget:()=>au,WebGLCoordinateSystem:()=>Zn,WebGLCubeRenderTarget:()=>$s,WebGLRenderTarget:()=>Ke,WebGLRenderer:()=>Wc,WebGLUtils:()=>Yx,WebGPUCoordinateSystem:()=>Us,WebXRController:()=>Sr,WireframeGeometry:()=>Al,WrapAroundEnding:()=>va,ZeroCurvatureEnding:()=>Ds,ZeroFactor:()=>dp,ZeroSlopeEnding:()=>Ns,ZeroStencilOp:()=>Tg,createCanvasElement:()=>Op,error:()=>ce,getConsoleFunction:()=>ex,log:()=>ba,setConsoleFunction:()=>tx,warn:()=>Zt,warnOnce:()=>Rn});var rp="188",ag={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},og={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ap=0,hf=1,op=2,lg=3,cg=0,Qa=1,lp=2,Dr=3,ai=0,dn=1,$e=2,$n=0,bs=1,$i=2,uf=3,ff=4,Ys=5,hg=6,Zs=100,cp=101,hp=102,up=103,fp=104,dp=200,Nr=201,pp=202,mp=203,df=204,js=205,gp=206,xp=207,vp=208,_p=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,Wo=0,Xo=1,qo=2,_r=3,Yo=4,Zo=5,jo=6,Ko=7,to=0,Tp=1,Ap=2,Fi=0,pf=1,mf=2,gf=3,xf=4,vf=5,_f=6,yf=7,iu="attached",Ep="detached",ec=300,vi=301,Ji=302,Ur=303,Fr=304,Yi=1e3,En=1001,ga=1002,Ge=1003,eo=1004,ug=1004,nc=1005,fg=1005,Fe=1006,Mf=1007,dg=1007,Hn=1008,pg=1008,Wn=1009,bf=1010,Sf=1011,kr=1012,ic=1013,Xn=1014,rn=1015,Tn=1016,sc=1017,rc=1018,Ks=1020,wf=35902,Tf=35899,Af=1021,Ef=1022,hn=1023,Di=1026,ki=1027,Ss=1028,no=1029,ws=1030,ac=1031,mg=1032,oc=1033,io=33776,so=33777,ro=33778,ao=33779,lc=35840,cc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37488,gc=37489,oo=37490,xc=37491,vc=37808,_c=37809,yc=37810,Mc=37811,bc=37812,Sc=37813,wc=37814,Tc=37815,Ac=37816,Ec=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,zc=36492,Lc=36494,Dc=36495,Nc=36283,Uc=36284,lo=36285,Fc=36286,Rp=2200,Cp=2201,Pp=2202,xa=2300,$o=2301,Oo=2302,su=2303,Ds=2400,Ns=2401,va=2402,kc=2500,Rf=2501,gg=0,xg=1,vg=2,Ip=3200,_g=3201,yg=3202,Mg=3203,Qi=0,zp=1,_i="",xn="srgb",_a="srgb-linear",ya="linear",ke="srgb",bg="",Sg="rg",wg="ga",Tg=0,Bo=7680,Ag=7681,Eg=7682,Rg=7683,Cg=34055,Pg=34056,Ig=5386,zg=512,Lg=513,Dg=514,Ng=515,Ug=516,Fg=517,kg=518,Lp=519,Dp=512,Np=513,Up=514,Cf=515,Fp=516,kp=517,Pf=518,If=519,Oc=35044,zf=35048,Og=35040,Bg=35045,Gg=35049,Vg=35041,Hg=35046,Wg=35050,Xg=35042,qg="100",Lf="300 es",Zn=2e3,Us=2001,Yg={COMPUTE:"compute",RENDER:"render"},Zg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},jg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Kg={TEXTURE_COMPARE:"depthTextureCompare"},$g={NONE:0,SHARED:1,FULL:2};function y_(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gm(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Vm(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var Jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jg.Float16Array=Float16Array);function da(s,t){return new Jg[s](t)}function Qg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Op(){let s=Ma("canvas");return s.style.display="block",s}var Hm={},Fs=null;function tx(s){Fs=s}function ex(){return Fs}function ba(...s){let t="THREE."+s.shift();Fs?Fs("log",t,...s):console.log(t,...s)}function nx(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=nx(s);let t="THREE."+s.shift();if(Fs)Fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ce(...s){s=nx(s);let t="THREE."+s.shift();if(Fs)Fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Rn(...s){let t=s.join(" ");t in Hm||(Hm[t]=!0,Zt(...s))}function ix(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sx={[Wo]:Wo,[qo]:jo,[Yo]:Yo,[_r]:Zo,[Xo]:Xo,[jo]:qo,[Ko]:Ko,[Zo]:_r},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wm=1234567,vr=Math.PI/180,yr=180/Math.PI;function yi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function Bp(s,t){return(s%t+t)%t}function M_(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function b_(s,t,e){return s!==t?(e-s)/(t-s):0}function Go(s,t,e){return(1-e)*s+e*t}function S_(s,t,e,n){return Go(s,t,1-Math.exp(-e*n))}function w_(s,t=1){return t-Math.abs(Bp(s,t*2)-t)}function T_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function A_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function E_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function R_(s,t){return s+Math.random()*(t-s)}function C_(s){return s*(.5-Math.random())}function P_(s){s!==void 0&&(Wm=s);let t=Wm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I_(s){return s*vr}function z_(s){return s*yr}function L_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function D_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Bc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function N_(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Df(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Vp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var rx={DEG2RAD:vr,RAD2DEG:yr,generateUUID:yi,clamp:_e,euclideanModulo:Bp,mapLinear:M_,inverseLerp:b_,lerp:Go,damp:S_,pingpong:w_,smoothstep:T_,smootherstep:A_,randInt:E_,randFloat:R_,randFloatSpread:C_,seededRandom:P_,degToRad:I_,radToDeg:z_,isPowerOfTwo:L_,ceilPowerOfTwo:D_,floorPowerOfTwo:Bc,setQuaternionFromProperEuler:N_,normalize:Vp,denormalize:Gp},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cd.copy(this).projectOnVector(t),this.sub(cd)}reflect(t){return this.sub(cd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cd=new z,Xm=new Ve,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],M=i[4],y=i[7],T=i[2],S=i[5],x=i[8];return r[0]=a*v+o*_+l*T,r[3]=a*g+o*M+l*S,r[6]=a*m+o*y+l*x,r[1]=c*v+h*_+f*T,r[4]=c*g+h*M+f*S,r[7]=c*m+h*y+f*x,r[2]=u*v+d*_+p*T,r[5]=u*g+d*M+p*S,r[8]=u*m+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hd.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hd.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hd=new ye,qm=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ym=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U_(){let s={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(i.r=ma(i.r),i.g=ma(i.g),i.b=ma(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?ya:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_a]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:qm,fromXYZ:Ym,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),s}var ze=U_();function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ma(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Yr,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=Ma("canvas")),Yr.width=t.width,Yr.height=t.height;let i=Yr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},F_=0,ii=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ud(i[a].image)):r.push(ud(i[a]))}else r=ud(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ud(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var ru=class extends ii{constructor(t=null){Rn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},k_=0,fd=new z,Ye=class s extends jn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=En,i=En,r=Fe,a=Hn,o=hn,l=Wn,c=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=yi(),this.name="",this.source=new ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fd).x}get height(){return this.source.getSize(fd).y}get depth(){return this.source.getSize(fd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ec;Ye.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(m+1)/2,S=(h+u)/4,x=(f+v)/4,b=(p+g)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=x/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=b/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ii(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},au=class extends Ke{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Mr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ps=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ou=class extends Ke{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ps(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},me=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,v,g)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O_,t,B_)}lookAt(t,e,n){let i=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Cs.crossVectors(n,ei),Cs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Cs.crossVectors(n,ei)),Cs.normalize(),ch.crossVectors(ei,Cs),i[0]=Cs.x,i[4]=ch.x,i[8]=ei.x,i[1]=Cs.y,i[5]=ch.y,i[9]=ei.y,i[2]=Cs.z,i[6]=ch.z,i[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],M=n[7],y=n[11],T=n[15],S=i[0],x=i[4],b=i[8],C=i[12],E=i[1],I=i[5],U=i[9],N=i[13],V=i[2],G=i[6],Z=i[10],q=i[14],R=i[3],F=i[7],W=i[11],ut=i[15];return r[0]=a*S+o*E+l*V+c*R,r[4]=a*x+o*I+l*G+c*F,r[8]=a*b+o*U+l*Z+c*W,r[12]=a*C+o*N+l*q+c*ut,r[1]=h*S+f*E+u*V+d*R,r[5]=h*x+f*I+u*G+d*F,r[9]=h*b+f*U+u*Z+d*W,r[13]=h*C+f*N+u*q+d*ut,r[2]=p*S+v*E+g*V+m*R,r[6]=p*x+v*I+g*G+m*F,r[10]=p*b+v*U+g*Z+m*W,r[14]=p*C+v*N+g*q+m*ut,r[3]=_*S+M*E+y*V+T*R,r[7]=_*x+M*I+y*G+T*F,r[11]=_*b+M*U+y*Z+T*W,r[15]=_*C+M*N+y*q+T*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*u,M=o*d-c*f,y=o*u-l*f,T=a*d-c*h,S=a*u-l*h,x=a*f-o*h;return e*(v*_-g*M+m*y)-n*(p*_-g*T+m*S)+i*(p*M-v*T+m*x)-r*(p*y-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,M=e*l-i*a,y=e*c-r*a,T=n*l-i*o,S=n*c-r*o,x=i*c-r*l,b=h*v-f*p,C=h*g-u*p,E=h*m-d*p,I=f*g-u*v,U=f*m-d*v,N=u*m-d*g,V=_*N-M*U+y*I+T*E-S*C+x*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/V;return t[0]=(o*N-l*U+c*I)*G,t[1]=(i*U-n*N-r*I)*G,t[2]=(v*x-g*S+m*T)*G,t[3]=(u*S-f*x-d*T)*G,t[4]=(l*E-a*N-c*C)*G,t[5]=(e*N-i*E+r*C)*G,t[6]=(g*y-p*x-m*M)*G,t[7]=(h*x-u*y+d*M)*G,t[8]=(a*U-o*E+c*b)*G,t[9]=(n*E-e*U-r*b)*G,t[10]=(p*S-v*y+m*_)*G,t[11]=(f*y-h*S-d*_)*G,t[12]=(o*C-a*I-l*b)*G,t[13]=(e*I-n*C+i*b)*G,t[14]=(v*M-p*T-g*_)*G,t[15]=(h*T-f*M+u*_)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,g=a*f,m=o*f,_=l*c,M=l*h,y=l*f,T=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*T,i[1]=(d+y)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(u+m))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+M)*x,i[9]=(g-_)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zr.set(i[0],i[1],i[2]).length(),o=Zr.set(i[4],i[5],i[6]).length(),l=Zr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ei.copy(this);let c=1/a,h=1/o,f=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,e.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Us)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Zn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Zn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Us)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new z,Ei=new me,O_=new z(0,0,0),B_=new z(1,1,1),Cs=new z,ch=new z,ei=new z,Zm=new me,jm=new Ve,di=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jm.setFromEuler(this),this.setFromQuaternion(jm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},G_=0,Km=new z,jr=new Ve,as=new me,hh=new z,Ao=new z,V_=new z,H_=new Ve,$m=new z(1,0,0),Jm=new z(0,1,0),Qm=new z(0,0,1),t0={type:"added"},W_={type:"removed"},Kr={type:"childadded",child:null},dd={type:"childremoved",child:null},pd=!0,md=!0,Ue=class s extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new di,n=new Ve,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new ye}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=pd,this.matrixWorldAutoUpdate=md,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis($m,t)}rotateY(t){return this.rotateOnAxis(Jm,t)}rotateZ(t){return this.rotateOnAxis(Qm,t)}translateOnAxis(t,e){return Km.copy(t).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($m,t)}translateY(t){return this.translateOnAxis(Jm,t)}translateZ(t){return this.translateOnAxis(Qm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hh.copy(t):hh.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Ao,hh,this.up):as.lookAt(hh,Ao,this.up),this.quaternion.setFromRotationMatrix(as),i&&(as.extractRotation(i.matrixWorld),jr.setFromRotationMatrix(as),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(t0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W_),dd.child=t,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(t0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,V_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,H_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md=t}};Ue.DEFAULT_UP=new z(0,1,0);var zi=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},X_={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(X_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},or={h:0,s:0,l:0};function gd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ze.workingColorSpace){if(t=Bp(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gd(a,r,t+1/3),this.g=gd(a,r,t),this.b=gd(a,r,t-1/3)}return ze.colorSpaceToWorking(this,i),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=ax[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ze.workingToColorSpace(Dn.copy(this),t),Math.round(_e(Dn.r*255,0,255))*65536+Math.round(_e(Dn.g*255,0,255))*256+Math.round(_e(Dn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,i=Dn.g,r=Dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=xn){ze.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,i=Dn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(or),Ri.s===0&&(Ri.h=or.h),or.s===0&&(or.h=Ri.h);let n=Go(Ri.h,or.h,e),i=Go(Ri.s,or.s,e),r=Go(Ri.l,or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new ee;ee.NAMES=ax;var Qo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},tl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tn=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new z,os=new z,xd=new z,ls=new z,$r=new z,Jr=new z,e0=new z,vd=new z,_d=new z,yd=new z,Md=new Ce,bd=new Ce,Sd=new Ce,ks=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ci.subVectors(t,e),i.cross(Ci);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ci.subVectors(i,e),os.subVectors(n,e),xd.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(os),l=Ci.dot(xd),c=os.dot(os),h=os.dot(xd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Md.setScalar(0),bd.setScalar(0),Sd.setScalar(0),Md.fromBufferAttribute(t,e),bd.fromBufferAttribute(t,n),Sd.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Md,r.x),a.addScaledVector(bd,r.y),a.addScaledVector(Sd,r.z),a}static isFrontFacing(t,e,n,i){return Ci.subVectors(n,e),os.subVectors(t,e),Ci.cross(os).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;$r.subVectors(i,n),Jr.subVectors(r,n),vd.subVectors(t,n);let l=$r.dot(vd),c=Jr.dot(vd);if(l<=0&&c<=0)return e.copy(n);_d.subVectors(t,i);let h=$r.dot(_d),f=Jr.dot(_d);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector($r,a);yd.subVectors(t,r);let d=$r.dot(yd),p=Jr.dot(yd);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Jr,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return e0.subVectors(r,i),o=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(e0,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector($r,a).addScaledVector(Jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uh.copy(n.boundingBox)),uh.applyMatrix4(t.matrixWorld),this.union(uh)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Eo),fh.subVectors(this.max,Eo),Qr.subVectors(t.a,Eo),ta.subVectors(t.b,Eo),ea.subVectors(t.c,Eo),!wd(q_,Qr,ta,ea,fh)))return!1;Ps.subVectors(ta,Qr),Is.subVectors(ea,ta),lr.subVectors(Qr,ea);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-lr.z,lr.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,lr.z,0,-lr.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-lr.y,lr.x,0];return wd(e,Qr,ta,ea,fh)?(dh.crossVectors(Ps,Is),e=[dh.x,dh.y,dh.z],wd(e,Qr,ta,ea,fh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new z,new z,new z,new z,new z,new z,new z,new z],Pi=new z,uh=new vn,Qr=new z,ta=new z,ea=new z,Ps=new z,Is=new z,lr=new z,Eo=new z,fh=new z,dh=new z,cr=new z,q_=[1,0,0,0,1,0,0,0,1];function wd(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){cr.fromArray(s,r);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),l=t.dot(cr),c=e.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ln=new z,ph=new _t,Y_=0,he=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Df(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ph.fromBufferAttribute(this,e),ph.applyMatrix3(t),this.setXY(e,ph.x,ph.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}},lu=class extends he{constructor(t,e,n){super(new Int8Array(t),e,n)}},cu=class extends he{constructor(t,e,n){super(new Uint8Array(t),e,n)}},hu=class extends he{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},uu=class extends he{constructor(t,e,n){super(new Int16Array(t),e,n)}},wa=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}},fu=class extends he{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ta=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}},du=class extends he{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(Rn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},se=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Z_=new vn,Ro=new z,Td=new z,cn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Z_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ro.subVectors(t,this.center);let e=Ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ro,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ro.copy(t.center).add(Td)),this.expandByPoint(Ro.copy(t.center).sub(Td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},j_=0,hi=new me,Ad=new Ue,na=new z,ni=new vn,Co=new vn,Hi=new z,mh=new z,gh=new z,pe=class s extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(y_(t)?Ta:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return Ad.lookAt(t),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(mh.addVectors(this.boundingBox.min,ni.min),gh.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(mh),this.boundingBox.expandByPoint(gh)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Co.setFromBufferAttribute(o),this.morphTargetsRelative?(mh.addVectors(ni.min,Co.min),gh.addVectors(ni.max,Co.max),ni.expandByPoint(mh),ni.expandByPoint(gh)):(ni.expandByPoint(Co.min),ni.expandByPoint(Co.max))}ni.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hi.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(t,c),Hi.add(na)),i=Math.max(i,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;let h=new z,f=new z,u=new z,d=new _t,p=new _t,v=new _t,g=new z,m=new z;function _(C,E,I){c[C]=c[E]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(U),o[C].add(g),o[E].add(g),o[I].add(g),l[C].add(m),l[E].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,E=M.length;C<E;++C){let I=M[C],U=I.start,N=I.count;for(let V=U,G=Math.min(t.count,U+N);V<G;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new z,T=new z,S=new z,x=new z;function b(C){S.fromBufferAttribute(i,C),x.copy(S);let E=o[C];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,E);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,E=n.count;C<E;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new he(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=n0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=n0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function n0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=yi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Bn=new z,Os=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Df(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.data.array)}},Ed=new z,K_=new z,$_=new ye,ui=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ed.subVectors(n,e).cross(K_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ed),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$_.getNormalMatrix(t),i=this.coplanarPoint(Ed).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},J_=0,un=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=bs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=df,this.blendDst=js,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Aa=class extends un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ia,Po=new z,sa=new z,ra=new z,aa=new _t,Io=new _t,ox=new me,xh=new z,zo=new z,vh=new z,i0=new _t,Rd=new _t,s0=new _t,el=class extends Ue{constructor(t=new Aa){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(e,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Os(n,3,0,!1)),ia.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=ia,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),ox.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;_h(xh.set(-.5,-.5,0),ra,a,sa,i,r),_h(zo.set(.5,-.5,0),ra,a,sa,i,r),_h(vh.set(.5,.5,0),ra,a,sa,i,r),i0.set(0,0),Rd.set(1,0),s0.set(1,1);let o=t.ray.intersectTriangle(xh,zo,vh,!1,Po);if(o===null&&(_h(zo.set(-.5,.5,0),ra,a,sa,i,r),Rd.set(0,1),o=t.ray.intersectTriangle(xh,vh,zo,!1,Po),o===null))return;let l=t.ray.origin.distanceTo(Po);l<t.near||l>t.far||e.push({distance:l,point:Po.clone(),uv:ks.getInterpolation(Po,xh,zo,vh,i0,Rd,s0,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _h(s,t,e,n,i,r){aa.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Io.x=r*aa.x-i*aa.y,Io.y=i*aa.x+r*aa.y):Io.copy(aa),s.copy(t),s.x+=Io.x,s.y+=Io.y,s.applyMatrix4(ox)}var yh=new z,r0=new z,nl=class extends Ue{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){yh.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(yh);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){yh.setFromMatrixPosition(t.matrixWorld),r0.setFromMatrixPosition(this.matrixWorld);let n=yh.distanceTo(r0)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},hs=new z,Cd=new z,Mh=new z,bh=new z,ms=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cd.copy(t).add(e).multiplyScalar(.5),Mh.copy(e).sub(t).normalize(),bh.copy(this.origin).sub(Cd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mh),o=bh.dot(this.direction),l=-bh.dot(Mh),c=bh.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Cd).addScaledVector(Mh,u),d}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),i=hs.dot(hs)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,b,C,E,I,U,N,V,G,Z,q,R;if(y>=T&&y>=S?(C=l,U=f,G=p,R=m,l>=0?(x=c,b=h,E=u,I=d,N=v,V=g,Z=_,q=M):(x=h,b=c,E=d,I=u,N=g,V=v,Z=M,q=_)):T>=S?(C=c,U=u,G=v,R=_,c>=0?(x=h,b=l,E=d,I=f,N=g,V=p,Z=M,q=m):(x=l,b=h,E=f,I=d,N=p,V=g,Z=m,q=M)):(C=h,U=d,G=g,R=M,h>=0?(x=l,b=c,E=f,I=u,N=p,V=v,Z=m,q=_):(x=c,b=l,E=u,I=f,N=v,V=p,Z=_,q=m)),C===0)return null;let F=x/C,W=b/C,ut=1/C,dt=E-F*U,zt=I-W*U,$=N-F*G,lt=V-W*G,yt=Z-F*R,It=q-W*R,gt=yt*lt-It*$,Et=dt*It-zt*yt,Wt=$*zt-lt*dt;if(i){if(gt<0||Et<0||Wt<0)return null}else if((gt<0||Et<0||Wt<0)&&(gt>0||Et>0||Wt>0))return null;let Ut=gt+Et+Wt;if(Ut===0)return null;let $t=ut*(gt*U+Et*G+Wt*R);return(Ut>0?$t<0:$t>0)?null:this.at($t/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},a0=new me,hr=new ms,Sh=new cn,o0=new z,wh=new z,Th=new z,Ah=new z,l0=new z,c0=new z,h0=new z,Eh=new _t,Rh=new _t,Ch=new _t,Pd=new Ce,Ph=new Ce,u0=new z,Ih=new z,Me=class extends Ue{constructor(t=new pe,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ph.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Pd.fromBufferAttribute(a[c],e),o?Ph.addScaledVector(Pd,f):Ph.addScaledVector(Pd.sub(n),f))}n.add(Ph)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sh.copy(n.boundingSphere),Sh.applyMatrix4(r),hr.copy(t.ray).recast(t.near),!(Sh.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Sh,o0)===null||hr.origin.distanceToSquared(o0)>(t.far-t.near)**2))&&(a0.copy(r).invert(),hr.copy(t.ray).applyMatrix4(a0),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let S=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);i=zh(this,m,t,n,c,h,f,S,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=zh(this,a,t,n,c,h,f,_,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let S=y,x=y+1,b=y+2;i=zh(this,m,t,n,c,h,f,S,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,M=g+1,y=g+2;i=zh(this,a,t,n,c,h,f,_,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Q_(s,t,e,n,i,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ai,o),l===null)return null;Ih.copy(o),Ih.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ih);return c<e.near||c>e.far?null:{distance:c,point:Ih.clone(),object:s}}function zh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,wh),s.getVertexAttribute("position",l,Th),s.getVertexAttribute("position",c,Ah);let h=Q_(s,t,e,n,wh,Th,Ah,u0);if(h){let f=new z;ks.getBarycoord(u0,wh,Th,Ah,f),i&&(s.getVertexAttribute("uv",o,Eh),s.getVertexAttribute("uv",l,Rh),s.getVertexAttribute("uv",c,Ch),h.uv=new _t().addScaledVector(Eh,f.x).addScaledVector(Rh,f.y).addScaledVector(Ch,f.z)),r&&(s.getVertexAttribute("uv1",o,Eh),s.getVertexAttribute("uv1",l,Rh),s.getVertexAttribute("uv1",c,Ch),h.uv1=new _t().addScaledVector(Eh,f.x).addScaledVector(Rh,f.y).addScaledVector(Ch,f.z)),a&&(s.getVertexAttribute("normal",o,l0),s.getVertexAttribute("normal",l,c0),s.getVertexAttribute("normal",c,h0),h.normal=new z().addScaledVector(l0,f.x).addScaledVector(c0,f.y).addScaledVector(h0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};ks.getNormal(wh,Th,Ah,u.normal),h.face=u,h.barycoord=f}return h}var Lo=new Ce,f0=new Ce,d0=new Ce,p0=new Ce,Do=new Ce,Lh=new z,Id=new cn,m0=new me,zd=new ms,il=class extends Me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=iu,this.bindMatrix=new me,this.bindMatrixInverse=new me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lh),this.boundingBox.expandByPoint(Lh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lh),this.boundingSphere.expandByPoint(Lh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Id.copy(this.boundingSphere),Id.applyMatrix4(i),t.ray.intersectsSphere(Id)!==!1&&(m0.copy(i).invert(),zd.copy(t.ray).applyMatrix4(m0),!(this.boundingBox!==null&&zd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Do.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Do),n.x=Do.x,n.y=Do.y,n.z=Do.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;f0.fromBufferAttribute(i.attributes.skinIndex,t),d0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Lo.copy(e),e.set(0,0,0,0)):(Lo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=d0.getComponent(r);if(a!==0){let o=f0.getComponent(r);p0.copy(Lo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(p0,a)}}return e.isVector4&&(e.w=Lo.w),e.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qe=class extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ge,h=Ge,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},g0=new me,ty=new me,sl=class s{constructor(t=[],e=[]){this.uuid=yi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ty;g0.multiplyMatrices(o,e[r]),g0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Qe(e,t,t,hn,rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Zt("Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},on=class extends he{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oa=new me,x0=new me,Dh=[],v0=new vn,ey=new me,No=new Me,Uo=new cn,Tr=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new on(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ey)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),v0.copy(t.boundingBox).applyMatrix4(oa),this.boundingBox.union(v0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),Uo.copy(t.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oa),x0.multiplyMatrices(n,oa),No.matrixWorld=x0,No.raycast(t,Dh);for(let a=0,o=Dh.length;a<o;a++){let l=Dh[a];l.instanceId=r,l.object=this,e.push(l)}Dh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new on(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(i*this.count),i,this.count,Ss,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ur=new cn,ny=new _t(.5,.5),Nh=new z,Zi=class{constructor(t=new ui,e=new ui,n=new ui,i=new ui,r=new ui,a=new ui){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],M=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,m-p,T-_).normalize(),i[1].setComponents(c+a,d+h,m+p,T+_).normalize(),i[2].setComponents(c+o,d+f,m+v,T+M).normalize(),i[3].setComponents(c-o,d-f,m-v,T-M).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,d-u,m-g,T-y).normalize();else if(i[4].setComponents(c-l,d-u,m-g,T-y).normalize(),e===Zn)i[5].setComponents(c+l,d+u,m+g,T+y).normalize();else if(e===Us)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=ny.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Nh.x=i.normal.x>0?t.max.x:t.min.x,Nh.y=i.normal.y>0?t.max.y:t.min.y,Nh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Nh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_0=new me,Ra=class s{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];_0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(_0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function iy(s,t){return s-t}function sy(s,t){return s.z-t.z}function ry(s,t){return t.z-s.z}var Yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Yn=new me,ay=new ee(1,1,1),oy=new Zi,ly=new Ra,Uh=new vn,Wi=new cn,Ld=new z,y0=new z,M0=new z,cy=new z,Dd=new Yd,Nn=new Me,Fh=[];function hy(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Xi(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var rl=class extends Me{constructor(t,e,n=e*2,i){super(new pe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Qe(e,t,t,no,Xn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Qe(e,t,t,hn,rn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Qe(e,t,t,hn,rn);n.colorSpace=ze.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new he(h,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new he(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Yn),this.getBoundingBoxAt(r,Uh).applyMatrix4(Yn),t.union(Uh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Yn),this.getBoundingSphereAt(r,Wi).applyMatrix4(Yn),t.union(Wi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Vm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Yn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(ay.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Vm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let f=e.getAttribute(h),u=n.getAttribute(h);hy(f,u,l);let d=f.itemSize;for(let p=f.count,v=c;p<v;p++){let g=l+p;for(let m=0;m<d;m++)u.setComponent(g,m,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Gm(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Gm(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,v=t-f;for(let g=h;g<h+u;g++)p[g]=p[g]+v;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:v,itemSize:g}=p;v.copyWithin(t*g,h*g,(h+f)*g),p.addUpdateRange(t*g,f*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new vn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Ld.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new cn;this.getBoundingBoxAt(t,Uh),Uh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Ld.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Ld))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(iy);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Xi(this._multiDrawCounts,i),Xi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Xi(this._mergedDrawCounts,a),Xi(this._mergedDrawStarts,o),Xi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Xi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Xi(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Xi(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new pe,this._initializeGeometry(r));let a=this.geometry;r.index&&Xi(r.index.array,a.index.array);for(let o in r.attributes)Xi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Wi.copy(this.boundingSphere),Wi.applyMatrix4(r),t.ray.intersectsSphere(Wi)!==!1){Nn.material=this.material,Nn.geometry.index=a.index,Nn.geometry.attributes=a.attributes,Nn.geometry.boundingBox===null&&(Nn.geometry.boundingBox=new vn),Nn.geometry.boundingSphere===null&&(Nn.geometry.boundingSphere=new cn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Nn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Nn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Nn.geometry.boundingBox),this.getBoundingSphereAt(c,Nn.geometry.boundingSphere),Nn.raycast(t,Fh);for(let f=0,u=Fh.length;f<u;f++){let d=Fh[f];d.object=this,d.batchId=o,e.push(d)}Fh.length=0}Nn.material=null,Nn.geometry.index=null,Nn.geometry.attributes={},Nn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=t.isArrayCamera?ly:oy;g&&(t.isArrayCamera?_.setFromArrayCamera(t):(Yn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Yn,t.coordinateSystem,t.reversedDepth)));let M=0,y=0;if(this.sortObjects){Yn.copy(this.matrixWorld).invert(),y0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Yn),M0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Yn);for(let x=0,b=c.length;x<b;x++)if(c[x].visible&&c[x].active){let C=c[x].geometryIndex;this.getMatrixAt(x,Yn),this.getBoundingSphereAt(C,Wi).applyMatrix4(Yn);let E=!1;if(g&&(E=!_.intersectsSphere(Wi)),!E){let I=v[C],U=cy.subVectors(Wi.center,y0).dot(M0);Dd.push(I.start,I.count,U,x)}}let T=Dd.list,S=this.customSort;S===null?T.sort(n.transparent?ry:sy):S.call(this,T,t);for(let x=0,b=T.length;x<b;x++){let C=T[x],E=C.start*o*l,I=C.count*l;i==="merged"?y>0&&u[y-1]===E&&d[y-1]===I?p[y-1]++:(u[y]=E,d[y]=I,p[y]=1,y++):(h[M]=E,f[M]=I),m[M]=C.index,M++}Dd.reset()}else for(let T=0,S=c.length;T<S;T++)if(c[T].visible&&c[T].active){let x=c[T].geometryIndex,b=!1;if(g&&(this.getMatrixAt(T,Yn),this.getBoundingSphereAt(x,Wi).applyMatrix4(Yn),b=!_.intersectsSphere(Wi)),!b){let C=v[x],E=C.start*o*l,I=C.count*l;i==="merged"?y>0&&u[y-1]===E&&d[y-1]===I?p[y-1]++:(u[y]=E,d[y]=I,p[y]=1,y++):(h[M]=E,f[M]=I),m[M]=T,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},wn=class extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pu=new z,mu=new z,b0=new me,Fo=new ms,kh=new cn,Nd=new z,S0=new z,Ni=class extends Ue{constructor(t=new pe,e=new wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)pu.fromBufferAttribute(e,i-1),mu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pu.distanceTo(mu);t.setAttribute("lineDistance",new se(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kh.copy(n.boundingSphere),kh.applyMatrix4(i),kh.radius+=r,t.ray.intersectsSphere(kh)===!1)return;b0.copy(i).invert(),Fo.copy(t.ray).applyMatrix4(b0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=h.getX(v),_=h.getX(v+1),M=Oh(this,t,Fo,l,m,_,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(d),m=Oh(this,t,Fo,l,v,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=Oh(this,t,Fo,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Oh(this,t,Fo,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(pu.fromBufferAttribute(o,i),mu.fromBufferAttribute(o,r),e.distanceSqToSegment(pu,mu,Nd,S0)>n)return;Nd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Nd);if(!(c<t.near||c>t.far))return{distance:c,point:S0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var w0=new z,T0=new z,si=class extends Ni{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)w0.fromBufferAttribute(e,i),T0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+w0.distanceTo(T0);t.setAttribute("lineDistance",new se(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},al=class extends Ni{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},A0=new me,Zd=new ms,Bh=new cn,Gh=new z,Gn=class extends Ue{constructor(t=new pe,e=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(i),Bh.radius+=r,t.ray.intersectsSphere(Bh)===!1)return;A0.copy(i).invert(),Zd.copy(t.ray).applyMatrix4(A0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);Gh.fromBufferAttribute(f,g),E0(Gh,g,l,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)Gh.fromBufferAttribute(f,p),E0(Gh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function E0(s,t,e,n,i,r,a){let o=Zd.distanceSqToPoint(s);if(o<e){let l=new z;Zd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ol=class extends Ye{constructor(t,e,n,i,r=Fe,a=Fe,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},gu=class extends ol{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},xu=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ge,this.minFilter=Ge,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ii(Object.assign({},t.image)),this}},Ar=class extends Ye{constructor(t=[],e,n,i,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},vu=class extends Ar{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=En,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},_u=class extends Ar{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,vi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Bs=class extends Ye{constructor(t=[],e=vi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yu=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mu=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},mi=class extends Ye{constructor(t,e,n=Xn,i,r,a,o=Ge,l=Ge,c,h=Di,f=1){if(h!==Di&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ii(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends mi{constructor(t,e=Xn,n=vi,i,r,a=Ge,o=Ge,l,c=Di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class s extends pe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function p(v,g,m,_,M,y,T,S,x,b,C){let E=y/x,I=T/b,U=y/2,N=T/2,V=S/2,G=x+1,Z=b+1,q=0,R=0,F=new z;for(let W=0;W<Z;W++){let ut=W*I-N;for(let dt=0;dt<G;dt++){let zt=dt*E-U;F[v]=zt*_,F[g]=ut*M,F[m]=V,c.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[m]=S>0?1:-1,h.push(F.x,F.y,F.z),f.push(dt/x),f.push(1-W/b),q+=1}}for(let W=0;W<b;W++)for(let ut=0;ut<x;ut++){let dt=u+ut+G*W,zt=u+ut+G*(W+1),$=u+(ut+1)+G*(W+1),lt=u+(ut+1)+G*W;l.push(dt,zt,lt),l.push(zt,$,lt),R+=6}o.addGroup(d,R,C),d+=R,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ll=class s extends pe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,v=i+1,g=new z,m=new z;for(let _=0;_<=p;_++){let M=0,y=0,T=0,S=0;if(_<=n){let C=_/n,E=C*Math.PI/2;y=-h-t*Math.cos(E),T=t*Math.sin(E),S=-t*Math.cos(E),M=C*f}else if(_<=n+r){let C=(_-n)/r;y=-h+C*e,T=t,S=0,M=f+C*u}else{let C=(_-n-r)/n,E=C*Math.PI/2;y=h+t*Math.sin(E),T=t*Math.cos(E),S=t*Math.sin(E),M=f+u+C*f}let x=Math.max(0,Math.min(1,M/d)),b=0;_===0?b=-.5/i:_===p&&(b=.5/i);for(let C=0;C<=i;C++){let E=C/i,I=E*Math.PI*2,U=Math.sin(I),N=Math.cos(I);m.x=-T*N,m.y=y,m.z=T*U,o.push(m.x,m.y,m.z),g.set(-T*N,S,T*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+b,x)}if(_>0){let C=(_-1)*v;for(let E=0;E<i;E++){let I=C+E,U=C+E+1,N=_*v+E,V=_*v+E+1;a.push(I,U,N),a.push(U,V,N)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gs=class s extends pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},za=class s extends pe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function _(){let y=new z,T=new z,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],E=b/r,I=E*(e-t)+t;for(let U=0;U<=i;U++){let N=U/i,V=N*l+o,G=Math.sin(V),Z=Math.cos(V);T.x=I*G,T.y=-E*n+g,T.z=I*Z,f.push(T.x,T.y,T.z),y.set(G,x,Z).normalize(),u.push(y.x,y.y,y.z),d.push(N,1-E),C.push(p++)}v.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let E=v[C][b],I=v[C+1][b],U=v[C+1][b+1],N=v[C][b+1];(t>0||C!==0)&&(h.push(E,I,N),S+=3),(e>0||C!==r-1)&&(h.push(I,U,N),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let T=p,S=new _t,x=new z,b=0,C=y===!0?t:e,E=y===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*E,0),u.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let U=0;U<=i;U++){let V=U/i*l+o,G=Math.cos(V),Z=Math.sin(V);x.x=C*Z,x.y=g*E,x.z=C*G,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=G*.5+.5,S.y=Z*.5*E+.5,d.push(S.x,S.y),p++}for(let U=0;U<i;U++){let N=T+U,V=I+U;y===!0?h.push(V,V+1,N):h.push(V+1,V,N),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class s extends za{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class s extends pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new z,y=new z,T=new z;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],T),l(M,y,T,_)}function l(_,M,y,T){let S=T+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let C=_.clone().lerp(y,b/S),E=M.clone().lerp(y,b/S),I=S-b;for(let U=0;U<=I;U++)U===0&&b===S?x[b][U]=C:x[b][U]=C.clone().lerp(E,U/I)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let E=Math.floor(C/2);C%2===0?(u(x[b][E+1]),u(x[b+1][E]),u(x[b][E])):(u(x[b][E+1]),u(x[b+1][E+1]),u(x[b+1][E]))}}function c(_){let M=new z;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new z;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(y,1-T)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],T=a[_+4],S=Math.max(M,y,T),x=Math.min(M,y,T);S>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new z,M=new z,y=new z,T=new z,S=new _t,x=new _t,b=new _t;for(let C=0,E=0;C<r.length;C+=9,E+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),T.copy(_).add(M).add(y).divideScalar(3);let I=g(T);v(S,E+0,_,I),v(x,E+2,M,I),v(b,E+4,y,I)}}function v(_,M,y,T){T<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},cl=class s extends gs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Vh=new z,Hh=new z,Ud=new z,Wh=new ks,hl=class extends pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(vr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=Wh;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Wh.getNormal(Ud),f[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=f[_],T=f[M],S=Wh[h[_]],x=Wh[h[M]],b=`${y}_${T}`,C=`${T}_${y}`,E=u.get(C);E?(Ud.dot(E.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(x.x,x.y,x.z)),u.set(C,null)):u.has(b)||u.set(b,{index0:c[_],index1:c[M],normal:Ud.clone()})}}for(let p of u.values())if(p){let{index0:v,index1:g}=p;Vh.fromBufferAttribute(o,v),Hh.fromBufferAttribute(o,g),d.push(Vh.x,Vh.y,Vh.z),d.push(Hh.x,Hh.y,Hh.z)}this.setAttribute("position",new se(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new _t:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],r=[],a=[],o=new z,l=new me;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Kn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Er{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var R0=new z,C0=new z,Fd=new Hp,kd=new Hp,Od=new Hp,fl=class extends Kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(C0.subVectors(i[0],i[1]).add(i[0]),c=C0);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(R0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=R0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Fd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),kd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),Od.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Fd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),kd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Od.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Fd.calc(l),kd.calc(l),Od.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function P0(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function uy(s,t){let e=1-s;return e*e*t}function fy(s,t){return 2*(1-s)*s*t}function dy(s,t){return s*s*t}function Vo(s,t,e,n){return uy(s,t)+fy(s,e)+dy(s,n)}function py(s,t){let e=1-s;return e*e*e*t}function my(s,t){let e=1-s;return 3*e*e*s*t}function gy(s,t){return 3*(1-s)*s*s*t}function xy(s,t){return s*s*s*t}function Ho(s,t,e,n,i){return py(s,t)+my(s,e)+gy(s,n)+xy(s,i)}var Da=class extends Kn{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ho(t,i.x,r.x,a.x,o.x),Ho(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Kn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ho(t,i.x,r.x,a.x,o.x),Ho(t,i.y,r.y,a.y,o.y),Ho(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Kn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Kn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Kn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Vo(t,i.x,r.x,a.x),Vo(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Kn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Vo(t,i.x,r.x,a.x),Vo(t,i.y,r.y,a.y),Vo(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(P0(o,l.x,c.x,h.x,f.x),P0(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:Da,CubicBezierCurve3:dl,EllipseCurve:Er,LineCurve:Na,LineCurve3:pl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:ka}),ml=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new bu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Vs=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ua(this.currentPoint.clone(),new _t(t,e),new _t(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Da(this.currentPoint.clone(),new _t(t,e),new _t(n,i),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Er(t,e,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hs=class extends Vs{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Vs().fromJSON(i))}return this}};function vy(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=lx(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Sy(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,f=l;for(let u=e;u<i;u+=e){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return gl(r,a,e,o,l,c,0),a}function lx(s,t,e,n,i){let r;if(i===Dy(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=I0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=I0(a/n|0,s[a],s[a+1],r);return r&&Oa(r,r.next)&&(vl(r),r=r.next),r}function Rr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||nn(e.prev,e,e.next)===0)){if(vl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Ry(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?yy(s,n,i,r):_y(s)){t.push(l.i,s.i,c.i),vl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=My(Rr(s),t),gl(s,t,e,n,i,r,2)):a===2&&by(s,t,e,n,i,r):gl(Rr(s),t,e,n,i,r,1);break}}}function _y(s){let t=s.prev,e=s,n=s.next;if(nn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ko(i,o,r,l,a,c,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yy(s,t,e,n){let i=s.prev,r=s,a=s.next;if(nn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),m=jd(d,p,t,e,n),_=jd(v,g,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&ko(o,h,l,f,c,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ko(o,h,l,f,c,u,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&ko(o,h,l,f,c,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ko(o,h,l,f,c,u,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function My(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Oa(n,i)&&hx(n,e,e.next,i)&&xl(n,i)&&xl(i,n)&&(t.push(n.i,e.i,i.i),vl(e),vl(e.next),e=s=i),e=e.next}while(e!==s);return Rr(e)}function by(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iy(a,o)){let l=ux(a,o);a=Rr(a,a.next),l=Rr(l,l.next),gl(a,t,e,n,i,r,0),gl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Sy(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=lx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Py(c))}i.sort(wy);for(let r=0;r<i.length;r++)e=Ty(i[r],e);return e}function wy(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ty(s,t){let e=Ay(s,t);if(!e)return t;let n=ux(e,s);return Rr(n,n.next),Rr(e,e.next)}function Ay(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Oa(s,e))return e;do{if(Oa(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);xl(e,s)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Ey(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Ey(s,t){return nn(s.prev,s,t.prev)<0&&nn(t.next,s,s.next)<0}function Ry(s,t,e,n){let i=s;do i.z===0&&(i.z=jd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Cy(i)}function Cy(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function jd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Py(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function cx(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ko(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&cx(s,t,e,n,i,r,a,o)}function Iy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!zy(s,t)&&(xl(s,t)&&xl(t,s)&&Ly(s,t)&&(nn(s.prev,s,t.prev)||nn(s,t.prev,t))||Oa(s,t)&&nn(s.prev,s,s.next)>0&&nn(t.prev,t,t.next)>0)}function nn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oa(s,t){return s.x===t.x&&s.y===t.y}function hx(s,t,e,n){let i=qh(nn(s,t,e)),r=qh(nn(s,t,n)),a=qh(nn(e,n,s)),o=qh(nn(e,n,t));return!!(i!==r&&a!==o||i===0&&Xh(s,e,t)||r===0&&Xh(s,n,t)||a===0&&Xh(e,s,n)||o===0&&Xh(e,t,n))}function Xh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qh(s){return s>0?1:s<0?-1:0}function zy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hx(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function xl(s,t){return nn(s.prev,s,s.next)<0?nn(s,t,s.next)>=0&&nn(s,s.prev,t)>=0:nn(s,t,s.prev)<0||nn(s,s.next,t)<0}function Ly(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ux(s,t){let e=Kd(s.i,s.x,s.y),n=Kd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function I0(s,t,e,n){let i=Kd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function vl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dy(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var $d=class{static triangulate(t,e,n=2){return vy(t,e,n)}},fi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];z0(t),L0(n,t);let a=t.length;e.forEach(z0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,L0(n,e[l]);let o=$d.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function z0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function L0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var _l=class s extends pe{constructor(t=new Hs([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ny,M,y=!1,T,S,x,b;if(m){M=m.getSpacedPoints(h),y=!0,u=!1;let it=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,it),S=new z,x=new z,b=new z}u||(g=0,d=0,p=0,v=0);let C=o.extractPoints(c),E=C.shape,I=C.holes;!fi.isClockWise(E)&&(E=E.reverse());for(let it=0,B=I.length;it<B;it++){let J=I[it];fi.isClockWise(J)&&(I[it]=J.reverse())}function N(it){let J=10000000000000001e-36,O=it[0];for(let j=1;j<=it.length;j++){let St=j%it.length,xt=it[St],tt=xt.x-O.x,pt=xt.y-O.y,Ft=tt*tt+pt*pt,D=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(O.x),Math.abs(O.y)),re=J*D*D;if(Ft<=re){it.splice(St,1),j--;continue}O=xt}}N(E),I.forEach(N);let V=I.length,G=E;for(let it=0;it<V;it++){let B=I[it];E=E.concat(B)}function Z(it,B,J){return B||ce("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(B,J)}let q=E.length;function R(it,B,J){let O,j,St,xt=it.x-B.x,tt=it.y-B.y,pt=J.x-it.x,Ft=J.y-it.y,D=xt*xt+tt*tt,re=xt*Ft-tt*pt;if(Math.abs(re)>Number.EPSILON){let jt=Math.sqrt(D),fe=Math.sqrt(pt*pt+Ft*Ft),st=B.x-tt/jt,Y=B.y+xt/jt,Mt=J.x-Ft/fe,Bt=J.y+pt/fe,P=((Mt-st)*Ft-(Bt-Y)*pt)/(xt*Ft-tt*pt);O=st+xt*P-it.x,j=Y+tt*P-it.y;let w=O*O+j*j;if(w<=2)return new _t(O,j);St=Math.sqrt(w/2)}else{let jt=!1;xt>Number.EPSILON?pt>Number.EPSILON&&(jt=!0):xt<-Number.EPSILON?pt<-Number.EPSILON&&(jt=!0):Math.sign(tt)===Math.sign(Ft)&&(jt=!0),jt?(O=-tt,j=xt,St=Math.sqrt(D)):(O=xt,j=tt,St=Math.sqrt(D/2))}return new _t(O/St,j/St)}let F=[];for(let it=0,B=G.length,J=B-1,O=it+1;it<B;it++,J++,O++)J===B&&(J=0),O===B&&(O=0),F[it]=R(G[it],G[J],G[O]);let W=[],ut,dt=F.concat();for(let it=0,B=V;it<B;it++){let J=I[it];ut=[];for(let O=0,j=J.length,St=j-1,xt=O+1;O<j;O++,St++,xt++)St===j&&(St=0),xt===j&&(xt=0),ut[O]=R(J[O],J[St],J[xt]);W.push(ut),dt=dt.concat(ut)}let zt;if(g===0)zt=fi.triangulateShape(G,I);else{let it=[],B=[];for(let J=0;J<g;J++){let O=J/g,j=d*Math.cos(O*Math.PI/2),St=p*Math.sin(O*Math.PI/2)+v;for(let xt=0,tt=G.length;xt<tt;xt++){let pt=Z(G[xt],F[xt],St);Et(pt.x,pt.y,-j),O===0&&it.push(pt)}for(let xt=0,tt=V;xt<tt;xt++){let pt=I[xt];ut=W[xt];let Ft=[];for(let D=0,re=pt.length;D<re;D++){let jt=Z(pt[D],ut[D],St);Et(jt.x,jt.y,-j),O===0&&Ft.push(jt)}O===0&&B.push(Ft)}}zt=fi.triangulateShape(it,B)}let $=zt.length,lt=p+v;for(let it=0;it<q;it++){let B=u?Z(E[it],dt[it],lt):E[it];y?(x.copy(T.normals[0]).multiplyScalar(B.x),S.copy(T.binormals[0]).multiplyScalar(B.y),b.copy(M[0]).add(x).add(S),Et(b.x,b.y,b.z)):Et(B.x,B.y,0)}for(let it=1;it<=h;it++)for(let B=0;B<q;B++){let J=u?Z(E[B],dt[B],lt):E[B];y?(x.copy(T.normals[it]).multiplyScalar(J.x),S.copy(T.binormals[it]).multiplyScalar(J.y),b.copy(M[it]).add(x).add(S),Et(b.x,b.y,b.z)):Et(J.x,J.y,f/h*it)}for(let it=g-1;it>=0;it--){let B=it/g,J=d*Math.cos(B*Math.PI/2),O=p*Math.sin(B*Math.PI/2)+v;for(let j=0,St=G.length;j<St;j++){let xt=Z(G[j],F[j],O);Et(xt.x,xt.y,f+J)}for(let j=0,St=I.length;j<St;j++){let xt=I[j];ut=W[j];for(let tt=0,pt=xt.length;tt<pt;tt++){let Ft=Z(xt[tt],ut[tt],O);y?Et(Ft.x,Ft.y+M[h-1].y,M[h-1].x+J):Et(Ft.x,Ft.y,f+J)}}}yt(),It();function yt(){let it=i.length/3;if(u){let B=0,J=q*B;for(let O=0;O<$;O++){let j=zt[O];Wt(j[2]+J,j[1]+J,j[0]+J)}B=h+g*2,J=q*B;for(let O=0;O<$;O++){let j=zt[O];Wt(j[0]+J,j[1]+J,j[2]+J)}}else{for(let B=0;B<$;B++){let J=zt[B];Wt(J[2],J[1],J[0])}for(let B=0;B<$;B++){let J=zt[B];Wt(J[0]+q*h,J[1]+q*h,J[2]+q*h)}}n.addGroup(it,i.length/3-it,0)}function It(){let it=i.length/3,B=0;gt(G,B),B+=G.length;for(let J=0,O=I.length;J<O;J++){let j=I[J];gt(j,B),B+=j.length}n.addGroup(it,i.length/3-it,1)}function gt(it,B){let J=it.length;for(;--J>=0;){let O=J,j=J-1;j<0&&(j=it.length-1);for(let St=0,xt=h+g*2;St<xt;St++){let tt=q*St,pt=q*(St+1),Ft=B+O+tt,D=B+j+tt,re=B+j+pt,jt=B+O+pt;Ut(Ft,D,re,jt)}}}function Et(it,B,J){l.push(it),l.push(B),l.push(J)}function Wt(it,B,J){$t(it),$t(B),$t(J);let O=i.length/3,j=_.generateTopUV(n,i,O-3,O-2,O-1);Nt(j[0]),Nt(j[1]),Nt(j[2])}function Ut(it,B,J,O){$t(it),$t(B),$t(O),$t(B),$t(J),$t(O);let j=i.length/3,St=_.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);Nt(St[0]),Nt(St[1]),Nt(St[3]),Nt(St[1]),Nt(St[2]),Nt(St[3])}function $t(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function Nt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Uy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bu[i.type]().fromJSON(i)),new s(n,t.options)}},Ny={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new _t(r,a),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-f),new _t(u,1-p),new _t(v,1-m)]:[new _t(o,1-l),new _t(h,1-f),new _t(d,1-p),new _t(g,1-m)]}};function Uy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xs=class s extends gs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},yl=class s extends pe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=_e(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new z,u=new _t,d=new z,p=new z,v=new z,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){let M=n+_*h*i,y=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*T,a.push(f.x,f.y,f.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*y,b=l[3*S+1],C=l[3*S+0]*T;c.push(x,b,C)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,T=y,S=y+t.length,x=y+t.length+1,b=y+1;r.push(T,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ba=class s extends gs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fn=class s extends pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,y=_+c*(m+1),T=_+1+c*(m+1),S=_+1+c*m;d.push(M,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Cr=class s extends pe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/i,d=new z,p=new _t;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,y=_+n+1,T=_+n+2,S=_+1;o.push(M,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ml=class s extends pe{constructor(t=new Hs([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(i,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(a,2));function c(h){let f=i.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];fi.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=fi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],M=_[0]+f,y=_[1]+f,T=_[2]+f;n.push(M,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fy(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Fy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var vs=class s extends pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,u=new z,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=a+M*o,T=t*Math.cos(y),S=Math.sqrt(t*t-T*T),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,E=i+C*r;f.x=-S*Math.cos(E),f.y=T,f.z=S*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+x,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=h[m][_+1],y=h[m][_],T=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&d.push(M,y,S),(m!==n-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bl=class s extends gs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Sl=class s extends pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new z,d=new z,p=new z;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let _=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,M=(i+1)*(v-1)+g,y=(i+1)*v+g;l.push(m,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wl=class s extends pe{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new z,u=new z,d=new z,p=new z,v=new z,g=new z,m=new z;for(let M=0;M<=n;++M){let y=M/n*r*Math.PI*2;_(y,r,a,t,d),_(y+.01,r,a,t,p),g.subVectors(p,d),m.addVectors(p,d),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let T=0;T<=i;++T){let S=T/i*Math.PI*2,x=-e*Math.cos(S),b=e*Math.sin(S);f.x=d.x+(x*m.x+b*v.x),f.y=d.y+(x*m.y+b*v.y),f.z=d.z+(x*m.z+b*v.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(M/n),h.push(T/i)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let T=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),x=(i+1)*M+y,b=(i+1)*(M-1)+y;o.push(T,S,b),o.push(S,x,b)}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2));function _(M,y,T,S,x){let b=Math.cos(M),C=Math.sin(M),E=T/y*M,I=Math.cos(E);x.x=S*(2+I)*.5*b,x.y=S*(2+I)*C*.5,x.z=S*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Tl=class s extends pe{constructor(t=new Fa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new _t,h=new z,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),_(),m()}function g(M){h=t.getPointAt(M/e,h);let y=a.normals[M],T=a.binormals[M];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,b=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+b*T.x,l.y=C*y.y+b*T.y,l.z=C*y.z+b*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let T=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),x=(i+1)*M+y,b=(i+1)*(M-1)+y;p.push(T,S,b),p.push(S,x,b)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new bu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Al=class extends pe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new z,r=new z;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,v=Math.min(o.count,u+d);p<v;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),D0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),D0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new se(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function D0(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var N0=Object.freeze({__proto__:null,BoxGeometry:gi,CapsuleGeometry:ll,CircleGeometry:Gs,ConeGeometry:La,CylinderGeometry:za,DodecahedronGeometry:cl,EdgesGeometry:hl,ExtrudeGeometry:_l,IcosahedronGeometry:xs,LatheGeometry:yl,OctahedronGeometry:Ba,PlaneGeometry:fn,PolyhedronGeometry:gs,RingGeometry:Cr,ShapeGeometry:Ml,SphereGeometry:vs,TetrahedronGeometry:bl,TorusGeometry:Sl,TorusKnotGeometry:wl,TubeGeometry:Tl,WireframeGeometry:Al}),El=class extends un{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Or(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(U0(i))i.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(U0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Un(s){let t={};for(let e=0;e<s.length;e++){let n=Or(s[e]);for(let i in n)t[i]=n[i]}return t}function U0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ky(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var Xp={clone:Or,merge:Un},Oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,By=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oy,this.fragmentShader=By,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=ky(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(i.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Va=class extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends Va{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Cl=class extends un{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ee(16777215),this.specular=new ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pl=class extends un{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ee(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Il=class extends un{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},zl=class extends un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ha=class extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ll=class extends un{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ee(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dl=class extends wn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ii(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function fx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Jd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function dx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function Gy(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){f.push(c.times[d]);for(let v=0;v<h;++v)u.push(c.values[d*h+v])}}f.length!==0&&(c.times=Ii(f,c.times.constructor),c.values=Ii(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Vy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let m=h,_=f-h;v=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*f+h,_=m+f-h;v=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),v=m.resultBuffer.slice()}l==="quaternion"&&new Ve().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let _=0;_<d;_+=4){let M=m*d+_;Ve.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let _=m*d+u,M=d-u*2;for(let y=0;y<M;++y)c.values[_+y]-=v[y]}}return s.blendMode=Rf,s}var Su=class{static convertArray(t,e){return Ii(t,e)}static isTypedArray(t){return Qg(t)}static hasTangents(t){return pa(t)}static getKeyframeOrder(t){return fx(t)}static sortedArray(t,e,n){return Jd(t,e,n)}static flattenJSON(t,e,n,i){dx(t,e,n,i)}static subclip(t,e,n,i,r=30){return Gy(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return Vy(t,e,n,i)}},_s=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends _s{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ds,endingEnd:Ds}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ns:r=t,o=2*e-n;break;case va:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ns:a=t,l=2*n-e;break;case va:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+M*a[l+T]+y*a[f+T];return r}},Xa=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ul=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends _s{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*u+p*2,_=f[m],M=f[m+1],y=t*u+p*2,T=h[y],S=h[y+1],x=Wy(n,e,_,T,i);r[p]=px(x,v,M,S,g)}return r}};function px(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Hy(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Wy(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=px(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Hy(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ii(e,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ii(t.times,Array),values:Ii(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pa(t.settings)&&(n.settings={inTangents:Ii(t.settings.inTangents,Array),outTangents:Ii(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pa(this.settings)&&(F0(this.settings.inTangents,t),F0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pa(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Qg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function F0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function k0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=$o;var ji=class extends Vn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=xa;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};qa.prototype.ValueTypeName="color";var Pr=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};Pr.prototype.ValueTypeName="number";var kl=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ir=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Vn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=xa;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};Ya.prototype.ValueTypeName="vector";var Ws=class{constructor(t="",e=-1,n=[],i=kc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(qy(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=fx(l);l=Jd(l,1,h),c=Jd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Pr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Xy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pr;case"vector":case"vector2":case"vector3":case"vector4":return Ya;case"color":return qa;case"quaternion":return Ir;case"bool":case"boolean":return ji;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function qy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Xy(s.type);if(s.times===void 0){let n=[],i=[];dx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),pa(s.settings)&&(e.settings={inTangents:Ii(s.settings.inTangents,Float32Array),outTangents:Ii(s.settings.outTangents,Float32Array)}),e}var Li={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(O0(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!O0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function O0(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Za=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qp=new Za,Cn=class{constructor(t){this.manager=t!==void 0?t:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},Qd=class extends Error{constructor(t,e){super(t),this.response=e}},xi=class extends Cn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Li.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(us[t]!==void 0){us[t].push({onLoad:e,onProgress:n,onError:i});return}us[t]=[],us[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=us[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,g=new ReadableStream({start(m){_();function _(){f.read().then(({done:M,value:y})=>{if(M)m.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let S=0,x=h.length;S<x;S++){let b=h[S];b.onProgress&&b.onProgress(T)}m.enqueue(y),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Qd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Li.add(`file:${t}`,c);let h=us[t];delete us[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=us[t];if(h===void 0)throw this.manager.itemError(t),c;delete us[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ce(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Ws.parse(t[n]);e.push(i)}return e}},Tu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Ar,l=new xi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(t[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Fe),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let f=0,u=t.length;f<u;++f)h(f);else l.load(t,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Fe),o.format=u.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},la=new WeakMap,Xs=class extends Cn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Li.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=la.get(a);f===void 0&&(f=[],la.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=Ma("img");function l(){h(),e&&e(this);let f=la.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}la.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),Li.remove(`image:${t}`);let u=la.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}la.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Li.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Au=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=new Bs;r.colorSpace=xn;let a=new Xs(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Eu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Qe,o=new xi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ce(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Qe;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:En,t.wrapT=e.wrapT!==void 0?e.wrapT:En,t.magFilter=e.magFilter!==void 0?e.magFilter:Fe,t.minFilter=e.minFilter!==void 0?e.minFilter:Fe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Hn),e.mipmapCount===1&&(t.minFilter=Fe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Ru=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=new Ye,a=new Xs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ui=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ol=class extends Ui{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bd=new me,B0=new z,G0=new z,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;B0.setFromMatrixPosition(t.matrixWorld),e.position.copy(B0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yh=new z,Zh=new Ve,qi=new z,ys=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yh,Zh,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yh,Zh,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yh,Zh,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yh,Zh,qi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},zs=new z,V0=new _t,H0=new _t,en=class extends ys{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,V0,H0),e.subVectors(H0,V0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tp=class extends zr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=yr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Bl=class extends Ui{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ep=class extends zr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Gl=class extends Ui{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Lr=class extends ys{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},np=class extends zr{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vl=class extends Ui{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Hl=class extends Ui{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Wl=class extends Ui{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},ja=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new z)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Xl=class extends Ui{constructor(t=new ja,e=1){super(void 0,e),Rn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},W0={},ql=class s extends Cn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new xi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ce(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:El,SpriteMaterial:Aa,RawShaderMaterial:Ga,ShaderMaterial:Xe,PointsMaterial:Ca,MeshPhysicalMaterial:Rl,MeshStandardMaterial:Va,MeshPhongMaterial:Cl,MeshToonMaterial:Pl,MeshNormalMaterial:Il,MeshLambertMaterial:zl,MeshDepthMaterial:Ha,MeshDistanceMaterial:Wa,MeshBasicMaterial:pi,MeshMatcapMaterial:Ll,LineDashedMaterial:Dl,LineBasicMaterial:wn,Material:un,...W0}[t],i;return n===void 0?(Rn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new un):i=new n,i}static registerMaterial(t,e){W0[t]=e}},Ka=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ri=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Yl=class extends wr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Zl=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ce(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let g=d.interleavedBuffers[p],m=r(d,g.buffer),_=da(g.type,m),M;return g.isInstancedInterleavedBuffer?M=new Yl(_,g.stride,g.meshPerAttribute):M=new wr(_,g.stride),M.uuid=g.uuid,g.usage!==void 0&&M.setUsage(g.usage),e[p]=M,M}function r(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=t.isInstancedBufferGeometry?new ri:new pe;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=da(o.type,o.array);a.setIndex(new he(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);v=new Os(g,p.itemSize,p.offset,p.normalized)}else{let g=da(p.type,p.array);p.isInstancedBufferAttribute?v=new on(g,p.itemSize,p.normalized,p.meshPerAttribute):v=new he(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],M;if(_.isInterleavedBufferAttribute){let y=i(t.data,_.data);M=new Os(y,_.itemSize,_.offset,_.normalized)}else{let y=da(_.type,_.array);M=new he(y,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),_.gpuType!==void 0&&(M.gpuType=_.gpuType),v.push(M)}a.morphAttributes[d]=v}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=t.data.groups||t.data.drawcalls||t.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let v=f[d],g=v.count===null?1/0:v.count;a.addGroup(v.start,g,v.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new cn().fromJSON(u)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Gd={},Cu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Ka.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new xi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(f){i!==void 0&&i(f),ce("ObjectLoader: Can't parse "+t+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),ce("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Ka.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new xi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Gd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Hs().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new sl().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Zl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in N0?o=N0[l.type].fromJSON(l,e):l.type in Gd?o=Gd[l.type].fromJSON(l,e):Zt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new ql;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Ws.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:da(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Za(e);r=new Xs(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let f=t[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Qe(m.data,m.width,m.height)))}i[f.uuid]=new ii(d)}else{let d=o(f.url);i[f.uuid]=new ii(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:da(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Xs(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Qe(p.data,p.width,p.height)))}n[l.uuid]=new ii(h)}else{let h=await r(l.url);n[l.uuid]=new ii(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Zt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Zt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Zt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Bs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Qe:h=new Ye,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Yy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],X0),h.wrapT=n(o.wrap[1],X0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,q0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,q0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(u){return e[u]===void 0&&Zt("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let g=u[p];n[g]===void 0&&Zt("ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[u]===void 0&&Zt("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&Zt("ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(t.type){case"Scene":a=new tn,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new ee(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new tl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Qo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new en(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Lr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Hl(t.color,t.intensity);break;case"DirectionalLight":a=new Vl(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Gl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Wl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Bl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Ol(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new ja().fromArray(t.sh);a=new Xl(u,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),f=l(t.material),a=new il(h,f),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),f=l(t.material),a=new Me(h,f);break;case"InstancedMesh":h=o(t.geometry),f=l(t.material);let d=t.count,p=t.instanceMatrix,v=t.instanceColor;a=new Tr(h,f,d),a.instanceMatrix=new on(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new on(new Float32Array(v.array),v.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),f=l(t.material),a=new rl(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new vn().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new cn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=t.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new cn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new vn().fromJSON(t.boundingBox));break;case"LOD":a=new nl;break;case"Line":a=new Ni(o(t.geometry),l(t.material));break;case"LineLoop":a=new al(o(t.geometry),l(t.material));break;case"LineSegments":a=new si(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Gn(o(t.geometry),l(t.material));break;case"Sprite":a=new el(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new zi;break;case"Bone":a=new Ea;break;default:a=new Ue}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new z().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let u=t.levels;for(let d=0;d<u.length;d++){let p=u[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Zt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Ue}})}},Yy={UVMapping:ec,CubeReflectionMapping:vi,CubeRefractionMapping:Ji,EquirectangularReflectionMapping:Ur,EquirectangularRefractionMapping:Fr},X0={RepeatWrapping:Yi,ClampToEdgeWrapping:En,MirroredRepeatWrapping:ga},q0={NearestFilter:Ge,NearestMipmapNearestFilter:eo,NearestMipmapLinearFilter:nc,LinearFilter:Fe,LinearMipmapNearestFilter:Mf,LinearMipmapLinearFilter:Hn},Vd=new WeakMap,Pu=class extends Cn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Li.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Vd.has(a)===!0?(i&&i(Vd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Li.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Vd.set(l,c),Li.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Li.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jh,$a=class{static getContext(){return jh===void 0&&(jh=new(window.AudioContext||window.webkitAudioContext)),jh}static setContext(t){jh=t}},Iu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=$a.getContext(),f=t+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ce(l),r.manager.itemError(t)}}},Y0=new me,Z0=new me,fr=new me,zu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new en,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new en,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,fr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(vr*e.fov*.5)/e.zoom,o,l;Z0.elements[12]=-i,Y0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,fr.elements[0]=2*e.near/(l-o),fr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(fr),o=-a*e.aspect-r,l=a*e.aspect-r,fr.elements[0]=2*e.near/(l-o),fr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(fr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Z0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Y0),this.cameraR.matrixWorldNeedsUpdate=!0}},ca=-90,ha=1,Ms=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(ca,ha,t,e);i.layers=this.layers,this.add(i);let r=new en(ca,ha,t,e);r.layers=this.layers,this.add(r);let a=new en(ca,ha,t,e);a.layers=this.layers,this.add(a);let o=new en(ca,ha,t,e);o.layers=this.layers,this.add(o);let l=new en(ca,ha,t,e);l.layers=this.layers,this.add(l);let c=new en(ca,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},jl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Kl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Zy(){this._document.hidden===!1&&this.reset()}var dr=new z,Hd=new Ve,jy=new z,pr=new z,mr=new z,Lu=class extends Ue{constructor(){super(),this.type="AudioListener",this.context=$a.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Kl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(dr,Hd,jy),pr.set(0,0,-1).applyQuaternion(Hd),mr.set(0,1,0).applyQuaternion(Hd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(dr.x,n),e.positionY.linearRampToValueAtTime(dr.y,n),e.positionZ.linearRampToValueAtTime(dr.z,n),e.forwardX.linearRampToValueAtTime(pr.x,n),e.forwardY.linearRampToValueAtTime(pr.y,n),e.forwardZ.linearRampToValueAtTime(pr.z,n),e.upX.linearRampToValueAtTime(mr.x,n),e.upY.linearRampToValueAtTime(mr.y,n),e.upZ.linearRampToValueAtTime(mr.z,n)}else e.setPosition(dr.x,dr.y,dr.z),e.setOrientation(pr.x,pr.y,pr.z,mr.x,mr.y,mr.z)}},$l=class extends Ue{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Zt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Zt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Zt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},gr=new z,j0=new Ve,Ky=new z,xr=new z,Du=class extends $l{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(gr,j0,Ky),xr.set(0,0,1).applyQuaternion(j0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(gr.x,n),e.positionY.linearRampToValueAtTime(gr.y,n),e.positionZ.linearRampToValueAtTime(gr.z,n),e.orientationX.linearRampToValueAtTime(xr.x,n),e.orientationY.linearRampToValueAtTime(xr.y,n),e.orientationZ.linearRampToValueAtTime(xr.z,n)}else e.setPosition(gr.x,gr.y,gr.z),e.setOrientation(xr.x,xr.y,xr.z)}},Nu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Jl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Ve.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;Ve.multiplyQuaternionsFlat(t,a,t,e,t,n),Ve.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},Yp="\\[\\]\\.:\\/",$y=new RegExp("["+Yp+"]","g"),Zp="[^"+Yp+"]",Jy="[^"+Yp.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",Zp),t1=/(WCOD+)?/.source.replace("WCOD",Jy),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zp),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zp),i1=new RegExp("^"+Qy+t1+e1+n1+"$"),s1=["material","materials","bones","map"],Kh=["__proto__","constructor","prototype"],ip=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($y,"")}static parseTrackName(t){let e=i1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);s1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kh.includes(n)||Kh.includes(e.objectIndex)||Kh.includes(i)||Kh.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=ip;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=yi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(u);for(let v=0,g=a;v!==g;++v)r[v].push(new Be(u,n[v],i[v]))}else if(p<c){o=t[p];let v=--c,g=t[v];e[g.uuid]=p,t[p]=g,e[d]=v,t[v]=u;for(let m=0,_=a;m!==_;++m){let M=r[m],y=M[v],T=M[p];M[p]=y,T===void 0&&(T=new Be(u,n[m],i[m])),M[v]=T}}else t[p]!==o&&ce("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let f=r++,u=t[f];e[u.uuid]=h,t[h]=u,e[c]=f,t[f]=l;for(let d=0,p=i;d!==p;++d){let v=n[d],g=v[f],m=v[h];v[h]=g,v[f]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=e[h];if(f!==void 0)if(delete e[h],f<r){let u=--r,d=t[u],p=--a,v=t[p];f!==u&&(e[d.uuid]=f),t[f]=d,u!==p&&(e[v.uuid]=u),t[u]=v,t.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],M=_[u],y=_[p];_[f]=M,_[u]=y,_.pop()}}else{let u=--a,d=t[u];f!==u&&(e[d.uuid]=f),t[f]=d,t.pop();for(let p=0,v=i;p!==v;++p){let g=n[p];g[f]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new Be(p,t,e)}return f}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Ql=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Ds,endingEnd:Ds};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Cp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Rf:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case kc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Pp;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Rp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Ns,i.endingEnd=Ns):(t?i.endingStart=this.zeroSlopeAtStart?Ns:Ds:i.endingStart=va,e?i.endingEnd=this.zeroSlopeAtEnd?Ns:Ds:i.endingEnd=va),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},r1=new Float32Array(1),Fu=class extends jn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=i[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=e&&e._propertyBindings[f].binding.parsedPath;p=new Jl(Be.create(n,d,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let f=o.actionByRoot,u=(t._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Xa(new Float32Array(2),new Float32Array(2),1,r1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Ws.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=kc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Ql(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Ws.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,e[h]=f,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ku=class extends Sa{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ps(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Ou=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},a1=0,Bu=class extends jn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.usage=Oc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Gu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},K0=new me,Ja=class{constructor(t,e,n=0,i=1/0){this.ray=new ms(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return K0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(K0),this}intersectObject(t,e=!0,n=[]){return sp(t,this,n,e),n.sort($0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)sp(t[i],this,n,e);return n.sort($0),n}};function $0(s,t){return s.distance-t.distance}function sp(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)sp(r[a],t,e,!0)}}var Vu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Zt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Hu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Wu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Xu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},J0=new _t,tc=class{constructor(t=new _t(1/0,1/0),e=new _t(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=J0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,J0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Q0=new z,$h=new z,ua=new z,fa=new z,Wd=new z,o1=new z,l1=new z,qu=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Q0.subVectors(t,this.start),$h.subVectors(this.end,this.start);let n=$h.dot($h);if(n===0)return 0;let r=$h.dot(Q0)/n;return e&&(r=_e(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=o1,n=l1){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ua.subVectors(c,o),fa.subVectors(h,l),Wd.subVectors(o,l);let f=ua.dot(ua),u=fa.dot(fa),d=fa.dot(Wd);if(f<=i&&u<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(f<=i)r=0,a=d/u,a=_e(a,0,1);else{let p=ua.dot(Wd);if(u<=i)a=0,r=_e(-p/f,0,1);else{let v=ua.dot(fa),g=f*u-v*v;g!==0?r=_e((v*d-p*u)/g,0,1):r=0,a=(v*r+d)/u,a<0?(a=0,r=_e(-p/f,0,1)):a>1&&(a=1,r=_e((v-p)/f,0,1))}}return e.copy(o).addScaledVector(ua,r),n.copy(l).addScaledVector(fa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},tg=new z,Yu=class extends Ue{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new pe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new se(i,3));let r=new wn({fog:!1,toneMapped:!1});this.cone=new si(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),tg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(tg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ls=new z,Jh=new me,Xd=new me,Zu=class extends si{constructor(t){let e=mx(t),n=new pe,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new se(i,3)),n.setAttribute("color",new se(r,3));let a=new wn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new ee(255),l=new ee(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Xd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Jh.multiplyMatrices(Xd,o.matrixWorld),Ls.setFromMatrixPosition(Jh),i.setXYZ(a,Ls.x,Ls.y,Ls.z),Jh.multiplyMatrices(Xd,o.parent.matrixWorld),Ls.setFromMatrixPosition(Jh),i.setXYZ(a+1,Ls.x,Ls.y,Ls.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function mx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...mx(s.children[e]));return t}var ju=class extends Me{constructor(t,e,n){let i=new vs(e,4,2),r=new pi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},c1=new z,eg=new ee,ng=new ee,Ku=class extends Ue{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ba(e);i.rotateY(Math.PI*.5),this.material=new pi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new he(a,3)),this.add(new Me(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");eg.copy(this.light.color),ng.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?eg:ng;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(c1.setFromMatrixPosition(this.light.matrixWorld).negate())}},$u=class extends si{constructor(t=10,e=10,n=4473924,i=8947848){n=new ee(n),i=new ee(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=e;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=u===r?n:i;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new pe;h.setAttribute("position",new se(l,3)),h.setAttribute("color",new se(c,3));let f=new wn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ju=class extends si{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new ee(r),a=new ee(a);let o=[],l=[];if(e>1)for(let f=0;f<e;f++){let u=f/e*(Math.PI*2),d=Math.sin(u)*t,p=Math.cos(u)*t;o.push(0,0,0),o.push(d,0,p);let v=f&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=t-t/n*f;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),g=Math.sin(v)*d,m=Math.cos(v)*d;o.push(g,0,m),l.push(u.r,u.g,u.b),v=(p+1)/i*(Math.PI*2),g=Math.sin(v)*d,m=Math.cos(v)*d,o.push(g,0,m),l.push(u.r,u.g,u.b)}}let c=new pe;c.setAttribute("position",new se(o,3)),c.setAttribute("color",new se(l,3));let h=new wn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ig=new z,Qh=new z,sg=new z,Qu=class extends Ue{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new pe;i.setAttribute("position",new se([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new wn({fog:!1,toneMapped:!1});this.lightPlane=new Ni(i,r),this.add(this.lightPlane),i=new pe,i.setAttribute("position",new se([0,0,0,0,0,1],3)),this.targetLine=new Ni(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ig.setFromMatrixPosition(this.light.matrixWorld),Qh.setFromMatrixPosition(this.light.target.matrixWorld),sg.subVectors(Qh,ig),this.lightPlane.lookAt(Qh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Qh),this.targetLine.scale.z=sg.length()}},tu=new z,sn=new ys,tf=class extends si{constructor(t){let e=new pe,n=new wn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new se(i,3)),e.setAttribute("color",new se(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ee(16755200),h=new ee(16711680),f=new ee(43775),u=new ee(16777215),d=new ee(3355443);this.setColors(c,h,f,u,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(sn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Zn)r=-1,a=1;else if(this.camera.coordinateSystem===Us)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);an("c",e,t,sn,0,0,r),an("t",e,t,sn,0,0,a),an("n1",e,t,sn,-n,-i,r),an("n2",e,t,sn,n,-i,r),an("n3",e,t,sn,-n,i,r),an("n4",e,t,sn,n,i,r),an("f1",e,t,sn,-n,-i,a),an("f2",e,t,sn,n,-i,a),an("f3",e,t,sn,-n,i,a),an("f4",e,t,sn,n,i,a),an("u1",e,t,sn,n*.7,i*1.1,r),an("u2",e,t,sn,-n*.7,i*1.1,r),an("u3",e,t,sn,0,i*2,r),an("cf1",e,t,sn,-n,0,a),an("cf2",e,t,sn,n,0,a),an("cf3",e,t,sn,0,-i,a),an("cf4",e,t,sn,0,i,a),an("cn1",e,t,sn,-n,0,r),an("cn2",e,t,sn,n,0,r),an("cn3",e,t,sn,0,-i,r),an("cn4",e,t,sn,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function an(s,t,e,n,i,r,a){tu.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],tu.x,tu.y,tu.z)}}var eu=new vn,ef=class extends si{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new pe;r.setIndex(new he(n,1)),r.setAttribute("position",new he(i,3)),super(r,new wn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&eu.setFromObject(this.object),eu.isEmpty())return;let t=eu.min,e=eu.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},nf=class extends si{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new pe;r.setIndex(new he(n,1)),r.setAttribute("position",new se(i,3)),super(r,new wn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},sf=class extends Ni{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new pe;a.setAttribute("position",new se(r,3)),a.computeBoundingSphere(),super(a,new wn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new pe;l.setAttribute("position",new se(o,3)),l.computeBoundingSphere(),this.add(new Me(l,new pi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},rg=new z,nu,qd,rf=class extends Ue{constructor(t=new z(0,0,1),e=new z(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",nu===void 0&&(nu=new pe,nu.setAttribute("position",new se([0,0,0,0,1,0],3)),qd=new La(.5,1,5,1),qd.translate(0,-.5,0)),this.position.copy(e),this.line=new Ni(nu,new wn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Me(qd,new pi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{rg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(rg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},af=class extends si{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new pe;i.setAttribute("position",new se(e,3)),i.setAttribute("color",new se(n,3));let r=new wn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new ee,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},of=class{constructor(){this.type="ShapePath",this.color=new ee,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Vs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new _t);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],g=l[(p+1)%d];if(v.y>f!=g.y>f){let m=v.x+(f-v.y)*(g.x-v.x)/(g.y-v.y);u.push(m)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Zt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=fi.area(c);if(h===0)continue;let f=new tc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Hs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Vs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},lf=class extends jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},fs=h1();function h1(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function u1(s){Math.abs(s)>65504&&Zt("DataUtils.toHalfFloat(): Value out of range."),s=_e(s,-65504,65504),fs.floatView[0]=s;let t=fs.uint32View[0],e=t>>23&511;return fs.baseTable[e]+((t&8388607)>>fs.shiftTable[e])}function f1(s){let t=s>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[t]+(s&1023)]+fs.exponentTable[t],fs.floatView[0]}var qs=class{static toHalfFloat(t){return u1(t)}static fromHalfFloat(t){return f1(t)}};function d1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function p1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function m1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Nf(s,t,e,n){let i=g1(n);switch(e){case Af:return s*t;case Ss:return s*t/i.components*i.byteLength;case no:return s*t/i.components*i.byteLength;case ws:return s*t*2/i.components*i.byteLength;case ac:return s*t*2/i.components*i.byteLength;case Ef:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case oc:return s*t*4/i.components*i.byteLength;case io:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(s,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(s,8)*Math.max(t,8)/2;case fc:case dc:case mc:case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pc:case oo:case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zc:case Lc:case Dc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Nc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case lo:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g1(s){switch(s){case Wn:case bf:return{byteLength:1,components:1};case kr:case Sf:case Tn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Xn:case ic:case rn:return{byteLength:4,components:1};case wf:case Tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var cf=class{static contain(t,e){return d1(t,e)}static cover(t,e){return p1(t,e)}static fill(t){return m1(t)}static getByteLength(t,e,n,i){return Nf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fx(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function x1(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var v1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w1=`#ifdef USE_AOMAP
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
#endif`,T1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A1=`#ifdef USE_BATCHING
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
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,V1=`vec3 transformedNormal = objectNormal;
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
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sM=`#ifdef USE_GRADIENTMAP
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
}`,rM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cM=`#ifdef USE_ANISOTROPY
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
#endif`,hM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pM=`PhysicalMaterial material;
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
#endif`,mM=`uniform sampler2D dfgLUT;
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
}`,gM=`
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
#endif`,xM=`#if defined( RE_IndirectDiffuse )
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
#endif`,vM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_M=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EM=`#if defined( USE_POINTS_UV )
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
#endif`,RM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IM=`#if defined( USE_MORPHCOLORS )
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
#endif`,zM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LM=`#ifdef USE_MORPHTARGETS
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
#endif`,DM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BM=`#ifdef USE_NORMALMAP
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
#endif`,GM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nb=`float getShadowMask() {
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
}`,ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sb=`#ifdef USE_SKINNING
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
#endif`,rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vb=`uniform sampler2D t2D;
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform float backgroundBlurriness;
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`#include <common>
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
}`,wb=`#if DEPTH_PACKING == 3200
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
}`,Tb=`#define DISTANCE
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
}`,Ab=`#define DISTANCE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`uniform float scale;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,zb=`uniform vec3 diffuse;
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
}`,Lb=`#define LAMBERT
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
}`,Db=`#define LAMBERT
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
}`,Nb=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,kb=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,Bb=`#define PHONG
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
}`,Gb=`#define STANDARD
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
}`,Vb=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,Wb=`#define TOON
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
}`,Xb=`uniform float size;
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
}`,qb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,jb=`uniform float rotation;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:v1,alphahash_pars_fragment:_1,alphamap_fragment:y1,alphamap_pars_fragment:M1,alphatest_fragment:b1,alphatest_pars_fragment:S1,aomap_fragment:w1,aomap_pars_fragment:T1,batching_pars_vertex:A1,batching_vertex:E1,begin_vertex:R1,beginnormal_vertex:C1,bsdfs:P1,iridescence_fragment:I1,bumpmap_pars_fragment:z1,clipping_planes_fragment:L1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:N1,clipping_planes_vertex:U1,color_fragment:F1,color_pars_fragment:k1,color_pars_vertex:O1,color_vertex:B1,common:G1,defaultnormal_vertex:V1,displacementmap_pars_vertex:H1,displacementmap_vertex:W1,emissivemap_fragment:X1,emissivemap_pars_fragment:q1,colorspace_fragment:Y1,colorspace_pars_fragment:Z1,envmap_fragment:j1,envmap_common_pars_fragment:K1,envmap_pars_fragment:$1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:cM,envmap_vertex:Q1,fog_vertex:tM,fog_pars_vertex:eM,fog_fragment:nM,fog_pars_fragment:iM,gradientmap_pars_fragment:sM,lightmap_pars_fragment:rM,lights_lambert_fragment:aM,lights_lambert_pars_fragment:oM,lights_pars_begin:lM,lights_toon_fragment:hM,lights_toon_pars_fragment:uM,lights_phong_fragment:fM,lights_phong_pars_fragment:dM,lights_physical_fragment:pM,lights_physical_pars_fragment:mM,lights_fragment_begin:gM,lights_fragment_maps:xM,lights_fragment_end:vM,lightprobes_pars_fragment:_M,logdepthbuf_fragment:yM,logdepthbuf_pars_fragment:MM,logdepthbuf_pars_vertex:bM,logdepthbuf_vertex:SM,map_fragment:wM,map_pars_fragment:TM,map_particle_fragment:AM,map_particle_pars_fragment:EM,metalnessmap_fragment:RM,metalnessmap_pars_fragment:CM,morphinstance_vertex:PM,morphcolor_vertex:IM,morphnormal_vertex:zM,morphtarget_pars_vertex:LM,morphtarget_vertex:DM,normal_fragment_begin:NM,normal_fragment_maps:UM,normal_pars_fragment:FM,normal_pars_vertex:kM,normal_vertex:OM,normalmap_pars_fragment:BM,clearcoat_normal_fragment_begin:GM,clearcoat_normal_fragment_maps:VM,clearcoat_pars_fragment:HM,iridescence_pars_fragment:WM,opaque_fragment:XM,packing:qM,premultiplied_alpha_fragment:YM,project_vertex:ZM,dithering_fragment:jM,dithering_pars_fragment:KM,roughnessmap_fragment:$M,roughnessmap_pars_fragment:JM,shadowmap_pars_fragment:QM,shadowmap_pars_vertex:tb,shadowmap_vertex:eb,shadowmask_pars_fragment:nb,skinbase_vertex:ib,skinning_pars_vertex:sb,skinning_vertex:rb,skinnormal_vertex:ab,specularmap_fragment:ob,specularmap_pars_fragment:lb,tonemapping_fragment:cb,tonemapping_pars_fragment:hb,transmission_fragment:ub,transmission_pars_fragment:fb,uv_pars_fragment:db,uv_pars_vertex:pb,uv_vertex:mb,worldpos_vertex:gb,background_vert:xb,background_frag:vb,backgroundCube_vert:_b,backgroundCube_frag:yb,cube_vert:Mb,cube_frag:bb,depth_vert:Sb,depth_frag:wb,distance_vert:Tb,distance_frag:Ab,equirect_vert:Eb,equirect_frag:Rb,linedashed_vert:Cb,linedashed_frag:Pb,meshbasic_vert:Ib,meshbasic_frag:zb,meshlambert_vert:Lb,meshlambert_frag:Db,meshmatcap_vert:Nb,meshmatcap_frag:Ub,meshnormal_vert:Fb,meshnormal_frag:kb,meshphong_vert:Ob,meshphong_frag:Bb,meshphysical_vert:Gb,meshphysical_frag:Vb,meshtoon_vert:Hb,meshtoon_frag:Wb,points_vert:Xb,points_frag:qb,shadow_vert:Yb,shadow_frag:Zb,sprite_vert:jb,sprite_frag:Kb},$s=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gi(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:$n});r.uniforms.tEquirect.value=e;let a=new Me(i,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Fe),new Ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},kf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Me(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=xx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Of(s,t,e){return new $s(s,{minFilter:Hn,generateMipmaps:t,type:Tn,colorSpace:_a,depthBuffer:e})}function ho(s,t,e){return new Xe({name:s,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:dn,blending:$n,depthTest:!1,depthWrite:!1})}function gx(s){return ho(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xx(s){return ho(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $b=256,vx=256,Jb=512,$p=class{constructor(t){this._cubeMapGenerator=new kf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Bc(6/r),16),$b),o=Math.min(2*a,vx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Of(a,!1,!1),n.texture.minFilter=Fe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qb());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===vi||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bc(i),vx),Jb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Of(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qb(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var te={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Oi={basic:{uniforms:Un([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Un([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Un([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Un([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Un([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new ee(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Un([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Un([te.points,te.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Un([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Un([te.common,te.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Un([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Un([te.sprite,te.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Un([te.common,te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Un([te.lights,te.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Oi.physical={uniforms:Un([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Uf={r:0,b:0,g:0},tS=new me,kx=new ye;kx.set(-1,0,0,0,1,0,0,0,1);function eS(s,t,e,n,i,r){let a=new ee(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===vi||x===Ji||x===Ur||x===Fr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new $p(s)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let S=!1,x=v(T);x===null?M(a,o):x&&x.isColor&&(M(x,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Me(new gi(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Or(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tS.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kx),c.material.toneMapped=ze.getTransfer(x.colorSpace)!==ke,(h!==x||f!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new fn(2,2),new Xe({name:"BackgroundMaterial",uniforms:Or(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ze.getTransfer(x.colorSpace)!==ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,S){T.getRGB(Uf,Wp(s)),e.buffers.color.setClear(Uf.r,Uf.g,Uf.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:m,addToRenderList:_,dispose:y}}function nS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,U,N,V,G){let Z=!1,q=f(I,V,N,U);r!==q&&(r=q,c(r.object)),Z=d(I,V,N,G),Z&&p(I,V,N,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(I,U,N,V),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function f(I,U,N,V){let G=V.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let q=I.isInstancedMesh===!0?I.id:0,R=Z[q];R===void 0&&(R={},Z[q]=R);let F=R[N.id];F===void 0&&(F={},R[N.id]=F);let W=F[G];return W===void 0&&(W=u(l()),F[G]=W),W}function u(I){let U=[],N=[],V=[];for(let G=0;G<e;G++)U[G]=0,N[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:V,object:I,attributes:{},index:null}}function d(I,U,N,V){let G=r.attributes,Z=U.attributes,q=0,R=N.getAttributes();for(let F in R)if(R[F].location>=0){let ut=G[F],dt=Z[F];if(dt===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),ut===void 0||ut.attribute!==dt||dt&&ut.data!==dt.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function p(I,U,N,V){let G={},Z=U.attributes,q=0,R=N.getAttributes();for(let F in R)if(R[F].location>=0){let ut=Z[F];ut===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));let dt={};dt.attribute=ut,ut&&ut.data&&(dt.data=ut.data),G[F]=dt,q++}r.attributes=G,r.attributesNum=q,r.index=V}function v(){let I=r.newAttributes;for(let U=0,N=I.length;U<N;U++)I[U]=0}function g(I){m(I,0)}function m(I,U){let N=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;N[I]=1,V[I]===0&&(s.enableVertexAttribArray(I),V[I]=1),G[I]!==U&&(s.vertexAttribDivisor(I,U),G[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let N=0,V=U.length;N<V;N++)U[N]!==I[N]&&(s.disableVertexAttribArray(N),U[N]=0)}function M(I,U,N,V,G,Z,q){q===!0?s.vertexAttribIPointer(I,U,N,G,Z):s.vertexAttribPointer(I,U,N,V,G,Z)}function y(I,U,N,V){v();let G=V.attributes,Z=N.getAttributes(),q=U.defaultAttributeValues;for(let R in Z){let F=Z[R];if(F.location>=0){let W=G[R];if(W===void 0&&(R==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),R==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let ut=W.normalized,dt=W.itemSize,zt=t.get(W);if(zt===void 0)continue;let $=zt.buffer,lt=zt.type,yt=zt.bytesPerElement,It=lt===s.INT||lt===s.UNSIGNED_INT||W.gpuType===ic;if(W.isInterleavedBufferAttribute){let gt=W.data,Et=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Wt=W.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ut=0;Ut<F.locationSize;Ut++)m(F.location+Ut,gt.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ut=0;Ut<F.locationSize;Ut++)g(F.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ut=0;Ut<F.locationSize;Ut++)M(F.location+Ut,dt/F.locationSize,lt,ut,Et*yt,(Wt+dt/F.locationSize*Ut)*yt,It)}else{if(W.isInstancedBufferAttribute){for(let gt=0;gt<F.locationSize;gt++)m(F.location+gt,W.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let gt=0;gt<F.locationSize;gt++)g(F.location+gt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let gt=0;gt<F.locationSize;gt++)M(F.location+gt,dt/F.locationSize,lt,ut,dt*yt,dt/F.locationSize*gt*yt,It)}}else if(q!==void 0){let ut=q[R];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(F.location,ut);break;case 3:s.vertexAttrib3fv(F.location,ut);break;case 4:s.vertexAttrib4fv(F.location,ut);break;default:s.vertexAttrib1fv(F.location,ut)}}}}_()}function T(){C();for(let I in n){let U=n[I];for(let N in U){let V=U[N];for(let G in V){let Z=V[G];for(let q in Z)h(Z[q].object),delete Z[q];delete V[G]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let N in U){let V=U[N];for(let G in V){let Z=V[G];for(let q in Z)h(Z[q].object),delete Z[q];delete V[G]}}delete n[I.id]}function x(I){for(let U in n){let N=n[U];for(let V in N){let G=N[V];if(G[I.id]===void 0)continue;let Z=G[I.id];for(let q in Z)h(Z[q].object),delete Z[q];delete G[I.id]}}}function b(I){for(let U in n){let N=n[U],V=I.isInstancedMesh===!0?I.id:0,G=N[V];if(G!==void 0){for(let Z in G){let q=G[Z];for(let R in q)h(q[R].object),delete q[R];delete G[Z]}delete N[V],Object.keys(N).length===0&&delete n[U]}}}function C(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function iS(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sS(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==hn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==rn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:S}}function rS(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ui,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,d);for(let T=0;T!==M;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==v;++M,y+=4)a.copy(f[M]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var _x=256,aS=3,oS=20,Ox=256,Bx=16,lS=3,cS=new z,hS=new ee,Hc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=cS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(hS));let g=new Ms(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_x,Bc(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Ji?this._setSize(t.image.length===0?_x:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),n=Math.log2(t)-aS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uS(),this._integrationMaterial=fS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-lS)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ox*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function uS(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ox}u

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
	`)}function fS(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bx}},`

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
	`)}function dS(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oS}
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
	`)}function pS(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ur||d===Fr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new $s(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ur||d===Fr,v=d===vi||d===Ji;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Hc(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Hc(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Ur?u.mapping=vi:d===Fr&&(u.mapping=Ji),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function mS(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Rn("WebGLRenderer: "+n+" extension not supported."),i}}}function gS(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,M=g.count>=65535?Ta:wa,y=new M(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,C=0;b<_;b+=3){let E=x[b+0],I=x[b+1],U=x[b+2];T[C++]=E,T[C++]=I,T[C++]=I,T[C++]=U,T[C++]=U,T[C++]=E}}else{m=g.version;for(let x=0,b=0;x<_;x+=3){let C=x+0,E=x+1,I=x+2;T[b++]=C,T[b++]=E,T[b++]=E,T[b++]=I,T[b++]=I,T[b++]=C}}y.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function xS(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _S(s,t,e){let n=new WeakMap,i=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*f),x=new Mr(S,y,T,f);x.type=rn,x.needsUpdate=!0;let b=M*4;for(let E=0;E<f;E++){let I=g[E],U=m[E],N=_[E],V=y*T*4*E;for(let G=0;G<I.count;G++){let Z=G*b;d===!0&&(i.fromBufferAttribute(I,G),S[V+Z+0]=i.x,S[V+Z+1]=i.y,S[V+Z+2]=i.z,S[V+Z+3]=0),p===!0&&(i.fromBufferAttribute(U,G),S[V+Z+4]=i.x,S[V+Z+5]=i.y,S[V+Z+6]=i.z,S[V+Z+7]=0),v===!0&&(i.fromBufferAttribute(N,G),S[V+Z+8]=i.x,S[V+Z+9]=i.y,S[V+Z+10]=i.z,S[V+Z+11]=N.itemSize===4?i.w:1)}}u={count:f,texture:x,size:new _t(y,T)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function yS(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var MS={[pf]:"LINEAR_TONE_MAPPING",[mf]:"REINHARD_TONE_MAPPING",[gf]:"CINEON_TONE_MAPPING",[xf]:"ACES_FILMIC_TONE_MAPPING",[_f]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[vf]:"CUSTOM_TONE_MAPPING"};function bS(s,t,e,n,i,r){let a=new Ke(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pe;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,f),d=new Lr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,M=[],y=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<M.length;b++){let C=M[b];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new Ke(x,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(x,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&M.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new mi(x,b),r===!0&&(c.format=ki,c.type=Ks)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<M.length;E++){let I=M[E];I.setSize&&I.setSize(x,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Fi&&M.length===0)return!1;if(_=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let C=a,E=o;for(let I=0;I<M.length;I++){let U=M[I];U.enabled!==!1&&(U.render(S,E,C,b),U.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},ze.getTransfer(p)===ke&&(f.defines.SRGB_TRANSFER="");let I=MS[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gx=new Ye,Vx=new mi(1,1),Hx=new Pa(1),Wx=new Mr,Xx=new ps,qx=new Bs,yx=[],Mx=[],bx=new Float32Array(16),Sx=new Float32Array(9),wx=new Float32Array(4);function uo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=yx[i];if(r===void 0&&(r=new Float32Array(i),yx[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _n(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function yn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Bf(s,t){let e=Mx[t];e===void 0&&(e=new Int32Array(t),Mx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function SS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function wS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2fv(this.addr,t),yn(e,t)}}function TS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;s.uniform3fv(this.addr,t),yn(e,t)}}function AS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4fv(this.addr,t),yn(e,t)}}function ES(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;wx.set(n),s.uniformMatrix2fv(this.addr,!1,wx),yn(e,n)}}function RS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Sx.set(n),s.uniformMatrix3fv(this.addr,!1,Sx),yn(e,n)}}function CS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;bx.set(n),s.uniformMatrix4fv(this.addr,!1,bx),yn(e,n)}}function PS(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function IS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2iv(this.addr,t),yn(e,t)}}function zS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3iv(this.addr,t),yn(e,t)}}function LS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4iv(this.addr,t),yn(e,t)}}function DS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function NS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2uiv(this.addr,t),yn(e,t)}}function US(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3uiv(this.addr,t),yn(e,t)}}function FS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4uiv(this.addr,t),yn(e,t)}}function Gf(s){return s.version===0&&(s.compareFunction=If,s.needsUpdate=!0),s}function kS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Gf(Vx):r=Gx,e.setTexture2D(t||r,i)}function OS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xx,i)}function BS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Gf(Hx):r=qx,e.setTextureCube(t||r,i)}function GS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Wx,i)}function VS(s){switch(s){case 5126:return SS;case 35664:return wS;case 35665:return TS;case 35666:return AS;case 35674:return ES;case 35675:return RS;case 35676:return CS;case 5124:case 35670:return PS;case 35667:case 35671:return IS;case 35668:case 35672:return zS;case 35669:case 35673:return LS;case 5125:return DS;case 36294:return NS;case 36295:return US;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return kS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return GS}}function HS(s,t){s.uniform1fv(this.addr,t)}function WS(s,t){let e=uo(t,this.size,2);s.uniform2fv(this.addr,e)}function XS(s,t){let e=uo(t,this.size,3);s.uniform3fv(this.addr,e)}function qS(s,t){let e=uo(t,this.size,4);s.uniform4fv(this.addr,e)}function YS(s,t){let e=uo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ZS(s,t){let e=uo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jS(s,t){let e=uo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function KS(s,t){s.uniform1iv(this.addr,t)}function $S(s,t){s.uniform2iv(this.addr,t)}function JS(s,t){s.uniform3iv(this.addr,t)}function QS(s,t){s.uniform4iv(this.addr,t)}function tw(s,t){s.uniform1uiv(this.addr,t)}function ew(s,t){s.uniform2uiv(this.addr,t)}function nw(s,t){s.uniform3uiv(this.addr,t)}function iw(s,t){s.uniform4uiv(this.addr,t)}function sw(s,t,e){let n=this.cache,i=t.length,r=Bf(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Gf(Vx):a=Gx;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function rw(s,t,e){let n=this.cache,i=t.length,r=Bf(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Xx,r[a])}function aw(s,t,e){let n=this.cache,i=t.length,r=Bf(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Gf(Hx):a=qx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function ow(s,t,e){let n=this.cache,i=t.length,r=Bf(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Wx,r[a])}function lw(s){switch(s){case 5126:return HS;case 35664:return WS;case 35665:return XS;case 35666:return qS;case 35674:return YS;case 35675:return ZS;case 35676:return jS;case 5124:case 35670:return KS;case 35667:case 35671:return $S;case 35668:case 35672:return JS;case 35669:case 35673:return QS;case 5125:return tw;case 36294:return ew;case 36295:return nw;case 36296:return iw;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return rw;case 35680:case 36300:case 36308:case 36293:return aw;case 36289:case 36303:case 36311:case 36292:return ow}}var Jp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=VS(e.type)}},Qp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lw(e.type)}},tm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},jp=/(\w+)(\])?(\[|\.)?/g;function Tx(s,t){s.seq.push(t),s.map[t.id]=t}function cw(s,t,e){let n=s.name,i=n.length;for(jp.lastIndex=0;;){let r=jp.exec(n),a=jp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Tx(e,c===void 0?new Jp(o,s,t):new Qp(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new tm(o),Tx(e,f)),e=f}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cw(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ax(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var hw=37297,uw=0;function fw(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ex=new ye;function dw(s){ze._getMatrix(Ex,ze.workingColorSpace,s);let t=`mat3( ${Ex.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(s)){case ya:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fw(s.getShaderSource(t),o)}else return r}function pw(s,t){let e=dw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mw={[pf]:"Linear",[mf]:"Reinhard",[gf]:"Cineon",[xf]:"ACESFilmic",[_f]:"AgX",[yf]:"Neutral",[vf]:"Custom"};function gw(s,t){let e=mw[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ff=new z;function xw(){ze.getLuminanceCoefficients(Ff);let s=Ff.x.toFixed(4),t=Ff.y.toFixed(4),e=Ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vc).join(`
`)}function _w(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yw(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Vc(s){return s!==""}function Cx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Px(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function em(s){return s.replace(Mw,bw)}function bw(s,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return em(e)}var Sw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ix(s){return s.replace(Sw,ww)}function ww(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zx(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Tw={[Qa]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Aw(s){return Tw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ew={[Ji]:"ENVMAP_MODE_REFRACTION"};function Rw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ew[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cw={[to]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function Pw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Cw[s.combine]||"ENVMAP_BLENDING_NONE"}function Iw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Aw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rw(e),f=Pw(e),u=vw(e),d=_w(r),p=i.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vc).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vc).join(`
`),g.length>0&&(g+=`
`)):(v=[zx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vc).join(`
`),g=[zx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Pe.tonemapping_pars_fragment:"",e.toneMapping!==Fi?gw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,pw("linearToOutputTexel",e.outputColorSpace),xw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vc).join(`
`)),a=em(a),a=Cx(a,e),a=Px(a,e),o=em(o),o=Cx(o,e),o=Px(o,e),a=Ix(a),o=Ix(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,M=m+g+o,y=Ax(i,i.VERTEX_SHADER,_),T=Ax(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(T)||"",V=I.trim(),G=U.trim(),Z=N.trim(),q=!0,R=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,T);else{let F=Rx(i,y,"vertex"),W=Rx(i,T,"fragment");ce("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+F+`
`+W)}else V!==""?Zt("WebGLProgram: Program Info Log:",V):(G===""||Z==="")&&(R=!1);R&&(E.diagnostics={runnable:q,programLog:V,vertexShader:{log:G,prefix:v},fragmentShader:{log:Z,prefix:g}})}i.deleteShader(y),i.deleteShader(T),x=new co(i,p),b=yw(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,hw)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var zw=0,nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new im(t),e.set(t,n)),n}},im=class{constructor(t){this.id=zw++,this.code=t,this.usedTimes=0}};function Lw(s){return s===ws||s===oo||s===lo}function Dw(s,t,e,n,i,r){let a=new br,o=new nm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,E,I,U){let N=E.fog,V=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||G,Z),R=u[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let W=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=W!==void 0?W.length:0,dt=0;V.morphAttributes.position!==void 0&&(dt=1),V.morphAttributes.normal!==void 0&&(dt=2),V.morphAttributes.color!==void 0&&(dt=3);let zt,$,lt,yt;if(R){let Xt=Oi[R];zt=Xt.vertexShader,$=Xt.fragmentShader}else{zt=x.vertexShader,$=x.fragmentShader;let Xt=o.getVertexShaderStage(x),Te=o.getFragmentShaderStage(x);o.update(x,Xt,Te),lt=Xt.id,yt=Te.id}let It=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Et=I.isInstancedMesh===!0,Wt=I.isBatchedMesh===!0,Ut=!!x.map,$t=!!x.matcap,Nt=!!q,it=Nt&&q.isPMREMTexture===!0,B=!!x.aoMap,J=!!x.lightMap,O=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,St=!!x.displacementMap,xt=!!x.emissiveMap,tt=!!x.metalnessMap,pt=!!x.roughnessMap,Ft=x.anisotropy>0,D=x.clearcoat>0,re=x.diffuseRoughness>0,jt=x.dispersion>0,fe=x.retroreflectivity>0,st=x.iridescence>0,Y=x.sheen>0,Mt=x.transmission>0,Bt=Ft&&!!x.anisotropyMap,P=D&&!!x.clearcoatMap,w=D&&!!x.clearcoatNormalMap,X=D&&!!x.clearcoatRoughnessMap,vt=re&&!!x.diffuseRoughnessMap,mt=st&&!!x.iridescenceMap,Ct=st&&!!x.iridescenceThicknessMap,Pt=Y&&!!x.sheenColorMap,ct=Y&&!!x.sheenRoughnessMap,ht=!!x.specularMap,et=!!x.specularColorMap,Qt=!!x.specularIntensityMap,k=Mt&&!!x.transmissionMap,at=Mt&&!!x.thicknessMap,Rt=!!x.gradientMap,Lt=!!x.alphaMap,Dt=x.alphaTest>0,Gt=!!x.alphaHash,de=!!x.extensions,At=Fi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(At=s.toneMapping);let ve=it?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,oe={shaderID:R,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:Wt,batchingColor:Wt&&I._colorsTexture!==null,instancing:Et,instancingColor:Et&&I.instanceColor!==null,instancingMorph:Et&&I.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:$t,envMap:Nt,envMapMode:Nt&&q.mapping,envMapPMREM:it,envMapMaxLod:it?ve.length-1:null,envMapSize:it?ve[0].width:null,aoMap:B,lightMap:J,bumpMap:O,normalMap:j,displacementMap:St,emissiveMap:xt,normalMapObjectSpace:j&&x.normalMapType===zp,normalMapTangentSpace:j&&x.normalMapType===Qi,packedNormalMap:j&&x.normalMapType===Qi&&Lw(x.normalMap.format),metalnessMap:tt,roughnessMap:pt,anisotropy:Ft,anisotropyMap:Bt,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:re,diffuseRoughnessMap:vt,dispersion:jt,retroreflection:fe,iridescence:st,iridescenceMap:mt,iridescenceThicknessMap:Ct,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:et,specularIntensityMap:Qt,transmission:Mt,transmissionMap:k,thicknessMap:at,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===bs&&x.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Dt,alphaHash:Gt,combine:x.combine,mapUv:Ut&&d(x.map.channel),aoMapUv:B&&d(x.aoMap.channel),lightMapUv:J&&d(x.lightMap.channel),bumpMapUv:O&&d(x.bumpMap.channel),normalMapUv:j&&d(x.normalMap.channel),displacementMapUv:St&&d(x.displacementMap.channel),emissiveMapUv:xt&&d(x.emissiveMap.channel),metalnessMapUv:tt&&d(x.metalnessMap.channel),roughnessMapUv:pt&&d(x.roughnessMap.channel),anisotropyMapUv:Bt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&d(x.sheenRoughnessMap.channel),specularMapUv:ht&&d(x.specularMap.channel),specularColorMapUv:et&&d(x.specularColorMap.channel),specularIntensityMapUv:Qt&&d(x.specularIntensityMap.channel),transmissionMapUv:k&&d(x.transmissionMap.channel),thicknessMapUv:at&&d(x.thicknessMap.channel),alphaMapUv:Lt&&d(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||Ft),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Ut||Lt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===ke,decodeVideoTextureEmissive:xt&&x.emissiveMap.isVideoTexture===!0&&ze.getTransfer(x.emissiveMap.colorSpace)===ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$e,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:de&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&x.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],C;if(b){let E=Oi[b];C=Xp.clone(E.uniforms)}else C=x.uniforms;return C}function M(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Iw(s,b,x,i),c.push(C),h.set(b,C)),C}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:S}}function Nw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Uw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Dx(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,m){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(u,d,p,v,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,d,p,v,g,m){let _=o(u,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Uw),n.length>1&&n.sort(d||Lx),i.length>1&&i.sort(d||Lx)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Fw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Dx,s.set(n,[a])):i>=r.length?(a=new Dx,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function kw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new ee};break;case"SpotLight":e={position:new z,direction:new z,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function Ow(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Bw=0;function Gw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vw(s){let t=new kw,e=Ow(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new me,a=new me;function o(c){let h=0,f=0,u=0,d=0,p=0,v=0,g=0,m=0,_=0,M=0,y=0,T=0,S=0,x=0,b=0,C=0;c.sort(Gw);for(let I=0,U=c.length;I<U;I++){let N=c[I],V=N.color,G=N.intensity,Z=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ws?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*G,f+=V.g*G,u+=V.b*G;else if(N.isSunLight){let R=t.get(N);if(R.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=q;let ut=F.getViewportCount();for(let dt=0;dt<ut;dt++)n.sunShadowMatrix[v+dt]=F.getMatrix(dt),n.sunShadowCascade[v+dt]=F._cascadeData[dt];v+=ut,p++}n.sun[d]=R,d++}else if(N.isDirectionalLight){let R=t.get(N);if(R.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=N.shadow.matrix,T++}n.directional[g]=R,g++}else if(N.isSpotLight){let R=t.get(N);R.position.setFromMatrixPosition(N.matrixWorld),R.color.copy(V).multiplyScalar(G),R.distance=Z,R.coneCos=Math.cos(N.angle),R.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),R.decay=N.decay,n.spot[_]=R;let F=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,F.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[_]=F.matrix,N.castShadow){let W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=q,x++}_++}else if(N.isRectAreaLight){let R=t.get(N);R.color.copy(V).multiplyScalar(G),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=R,M++}else if(N.isPointLight){let R=t.get(N);if(R.color.copy(N.color).multiplyScalar(N.intensity),R.distance=N.distance,R.decay=N.decay,N.castShadow){let F=N.shadow,W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,W.shadowCameraNear=F.camera.near,W.shadowCameraFar=F.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=N.shadow.matrix,S++}n.point[m]=R,m++}else if(N.isHemisphereLight){let R=t.get(N);R.skyColor.copy(N.color).multiplyScalar(G),R.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[y]=R,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,E.sunLength=d,E.directionalLength=g,E.pointLength=m,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=b,n.version=Bw++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Nx(s){let t=new Vw(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Nx(s),t.set(i,[o])):r>=a.length?(o=new Nx(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ww=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xw=`uniform sampler2D shadow_pass;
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
}`,qw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Yw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Ux=new me,Gc=new z,Kp=new z;function Zw(s,t,e){let n=new Zi,i=new _t,r=new _t,a=new Ce,o=new Ha,l=new Wa,c={},h=e.maxTextureSize,f={[ai]:dn,[dn]:ai,[$e]:$e},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Ww,fragmentShader:Xw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let m=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===lp&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let C=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending($n),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(G=>G.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,G=S.length;V<G;V++){let Z=S[V],q=Z.shadow;if(q===void 0){Zt("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let R=q.getFrameExtents();i.multiply(R),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/R.x),i.x=r.x*R.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/R.y),i.y=r.y*R.y,q.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=F,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Dr){if(Z.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ke(i.x,i.y,{format:ws,type:Tn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new mi(i.x,i.y,rn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Di,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ge,q.map.depthTexture.magFilter=Ge}else Z.isPointLight?(q.map=new $s(i.x),q.map.depthTexture=new Pa(i.x,Xn)):(q.map=new Ke(i.x,i.y),q.map.depthTexture=new mi(i.x,i.y,Xn)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Di,this.type===Qa?(q.map.depthTexture.compareFunction=F?Pf:Cf,q.map.depthTexture.minFilter=Fe,q.map.depthTexture.magFilter=Fe):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ge,q.map.depthTexture.magFilter=Ge);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let W=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,b);let ut=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let dt=0;dt<W;dt++){let zt=q.getCamera(dt);if(Z.isPointLight){let $=q.camera,lt=q.matrix,yt=Z.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),Gc.setFromMatrixPosition(Z.matrixWorld),$.position.copy(Gc),Kp.copy($.position),Kp.add(qw[dt]),$.up.copy(Yw[dt]),$.lookAt(Kp),$.updateMatrixWorld(),lt.makeTranslation(-Gc.x,-Gc.y,-Gc.z),Ux.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Ux,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,dt),s.clear();else{dt===0&&(s.setRenderTarget(q.map),s.clear());let $=q.getViewport(dt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=q.getFrustum(dt),y(x,b,zt,Z,ut,this.type)}q.isPointLightShadow!==!0&&this.type===Dr&&_(q,b),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,E,I)};function _(S,x){let b=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(i.x,i.y,{format:ws,type:Tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,b,d,v,null)}function M(S,x,b,C){let E=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=E.uuid,N=x.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let G=V[N];G===void 0&&(G=E.clone(),V[N]=G,x.addEventListener("dispose",T)),E=G}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Dr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=s.properties.get(E);U.light=b}return E}function y(S,x,b,C,E,I){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Dr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let V=t.update(S),G=S.material;if(Array.isArray(G)){let Z=V.groups;for(let q=0,R=Z.length;q<R;q++){let F=Z[q],W=G[F.materialIndex];if(W&&W.visible){let ut=M(S,W,C,I);S.onBeforeShadow(s,S,x,b,V,ut,F),s.renderBufferDirect(b,null,V,ut,S,F),S.onAfterShadow(s,S,x,b,V,ut,F)}}}else if(G.visible){let Z=M(S,G,C,I);S.onBeforeShadow(s,S,x,b,V,Z,null),s.renderBufferDirect(b,null,V,Z,S,null),S.onAfterShadow(s,S,x,b,V,Z,null)}}let N=S.children;for(let V=0,G=N.length;V<G;V++)y(N[V],x,b,C,E,I)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function jw(s,t){function e(){let k=!1,at=new Ce,Rt=null,Lt=new Ce(0,0,0,0);return{setMask:function(Dt){Rt!==Dt&&!k&&(s.colorMask(Dt,Dt,Dt,Dt),Rt=Dt)},setLocked:function(Dt){k=Dt},setClear:function(Dt,Gt,de,At,ve){ve===!0&&(Dt*=At,Gt*=At,de*=At),at.set(Dt,Gt,de,At),Lt.equals(at)===!1&&(s.clearColor(Dt,Gt,de,At),Lt.copy(at))},reset:function(){k=!1,Rt=null,Lt.set(-1,0,0,0)}}}function n(){let k=!1,at=!1,Rt=null,Lt=null,Dt=null;return{setReversed:function(Gt){if(at!==Gt){let de=t.get("EXT_clip_control");Gt?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),at=Gt;let At=Dt;Dt=null,this.setClear(At)}},getReversed:function(){return at},setTest:function(Gt){Gt?gt(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(Gt){Rt!==Gt&&!k&&(s.depthMask(Gt),Rt=Gt)},setFunc:function(Gt){if(at&&(Gt=sx[Gt]),Lt!==Gt){switch(Gt){case Wo:s.depthFunc(s.NEVER);break;case Xo:s.depthFunc(s.ALWAYS);break;case qo:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case Yo:s.depthFunc(s.EQUAL);break;case Zo:s.depthFunc(s.GEQUAL);break;case jo:s.depthFunc(s.GREATER);break;case Ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Lt=Gt}},setLocked:function(Gt){k=Gt},setClear:function(Gt){Dt!==Gt&&(Dt=Gt,at&&(Gt=1-Gt),s.clearDepth(Gt))},reset:function(){k=!1,Rt=null,Lt=null,Dt=null,at=!1}}}function i(){let k=!1,at=null,Rt=null,Lt=null,Dt=null,Gt=null,de=null,At=null,ve=null;return{setTest:function(oe){k||(oe?gt(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(oe){at!==oe&&!k&&(s.stencilMask(oe),at=oe)},setFunc:function(oe,Xt,Te){(Rt!==oe||Lt!==Xt||Dt!==Te)&&(s.stencilFunc(oe,Xt,Te),Rt=oe,Lt=Xt,Dt=Te)},setOp:function(oe,Xt,Te){(Gt!==oe||de!==Xt||At!==Te)&&(s.stencilOp(oe,Xt,Te),Gt=oe,de=Xt,At=Te)},setLocked:function(oe){k=oe},setClear:function(oe){ve!==oe&&(s.clearStencil(oe),ve=oe)},reset:function(){k=!1,at=null,Rt=null,Lt=null,Dt=null,Gt=null,de=null,At=null,ve=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,M=null,y=null,T=null,S=null,x=null,b=new ee(0,0,0),C=0,E=!1,I=null,U=null,N=null,V=null,G=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,R=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=R>=1):F.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=R>=2);let W=null,ut={},dt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),$=new Ce().fromArray(dt),lt=new Ce().fromArray(zt);function yt(k,at,Rt,Lt){let Dt=new Uint8Array(4),Gt=s.createTexture();s.bindTexture(k,Gt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<Rt;de++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,Dt):s.texImage2D(at+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Dt);return Gt}let It={};It[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(_r),j(!1),St(hf),gt(s.CULL_FACE),J($n);function gt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Et(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Wt(k,at){return k===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===at&&u[s.READ_FRAMEBUFFER]===at?!1:(s.bindFramebuffer(s.FRAMEBUFFER,at),u[s.DRAW_FRAMEBUFFER]=at,u[s.READ_FRAMEBUFFER]=at,!0):u[k]===at?!1:(s.bindFramebuffer(k,at),u[k]=at,!0)}function Ut(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),u[k]||null}function $t(k,at){let Rt=p,Lt=!1;if(k){Rt=d.get(at),Rt===void 0&&(Rt=[],d.set(at,Rt));let Dt=k.textures;if(Rt.length!==Dt.length||Rt[0]!==s.COLOR_ATTACHMENT0){for(let Gt=0,de=Dt.length;Gt<de;Gt++)Rt[Gt]=s.COLOR_ATTACHMENT0+Gt;Rt.length=Dt.length,Lt=!0}}else Rt[0]!==s.BACK&&(Rt[0]=s.BACK,Lt=!0);Lt&&s.drawBuffers(Rt)}function Nt(k){return v!==k?(s.useProgram(k),v=k,!0):!1}let it={[Zs]:s.FUNC_ADD,[cp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};it[up]=s.MIN,it[fp]=s.MAX;let B={[dp]:s.ZERO,[Nr]:s.ONE,[pp]:s.SRC_COLOR,[df]:s.SRC_ALPHA,[yp]:s.SRC_ALPHA_SATURATE,[vp]:s.DST_COLOR,[gp]:s.DST_ALPHA,[mp]:s.ONE_MINUS_SRC_COLOR,[js]:s.ONE_MINUS_SRC_ALPHA,[_p]:s.ONE_MINUS_DST_COLOR,[xp]:s.ONE_MINUS_DST_ALPHA,[Mp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[Sp]:s.CONSTANT_ALPHA,[wp]:s.ONE_MINUS_CONSTANT_ALPHA};function J(k,at,Rt,Lt,Dt,Gt,de,At,ve,oe){if(k===$n){g===!0&&(Et(s.BLEND),g=!1);return}if(g===!1&&(gt(s.BLEND),g=!0),k!==Ys){if(k!==m||oe!==E){if((_!==Zs||T!==Zs)&&(s.blendEquation(s.FUNC_ADD),_=Zs,T=Zs),oe)switch(k){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFunc(s.ONE,s.ONE);break;case uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ff:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ce("WebGLState: Invalid blending: ",k);break}else switch(k){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uf:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",k);break}M=null,y=null,S=null,x=null,b.set(0,0,0),C=0,m=k,E=oe}return}Dt=Dt||at,Gt=Gt||Rt,de=de||Lt,(at!==_||Dt!==T)&&(s.blendEquationSeparate(it[at],it[Dt]),_=at,T=Dt),(Rt!==M||Lt!==y||Gt!==S||de!==x)&&(s.blendFuncSeparate(B[Rt],B[Lt],B[Gt],B[de]),M=Rt,y=Lt,S=Gt,x=de),(At.equals(b)===!1||ve!==C)&&(s.blendColor(At.r,At.g,At.b,ve),b.copy(At),C=ve),m=k,E=!1}function O(k,at){k.side===$e?Et(s.CULL_FACE):gt(s.CULL_FACE);let Rt=k.side===dn;at&&(Rt=!Rt),j(Rt),k.blending===bs&&k.transparent===!1?J($n):J(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Lt=k.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),tt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(k){I!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),I=k)}function St(k){k!==ap?(gt(s.CULL_FACE),k!==U&&(k===hf?s.cullFace(s.BACK):k===op?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),U=k}function xt(k){k!==N&&(q&&s.lineWidth(k),N=k)}function tt(k,at,Rt){k?(gt(s.POLYGON_OFFSET_FILL),(V!==at||G!==Rt)&&(V=at,G=Rt,a.getReversed()&&(at=-at,Rt=-Rt),s.polygonOffset(at,Rt))):Et(s.POLYGON_OFFSET_FILL)}function pt(k){k?gt(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function Ft(k){k===void 0&&(k=s.TEXTURE0+Z-1),W!==k&&(s.activeTexture(k),W=k)}function D(k,at,Rt){Rt===void 0&&(W===null?Rt=s.TEXTURE0+Z-1:Rt=W);let Lt=ut[Rt];Lt===void 0&&(Lt={type:void 0,texture:void 0},ut[Rt]=Lt),(Lt.type!==k||Lt.texture!==at)&&(W!==Rt&&(s.activeTexture(Rt),W=Rt),s.bindTexture(k,at||It[k]),Lt.type=k,Lt.texture=at)}function re(){let k=ut[W];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function jt(){try{s.compressedTexImage2D(...arguments)}catch(k){ce("WebGLState:",k)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(k){ce("WebGLState:",k)}}function st(){try{s.texSubImage2D(...arguments)}catch(k){ce("WebGLState:",k)}}function Y(){try{s.texSubImage3D(...arguments)}catch(k){ce("WebGLState:",k)}}function Mt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){ce("WebGLState:",k)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){ce("WebGLState:",k)}}function P(){try{s.texStorage2D(...arguments)}catch(k){ce("WebGLState:",k)}}function w(){try{s.texStorage3D(...arguments)}catch(k){ce("WebGLState:",k)}}function X(){try{s.texImage2D(...arguments)}catch(k){ce("WebGLState:",k)}}function vt(){try{s.texImage3D(...arguments)}catch(k){ce("WebGLState:",k)}}function mt(k){return f[k]!==void 0?f[k]:s.getParameter(k)}function Ct(k,at){f[k]!==at&&(s.pixelStorei(k,at),f[k]=at)}function Pt(k){$.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function ct(k){lt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),lt.copy(k))}function ht(k,at){let Rt=c.get(at);Rt===void 0&&(Rt=new WeakMap,c.set(at,Rt));let Lt=Rt.get(k);Lt===void 0&&(Lt=s.getUniformBlockIndex(at,k.name),s.uniformBlockBinding(at,Lt,Lt),Rt.set(k,Lt))}function et(k,at,Rt){let Dt=c.get(at).get(k);l[Dt]!==Rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Dt,Rt),l[Dt]=Rt)}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,ut={},u={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,M=null,y=null,T=null,S=null,x=null,b=new ee(0,0,0),C=0,E=!1,I=null,U=null,N=null,V=null,G=null,$.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Et,bindFramebuffer:Wt,getBoundFramebuffer:Ut,drawBuffers:$t,useProgram:Nt,setBlending:J,setMaterial:O,setFlipSided:j,setCullFace:St,setLineWidth:xt,setPolygonOffset:tt,setScissorTest:pt,activeTexture:Ft,bindTexture:D,unbindTexture:re,compressedTexImage2D:jt,compressedTexImage3D:fe,texImage2D:X,texImage3D:vt,pixelStorei:Ct,getParameter:mt,updateUBOMapping:ht,uniformBlockBinding:et,texStorage2D:P,texStorage3D:w,texSubImage2D:st,texSubImage3D:Y,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Bt,scissor:Pt,viewport:ct,reset:Qt}}function Kw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return g?new OffscreenCanvas(P,w):Ma("canvas")}function _(P,w,X){let vt=1,mt=Bt(P);if((mt.width>X||mt.height>X)&&(vt=X/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ct=Math.floor(vt*mt.width),Pt=Math.floor(vt*mt.height);u===void 0&&(u=m(Ct,Pt));let ct=w?m(Ct,Pt):u;return ct.width=Ct,ct.height=Pt,ct.getContext("2d").drawImage(P,0,0,Ct,Pt),Zt("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Ct+"x"+Pt+")."),ct}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function M(P){return P.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){s.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,X,vt,mt,Ct=!1){if(P!==null){if(s[P]!==void 0)return s[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pt;vt&&(Pt=t.get("EXT_texture_norm16"),Pt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=w;if(w===s.RED&&(X===s.FLOAT&&(ct=s.R32F),X===s.HALF_FLOAT&&(ct=s.R16F),X===s.UNSIGNED_BYTE&&(ct=s.R8),X===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.R16_EXT),X===s.SHORT&&Pt&&(ct=Pt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ct=s.R8UI),X===s.UNSIGNED_SHORT&&(ct=s.R16UI),X===s.UNSIGNED_INT&&(ct=s.R32UI),X===s.BYTE&&(ct=s.R8I),X===s.SHORT&&(ct=s.R16I),X===s.INT&&(ct=s.R32I)),w===s.RG&&(X===s.FLOAT&&(ct=s.RG32F),X===s.HALF_FLOAT&&(ct=s.RG16F),X===s.UNSIGNED_BYTE&&(ct=s.RG8),X===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.RG16_EXT),X===s.SHORT&&Pt&&(ct=Pt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ct=s.RG8UI),X===s.UNSIGNED_SHORT&&(ct=s.RG16UI),X===s.UNSIGNED_INT&&(ct=s.RG32UI),X===s.BYTE&&(ct=s.RG8I),X===s.SHORT&&(ct=s.RG16I),X===s.INT&&(ct=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),X===s.UNSIGNED_INT&&(ct=s.RGB32UI),X===s.BYTE&&(ct=s.RGB8I),X===s.SHORT&&(ct=s.RGB16I),X===s.INT&&(ct=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),X===s.UNSIGNED_INT&&(ct=s.RGBA32UI),X===s.BYTE&&(ct=s.RGBA8I),X===s.SHORT&&(ct=s.RGBA16I),X===s.INT&&(ct=s.RGBA32I)),w===s.RGB&&(X===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.RGB16_EXT),X===s.SHORT&&Pt&&(ct=Pt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),w===s.RGBA){let ht=Ct?ya:ze.getTransfer(mt);X===s.FLOAT&&(ct=s.RGBA32F),X===s.HALF_FLOAT&&(ct=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ct=ht===ke?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.RGBA16_EXT),X===s.SHORT&&Pt&&(ct=Pt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function x(P,w){let X;return P?w===null||w===Xn||w===Ks?X=s.DEPTH24_STENCIL8:w===rn?X=s.DEPTH32F_STENCIL8:w===kr&&(X=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xn||w===Ks?X=s.DEPTH_COMPONENT24:w===rn?X=s.DEPTH_COMPONENT32F:w===kr&&(X=s.DEPTH_COMPONENT16),X}function b(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ge&&P.minFilter!==Fe?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);n.get(P).__ref=w,p.add(w),v.register(P,w,w)}function E(P){let w=n.get(P).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function I(P){N(P.target)}function U(P){V(P.target)}function N(P){P.removeEventListener("dispose",I),E(P),Z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function V(P){P.removeEventListener("dispose",U),E(P),R(P)}function G(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):N(w))}p.clear(),f.clear()}function Z(P){let w=n.get(P);if(w.__webglInit===void 0)return;let X=P.source,vt=d.get(X);if(vt){let mt=vt[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&q(P),Object.keys(vt).length===0&&d.delete(X)}n.remove(P)}function q(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let X=P.source,vt=d.get(X);delete vt[w.__cacheKey],a.memory.textures--}function R(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&N(X),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(w.__webglFramebuffer[mt]))for(let Ct=0;Ct<w.__webglFramebuffer[mt].length;Ct++)s.deleteFramebuffer(w.__webglFramebuffer[mt][Ct]);else s.deleteFramebuffer(w.__webglFramebuffer[mt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[mt])}else{if(Array.isArray(w.__webglFramebuffer))for(let mt=0;mt<w.__webglFramebuffer.length;mt++)s.deleteFramebuffer(w.__webglFramebuffer[mt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let mt=0;mt<w.__webglColorRenderbuffer.length;mt++)w.__webglColorRenderbuffer[mt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[mt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let vt=P.textures;for(let mt=0,Ct=vt.length;mt<Ct;mt++){let Pt=n.get(vt[mt]);Pt.__webglTexture&&(s.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(vt[mt])}n.remove(P)}let F=0;function W(){F=0}function ut(){return F}function dt(P){F=P}function zt(){let P=F;return P>=i.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,P}function $(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function lt(P,w){let X=n.get(P);if(P.isVideoTexture&&Y(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let vt=P.image;if(vt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,P,w);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function yt(P,w){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){J(X,P,w);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function It(P,w){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){J(X,P,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function gt(P,w){let X=n.get(P);if(P.version>0&&X.__version!==P.version){O(X,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}let Et={[Yi]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[ga]:s.MIRRORED_REPEAT},Wt={[Ge]:s.NEAREST,[eo]:s.NEAREST_MIPMAP_NEAREST,[nc]:s.NEAREST_MIPMAP_LINEAR,[Fe]:s.LINEAR,[Mf]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},Ut={[Dp]:s.NEVER,[If]:s.ALWAYS,[Np]:s.LESS,[Cf]:s.LEQUAL,[Up]:s.EQUAL,[Pf]:s.GEQUAL,[Fp]:s.GREATER,[kp]:s.NOTEQUAL};function $t(P,w){let X=w.magFilter,vt=w.minFilter;if(w.type===rn&&w.format!==Di&&w.format!==ki&&t.has("OES_texture_float_linear")===!1&&((X!==Ge||vt!==Ge&&vt!==eo)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ge,vt=vt!==Ge&&vt!==Fe&&w.mipmaps.length>0?eo:Ge),s.texParameteri(P,s.TEXTURE_WRAP_S,Et[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Et[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Et[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Wt[X]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Wt[vt]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ge||w.minFilter!==nc&&w.minFilter!==Hn||w.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Nt(P,w){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),C(w));let vt=w.source,mt=d.get(vt);mt===void 0&&(mt={},d.set(vt,mt));let Ct=$(w);if(Ct!==P.__cacheKey){mt[Ct]===void 0&&(mt[Ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),mt[Ct].usedTimes++;let Pt=mt[P.__cacheKey];Pt!==void 0&&(mt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&q(w)),P.__cacheKey=Ct,P.__webglTexture=mt[Ct].texture}return X}function it(P,w,X){return Math.floor(Math.floor(P/X)/w)}function B(P,w,X,vt){let Ct=P.updateRanges;if(Ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,X,vt,w.data);else{Ct.sort((Qt,k)=>Qt.start-k.start);let Pt=0;for(let Qt=1;Qt<Ct.length;Qt++){let k=Ct[Pt],at=Ct[Qt],Rt=k.start+k.count,Lt=it(at.start,w.width,4),Dt=it(k.start,w.width,4);at.start<=Rt+1&&Lt===Dt&&it(at.start+at.count-1,w.width,4)===Lt?k.count=Math.max(k.count,at.start+at.count-k.start):(++Pt,Ct[Pt]=at)}Ct.length=Pt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Qt=0,k=Ct.length;Qt<k;Qt++){let at=Ct[Qt],Rt=Math.floor(at.start/4),Lt=Math.ceil(at.count/4),Dt=Rt%w.width,Gt=Math.floor(Rt/w.width),de=Lt,At=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(s.TEXTURE_2D,0,Dt,Gt,de,At,X,vt,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,et)}}function J(P,w,X){let vt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(vt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(vt=s.TEXTURE_3D);let mt=Nt(P,w),Ct=w.source;e.bindTexture(vt,P.__webglTexture,s.TEXTURE0+X);let Pt=n.get(Ct);if(Ct.version!==Pt.__version||mt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let At=ze.getPrimaries(ze.workingColorSpace),ve=w.colorSpace===_i?null:ze.getPrimaries(w.colorSpace),oe=w.colorSpace===_i||At===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let ht=_(w.image,!1,i.maxTextureSize);ht=Mt(w,ht);let et=r.convert(w.format,w.colorSpace),Qt=r.convert(w.type),k=S(w.internalFormat,et,Qt,w.normalized,w.colorSpace,w.isVideoTexture);$t(vt,w);let at,Rt=w.mipmaps,Lt=w.isVideoTexture!==!0,Dt=Pt.__version===void 0||mt===!0,Gt=Ct.dataReady,de=b(w,ht);if(w.isDepthTexture)k=x(w.format===ki,w.type),Dt&&(Lt?e.texStorage2D(s.TEXTURE_2D,1,k,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,k,ht.width,ht.height,0,et,Qt,null));else if(w.isDataTexture)if(Rt.length>0){Lt&&Dt&&e.texStorage2D(s.TEXTURE_2D,de,k,Rt[0].width,Rt[0].height);for(let At=0,ve=Rt.length;At<ve;At++)at=Rt[At],Lt?Gt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,at.width,at.height,et,Qt,at.data):e.texImage2D(s.TEXTURE_2D,At,k,at.width,at.height,0,et,Qt,at.data);w.generateMipmaps=!1}else Lt?(Dt&&e.texStorage2D(s.TEXTURE_2D,de,k,ht.width,ht.height),Gt&&B(w,ht,et,Qt)):e.texImage2D(s.TEXTURE_2D,0,k,ht.width,ht.height,0,et,Qt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Lt&&Dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,de,k,Rt[0].width,Rt[0].height,ht.depth);for(let At=0,ve=Rt.length;At<ve;At++)if(at=Rt[At],w.format!==hn)if(et!==null)if(Lt){if(Gt)if(w.layerUpdates.size>0){let oe=Nf(at.width,at.height,w.format,w.type);for(let Xt of w.layerUpdates){let Te=at.data.subarray(Xt*oe/at.data.BYTES_PER_ELEMENT,(Xt+1)*oe/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,Xt,at.width,at.height,1,et,Te)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,at.width,at.height,ht.depth,et,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,k,at.width,at.height,ht.depth,0,at.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,at.width,at.height,ht.depth,et,Qt,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,k,at.width,at.height,ht.depth,0,et,Qt,at.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Lt&&Dt&&e.texStorage2D(s.TEXTURE_2D,de,k,Rt[0].width,Rt[0].height);for(let At=0,ve=Rt.length;At<ve;At++)at=Rt[At],w.format!==hn?et!==null?Lt?Gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,at.width,at.height,et,at.data):e.compressedTexImage2D(s.TEXTURE_2D,At,k,at.width,at.height,0,at.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Gt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,at.width,at.height,et,Qt,at.data):e.texImage2D(s.TEXTURE_2D,At,k,at.width,at.height,0,et,Qt,at.data)}else if(w.isDataArrayTexture)if(Lt){if(Dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,de,k,ht.width,ht.height,ht.depth),Gt)if(w.layerUpdates.size>0){let At=Nf(ht.width,ht.height,w.format,w.type);for(let ve of w.layerUpdates){let oe=ht.data.subarray(ve*At/ht.data.BYTES_PER_ELEMENT,(ve+1)*At/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,ht.width,ht.height,1,et,Qt,oe)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,et,Qt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,ht.width,ht.height,ht.depth,0,et,Qt,ht.data);else if(w.isData3DTexture)Lt?(Dt&&e.texStorage3D(s.TEXTURE_3D,de,k,ht.width,ht.height,ht.depth),Gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,et,Qt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,k,ht.width,ht.height,ht.depth,0,et,Qt,ht.data);else if(w.isFramebufferTexture){if(Dt)if(Lt)e.texStorage2D(s.TEXTURE_2D,de,k,ht.width,ht.height);else{let At=ht.width,ve=ht.height;for(let oe=0;oe<de;oe++)e.texImage2D(s.TEXTURE_2D,oe,k,At,ve,0,et,Qt,null),At>>=1,ve>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let At=s.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==At){At.appendChild(ht),f.add(w),At.onpaint=Te=>{let qe=Te.changedElements;for(let An of f)qe.includes(An.image)&&(An.needsUpdate=!0)},At.requestPaint();return}let ve;try{ve=At.getElementImageDefaultSize(ht)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;At.requestPaint();return}let oe=Math.ceil(ve.width),Xt=Math.ceil(ve.height);if(oe===0||Xt===0)return;(Dt||P.__width!==oe||P.__height!==Xt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,oe,Xt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=oe,P.__height=Xt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ht,{width:oe,height:Xt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Lt&&Dt){let At=Bt(Rt[0]);e.texStorage2D(s.TEXTURE_2D,de,k,At.width,At.height)}for(let At=0,ve=Rt.length;At<ve;At++)at=Rt[At],Lt?Gt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,et,Qt,at):e.texImage2D(s.TEXTURE_2D,At,k,et,Qt,at);w.generateMipmaps=!1}else if(Lt){if(Dt){let At=Bt(ht);e.texStorage2D(s.TEXTURE_2D,de,k,At.width,At.height)}Gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et,Qt,ht)}else e.texImage2D(s.TEXTURE_2D,0,k,et,Qt,ht);M(w)&&w.mipmapsAutoUpdate===!0&&y(vt),Pt.__version=Ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function O(P,w,X){if(w.image.length!==6)return;let vt=Nt(P,w),mt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+X);let Ct=n.get(mt);if(mt.version!==Ct.__version||vt===!0){e.activeTexture(s.TEXTURE0+X);let Pt=ze.getPrimaries(ze.workingColorSpace),ct=w.colorSpace===_i?null:ze.getPrimaries(w.colorSpace),ht=w.colorSpace===_i||Pt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let et=w.isCompressedTexture||w.image[0].isCompressedTexture,Qt=w.image[0]&&w.image[0].isDataTexture,k=[];for(let Xt=0;Xt<6;Xt++)!et&&!Qt?k[Xt]=_(w.image[Xt],!0,i.maxCubemapSize):k[Xt]=Qt?w.image[Xt].image:w.image[Xt],k[Xt]=Mt(w,k[Xt]);let at=k[0],Rt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),Dt=S(w.internalFormat,Rt,Lt,w.normalized,w.colorSpace),Gt=w.isVideoTexture!==!0,de=Ct.__version===void 0||vt===!0,At=mt.dataReady,ve=b(w,at);$t(s.TEXTURE_CUBE_MAP,w);let oe;if(w.isDepthTexture){if(Dt=x(w.format===ki,w.type),de)if(Gt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Dt,at.width,at.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Dt,at.width,at.height,0,Rt,Lt,null)}else if(et){Gt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ve,Dt,at.width,at.height);for(let Xt=0;Xt<6;Xt++){oe=k[Xt].mipmaps;for(let Te=0;Te<oe.length;Te++){let qe=oe[Te];w.format!==hn?Rt!==null?Gt?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te,0,0,qe.width,qe.height,Rt,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te,Dt,qe.width,qe.height,0,qe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te,0,0,qe.width,qe.height,Rt,Lt,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te,Dt,qe.width,qe.height,0,Rt,Lt,qe.data)}}}else{if(oe=w.mipmaps,Gt&&de){oe.length>0&&ve++;let Xt=Bt(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ve,Dt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(Qt){Gt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,k[Xt].width,k[Xt].height,Rt,Lt,k[Xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Dt,k[Xt].width,k[Xt].height,0,Rt,Lt,k[Xt].data);for(let Te=0;Te<oe.length;Te++){let An=oe[Te].image[Xt].image;Gt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te+1,0,0,An.width,An.height,Rt,Lt,An.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te+1,Dt,An.width,An.height,0,Rt,Lt,An.data)}}else{Gt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Rt,Lt,k[Xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Dt,Rt,Lt,k[Xt]);for(let Te=0;Te<oe.length;Te++){let qe=oe[Te];Gt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te+1,0,0,Rt,Lt,qe.image[Xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Te+1,Dt,Rt,Lt,qe.image[Xt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ct.__version=mt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function j(P,w,X,vt,mt,Ct){let Pt=r.convert(X.format,X.colorSpace),ct=r.convert(X.type),ht=S(X.internalFormat,Pt,ct,X.normalized,X.colorSpace),et=n.get(w),Qt=n.get(X);if(Qt.__renderTarget=w,!et.__hasExternalTextures){let k=Math.max(1,w.width>>Ct),at=Math.max(1,w.height>>Ct);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,Ct,ht,k,at,w.depth,0,Pt,ct,null):e.texImage2D(mt,Ct,ht,k,at,0,Pt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),st(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,mt,Qt.__webglTexture,0,fe(w)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,vt,mt,Qt.__webglTexture,Ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(P,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let vt=w.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,Ct=x(w.stencilBuffer,mt),Pt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;st(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(w),Ct,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(w),Ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,P)}else{let vt=w.textures;for(let mt=0;mt<vt.length;mt++){let Ct=vt[mt],Pt=r.convert(Ct.format,Ct.colorSpace),ct=r.convert(Ct.type),ht=S(Ct.internalFormat,Pt,ct,Ct.normalized,Ct.colorSpace);st(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(w),ht,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(w),ht,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ht,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(P,w,X){let vt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(w.depthTexture);mt.__renderTarget=w;let Ct=vt?w.depthTexture.image[0]:w.depthTexture.image;(!mt.__webglTexture||Ct.width!==w.width||Ct.height!==w.height)&&(Ct.width=w.width,Ct.height=w.height,w.depthTexture.needsUpdate=!0),vt?gt(w.depthTexture,0):lt(w.depthTexture,0);let Pt=mt.__webglTexture,ct=fe(w),ht=vt?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,et=w.depthTexture.format===ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)st(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ht,Pt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,et,ht,Pt,0);else if(w.depthTexture.format===ki)st(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ht,Pt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,et,ht,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(P){let w=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let vt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),vt){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=vt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let vt=0;vt<6;vt++)xt(w.__webglFramebuffer[vt],P,vt);else P.texture.mipmaps.length>0?xt(w.__webglFramebuffer[0],P,0):xt(w.__webglFramebuffer,P,0);else if(X){w.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[vt]),w.__webglDepthbuffer[vt]===void 0)w.__webglDepthbuffer[vt]=s.createRenderbuffer(),St(w.__webglDepthbuffer[vt],P,!1);else{let mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer[vt];s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,Ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),St(w.__webglDepthbuffer,P,!1);else{let mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,Ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(P,w,X){let vt=n.get(P);w!==void 0&&j(vt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&tt(P)}function Ft(P){let w=P.texture,X=n.get(P),vt=n.get(w);P.addEventListener("dispose",U),C(P);let mt=P.textures,Ct=P.isWebGLCubeRenderTarget===!0,Pt=mt.length>1;if(Pt||(vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture()),vt.__version=w.version,a.memory.textures++),Ct){X.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps.length>0){X.__webglFramebuffer[ct]=[];for(let ht=0;ht<w.mipmaps.length;ht++)X.__webglFramebuffer[ct][ht]=s.createFramebuffer()}else X.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)X.__webglFramebuffer[ct]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let ct=0,ht=mt.length;ct<ht;ct++){let et=n.get(mt[ct]);et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&st(P)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ct=0;ct<mt.length;ct++){let ht=mt[ct];X.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ct]);let et=r.convert(ht.format,ht.colorSpace),Qt=r.convert(ht.type),k=S(ht.internalFormat,et,Qt,ht.normalized,ht.colorSpace,P.isXRRenderTarget===!0),at=fe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,k,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,X.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),St(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(s.TEXTURE_CUBE_MAP,vt.__webglTexture),$t(s.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)j(X.__webglFramebuffer[ct][ht],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else j(X.__webglFramebuffer[ct],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);M(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let ct=0,ht=mt.length;ct<ht;ct++){let et=mt[ct],Qt=n.get(et),k=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Qt.__webglTexture),$t(k,et),j(X.__webglFramebuffer,P,et,s.COLOR_ATTACHMENT0+ct,k,0),M(et)&&y(k)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,vt.__webglTexture),$t(ct,w),w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)j(X.__webglFramebuffer[ht],P,w,s.COLOR_ATTACHMENT0,ct,ht);else j(X.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,ct,0);M(w)?y(ct):w.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&tt(P)}function D(P){let w=P.textures;for(let X=0,vt=w.length;X<vt;X++){let mt=w[X];if(M(mt)&&mt.mipmapsAutoUpdate===!0){let Ct=T(P),Pt=n.get(mt).__webglTexture;e.bindTexture(Ct,Pt),y(Ct),e.unbindTexture()}}}let re=[];function jt(P){if(P.samples>0){if(st(P)===!1){let w=P.textures,X=P.width,vt=P.height,mt=s.COLOR_BUFFER_BIT,Ct=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(P),ct=w.length>1;if(ct)for(let et=0;et<w.length;et++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let et=0;et<w.length;et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[et]);let Qt=n.get(w[et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,X,vt,0,0,X,vt,mt,s.NEAREST),l===!0&&(re.length=0,re.push(s.COLOR_ATTACHMENT0+et),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&re.push(Ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let et=0;et<w.length;et++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[et]);let Qt=n.get(w[et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function fe(P){return Math.min(i.maxSamples,P.samples)}function st(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Y(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Mt(P,w){let X=P.colorSpace,vt=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==_a&&X!==_i&&(ze.getTransfer(X)===ke?(vt!==hn||mt!==Wn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",X)),w}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=W,this.getTextureUnits=ut,this.setTextureUnits=dt,this.setTexture2D=lt,this.setTexture2DArray=yt,this.setTexture3D=It,this.setTextureCube=gt,this.rebindTextures=pt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=st,this.dispose=G}function Yx(s,t){function e(n,i=_i){let r,a=ze.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return s.BYTE;if(n===Sf)return s.SHORT;if(n===kr)return s.UNSIGNED_SHORT;if(n===ic)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===Af)return s.ALPHA;if(n===Ef)return s.RGB;if(n===hn)return s.RGBA;if(n===Di)return s.DEPTH_COMPONENT;if(n===ki)return s.DEPTH_STENCIL;if(n===Ss)return s.RED;if(n===no)return s.RED_INTEGER;if(n===ws)return s.RG;if(n===ac)return s.RG_INTEGER;if(n===oc)return s.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===oo||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===_c||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Lc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Uc||n===lo||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`,sm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:$w,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rm=class extends jn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new sm,m={},_=e.getContextAttributes(),M=null,y=null,T=[],S=[],x=new _t,b=null,C=null,E=new en;E.viewport=new Ce;let I=new en;I.viewport=new Ce;let U=[E,I],N=new jl,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=T[$];return lt===void 0&&(lt=new Sr,T[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=T[$];return lt===void 0&&(lt=new Sr,T[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=T[$];return lt===void 0&&(lt=new Sr,T[$]=lt),lt.getHandSpace()};function Z($){let lt=S.indexOf($.inputSource);if(lt===-1)return;let yt=T[lt];yt!==void 0&&(yt.update($.inputSource,$.frame,c||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",R);for(let $=0;$<T.length;$++){let lt=S[$];lt!==null&&(S[$]=null,T[$].disconnect(lt))}V=null,G=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(M),d=null,u=null,f=null,i=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",q),i.addEventListener("inputsourceschange",R),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,It=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?ki:Di,It=_.stencil?Ks:Xn);let Et={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Et),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ke(u.textureWidth,u.textureHeight,{format:hn,type:Wn,depthTexture:new mi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ke(d.framebufferWidth,d.framebufferHeight,{format:hn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function R($){for(let lt=0;lt<$.removed.length;lt++){let yt=$.removed[lt],It=S.indexOf(yt);It>=0&&(S[It]=null,T[It].disconnect(yt))}for(let lt=0;lt<$.added.length;lt++){let yt=$.added[lt],It=S.indexOf(yt);if(It===-1){for(let Et=0;Et<T.length;Et++)if(Et>=S.length){S.push(yt),It=Et;break}else if(S[Et]===null){S[Et]=yt,It=Et;break}if(It===-1)break}let gt=T[It];gt&&gt.connect(yt)}}function F($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let lt=$.near,yt=$.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),N.near=I.near=E.near=lt,N.far=I.far=E.far=yt,(V!==N.near||G!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,G=N.far),N.layers.mask=$.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let It=$.parent,gt=N.cameras;F(N,It);for(let Et=0;Et<gt.length;Et++)F(gt[Et],It);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),W($,N,It)};function W($,lt,yt){yt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=yr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let ut=null;function dt($,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let It=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Ut=0;Ut<yt.length;Ut++){let $t=yt[Ut],Nt=null;if(d!==null)Nt=d.getViewport($t);else{let B=f.getViewSubImage(u,$t);Nt=B.viewport,Ut===0&&(t.setRenderTargetTextures(y,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(y))}let it=U[Ut];it===void 0&&(it=new en,it.layers.enable(Ut),it.viewport=new Ce,U[Ut]=it),it.matrix.fromArray($t.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray($t.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Ut===0&&(N.matrix.copy(it.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(it)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ut=f.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,i.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<yt.length;Ut++){let $t=yt[Ut].camera;if($t){let Nt=m[$t];Nt||(Nt=new Ia,m[$t]=Nt);let it=f.getCameraImage($t);Nt.sourceTexture=it}}}}for(let yt=0;yt<T.length;yt++){let It=S[yt],gt=T[yt];It!==null&&gt!==void 0&&gt.update(It,lt,c||a)}ut&&ut($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let zt=new Fx;zt.setAnimationLoop(dt),this.setAnimationLoop=function($){ut=$},this.dispose=function(){}}},Qw=new me,Zx=new ye;Zx.set(-1,0,0,0,1,0,0,0,1);function t2(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function e2(s,t,e,n){let i={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function o(_,M){let y=i[_.id];y===void 0&&(p(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=s.createBuffer(),y=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let b=y[S];if(Array.isArray(b))for(let C=0,E=b.length;C<E;C++)h(b[C],S,C,T);else h(b,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,y,T){if(u(_,M,y,T)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let E=x[C],I=v(E,!0);f(E,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function u(_,M,y,T){let S=_.value,x=M+"_"+y;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let E=0;E<S.length;E++)d(S[E],b,E)===!0&&(C=!0);return C}return d(S,T,x)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let T=M[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,T=16;for(let x=0,b=M.length;x<b;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,I=C.length;E<I;E++){let U=C[E],N=Array.isArray(U.value)?U.value:[U.value],V=Array.isArray(M[x])||Array.isArray(U.value),G=y;for(let q=0,R=N.length;q<R;q++){let F=N[q],W=v(F,V),ut=y%T,dt=ut%W.boundary,zt=ut+dt;y+=dt,zt!==0&&T-zt<W.storage&&(y+=T-zt),q===0&&(G=y),y+=W.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var n2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function i2(){return ts===null&&(ts=new Qe(n2,16,16,ws,Tn),ts.name="DFG_LUT",ts.minFilter=Fe,ts.magFilter=Fe,ts.wrapS=En,ts.wrapT=En,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Wc=class{constructor(t={}){let{canvas:e=Op(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([oc,ac,no]),m=new Set([Wn,Xn,kr,Ks,sc,rc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,U=null,N=null,V=null,G=null;this._outputColorSpace=xn;let Z=0,q=0,R=null,F=-1,W=null,ut=new Ce,dt=new Ce,zt=null,$=new ee(0),lt=0,yt=e.width,It=e.height,gt=1,Et=null,Wt=null,Ut=new Ce(0,0,yt,It),$t=new Ce(0,0,yt,It),Nt=!1,it=new Zi,B=new Ra,J=!1,O=!1,j=new me,St=new z,xt=new Ce,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Ft(){return R===null?gt:1}let D=n;function re(A,H){return e.getContext(A,H)}let jt,fe,st,Y,Mt,Bt,P,w,X,vt,mt,Ct,Pt,ct,ht,et,Qt,k,at,Rt,Lt,Dt,Gt;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),D===null){let H="webgl2";if(D=re(H,A),D===null)throw re(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(A){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),ce("WebGLRenderer: "+A.message),A}function de(){jt=new mS(D),jt.init(),Lt=new Yx(D,jt),fe=new sS(D,jt,t,Lt),st=new jw(D,jt),fe.reversedDepthBuffer&&u&&st.buffers.depth.setReversed(!0),N=D.createFramebuffer(),V=D.createFramebuffer(),G=D.createFramebuffer(),Y=new vS(D),Mt=new Nw,Bt=new Kw(D,jt,st,Mt,fe,Lt,Y),P=new pS(E),w=new x1(D),Dt=new nS(D,w),X=new gS(D,w,Y,Dt),vt=new yS(D,X,w,Dt,Y),k=new _S(D,fe,Bt),ht=new rS(Mt),mt=new Dw(E,P,jt,fe,Dt,ht),Ct=new t2(E,Mt),Pt=new Fw,ct=new Hw(jt),Qt=new eS(E,P,st,vt,p,l),et=new Zw(E,vt,fe),Gt=new e2(D,Y,fe,st),at=new iS(D,jt,Y),Rt=new xS(D,jt,Y),Y.programs=mt.programs,E.capabilities=fe,E.extensions=jt,E.properties=Mt,E.renderLists=Pt,E.shadowMap=et,E.state=st,E.info=Y}v!==Wn&&(C=new bS(v,e.width,e.height,o,i,r));let At=new rm(E,D);this.xr=At,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A===void 0||A===gt||(gt=A,this.setSize(yt,It,!1))},this.getSize=function(A){return A.set(yt,It)},this.setSize=function(A,H,ot=!0){if(At.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=A,It=H,e.width=Math.floor(A*gt),e.height=Math.floor(H*gt),ot===!0&&(e.style.width=A+"px",e.style.height=H+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(yt*gt,It*gt).floor()},this.setDrawingBufferSize=function(A,H,ot){yt=A,It=H,gt=ot,e.width=Math.floor(A*ot),e.height=Math.floor(H*ot),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(v===Wn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ut)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,H,ot,K){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,H,ot,K),st.viewport(ut.copy(Ut).multiplyScalar(Ft()).round())},this.getScissor=function(A){return A.copy($t)},this.setScissor=function(A,H,ot,K){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,H,ot,K),st.scissor(dt.copy($t).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(A){st.setScissorTest(Nt=A)},this.setOpaqueSort=function(A){Et=A},this.setTransparentSort=function(A){Wt=A},this.getClearColor=function(A){return A.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ot=!0){let K=0;if(A){let nt=!1;if(R!==null){let Vt=R.texture.format;nt=g.has(Vt)}if(nt){let Vt=R.texture.type,ae=m.has(Vt),Ht=Qt.getClearColor(),Tt=Qt.getClearAlpha(),ne=Ht.r,qt=Ht.g,le=Ht.b;ae?(_[0]=ne,_[1]=qt,_[2]=le,_[3]=Tt,D.clearBufferuiv(D.COLOR,0,_)):(M[0]=ne,M[1]=qt,M[2]=le,M[3]=Tt,D.clearBufferiv(D.COLOR,0,M))}else K|=D.COLOR_BUFFER_BIT}H&&(K|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),C!==null&&C.dispose(),Qt.dispose(),Pt.dispose(),ct.dispose(),Bt.dispose(),Mt.dispose(),P.dispose(),vt.dispose(),X.dispose(),Dt.dispose(),Gt.dispose(),mt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Hr),At.removeEventListener("sessionend",Wr),On.stop()};function ve(A){A.preventDefault(),ba("WebGLRenderer: Context Lost."),I=!0}function oe(){ba("WebGLRenderer: Context Restored."),I=!1;let A=Y.autoReset,H=et.enabled,ot=et.autoUpdate,K=et.needsUpdate,nt=et.type;de(),Y.autoReset=A,et.enabled=H,et.autoUpdate=ot,et.needsUpdate=K,et.type=nt}function Xt(A){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Te(A){let H=A.target;H.removeEventListener("dispose",Te),qe(H)}function qe(A){An(A),Mt.remove(A)}function An(A){let H=Mt.get(A).programs;H!==void 0&&(H.forEach(function(ot){mt.releaseProgram(ot)}),(A.isShaderMaterial||A.isNodeMaterial)&&mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ot,K,nt,Vt){H===null&&(H=tt);let ae=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ht=Ee(A,H,ot,K,nt);st.setMaterial(K,ae);let Tt=ot.index,ne=1;if(K.wireframe===!0){if(Tt=X.getWireframeAttribute(ot),Tt===void 0)return;ne=2}let qt=ot.drawRange,le=ot.attributes.position,Jt=qt.start*ne,Yt=(qt.start+qt.count)*ne;Vt!==null&&(Jt=Math.max(Jt,Vt.start*ne),Yt=Math.min(Yt,(Vt.start+Vt.count)*ne)),Tt!==null?(Jt=Math.max(Jt,0),Yt=Math.min(Yt,Tt.count)):le!=null&&(Jt=Math.max(Jt,0),Yt=Math.min(Yt,le.count));let De=Yt-Jt;if(De<0||De===1/0)return;Dt.setup(nt,K,Ht,ot,Tt);let ue,Ie=at;if(Tt!==null&&(ue=w.get(Tt),Ie=Rt,Ie.setIndex(ue)),nt.isMesh)K.wireframe===!0?(st.setLineWidth(K.wireframeLinewidth*Ft()),Ie.setMode(D.LINES)):Ie.setMode(D.TRIANGLES);else if(nt.isLine){let Je=K.linewidth;Je===void 0&&(Je=1),st.setLineWidth(Je*Ft()),nt.isLineSegments?Ie.setMode(D.LINES):nt.isLineLoop?Ie.setMode(D.LINE_LOOP):Ie.setMode(D.LINE_STRIP)}else nt.isPoints?Ie.setMode(D.POINTS):nt.isSprite&&Ie.setMode(D.TRIANGLES);if(nt.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Je=nt._multiDrawStarts,ie=nt._multiDrawCounts,Ze=nt._multiDrawCount,Ae=Tt?w.get(Tt).bytesPerElement:1,Si=Mt.get(K).currentProgram.getUniforms();for(let mn=0;mn<Ze;mn++)Si.setValue(D,"_gl_DrawID",mn),Ie.render(Je[mn]/Ae,ie[mn])}else if(nt.isInstancedMesh)Ie.renderInstances(Jt,De,nt.count);else if(ot.isInstancedBufferGeometry){let Je=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ie=Math.min(ot.instanceCount,Je);Ie.renderInstances(Jt,De,ie)}else Ie.render(Jt,De)};function Es(A,H,ot,K){U!==null&&A.isNodeMaterial&&U.setObject(K,A),J===!0&&ht.setState(A,ot,!1),A.transparent===!0&&A.side===$e&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,kt(A,H,K),A.side=ai,A.needsUpdate=!0,kt(A,H,K),A.side=$e):kt(A,H,K)}this.compile=function(A,H,ot=null){ot===null&&(ot=A),U!==null&&U.renderStart(A,H,ot),S=ct.get(ot),S.init(H),b.push(S),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),A!==ot&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),O=this.localClippingEnabled,J=ht.init(this.clippingPlanes,O),J===!0&&ht.setGlobalState(this.clippingPlanes,H),U!==null&&et.render(S.state.shadowsArray,ot,H);let K=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Vt=nt.material;if(Vt)if(Array.isArray(Vt))for(let ae=0;ae<Vt.length;ae++){let Ht=Vt[ae];Es(Ht,ot,H,nt),K.add(Ht)}else Es(Vt,ot,H,nt),K.add(Vt)}),S=b.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(A,H,ot=null){let K=this.compile(A,H,ot);return new Promise(nt=>{function Vt(){if(K.forEach(function(ae){let Tt=Mt.get(ae).currentProgram;(Tt===void 0||Tt.isReady())&&K.delete(ae)}),K.size===0){nt(A);return}setTimeout(Vt,10)}jt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Jn=null;function sr(A){Jn&&Jn(A)}function Hr(){On.stop()}function Wr(){On.start()}let On=new Fx;On.setAnimationLoop(sr),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(A){Jn=A,At.setAnimationLoop(A),A===null?On.stop():On.start()},At.addEventListener("sessionstart",Hr),At.addEventListener("sessionend",Wr),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,H);let ot=At.enabled===!0&&At.isPresenting===!0,K=C!==null&&(R===null||ot)&&C.begin(E,R);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(H),H=At.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,H,R),S=ct.get(A,b.length),S.init(H),S.state.textureUnits=Bt.getTextureUnits(),b.push(S),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?B.setFromArrayCamera(H):it.setFromProjectionMatrix(j,Zn,H.reversedDepth),O=this.localClippingEnabled,J=ht.init(this.clippingPlanes,O),T=Pt.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let ae=E.xr.getDepthSensingMesh();ae!==null&&rt(ae,H,-1/0,E.sortObjects)}rt(A,H,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(S.state.lightsArray),E.sortObjects===!0&&T.sort(Et,Wt),pt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,pt&&Qt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),J===!0&&ht.beginShadows();let nt=S.state.shadowsArray;if(et.render(nt,A,H),J===!0&&ht.endShadows(),(K&&C.hasRenderPass())===!1){let ae=T.opaque,Ht=T.transmissive;if(S.setupLights(),H.isArrayCamera){let Tt=H.cameras;if(Ht.length>0)for(let ne=0,qt=Tt.length;ne<qt;ne++){let le=Tt[ne];Q(ae,Ht,A,le)}pt&&Qt.render(A);for(let ne=0,qt=Tt.length;ne<qt;ne++){let le=Tt[ne];L(T,A,le,le.viewport)}}else Ht.length>0&&Q(ae,Ht,A,H),pt&&Qt.render(A),L(T,A,H)}R!==null&&q===0&&(Bt.updateMultisampleRenderTarget(R),Bt.updateRenderTargetMipmap(R)),K&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,H),Dt.resetDefaultState(),F=-1,W=null,b.pop(),b.length>0?(S=b[b.length-1],Bt.setTextureUnits(S.state.textureUnits),J===!0&&ht.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function rt(A,H,ot,K){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let ae=H.isArrayCamera?B:it;if(!A.frustumCulled||A.intersectsFrustum(ae)){K&&xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Ht=vt.update(A),Tt=A.material;Tt.visible&&T.push(A,Ht,Tt,ot,xt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let ae=H.isArrayCamera?B:it;if(!A.frustumCulled||A.intersectsFrustum(ae)){let Ht=vt.update(A),Tt=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xt.copy(A.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),xt.copy(Ht.boundingSphere.center)),xt.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Tt)){let ne=Ht.groups;for(let qt=0,le=ne.length;qt<le;qt++){let Jt=ne[qt],Yt=Tt[Jt.materialIndex];Yt&&Yt.visible&&T.push(A,Ht,Yt,ot,xt.z,Jt,H)}}else Tt.visible&&T.push(A,Ht,Tt,ot,xt.z,null,H)}}}let Vt=A.children;for(let ae=0,Ht=Vt.length;ae<Ht;ae++)rt(Vt[ae],H,ot,K)}function L(A,H,ot,K){let{opaque:nt,transmissive:Vt,transparent:ae}=A;S.setupLightsView(ot),J===!0&&ht.setGlobalState(E.clippingPlanes,ot),K&&st.viewport(ut.copy(K)),nt.length>0&&bt(nt,H,ot),Vt.length>0&&bt(Vt,H,ot),ae.length>0&&bt(ae,H,ot),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Q(A,H,ot,K){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let Jt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new Ke(1,1,{generateMipmaps:!0,type:Jt?Tn:Wn,minFilter:Hn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Vt=S.state.transmissionRenderTarget[K.id],ae=K.viewport||ut;Vt.setSize(ae.z*E.transmissionResolutionScale,ae.w*E.transmissionResolutionScale);let Ht=E.getRenderTarget(),Tt=E.getActiveCubeFace(),ne=E.getActiveMipmapLevel();E.setRenderTarget(Vt),E.getClearColor($),lt=E.getClearAlpha(),lt<1&&E.setClearColor(16777215,.5),E.clear(),pt&&Qt.render(ot);let qt=E.toneMapping;E.toneMapping=Fi;let le=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),J===!0&&ht.setGlobalState(E.clippingPlanes,K),bt(A,ot,K),Bt.updateMultisampleRenderTarget(Vt),Bt.updateRenderTargetMipmap(Vt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Yt=0,De=H.length;Yt<De;Yt++){let ue=H[Yt],{object:Ie,geometry:Je,material:ie,group:Ze}=ue;if(ie.side===$e&&Ie.layers.test(K.layers)){let Ae=ie.side;ie.side=dn,ie.needsUpdate=!0,wt(Ie,ot,K,Je,ie,Ze),ie.side=Ae,ie.needsUpdate=!0,Jt=!0}}Jt===!0&&(Bt.updateMultisampleRenderTarget(Vt),Bt.updateRenderTargetMipmap(Vt))}E.setRenderTarget(Ht,Tt,ne),E.setClearColor($,lt),le!==void 0&&(K.viewport=le),E.toneMapping=qt}function bt(A,H,ot){let K=H.isScene===!0?H.overrideMaterial:null;for(let nt=0,Vt=A.length;nt<Vt;nt++){let ae=A[nt],{object:Ht,geometry:Tt,group:ne}=ae,qt=ae.material;qt.allowOverride===!0&&K!==null&&(qt=K),Ht.layers.test(ot.layers)&&wt(Ht,H,ot,Tt,qt,ne)}}function wt(A,H,ot,K,nt,Vt){U!==null&&nt.isNodeMaterial&&U.setObject(A,nt),A.onBeforeRender(E,H,ot,K,nt,Vt),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(E,H,ot,K,A,Vt),nt.transparent===!0&&nt.side===$e&&nt.forceSinglePass===!1?(nt.side=dn,nt.needsUpdate=!0,E.renderBufferDirect(ot,H,K,nt,A,Vt),nt.side=ai,nt.needsUpdate=!0,E.renderBufferDirect(ot,H,K,nt,A,Vt),nt.side=$e):E.renderBufferDirect(ot,H,K,nt,A,Vt),A.onAfterRender(E,H,ot,K,nt,Vt)}function Kt(A){let H=0;for(let ot of A)ot.texture!==null&&H++;return H}function kt(A,H,ot){H.isScene!==!0&&(H=tt);let K=Mt.get(A),nt=S.state.lights,Vt=S.state.shadowsArray,ae=nt.state.version,Ht=mt.getParameters(A,nt.state,Vt,H,ot,S.state.lightProbeGridArray),Tt=mt.getProgramCacheKey(Ht),ne=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=P.get(A.envMap||K.environment,qt),K.envMapRotation=K.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",Te),ne=new Map,K.programs=ne,K.programVariants=new Map);let le=ne.get(Tt);if(le!==void 0){if(K.currentProgram===le&&K.lightsStateVersion===ae)return xe(A,Ht),le}else Ht.uniforms=mt.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,ot,Ht),A.onBeforeCompile(Ht,E),le=mt.acquireProgram(Ht,Tt),ne.set(Tt,le),K.uniforms=Ht.uniforms;let Jt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=ht.uniform),xe(A,Ht),K.needsLights=Re(A),K.lightsStateVersion=ae,K.needsLights&&(Jt.ambientLightColor.value=nt.state.ambient,Jt.sunLights.value=nt.state.sun,Jt.sunLightShadows.value=nt.state.sunShadow,Jt.directionalLights.value=nt.state.directional,Jt.directionalLightShadows.value=nt.state.directionalShadow,Jt.spotLights.value=nt.state.spot,Jt.spotLightShadows.value=nt.state.spotShadow,Jt.rectAreaLights.value=nt.state.rectArea,Jt.ltc_1.value=nt.state.rectAreaLTC1,Jt.ltc_2.value=nt.state.rectAreaLTC2,Jt.pointLights.value=nt.state.point,Jt.pointLightShadows.value=nt.state.pointShadow,Jt.hemisphereLights.value=nt.state.hemi,Jt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Jt.sunShadowCascade.value=nt.state.sunShadowCascade,Jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=nt.state.spotLightMatrix,Jt.spotLightMap.value=nt.state.spotLightMap,Jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),K.numLightProbeGrids=Kt(S.state.lightProbeGridArray),K.currentProgram=le,K.uniformsList=null,le}function ge(A,H,ot,K,nt){let Vt=Mt.get(A),ae=Vt.currentProgram.id+","+K+","+nt,Ht=Vt.programVariants.get(ae);return Ht===void 0?(Ht=kt(A,H,ot),Vt.programVariants.set(ae,Ht)):(Vt.currentProgram=Ht,Vt.uniformsList=null,Vt.outputColorSpace=K,Vt.toneMapping=nt),Ht}function Ot(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=co.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function xe(A,H){let ot=Mt.get(A);ot.outputColorSpace=H.outputColorSpace,ot.batching=H.batching,ot.batchingColor=H.batchingColor,ot.instancing=H.instancing,ot.instancingColor=H.instancingColor,ot.instancingMorph=H.instancingMorph,ot.skinning=H.skinning,ot.morphTargets=H.morphTargets,ot.morphNormals=H.morphNormals,ot.morphColors=H.morphColors,ot.morphTargetsCount=H.morphTargetsCount,ot.numClippingPlanes=H.numClippingPlanes,ot.numIntersection=H.numClipIntersection,ot.vertexAlphas=H.vertexAlphas,ot.vertexTangents=H.vertexTangents,ot.toneMapping=H.toneMapping}function Ee(A,H,ot,K,nt){H.isScene!==!0&&(H=tt),Bt.resetTextureUnits();let Vt=H.fog,ae=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ht=R===null?E.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ze.workingColorSpace,Tt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ne=P.get(K.envMap||ae,Tt),qt=K.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,le=!!ot.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Jt=!!ot.morphAttributes.position,Yt=!!ot.morphAttributes.normal,De=!!ot.morphAttributes.color,ue=Fi;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ue=E.toneMapping);let Ie=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Je=Ie!==void 0?Ie.length:0,ie=Mt.get(K),Ze=S.state.lights;if(J===!0&&(O===!0||A!==W)){let je=A===W&&K.id===F;ht.setState(K,A,je)}let Ae=!1,Si=!1;K.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Ze.state.version||nt.isBatchedMesh&&ie.batching===!1||!nt.isBatchedMesh&&ie.batching===!0||nt.isBatchedMesh&&ie.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&ie.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&ie.instancing===!1||!nt.isInstancedMesh&&ie.instancing===!0||nt.isSkinnedMesh&&ie.skinning===!1||!nt.isSkinnedMesh&&ie.skinning===!0||nt.isInstancedMesh&&ie.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&ie.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&ie.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&ie.instancingMorph===!1&&nt.morphTexture!==null||ie.envMap!==ne||K.fog===!0&&ie.fog!==Vt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==ht.numPlanes||ie.numIntersection!==ht.numIntersection)||ie.vertexAlphas!==qt||ie.vertexTangents!==le||ie.morphTargets!==Jt||ie.morphNormals!==Yt||ie.morphColors!==De||ie.morphTargetsCount!==Je||ie.numLightProbeGrids!==Kt(S.state.lightProbeGridArray)?Ae=!0:(ie.outputColorSpace!==Ht||ie.toneMapping!==ue)&&(Si=!0):(Ae=!0,ie.__version=K.version);let mn=ie.currentProgram;(Ae===!0||Si===!0)&&(mn=Si===!0?ge(K,H,nt,Ht,ue):kt(K,H,nt),U&&K.isNodeMaterial&&U.onUpdateProgram(K,mn,ie));let Qn=!1,ti=!1,rr=!1,Ne=mn.getUniforms(),Sn=ie.uniforms;if(st.useProgram(mn.program)&&(Qn=!0,ti=!0,rr=!0),K.id!==F&&(F=K.id,ti=!0),Qn||W!==A){st.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ne.setValue(D,"projectionMatrix",A.projectionMatrix),Ne.setValue(D,"viewMatrix",A.matrixWorldInverse);let gn=Ne.map.cameraPosition;gn!==void 0&&gn.setValue(D,St.setFromMatrixPosition(A.matrixWorld)),fe.logarithmicDepthBuffer&&Ne.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ne.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,ti=!0,rr=!0)}if(ie.needsLights&&(Ze.state.sunShadowMap.length>0&&Ne.setValue(D,"sunShadowMap",Ze.state.sunShadowMap,Bt),Ze.state.directionalShadowMap.length>0&&Ne.setValue(D,"directionalShadowMap",Ze.state.directionalShadowMap,Bt),Ze.state.spotShadowMap.length>0&&Ne.setValue(D,"spotShadowMap",Ze.state.spotShadowMap,Bt),Ze.state.pointShadowMap.length>0&&Ne.setValue(D,"pointShadowMap",Ze.state.pointShadowMap,Bt)),nt.isSkinnedMesh){Ne.setOptional(D,nt,"bindMatrix"),Ne.setOptional(D,nt,"bindMatrixInverse");let je=nt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ne.setValue(D,"boneTexture",je.boneTexture,Bt))}nt.isBatchedMesh&&(Ne.setOptional(D,nt,"batchingTexture"),Ne.setValue(D,"batchingTexture",nt._matricesTexture,Bt),Ne.setOptional(D,nt,"batchingIdTexture"),Ne.setValue(D,"batchingIdTexture",nt._indirectTexture,Bt),Ne.setOptional(D,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ne.setValue(D,"batchingColorTexture",nt._colorsTexture,Bt));let wi=ot.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&k.update(nt,ot,mn),(ti||ie.receiveShadow!==nt.receiveShadow)&&(ie.receiveShadow=nt.receiveShadow,Ne.setValue(D,"receiveShadow",nt.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=i2()),ti){if(Ne.setValue(D,"toneMappingExposure",E.toneMappingExposure),ie.needsLights&&we(Sn,rr),Vt&&K.fog===!0&&Ct.refreshFogUniforms(Sn,Vt),Ct.refreshMaterialUniforms(Sn,K,gt,It,S.state.transmissionRenderTarget[A.id]),ie.needsLights&&ie.numLightProbeGrids>0){let je=y,gn=0;for(let Gi of S.state.lightProbeGridArray)Gi.texture!==null&&(je.textures[gn]=Gi.texture,je.min[gn]=Gi.boundingBox.min,je.max[gn]=Gi.boundingBox.max,je.resolution[gn]=Gi.resolution,je.intensity[gn]=Gi.intensity,gn++);for(let Gi in je)je[Gi].length=gn;Sn.probesSH.value=je.textures,Sn.probesMin.value=je.min,Sn.probesMax.value=je.max,Sn.probesResolution.value=je.resolution,Sn.probesIntensity.value=je.intensity}co.upload(D,Ot(ie),Sn,Bt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(co.upload(D,Ot(ie),Sn,Bt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ne.setValue(D,"center",nt.center),Ne.setValue(D,"modelViewMatrix",nt.modelViewMatrix),Ne.setValue(D,"normalMatrix",nt.normalMatrix),Ne.setValue(D,"modelMatrix",nt.matrixWorld),K.uniformsGroups!==void 0){let je=K.uniformsGroups;for(let gn=0,Gi=je.length;gn<Gi;gn++){let Dm=je[gn];Gt.update(Dm,mn),Gt.bind(Dm,mn)}}return mn}function we(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Re(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,H,ot){let K=Mt.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Mt.get(A.texture).__webglTexture=H,Mt.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ot,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let ot=Mt.get(A);ot.__webglFramebuffer=H,ot.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ot=0){R=A,Z=H,q=ot;let K=null,nt=!1,Vt=!1;if(A){let Ht=Mt.get(A);if(Ht.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(D.FRAMEBUFFER,Ht.__webglFramebuffer),ut.copy(A.viewport),dt.copy(A.scissor),zt=A.scissorTest,st.viewport(ut),st.scissor(dt),st.setScissorTest(zt),F=-1;return}else if(Ht.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(Ht.__hasExternalTextures)Bt.rebindTextures(A,Mt.get(A.texture).__webglTexture,Mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qt=A.depthTexture;if(Ht.__boundDepthTexture!==qt){if(qt!==null&&Mt.has(qt)&&(A.width!==qt.image.width||A.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Vt=!0);let ne=Mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[H])?K=ne[H][ot]:K=ne[H],nt=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?K=Mt.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[ot]:K=ne,ut.copy(A.viewport),dt.copy(A.scissor),zt=A.scissorTest}else ut.copy(Ut).multiplyScalar(gt).round(),dt.copy($t).multiplyScalar(gt).round(),zt=Nt;if(ot!==0&&(K=N),st.bindFramebuffer(D.FRAMEBUFFER,K)&&st.drawBuffers(A,K),st.viewport(ut),st.scissor(dt),st.setScissorTest(zt),nt){let Ht=Mt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ht.__webglTexture,ot)}else if(Vt){let Ht=H;for(let Tt=0;Tt<A.textures.length;Tt++){let ne=Mt.get(A.textures[Tt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Tt,ne.__webglTexture,ot,Ht)}}else if(A!==null&&ot!==0){let Ht=Mt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,ot)}F=-1};function Le(A){let H=Mt.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=fe.textureFormatReadable(A.format),H.__typeReadable=fe.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ot,K,nt,Vt,ae,Ht=0){if(!(A&&A.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ae!==void 0&&(Tt=Tt[ae]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let ne=st.getBoundFramebuffer(D.READ_FRAMEBUFFER);st.bindFramebuffer(D.READ_FRAMEBUFFER,Tt);try{let qt=A.textures[Ht],le=qt.format,Jt=qt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ht);let Yt=Le(qt);if(Yt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-K&&ot>=0&&ot<=A.height-nt&&D.readPixels(H,ot,K,nt,Lt.convert(le),Lt.convert(Jt),Vt)}finally{st.bindFramebuffer(D.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,H,ot,K,nt,Vt,ae,Ht=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ae!==void 0&&(Tt=Tt[ae]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(H>=0&&H<=A.width-K&&ot>=0&&ot<=A.height-nt){let ne=st.getBoundFramebuffer(D.READ_FRAMEBUFFER);st.bindFramebuffer(D.READ_FRAMEBUFFER,Tt);let qt=A.textures[Ht],le=qt.format,Jt=qt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ht);let Yt=Le(qt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.bufferData(D.PIXEL_PACK_BUFFER,Vt.byteLength,D.STREAM_READ),D.readPixels(H,ot,K,nt,Lt.convert(le),Lt.convert(Jt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(D.READ_FRAMEBUFFER,ne);let ue=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ix(D,ue,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Vt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(De),D.deleteSync(ue),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ot=0){let K=Math.pow(2,-ot),nt=Math.floor(A.image.width*K),Vt=Math.floor(A.image.height*K),ae=H!==null?H.x:0,Ht=H!==null?H.y:0;Bt.setTexture2D(A,0),st.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ot,0,0,ae,Ht,nt,Vt),st.unbindTexture()},this.copyTextureToTexture=function(A,H,ot=null,K=null,nt=0,Vt=0){let ae,Ht,Tt,ne,qt,le,Jt,Yt,De,ue=A.isCompressedTexture?A.mipmaps[Vt]:A.image;if(ot!==null)ae=ot.max.x-ot.min.x,Ht=ot.max.y-ot.min.y,Tt=ot.isBox3?ot.max.z-ot.min.z:1,ne=ot.min.x,qt=ot.min.y,le=ot.isBox3?ot.min.z:0;else{let Ne=Math.pow(2,-nt);ae=Math.floor(A.width*Ne),Ht=Math.floor(A.height*Ne),A.isDataArrayTexture?Tt=ue.depth:A.isData3DTexture?Tt=Math.floor(ue.depth*Ne):Tt=1,ne=0,qt=0,le=0}K!==null?(Jt=K.x,Yt=K.y,De=K.z):(Jt=0,Yt=0,De=0);let Ie=Lt.convert(H.format),Je=Lt.convert(H.type),ie;H.isData3DTexture?(Bt.setTexture3D(H,0),ie=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Bt.setTexture2DArray(H,0),ie=D.TEXTURE_2D_ARRAY):(Bt.setTexture2D(H,0),ie=D.TEXTURE_2D),st.activeTexture(D.TEXTURE0),st.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),st.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),st.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let Ze=st.getParameter(D.UNPACK_ROW_LENGTH),Ae=st.getParameter(D.UNPACK_IMAGE_HEIGHT),Si=st.getParameter(D.UNPACK_SKIP_PIXELS),mn=st.getParameter(D.UNPACK_SKIP_ROWS),Qn=st.getParameter(D.UNPACK_SKIP_IMAGES);st.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),st.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),st.pixelStorei(D.UNPACK_SKIP_PIXELS,ne),st.pixelStorei(D.UNPACK_SKIP_ROWS,qt),st.pixelStorei(D.UNPACK_SKIP_IMAGES,le);let ti=A.isDataArrayTexture||A.isData3DTexture,rr=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Ne=Mt.get(A),Sn=Mt.get(H),wi=Mt.get(Ne.__renderTarget),je=Mt.get(Sn.__renderTarget);st.bindFramebuffer(D.READ_FRAMEBUFFER,wi.__webglFramebuffer),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let gn=0;gn<Tt;gn++)ti&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(A).__webglTexture,nt,le+gn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(H).__webglTexture,Vt,De+gn)),D.blitFramebuffer(ne,qt,ne+ae,qt+Ht,Jt,Yt,Jt+ae,Yt+Ht,D.DEPTH_BUFFER_BIT,D.NEAREST);st.bindFramebuffer(D.READ_FRAMEBUFFER,null),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||Mt.has(A)){let Ne=Mt.get(A),Sn=Mt.get(H);st.bindFramebuffer(D.READ_FRAMEBUFFER,V),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let wi=0;wi<Tt;wi++)ti?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.__webglTexture,nt,le+wi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,nt),rr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,Vt,De+wi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,Vt),nt!==0?D.blitFramebuffer(ne,qt,ne+ae,qt+Ht,Jt,Yt,Jt+ae,Yt+Ht,D.COLOR_BUFFER_BIT,D.NEAREST):rr?D.copyTexSubImage3D(ie,Vt,Jt,Yt,De+wi,ne,qt,ae,Ht):D.copyTexSubImage2D(ie,Vt,Jt,Yt,ne,qt,ae,Ht);st.bindFramebuffer(D.READ_FRAMEBUFFER,null),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rr?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(ie,Vt,Jt,Yt,De,ae,Ht,Tt,Ie,Je,ue.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(ie,Vt,Jt,Yt,De,ue.width,ue.height,Tt,Ie,ue.data):D.texSubImage3D(ie,Vt,Jt,Yt,De,ae,Ht,Tt,Ie,Je,ue):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Vt,Jt,Yt,ae,Ht,Ie,Je,ue.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Vt,Jt,Yt,ue.width,ue.height,Ie,ue.data):D.texSubImage2D(D.TEXTURE_2D,Vt,Jt,Yt,ae,Ht,Ie,Je,ue);st.pixelStorei(D.UNPACK_ROW_LENGTH,Ze),st.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae),st.pixelStorei(D.UNPACK_SKIP_PIXELS,Si),st.pixelStorei(D.UNPACK_SKIP_ROWS,mn),st.pixelStorei(D.UNPACK_SKIP_IMAGES,Qn),Vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&D.generateMipmap(ie),st.unbindTexture()},this.initRenderTarget=function(A){Mt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),st.unbindTexture()},this.resetState=function(){Z=0,q=0,R=null,st.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var qn=`
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float sz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*sz(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float sz3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,Mn="vec3 ton(vec3 c){c=max(c,0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}",jx=`precision highp float;varying vec2 vUv;${qn}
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
 gl_FragColor=vec4(c*.9,clamp(pyl*.95,0.,1.));}`,am="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",om="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",Kx=`precision highp float;varying vec3 vD;uniform sampler2D mapa;uniform vec3 oko;uniform mat3 uklad;uniform float sila,ziarno;uniform bool surowe;${Mn}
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
 c*=sila;gl_FragColor=surowe?vec4(c,1.):vec4(ton(c),1.);}`,$x=`precision highp float;varying vec3 vD;uniform samplerCube kub;uniform float moc;${Mn}void main(){vec3 c=textureCube(kub,normalize(vD)).rgb*.17;float l=dot(c,vec3(.3,.55,.15));c=mix(vec3(l),c,.8)*smoothstep(-.03,.13,l);gl_FragColor=vec4(ton(c)*moc,moc);}`,Jx=`attribute float mag,ci;uniform vec3 oko;uniform float px,moc,zero;varying vec3 vK;varying float vS;
vec3 bv(float c){c=clamp(c,-.3,1.9);return c<.4?mix(vec3(.62,.75,1.),vec3(1.,.98,.95),(c+.3)/.7):mix(vec3(1.,.98,.95),vec3(1.,.62,.36),(c-.4)/1.5);}
void main(){vec3 d=position-oko;float r=length(d);float m=mag+5.*log(max(r,1e-4)/10.)/2.302585;float f=pow(10.,-.4*(m-zero));
 float s=clamp(1.35+2.3*pow(f,.36),1.35,26.);vS=s;vK=bv(ci)*clamp(pow(f,.52)*1.15,0.,1.)*moc;
 gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d/r,1.);gl_PointSize=s*px;if(m>11.5)gl_Position=vec4(2.,2.,2.,1.);}`,Qx="precision mediump float;varying vec3 vK;varying float vS;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float g=vS<2.4?1.-r*.6:exp(-r*7.)*1.2+exp(-r*42.)*1.5;gl_FragColor=vec4(vK*g*(vS<2.4?1.:(1.-r)),1.);}",tv=`attribute vec3 kolor;attribute float roz;uniform vec3 oko;uniform float px,moc,skala,maks;varying vec3 vK;
void main(){vec3 d=(position-oko)/skala;vec4 v=viewMatrix*vec4(d,0.);v.w=1.;gl_Position=projectionMatrix*v;float s=roz*px/max(.05,length(d))*maks;gl_PointSize=clamp(s,1.*px,9.*px);vK=kolor*moc*min(1.,s/px);}`,ev=`attribute float a,faza,wys,jas;uniform vec3 oko;uniform float px,moc,skala,lata;varying vec3 vK;
void main(){float t=faza+6.2831853*mod(lata/pow(a,1.5),1.);vec3 p=vec3(cos(t)*a,wys*sin(t+faza*3.),-sin(t)*a);vec3 d=(p-oko)/skala;vec4 v=viewMatrix*vec4(d,0.);v.w=1.;gl_Position=projectionMatrix*v;gl_PointSize=px*(1.+jas);vK=vec3(.86,.78,.66)*(.25+.75*jas)*moc;}`,Vf="precision mediump float;varying vec3 vK;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4(vK*(1.-r*.75),1.);}",nv=`attribute vec3 nast;attribute float bok,udz;uniform vec3 oko;uniform float skala,grub;uniform vec2 ekran;varying float vU,vB;
void main(){vec4 a=projectionMatrix*viewMatrix*vec4((position-oko)/skala,1.),b=projectionMatrix*viewMatrix*vec4((nast-oko)/skala,1.);vU=udz;vB=bok;
 if(a.w<.02||b.w<.02){gl_Position=vec4(3.,3.,3.,1.);return;}vec2 d=(b.xy/b.w-a.xy/a.w)*ekran;float l=length(d);d=l<1e-5?vec2(1.,0.):d/l;a.xy+=vec2(-d.y,d.x)*bok*grub/ekran*a.w;gl_Position=a;}`,iv="precision mediump float;varying float vU,vB;uniform vec3 kolor;uniform float moc,ogon,kresk;void main(){float a=moc*mix(1.,.16+.84*pow(1.-vU,1.6),ogon);if(kresk>0.&&fract(vU*kresk)>.5)discard;gl_FragColor=vec4(kolor*a*(1.-vB*vB*.35),a);}",Hf="varying vec3 vN,vP;varying vec2 vUv;",Xc=`${Hf}void main(){vUv=uv;vN=normalize(position);vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,sv=`precision highp float;${Hf}uniform sampler2D mapa,pmapa;uniform vec3 slon;/*lokalnie*/uniform float jas,pier,moc;${Mn}
void main(){vec3 n=normalize(vN);float l=dot(n,slon);float d=smoothstep(-.03,1.,l)*1.02+max(l,0.)*.35;vec3 c=texture2D(mapa,vUv).rgb;
 if(pier>0.&&abs(slon.y)>.001){float t=-n.y/slon.y;if(t>0.){vec3 q=n+slon*t;float r=length(q.xz);if(r>1.24&&r<2.27)d*=1.-.82*texture2D(pmapa,vec2((r-1.24)/1.03,.5)).a;}}
 gl_FragColor=vec4(ton(c*d*jas*moc+c*.004),1.);}`,rv="varying vec3 vL;void main(){vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",av=`precision highp float;varying vec3 vL;uniform sampler2D pmapa;uniform vec3 slon;uniform float moc;${Mn}void main(){float r=length(vL.xz);if(r<1.24||r>2.27)discard;vec4 t=texture2D(pmapa,vec2((r-1.24)/1.03,.5));float b=dot(vL,slon);float o=length(vL-slon*b);float c=b<0.?smoothstep(.97,1.02,o):1.;gl_FragColor=vec4(ton(t.rgb*(.04+c*(.35+.65*abs(slon.y)*2.))*1.1*moc),t.a);}`,ov=`precision highp float;${Hf}uniform float czas,moc;uniform vec3 barwa;uniform vec3 cam;${qn}${Mn}
void main(){vec3 n=normalize(vN);float t=czas*.05;float g=sz3(n*26.+t)*.5+sz3(n*58.-t*1.7)*.32+sz3(n*120.+t*2.)*.18;float pl=smoothstep(.71,.8,sz3(n*4.2+9.)*.72+sz3(n*13.)*.3)*smoothstep(.62,.2,abs(n.y));
 float mu=max(dot(normalize(cam-vP),normalize(vP-(modelMatrixP))),0.);float brz=.32+.68*pow(mu,.55);vec3 c=mix(barwa*vec3(1.,.55,.22),barwa,brz)*brz*(.55+.95*g)*(1.-.82*pl);gl_FragColor=vec4(ton(c*c*vec3(.34,.3,.26)*moc),1.);}`.replace("uniform vec3 cam;","uniform vec3 cam,sr;").replace("(modelMatrixP)","sr"),lv="precision highp float;varying vec2 vUv;uniform vec3 barwa;uniform float moc,rdz;void main(){vec2 p=vUv*2.-1.;float r=length(p);if(r>1.)discard;float x=max(r-rdz,0.)/(1.-rdz);float g=pow(1.-x,3.)*(.05/(x+.055))*smoothstep(1.,.55,r);gl_FragColor=vec4(barwa*g*moc,1.);}",cv="varying vec2 vUv;void main(){vUv=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}",hv=`precision highp float;${Hf}uniform sampler2D dzien,noc,chm,rel,prog;uniform vec3 slon,cam;uniform float poziom,sztucz,obl,czas,moc,morze,lod,ludz;uniform mat3 doLok;${qn}${Mn}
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
 if(ludz>.002){float rz=.62+.62*max(dot(normalize(n+(e*r.x+pn*r.y)*1.7*lad),normalize(v+pn*.8-e*.7)),0.);vec3 k=mix(vec3(.012,.026,.045),vec3(.046,.044,.038),lad)*rz;k*=.35+.65*smoothstep(0.,.55,dot(n,v));c=mix(c,k,ludz);}gl_FragColor=vec4(ton(c*moc),1.);}`,uv=`precision highp float;varying vec3 vP;uniform vec3 cam,sr,slon;uniform float R,moc,sztucz;${Mn}
void main(){vec3 d=normalize(vP-cam),o=cam-sr;float b=dot(o,d);float h=length(o-d*b)/R;if(h<1.&&b<0.){float q=1.-h;gl_FragColor=vec4(0.);return;}
 vec3 p=normalize(o-d*b);float g=exp(-max(h-1.,0.)/.0105),g2=exp(-max(h-1.,0.)/.0032);float l=dot(p,slon);float dz=mix(smoothstep(-.24,.32,l),.8,sztucz);float zach=smoothstep(-.25,-.02,l)*smoothstep(.32,.02,l)*(1.-sztucz);float mi=pow(max(dot(d,slon),0.),9.);
 vec3 c=(vec3(.16,.4,1.)*g+vec3(.4,.66,1.)*g2*.3)*dz+vec3(1.,.36,.1)*zach*(g2*1.1+g*.25)+vec3(1.,.7,.45)*g*mi*1.6*smoothstep(-.5,.1,l);
 gl_FragColor=vec4(ton(c*moc)*smoothstep(1.075,1.03,h),1.);}`,fv=`uniform vec3 kKs,kSl;uniform float aKs,aSl;varying vec3 vN,vP;varying float vH;float p2(float c){return 1.5*c*c-.5;}
void main(){vec3 n=normalize(position);vH=aKs*p2(dot(n,kKs))+aSl*p2(dot(n,kSl));vec4 p=modelMatrix*vec4(n*(1.09+vH),1.);vP=p.xyz;vN=n;gl_Position=projectionMatrix*viewMatrix*p;}`,dv="precision highp float;varying vec3 vN,vP;varying float vH;uniform vec3 cam;uniform float moc;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float f=pow(1.-abs(dot(normalize(cam-vP),n)),1.7);float pas=smoothstep(.8,1.,abs(fract(vH*55.)*2.-1.));float a=(.1+f*.75+pas*.13+max(vH,0.)*1.1)*moc;gl_FragColor=vec4(mix(vec3(.1,.42,.75),vec3(.45,.9,1.),f+pas*.4)*a,a*.6);}";var pv="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",mv=`precision highp float;precision highp sampler2D;varying vec2 vUv;uniform sampler2D S,Z;uniform float dx,dt,g,man,mu,zanik,mokro;uniform vec2 px;
float zz(vec2 u){float z=texture2D(Z,u).r;return mokro>.5?z:max(z,0.);}
float gl(vec4 s,float z){return max(0.,s.r+max(-z,0.));}`,r2=`${mv}uniform float lim;
float bok(vec4 a,vec4 b,float za,float zb,float u,float un,float ud,float v,float up,float dn,bool ok){float ha=gl(a,za),hb=gl(b,zb),ea=za+ha,eb=zb+hb,hf=max(ea,eb)-max(za,zb);if(hf<.02||(ha<.02&&hb<.02))return 0.;
 float adv=0.;if(ok)adv=u*(u>0.?u-ud:un-u)+v*(v>0.?u-dn:up-u);float w=u-dt/dx*(adv+g*(eb-ea));float m=length(vec2(w,v));w/=1.+dt*g*man*man*m/pow(max(hf,.05),1.3333);if(mu>0.){float d=dt*g*mu;w=abs(w)<d?0.:w-sign(w)*d;}return clamp(w,-lim,lim);}
void main(){vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);vec4 c=texture2D(S,vUv),e=texture2D(S,vUv+X),n=texture2D(S,vUv+Y),w=texture2D(S,vUv-X),s=texture2D(S,vUv-Y);float zc=zz(vUv),ze=zz(vUv+X),zn=zz(vUv+Y);
 vec4 es=texture2D(S,vUv+X-Y),nw=texture2D(S,vUv+Y-X);bool ok=gl(c,zc)>.3;
 float vb=.25*(c.b+e.b+s.b+es.b),ub=.25*(c.g+n.g+w.g+nw.g);
 float u=vUv.x+px.x>1.?0.:bok(c,e,zc,ze,c.g,e.g,w.g,vb,n.g,s.g,ok&&gl(e,ze)>.3);float v=vUv.y+px.y>1.?0.:bok(c,n,zc,zn,c.b,n.b,s.b,ub,e.b,w.b,ok&&gl(n,zn)>.3);gl_FragColor=vec4(c.r,u,v,c.a);}`,a2=`${mv}uniform vec4 zr;uniform float fala,brzeg,tt;
// ten sam kszta\u0142t co profilFali w fizyka.js, przesuni\u0119ty w czasie, by fala sz\u0142a skosem od po\u0142udniowego zachodu
float prof(float t){if(t<=0.)return 0.;float x=t/760.,o=exp(-max(0.,x-.9)*.9)*min(1.,x*4.);return x<.42?-.38*sin(3.14159*x/.42):o*sin(6.28318*(x-.42)/1.1)*(x>.97?.7:1.);}
void main(){vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);vec4 c=texture2D(S,vUv),e=texture2D(S,vUv+X),n=texture2D(S,vUv+Y),w=texture2D(S,vUv-X),s=texture2D(S,vUv-Y);float zc=zz(vUv);
 float h=gl(c,zc),he=gl(e,zz(vUv+X)),hn=gl(n,zz(vUv+Y)),hw=gl(w,zz(vUv-X)),hs=gl(s,zz(vUv-Y));
 float fe=c.g*(c.g>0.?h:he),fw=vUv.x<px.x?0.:w.g*(w.g>0.?hw:h),fn=c.b*(c.b>0.?h:hn),fs=vUv.y<px.y?0.:s.b*(s.b>0.?hs:h);
 float H=max(0.,h-dt/dx*(fe-fw+fn-fs));if(zanik>0.)H*=exp(-dt*zanik);if(zr.w>0.){float d=length((vUv-zr.xy)/px)*dx;H+=dt*zr.w*smoothstep(zr.z,zr.z*.35,d);}
 float r=H-max(-zc,0.);
 // otwarty brzeg: zadana fala na zachodzie i po\u0142udniu, reszta wyt\u0142umiana
 if(brzeg>.5&&zc<-1.){float b=min(vUv.x/px.x,vUv.y/px.y);float o=min((1.-vUv.x)/px.x,(1.-vUv.y)/px.y);if(b<3.)r=mix(r,fala*prof(tt-dot(vUv/px*dx,vec2(.83,.56))/31.),.4);if(o<8.)r*=1.-.06*(8.-o)/8.;}
 gl_FragColor=vec4(r,c.g,c.b,max(c.a,r));}`,fo=class{constructor(t,e,n,i,r={}){this.r=t,this.N=e,this.dx=n;let a=!!t.extensions.get("EXT_color_buffer_float")&&!r.pol,o={type:a?rn:Tn,format:hn,minFilter:a&&!t.extensions.get("OES_texture_float_linear")?Ge:Fe,magFilter:a&&!t.extensions.get("OES_texture_float_linear")?Ge:Fe,depthBuffer:!1,generateMipmaps:!1};this.fl=a,this.a=new Ke(e,e,o),this.b=new Ke(e,e,o),this.g=r.g??9.81,this.cfl=r.cfl??60,this.lim=r.lim??30;let l=()=>({S:{value:null},Z:{value:i},dx:{value:n},dt:{value:0},g:{value:this.g},man:{value:r.man??.028},mu:{value:r.mu??0},zanik:{value:r.zanik??0},mokro:{value:r.mokro===!1?0:1},px:{value:new _t(1/e,1/e)},lim:{value:this.lim},zr:{value:new Ce(0,0,1,0)},fala:{value:0},tt:{value:0},brzeg:{value:r.brzeg?1:0}}),c=h=>new Xe({vertexShader:pv,fragmentShader:h,uniforms:l(),depthTest:!1,depthWrite:!1,blending:$n});this.m1=c(r2),this.m2=c(a2),this.s=new tn,this.q=new Me(new fn(2,2),this.m1),this.q.frustumCulled=!1,this.s.add(this.q),this.k=new ys,this.dtMax=.42*n/(Math.SQRT2*this.cfl),this.zero()}zero(t){let e=this.N;if(t){let n=new Qe(t,e,e,hn,rn);n.needsUpdate=!0;let i=new Xe({vertexShader:pv,fragmentShader:"precision highp float;varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}",uniforms:{t:{value:n}},depthTest:!1,blending:$n});this.rys(i,this.a),i.dispose(),n.dispose()}else{let n=this.r.getClearColor(new ee),i=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let r of[this.a,this.b])this.r.setRenderTarget(r),this.r.clear();this.r.setRenderTarget(null),this.r.setClearColor(n,i)}this.t=0}rys(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.k),this.r.setRenderTarget(null)}krok(t,e,n=14){let i=Math.min(n,Math.ceil(t/this.dtMax));if(!i)return;let r=Math.min(t/i,this.dtMax);for(;i--;){e?.(this.m2.uniforms,this.t);for(let a of[this.m1,this.m2])a.uniforms.dt.value=r,a.uniforms.S.value=this.a.texture,this.rys(a,this.b),[this.a,this.b]=[this.b,this.a];this.t+=r}}get tex(){return this.a.texture}async czytaj(){let t=this.N,e=this.fl?new Float32Array(t*t*4):new Uint16Array(t*t*4);return await this.r.readRenderTargetPixelsAsync(this.a,0,0,t,t,e),this.fl?e:Float32Array.from(e,qs.fromHalfFloat)}usun(){this.a.dispose(),this.b.dispose(),this.m1.dispose(),this.m2.dispose()}};var lm=s=>()=>(s=s*48271%2147483647)/2147483647,Wf=s=>Math.sqrt(-2*Math.log(s()+1e-12))*Math.cos(6.283185*s()),gv={w:0,j:16e3,d:.06,b:1,t:0};function xv(s,t,e){for(let n=e;n>1e-9;){let i=Math.min(.02,n);n-=i;let r=Math.min(t,s.j/45),a=.25*s.j*(1-s.j/17500)-24*s.w*s.j**2/(s.j**2+5850**2),o=(s.j/11e3)**1.5,l=s.w;t>0&&s.w<1&&(s.w=Math.min(t,14)),s.w+=i*(s.w<r?.45*s.w*(1-s.w/Math.max(r,1e-6)):1.1*(r-s.w)),t===0&&s.w<.5&&(s.w=0),s.j=Math.max(0,s.j+i*a),s.d=Math.min(1,Math.max(.05,s.d+i*.3*s.d*(1-s.d-o)));let c=1+22*Math.max(0,s.d-.1);s.b+=i*.3*s.b*(1-s.b/c),s.t+=i}return s}var o2=s=>8.6+3.3*s,l2=s=>1250-700*s;function vv(s=5){let t=lm(s),e=1500,n={r:t,d:new Float32Array(e),z:new Uint8Array(e),plec:new Uint8Array(e),rok:0,N:e};for(let i=0;i<900;i++)n.d[i]=9.4+Wf(t)*.85,n.z[i]=1,n.plec[i]=t()<.5?1:0;return n}var cm=s=>{let t=0,e=0,n=0;for(let i=0;i<s.N;i++)s.z[i]&&(t++,e+=s.d[i],n+=s.d[i]**2);return{n:t,sr:t?e/t:0,sd:t?Math.sqrt(Math.max(0,n/t-(e/t)**2)):0}};function _v(s,t){let{r:e}=s,n=o2(t),i=2*1.35**2,r=[],a=0;for(let d=0;d<s.N;d++)if(s.z[d]){a++;let p=Math.exp(-((s.d[d]-n)**2)/i);e()<.8*p+.04?r.push(d):s.z[d]=0}let o=r.filter(d=>s.plec[d]),l=r.filter(d=>!s.plec[d]),c=Math.max(0,l2(t)-r.length),h=Math.min(c,o.length?l.length*(3.6-1.9*t):0),f=0,u=0;for(;u<Math.floor(h)&&f<s.N;f++){if(s.z[f]===1)continue;let d=s.d[o[e()*o.length|0]],p=s.d[l[e()*l.length|0]];s.d[f]=Math.min(15,Math.max(5,(d+p)/2+Wf(e)*.56)),s.plec[f]=e()<.5?1:0,s.z[f]=2,u++}for(let d=0;d<s.N;d++)s.z[d]===2&&(s.z[d]=1);return s.rok++,{padlo:a-r.length,ur:u}}var yv=(s,t=6,e=.4,n=20)=>{let i=new Array(n).fill(0);for(let r=0;r<s.N;r++)s.z[r]&&i[Math.min(n-1,Math.max(0,(s.d[r]-t)/e|0))]++;return i};var Ts=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),He=6.283185;function Qs(){let s=[],t=[],e=[],n=[],i=[],r={loft(a,o,l=[0,0,0],c=10){let h=s.length/3;return a.forEach((f,u)=>{let d=a[Math.max(0,u-1)],p=a[Math.min(a.length-1,u+1)],v=p[0]-d[0],g=p[1]-d[1],m=Math.hypot(v,g)||1;v/=m,g/=m;let _=Math.hypot(p[0]-d[0],p[1]-d[1],p[2]-d[2])||1,M=(p[3]+p[4]-(d[3]+d[4]))/2/_;for(let y=0;y<=c;y++){let T=y/c*He,S=Math.cos(T),x=Math.sin(T),b=f[0]-g*S*f[4],C=f[1]+v*S*f[4],E=f[2]+x*f[3];s.push(b,C,E);let I=[-g*S-v*M,v*S-g*M,x*(f[4]/Math.max(f[3],1e-5))**.5],U=Math.hypot(...I)||1;t.push(I[0]/U,I[1]/U,I[2]/U),e.push(...typeof o=="function"?o(b,C,E,u/(a.length-1)):o),n.push(...typeof l=="function"?l(b,C,E):l)}if(u)for(let y=0;y<c;y++){let T=h+(u-1)*(c+1)+y,S=T+c+1;i.push(T,S,T+1,T+1,S,S+1)}}),r},tri(a,o,l,c=[0,0,0]){let h=s.length/3;for(let f=0;f<a.length;f++)s.push(...a[f]),t.push(...Array.isArray(o[0])?o[f]:o),e.push(...l),n.push(...c),f>1&&i.push(h,h+f-1,h+f);return r},geo(){let a=new pe;for(let[o,l]of[["position",s],["normal",t],["kolor",e],["ruch",n]])a.setAttribute(o,new he(new Float32Array(l),3));return a.setIndex(i),a}};return r}var Js=(s,t)=>s.map(e=>e*t);function Mv(s){let t=[.42,.29,.165],e=[.12,.07,.04],n=[.72,.6,.42],i=Qs();i.loft([[-1.07,1.22,0,.03,.04],[-1.02,1.2,0,.19,.23],[-.72,1.17,0,.28,.35],[-.2,1.12,0,.31,.36],[.3,1.12,0,.29,.39],[.6,1.17,0,.23,.35],[.8,1.26,0,.13,.2],[.88,1.3,0,.01,.01]],(a,o)=>a<-.8?n:Js(t,.62+.5*Ts(.75,1.3,o)));let r=[.62,1.3,2];i.loft([[.5,1.14,0,.17,.27],[.8,1.46,0,.125,.2],[.97,1.78,0,.095,.13],[1.03,1.93,0,.095,.115],[1.18,1.94,0,.082,.1],[1.4,1.84,0,.048,.06],[1.5,1.8,0,.04,.045],[1.53,1.79,0,.004,.004]],(a,o)=>a>1.1?[.26,.17,.1]:e,r);for(let a of[-1,1]){if(i.loft([[1,2,.07*a,.02,.03],[.96,2.08,.16*a,.035,.05],[.93,2.13,.24*a,.002,.002]],t,r,6),s){let o=[.62,.5,.34];i.loft([[1.04,2.02,.05*a,.022,.022],[.95,2.3,.22*a,.02,.02],[.78,2.62,.38*a,.017,.017],[.62,2.95,.42*a,.012,.012],[.6,3.15,.36*a,.002,.002]],o,r,5);for(let[l,c,h,f,u]of[[1.02,2.12,.1,.3,.12],[.95,2.3,.22,.3,.2],[.86,2.48,.31,.26,.26],[.7,2.78,.4,.16,.3]])i.loft([[l,c,h*a,.015,.015],[l+f*.6,c+u*.4,h*a*1.1,.011,.011],[l+f,c+u,h*a*1.12,.002,.002]],o,r,5)}for(let[o,l]of[[.48,a>0?0:3.14],[-.76,a>0?3.14:0]])i.loft([[o,1.12,.14*a,.085,.17],[o+(o<0?.02:0),.78,.14*a,.055,.085],[o+(o<0?-.05:.01),.55,.135*a,.036,.046],[o,.28,.135*a,.028,.032],[o,.07,.135*a,.034,.04],[o+.03,0,.135*a,.035,.055]],(c,h)=>h>.85?Js(t,.7):e,[o,.95,10+l],7)}return i.geo()}function h2(){let s=[.3,.28,.25],t=Qs();t.loft([[-.55,.63,0,.01,.01],[-.5,.63,0,.1,.12],[-.25,.62,0,.125,.16],[.1,.61,0,.135,.19],[.35,.65,0,.13,.18],[.5,.7,0,.08,.1],[.54,.72,0,.005,.005]],(n,i)=>Js(s,.55+1*Ts(.5,.8,i)+(i<.5?.5:0)));let e=[.35,.72,2];t.loft([[.3,.68,0,.12,.16],[.5,.78,0,.105,.13],[.62,.86,0,.085,.09],[.7,.87,0,.078,.08],[.8,.84,0,.042,.045],[.92,.81,0,.028,.032],[.95,.81,0,.003,.003]],(n,i)=>n>.76?[.5,.46,.4]:Js(s,.95),e);for(let n of[-1,1]){t.loft([[.63,.92,.05*n,.03,.02],[.62,1,.06*n,.018,.012],[.62,1.05,.062*n,.001,.001]],[.13,.115,.1],e,5);for(let[i,r]of[[.3,n>0?0:3.14],[-.38,n>0?3.14:0]])t.loft([[i,.6,.075*n,.05,.085],[i+(i<0?-.03:0),.36,.075*n,.028,.036],[i,.15,.075*n,.022,.025],[i+.02,0,.075*n,.028,.042]],(a,o)=>Js([.5,.46,.4],o>.4?.7:1),[i,.58,10+r],6)}return t.loft([[-.5,.64,0,.035,.035],[-.66,.54,0,.06,.06],[-.82,.42,0,.05,.05],[-.95,.34,0,.004,.004]],Js(s,.75)),t.geo()}function u2(){let s=Qs(),t=[1,1,1],e=[1,0,0],n=[.42,.33,.24];s.loft([[-.056,.033,0,.002,.002],[-.05,.034,0,.009,.008],[-.038,.0365,0,.0165,.0155],[-.02,.0415,0,.0225,.0225],[0,.0475,0,.0245,.0255],[.016,.055,0,.022,.0235],[.027,.0635,0,.0165,.018],[.034,.071,0,.012,.0125],[.038,.076,0,.002,.002]],t,void 0,22),s.loft([[.018,.07,0,.004,.005],[.0225,.0735,0,.0108,.0115],[.029,.077,0,.0142,.0143],[.0365,.0792,0,.0149,.0147],[.044,.0793,0,.0132,.013],[.05,.0783,0,.0098,.0098],[.0545,.0772,0,.006,.006],[.056,.077,0,5e-4,5e-4]],t,e,22),s.loft([[.0465,.077,0,.0046,.0046],[.05,.0772,0,.0045,.0047],[.0545,.077,0,.0037,.0041],[.059,.0761,0,.0025,.003],[.0628,.0748,0,.0012,.0016],[.065,.0737,0,2e-4,3e-4]],(i,r)=>r<.0762?Js(n,.8):n,[1,1,0],16),s.loft([[.049,.0757,0,.00475,35e-5],[.057,.0752,0,.0032,3e-4],[.063,.0741,0,.0012,2e-4]],[.09,.07,.05],[1,1,0],8);for(let i of[-1,1]){s.loft([[.0398,.0823,.0116*i,2e-4,2e-4],[.0404,.0823,.0119*i,.0018,.0016],[.0422,.0823,.012*i,.0024,.0023],[.044,.0823,.0119*i,.0018,.0016],[.0446,.0823,.0116*i,2e-4,2e-4]],[-1,0,0],e,12),s.loft([[.021,.058,.0165*i,.001,.002],[.012,.056,.0205*i,.0045,.0095],[-.006,.051,.0225*i,.005,.0125],[-.024,.0445,.019*i,.004,.011],[-.045,.0375,.0115*i,.0025,.006],[-.066,.0325,.005*i,8e-4,.002]],[.78,.78,.78],[0,0,1],12),s.loft([[-.002,.03,.009*i,.004,.006],[-.004,.021,.0098*i,.0012,.0014],[-5e-4,.011,.0105*i,9e-4,.001],[-.004,.0015,.011*i,9e-4,.001]],[.1,.085,.075],void 0,7);for(let[o,l]of[[.013,.004],[.0145,0],[.013,-.004],[-.009,0]])s.loft([[-.004,.0014,.011*i,9e-4,9e-4],[-.004+o*.6,.0012,.011*i+l*.6,8e-4,8e-4],[-.004+o,4e-4,.011*i+l,2e-4,2e-4]],[.1,.085,.075],void 0,5);let r=[0,0,i>0?2:3],a=[[.02,0],[.018,.035],[.008,.075],[-.012,.1],[-.03,.09],[-.036,.055],[-.036,.02],[-.03,0]];s.tri(a.map(([o,l])=>[o,.056,(.014+l)*i]),[0,1,0],[.72,.72,.72],r)}return s.loft([[-.044,.036,0,.0085,.005],[-.06,.032,0,.0085,.0022],[-.082,.027,0,.0105,.0013],[-.092,.0247,0,.0095,9e-4],[-.0925,.0246,0,.001,3e-4]],[.62,.62,.62],void 0,12),s.geo()}function f2(s){let t=Qs();t.loft([[0,0,0,.13,.13],[.05,2.2,0,.095,.095],[0,4.6,0,.06,.06],[.05,6.6,0,.01,.01]].map(a=>[a[0],a[1],a[2],a[3],a[4]]),[.62,.6,.52],[0,0,0],7);for(let a=0;a<74;a++){let o=2.1+s()*5,l=1.75*Math.sin(Math.min(1,(o-1.6)/5.7)*3)**.7,c=s()*He,h=l*Math.sqrt(s()),f=[Math.cos(c)*h,o,Math.sin(c)*h],u=[Math.cos(c)*.8,.25+(o-4)*.22,Math.sin(c)*.8],d=Math.hypot(...u),p=u.map(C=>C/d),v=.5+s()*.38,g=[s()-.5,s()-.5,s()-.5],m=[s()-.5,s()-.5,s()-.5],_=C=>{let E=Math.hypot(...C);return C.map(I=>I/E*v)},M=_(g),y=_([g[1]*m[2]-g[2]*m[1],g[2]*m[0]-g[0]*m[2],g[0]*m[1]-g[1]*m[0]]),T=.72+.4*(h/1.7)+(o-4.5)*.05,S=[[-1,-1],[1,-1],[1,1],[-1,1]],x=[.19*T,.3*T,.055*T];S.forEach(()=>0),t.tri(S.map(([C,E])=>f.map((I,U)=>I+M[U]*C+y[U]*E)),[p,p,p,p],x,[0,0,1])}let e=t.geo(),n=e.attributes.ruch.array,i=n.length/3,r=i-296;for(let a=0;a<296;a++){let o=a%4;n[(r+a)*3]=o===1||o===2?1:-1,n[(r+a)*3+1]=o>1?1:-1}return e}function d2(){let s=Qs();s.loft([[0,0,0,.2,.2],[0,4,0,.13,.13]],[.2,.14,.1],void 0,6);let t=14;for(let e=0;e<9;e++){let n=1.1+e*1.35,i=2.15*(1-e/9.6),r=2.5,a=[],o=[];for(let l=0;l<t*2;l++){let c=l/(t*2)*He+e,h=l%2?.66:1;a.push([Math.cos(c)*i*h,n-(l%2?-.25:.3),Math.sin(c)*i*h]),o.push([Math.cos(c)*.85,.5,Math.sin(c)*.85])}for(let l=0;l<t*2;l++){let c=(l+1)%(t*2),h=.55+.5*e/9;s.tri([[0,n+r,0],a[c],a[l]],[[o[l][0]*.5,.8,o[l][2]*.5],o[c],o[l]],[.05*h,.1*h,.045*h])}}return s.geo()}var bv=s=>{let t=Qs();for(let e=0;e<9;e++){let n=s()*He,i=.22+s()*.3,r=.1*s(),a=Math.cos(n)*r,o=Math.sin(n)*r,l=.16*(s()+.3),c=.017+s()*.012,h=n+1.57;t.tri([[a-Math.cos(h)*c,0,o-Math.sin(h)*c],[a+Math.cos(h)*c,0,o+Math.sin(h)*c],[a+Math.cos(n)*l,i,o+Math.sin(n)*l]],[0,1,0],[1,1,1])}return t.geo()};function qc(s,t,e=.35){let n=new xs(1,t),i=n.attributes.position,r=Array.from({length:9},()=>[s()*2-1,s()*2-1,s()*2-1,.45+s()*.35]);for(let f=0;f<i.count;f++){let u=new z().fromBufferAttribute(i,f),d=u.clone().normalize(),p=1;for(let[v,g,m,_]of r){let M=Math.hypot(v,g,m),y=(d.x*v+d.y*g+d.z*m)/M;y>_&&(p=Math.min(p,_/y))}p+=Math.sin(d.x*9+d.y*7)*Math.sin(d.z*8+d.y*5)*.035*e*3,i.setXYZ(f,d.x*p,d.y*p,d.z*p)}let a=new pe,o=new Map,l=[],c=[];for(let f=0;f<i.count;f++){let u=[i.getX(f),i.getY(f),i.getZ(f)].map(d=>d.toFixed(4)).join();o.has(u)||(o.set(u,c.length/3),c.push(i.getX(f),i.getY(f),i.getZ(f))),l.push(o.get(u))}a.setAttribute("position",new he(new Float32Array(c),3)),a.setIndex(l),a.computeVertexNormals();let h=c.length;return a.setAttribute("kolor",new he(new Float32Array(h).fill(1),3)),a.setAttribute("ruch",new he(new Float32Array(h),3)),a}function p2(s){let t=Qs(),e=(n,i,r,a,o)=>{let l=.13+s()*.05,c=l*.62,h=Math.sin(a)*l,f=Math.cos(a)*l;if(t.loft([[n,i,r,.02,.01],[n+h*.5,i+f*.5,r,c*.8,.022],[n+h,i+f,r,c,.026],[n+h*1.6,i+f*1.6,r,c*.7,.02],[n+h*1.95,i+f*1.95,r,.01,.006]],(u,d,p,v)=>Js([.17,.25,.1],.75+.5*v),void 0,12),o>0)for(let u=0;u<2;u++)e(n+h*1.8,i+f*1.8,r+(s()-.5)*c*1.4,a+(s()-.5)*1.5,o-1)};for(let n=0;n<3;n++)e((s()-.5)*.2,0,(s()-.5)*.3,(s()-.5)*.7,3);return t.geo()}var Xf="vec3 sw(vec3 c,vec3 n,float cien){return c*(max(dot(n,slon),0.)*vec3(1.55,1.4,1.16)*cien+(.42+.24*n.y)*mix(gora,vec3(.66),.55));}vec3 mg(vec3 c,vec3 P){float D=length(P-oko),f=1.-exp(-pow(D*gest,1.4));return mix(c,niebo(normalize(vec3(P.x-oko.x,max(P.y-oko.y,.02*D),P.z-oko.z))),f);}",m2="uniform sampler2D W;uniform float km;varying vec3 vP;varying vec2 vU;void main(){vU=uv;vec3 p=vec3((uv.x-.5)*km,texture2D(W,uv).r*.001,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",g2=s=>`precision highp float;uniform sampler2D W,Z,Rz;uniform float km,gest,czas,kropW,ziel,rodz,blis;uniform vec3 oko;varying vec3 vP;varying vec2 vU;${s}${qn}${Mn}${Xf}
void main(){float e=1./kropW,a=texture2D(W,vU+vec2(e,0.)).r-texture2D(W,vU-vec2(e,0.)).r,b=texture2D(W,vU+vec2(0.,e)).r-texture2D(W,vU-vec2(0.,e)).r,sk=1./(2.*e*km*1000.)*1.3;vec3 n=normalize(vec3(-a*sk,1.,b*sk));float D=length(vP-oko)*1000.;vec2 m=vP.xz*1000.;vec3 c=texture2D(Z,vU).rgb;
 if(rodz<.5){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.15)*2.1;float rd=texture2D(Rz,vU).r*1020.,bl=smoothstep(1900.,260.,D),n1=fbm(m*.017),n2=sz(m*.45),n3=sz(m*2.1)*smoothstep(400.,60.,D);
  vec3 t=mix(vec3(.36,.30,.15),vec3(.20,.25,.085),smoothstep(.28,.7,n1));t*=.72+.3*n2+.3*n3;t=mix(t,vec3(.15,.25,.06)*(.75+.5*n2),smoothstep(85.,25.,rd)*(.3+.7*ziel));float ls=smoothstep(.09,.045,l);c=mix(c,t,bl*.86*(1.-ls*.7));
  float br=rd+(sz(m*.09)-.5)*9.+(n2-.5)*2.;c=mix(c,vec3(.40,.37,.31)*(.65+.35*n2+.4*n3),smoothstep(23.,18.,br)*bl);
  if(br<15.){vec3 v=normalize(oko-vP);float am=.05*smoothstep(900.,60.,D)+.012;vec3 w=normalize(vec3((sz(m*vec2(.7,.5)+czas*vec2(1.1,.5))+.5*sz(m*2.3-czas*1.3)-.75)*am,1.,(sz(m*vec2(.6,.8)-czas*.9)+.5*sz(m*2.1+czas)-.75)*am));float fr=.03+.97*pow(1.-max(dot(w,v),0.),5.);vec3 r=reflect(-v,w);r.y=abs(r.y);vec3 wd=mix(vec3(.10,.095,.055),vec3(.022,.045,.042),smoothstep(15.,4.,br));wd=mix(wd,niebo(r),min(fr,.85));wd+=vec3(1.,.86,.62)*pow(max(dot(w,normalize(v+slon)),0.),180.)*.8;wd=mix(wd,vec3(.8),smoothstep(.74,.9,sz(m*vec2(1.3,1.1)-czas*1.1)*.6+sz(m*4.1+czas)*.4)*.22*smoothstep(250.,40.,D));c=mg(wd,vP);gl_FragColor=vec4(ton(c),1.);return;}
  c=sw(c,n,1.);}
 else{c*=1.75;float b1=smoothstep(260.,20.,D),g=fbm(m*.7),h=sz(m*9.)*smoothstep(40.,3.,D),k=sz(m*70.)*smoothstep(6.,.5,D);c*=1.+b1*(g*.7+h*.35+k*.35-.62);c=mix(c,vec3(.17,.23,.07)*(.6+.7*g),smoothstep(.42,.75,fbm(m*.045+3.))*ziel*.75*step(6.,texture2D(W,vU).r));c=sw(c,n,1.);}
 gl_FragColor=vec4(ton(mg(c,vP)),1.);}`,x2=s=>`precision highp float;uniform sampler2D W;uniform float km,gest,czas;uniform vec3 oko;varying vec3 vP;${s}${qn}${Mn}${Xf}
void main(){float D=length(vP-oko)*1000.;vec2 m=vP.xz*1000.;vec3 v=normalize(oko-vP);float am=.16*smoothstep(9000.,150.,D)+.015;vec2 q=vec2(fbm(m*.035+czas*vec2(.09,.05))+.4*sz(m*.28+czas*.5)-.66,fbm(m*.04-czas*vec2(.05,.08)+7.)+.4*sz(m*.33-czas*.45)-.66)*am;vec3 n=normalize(vec3(q.x,1.,q.y));float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);r.y=abs(r.y);vec2 u=vec2(vP.x/km+.5,.5-vP.z/km);float gl=all(lessThan(abs(u-.5),vec2(.499)))?-texture2D(W,u).r:150.;vec3 c=mix(vec3(.02,.17,.19),vec3(.004,.045,.09),smoothstep(0.,55.,gl));c=mix(c,niebo(r),min(fr,.8));c+=vec3(1.,.88,.66)*pow(max(dot(n,normalize(v+slon)),0.),260.)*1.1;float p=smoothstep(11.,0.,gl+sz(m*.12+czas*.25)*9.-4.*sin(czas*.7+sz(m*.02)*9.));c=mix(c,vec3(.93),p*(.35+.65*sz(m*.5+czas*.3)));gl_FragColor=vec4(ton(mg(c,vP)),1.);}`,v2=s=>`attribute vec3 kolor,ruch,poz,kol;attribute vec4 cechy,c2;uniform float czas,wiatrS;varying vec3 vN,vP,vK,vL;varying vec2 vF;
vec2 ob(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(p.x*c-p.y*s,p.x*s+p.y*c);}
void main(){vec3 p=position,n=normal;vK=kolor;vF=vec2(0.);vL=position;
${s==="zwierz"?"if(ruch.z>9.){float a=sin(cechy.z+ruch.z-10.)*c2.y;vec2 q=p.xy-ruch.xy;p.xy=ruch.xy+ob(q,a*smoothstep(0.,.25,-q.y));}else if(ruch.z>1.){float a=-cechy.w;p.xy=ruch.xy+ob(p.xy-ruch.xy,a);n.xy=ob(n.xy,a);}if(c2.x>0.){float a=c2.x*1.5;p.yz=ob(p.yz-vec2(.15,0.),a)+vec2(.15,0.);n.yz=ob(n.yz,a);}vK*=kol;":""}
${s==="ptak"?`if(ruch.y>.5){vec3 b=vec3(.047,.0768,0.);vec3 q=p-b;q.yz*=c2.y;q.x*=pow(c2.y,.45);p=b+q;}if(ruch.x>.5){vec3 b=vec3(.031,.074,0.);vec3 q=p-b;q.xz=ob(q.xz,c2.z);n.xz=ob(n.xz,c2.z);p=b+q;}
 if(ruch.z>1.5){float s=ruch.z<2.5?1.:-1.;float a=sin(czas*42.+cechy.z)*1.05*s;vec2 b=vec2(.056,.014*s);vec2 q=p.yz-b;p.yz=b+ob(q,a)*c2.x;n.yz=ob(n.yz,a);if(c2.x<.05)p=vec3(0.,.05,0.);}else if(ruch.z>.5&&c2.x>.4)p=mix(p,vec3(p.x,.05,p.z*.6),.7);
 {vec2 b=vec2(-.002,.025);p.xy=b+ob(p.xy-b,-cechy.w);n.xy=ob(n.xy,-cechy.w);}`:""}
${s==="lisc"?"vF=ruch.xy*ruch.z;if(ruch.z>.5)vF+=vec2(3.,0.);if(kolor.g<kolor.r+.09)vF.y=0.;p.xz+=(sin(czas*1.3+poz.x*90.+p.y*.8)*.05+sin(czas*3.1+p.x*3.+p.z*2.)*.025)*wiatrS*p.y*.35;vK*=kol;":""}${s==="trawa"?"p.xz+=sin(czas*1.7+poz.x*260.+poz.z*190.)*.12*p.y*wiatrS;vK=kol*(.5+1.1*p.y*2.);":""}${s==="kamien"?"vK*=kol;p.y*=c2.x;p.x*=c2.y;":""}
 vec3 q=p*cechy.y;q.xz=ob(q.xz,cechy.x);n.xz=ob(n.xz,cechy.x);vN=n;vec3 P=poz+q*.001;vP=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);if(cechy.y<.004)gl_Position=vec4(3.);${s==="ptak"?"vK=kolor.x<0.?kolor:kolor*mix(vec3(1.),kol,step(.6,kolor.x));vF=vec2(kol.r,kolor.x);":""}}`,_2=(s,t)=>`precision highp float;varying vec3 vN,vP,vK,vL;varying vec2 vF;uniform vec3 oko;uniform float gest,czas;${s}${qn}${Mn}${Xf}
void main(){vec3 n=normalize(vN),v=normalize(oko-vP),c=vK;float ci=1.;
${t==="lisc"?"if(vF.x>1.5){vec2 u=vec2(vF.x-3.,vF.y);vec2 g=u*4.6;vec2 i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec2(12.98,78.2)))*43758.5);f+=vec2(h-.5,fract(h*7.)-.5)*.75;float ka=h*6.3;f=vec2(f.x*cos(ka)-f.y*sin(ka),f.x*sin(ka)+f.y*cos(ka));if(length(f*vec2(.95,1.4))>.5||length(u)>1.08+.25*h)discard;c*=.75+.55*h;if(dot(n,v)<0.)n=normalize(n+v*.4);ci=.85;c+=vK*pow(max(dot(-v,slon),0.),3.)*.9;}":""}
${t==="ptak"?`if(vF.y<0.){vec3 h=normalize(v+slon);c=vec3(.012,.01,.008)+vec3(1.)*(pow(max(dot(n,h),0.),70.)*1.5+pow(max(dot(n,normalize(v+vec3(0.,1.3,0.))),0.),60.)*.35);gl_FragColor=vec4(ton(c),1.);return;}if(vF.y>.6){float jas=step(.12,vF.x);float szum=sz(vL.xy*2600.+vL.z*900.),s;if(vF.y>.9){float gl=step(.0315,vL.x)*step(.066,vL.y);float an=atan(vL.z,vL.y-(.046+vL.x*.42))*.021,k=mix(1./.0042,1./.0023,gl);vec2 q=vec2((vL.x+vL.y*.55)*k,an*k*1.25);q.y+=.5*mod(floor(q.x),2.);q+=(vec2(sz(vL.xy*700.),sz(vL.yz*700.+4.))-.5)*.55;vec2 f=fract(q)-.5;float ob=smoothstep(.26,.52,length(f*vec2(.8,1.))),tr=smoothstep(.2,.04,abs(f.y));s=.62+.5*ob-.38*tr*(1.-ob)+(szum-.5)*.3;}
  else{float l=fract((vL.y+vL.x*.33)*330.+vL.z*22.);s=.5+.75*smoothstep(.55,.95,l)-.15*smoothstep(.2,.0,l)+(szum-.5)*.2;}c*=mix(.8+.35*s,.25+1.1*s,jas);float br=smoothstep(.05,.034,vL.y)*jas;c=mix(c,vec3(.44,.36,.26)*(.5+.6*s),br*.75);c+=pow(1.-max(dot(n,v),0.),3.)*mix(vec3(.05,.055,.07),vec3(.16,.13,.09),jas);}else{c*=.85+.3*sz(vL.xy*2600.);c+=pow(max(dot(n,normalize(v+slon)),0.),28.)*.13;}`:""}
${t==="kamien"?"vec3 m=vL*3.;float a=sz3(m*2.+vP.x*900.)*.5+sz3(m*7.)*.3+sz3(m*23.)*.2,d=smoothstep(.6,.78,sz3(m*11.+3.));float dr=sz3(m*46.),dq=sz3(m*95.);c*=.3+.9*a+.45*dr+.3*dq;c=mix(c,vec3(.58,.55,.49)*(.6+.6*dr),smoothstep(.66,.8,sz3(vec3(m.x*2.6,m.y*.8,m.z*2.6)+9.)*.75+dr*.25)*smoothstep(.2,.8,n.y)*.6);float po=smoothstep(.62,.74,sz3(m*30.+3.));c*=1.-po*.28;c*=1.-d*.3;c*=smoothstep(-.35,.45,vL.y)*.65+.35;n=normalize(n+(vec3(sz3(m*24.),sz3(m*24.+5.),sz3(m*24.+9.))-.5)*.6+(vec3(dr,dq,sz3(m*70.))-.5)*.5);":""}
${t==="trawa"?"n=vec3(0.,1.,0.);ci=.8;":""}
 c=sw(c,n,ci);gl_FragColor=vec4(ton(mg(c,vP)),1.);}`,y2="attribute vec3 poz;attribute vec4 cechy,c2;uniform float lotn;uniform vec2 rz;uniform vec3 slon;varying vec2 vF;varying float vA;void main(){vF=position.xz;vec2 p=position.xz*rz*cechy.y;float c=cos(cechy.x),s=sin(cechy.x);p=vec2(p.x*c-p.y*s,p.x*s+p.y*c);vec2 k=-normalize(slon.xz);float r=max(rz.x,rz.y)*cechy.y;p+=k*(dot(position.xz,position.xz)>.01?dot(normalize(p+1e-6),k)*r*.35:0.)+k*r*.45;vA=cechy.y<.004?0.:1.-lotn*min(1.,c2.x*3.);gl_Position=projectionMatrix*viewMatrix*vec4(poz+vec3(p.x,rz.x*.03,p.y)*.001,1.);}",M2="precision mediump float;varying vec2 vF;varying float vA;uniform float moc;void main(){float r=length(vF);gl_FragColor=vec4(.02,.022,.03,smoothstep(1.,.25,r)*moc*vA);}",b2=s=>`precision highp float;varying vec3 vP;varying vec2 vF;uniform vec3 oko;uniform float gest,czas;${s}${qn}${Mn}${Xf}void main(){if(length(vF)>1.)discard;vec2 m=vP.xz*1000.;vec3 v=normalize(oko-vP),w=normalize(vec3((sz(m*.9+czas*.4)-.5)*.03,1.,(sz(m*.8-czas*.4)-.5)*.03));float fr=.03+.97*pow(1.-max(dot(w,v),0.),5.);vec3 r=reflect(-v,w);r.y=abs(r.y);vec3 c=mix(vec3(.03,.045,.032),niebo(r),min(.9,fr+.08));gl_FragColor=vec4(ton(mg(c,vP)),1.);}`;function Sv(s,{M:t,wsp:e,tel:n,NIEBO:i,rz:r,zdj:a,wzor:o}){let{w:l,n:c}=s,h=lm(4242),f=()=>Wf(h),u=s.k==="wilki",d=C=>({...e,...Object.fromEntries(Object.entries(C).map(([E,I])=>[E,{value:I}]))});Object.assign(e,{ziel:{value:.3},rodz:{value:u?0:1},blis:{value:1},Rz:{value:r},wiatrS:{value:u?1:.6}});let p=s.wysB=(C,E)=>{let I=(C/t.km+.5)*c-.5,U=(.5-E/t.km)*c-.5,N=Math.min(c-2,Math.max(0,Math.floor(I))),V=Math.min(c-2,Math.max(0,Math.floor(U))),G=I-N,Z=U-V,q=V*c+N;return((l[q]*(1-G)+l[q+1]*G)*(1-Z)+(l[q+c]*(1-G)+l[q+c+1]*G)*Z)/1e3},v=(C,E)=>{let I=Math.min(c-1,Math.max(0,(C/t.km+.5)*c|0)),U=Math.min(c-1,Math.max(0,(.5-E/t.km)*c|0));return s.rzB[U*c+I]*4},[g,m]=t.og;if(u){let C=1e9,E=null;for(let I=-40;I<=40;I++)for(let U=-40;U<=40;U++){let N=g+I*.0176,V=m+U*.0176,G=Math.hypot(I,U)+Math.abs(v(N,V)-72)*.5;G<C&&(C=G,E=[N,V])}[g,m]=E}if(!u){let C=-1e9;for(let E=0;E<90;E++)for(let I=.1;I<.3;I+=.004){let U=E/90*He,N=.02+Math.cos(U)*I,V=-.055+Math.sin(U)*I,G=p(N,V)*1e3-Math.max(0,N+.02)*160-Math.abs(V+.02)*30;G>C&&(C=G,g=N,m=V)}t.yaw=Math.atan2(m+.055,.02-g)+Math.PI+.5}t.og=[g,m];let _=p(g,m);s.fok=[g,_,m];let M=[-Math.cos(t.yaw),Math.sin(t.yaw)],y=(C,E,I,U={},N={},V=s.s)=>{let G=new Me(C,new Xe({vertexShader:E,fragmentShader:I,uniforms:d(U),...N}));return G.frustumCulled=!1,V.add(G),G};{let C=n?300:560,E=new fn(1,1,C,C),I=E.attributes.uv,U=[g/t.km+.5,.5-m/t.km],N=u?.05:.04,V=(G,Z)=>{G=G*2-1;let q=Math.abs(G),R=N*q+(1-N)*q**3;return G<0?Z-Z*R:Z+(1-Z)*R};for(let G=0;G<I.count;G++)I.setXY(G,V(I.getX(G),U[0]),V(I.getY(G),U[1]));y(E,m2,g2(i),{},{side:$e})}let T=(C,E,I,U={})=>{let N=new ri;N.index=C.index;for(let Z of["position","normal","kolor","ruch"])N.setAttribute(Z,C.attributes[Z]);let V={};for(let[Z,q]of[["poz",3],["cechy",4],["c2",4],["kol",3]]){let R=V[Z]=new on(new Float32Array(E*q),q);U.ruch&&R.setUsage(zf),N.setAttribute(Z,R)}N.instanceCount=E;let G=y(N,v2(I),_2(i,I),{},{side:I==="kamien"||I==="zwierz"?ai:$e});if(U.cien){let Z=new ri,q=new Gs(1,20).rotateX(-Math.PI/2);Z.index=q.index,Z.setAttribute("position",q.attributes.position),Z.setAttribute("poz",V.poz),Z.setAttribute("cechy",V.cechy),Z.setAttribute("c2",V.c2),Z.instanceCount=E,G.ci=y(Z,y2,M2,{rz:new _t(...U.cien),moc:U.mc??.5,lotn:I==="ptak"?1:0},{transparent:!0,depthWrite:!1,side:$e,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8},s.s2)}return{N:E,A:V,m:G,ust(Z,q,R,F,W){V.poz.array.set(q,Z*3),V.cechy.array.set(R,Z*4),V.c2.array.set(F,Z*4),W&&V.kol.array.set(W,Z*3)},ile(Z){N.instanceCount=Z,G.ci&&(G.ci.geometry.instanceCount=Z)},ok(Z=["poz","cechy","c2","kol"]){for(let q of Z)V[q].needsUpdate=!0}}};u?S():b();function S(){let C=(tt,pt)=>{let Ft=Math.min(a.w-1,Math.max(0,(tt/t.km+.5)*a.w|0)),D=Math.min(a.w-1,Math.max(0,(.5+pt/t.km)*a.w|0)),re=(D*a.w+Ft)*4;return a.d[re]*.3+a.d[re+1]*.59+a.d[re+2]*.11},E=n?1800:6500,I=T(d2(),E,"lisc",{cien:[2.2,2.2],mc:.55}),U=0;for(let tt=0;tt<2e5&&U<E;tt++){let pt=.12+3.4*h()**.75,Ft=h()*He,D=g+Math.cos(Ft)*pt,re=m+Math.sin(Ft)*pt,jt=v(D,re),fe=C(D,re)<38?1:pt<.9?.004:.01;if(h()>fe||jt<35)continue;let st=.8+h()*.9,Y=.8+h()*.5;I.ust(U++,[D,p(D,re)-2e-4,re],[h()*He,st,0,0],[0,0,0,0],[Y,Y,Y*.95])}I.ile(U),I.ok();let N=n?900:1500,V=T(f2(h),N,"lisc",{cien:[1.7,1.7],mc:.5}),G=new Float32Array(N),Z=new Float32Array(N),q=Array.from({length:9},()=>{let tt=h()*He,pt=.08+h()*.4;return[g+Math.cos(tt)*pt,m+Math.sin(tt)*pt]});U=0;for(let tt=0;tt<9e4&&U<N;tt++){let pt,Ft;if(h()<.3){let jt=q[h()*9|0];pt=jt[0]+f()*.017,Ft=jt[1]+f()*.017}else{let jt=h()*He,fe=.012+.95*h()**1.2;pt=g+Math.cos(jt)*fe,Ft=m+Math.sin(jt)*fe;let st=v(pt,Ft);if(st<20||st>24+40*h()**2)continue}if(v(pt,Ft)<20||Math.hypot(pt-g,Ft-m)<.011)continue;G[U]=.06+h()*.55,Z[U]=.55+h()*.65;let D=.8+h()*.5,re=h()<.15?1.5:1;V.ust(U++,[pt,p(pt,Ft)-1e-4,Ft],[h()*He,.001,0,0],[0,0,0,0],[D*re,D,D])}V.ile(U);let R=U;V.ok();let F=-1,W=n?9e3:34e3,ut=T(bv(h),W,"trawa");for(let tt=0;tt<W;tt++){let pt,Ft,D=0;do{let fe=h()*He,st=.2*h()**1.1;pt=g+Math.cos(fe)*st,Ft=m+Math.sin(fe)*st}while(v(pt,Ft)<19&&D++<6);let re=.8+h()*1.1,jt=h();ut.ust(tt,[pt,p(pt,Ft),Ft],[h()*He,re,0,0],[0,0,0,0],jt<.22?[.3,.33,.24]:jt<.6?[.42,.35,.17]:[.24,.29,.09])}ut.ok();let dt=5,zt=[];for(let tt=0;tt<6e3&&zt.length<dt;tt++){let pt=h()*He,Ft=.05+.33*h(),D=g+Math.cos(pt)*Ft,re=m+Math.sin(pt)*Ft;v(D,re)>4||zt.some(jt=>Math.hypot(jt[0]-D,jt[1]-re)<.085)||zt.push([D,re])}let $=qc(h,3,.5),lt=T($,dt*2,"zwierz",{cien:[1,1]}),yt=T(x(h),dt*2,"zwierz"),It=new Gs(1,40).rotateX(-Math.PI/2),gt=zt.map(([tt,pt],Ft)=>{let D=y(It,"varying vec3 vP;varying vec2 vF;void main(){vF=position.xz;vec4 q=modelMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",b2(i),{},{},s.s);return D.position.set(tt,p(tt,pt),pt),D.visible=!1,D}),Et=n?110:250,Wt=16,Ut=[T(Mv(!1),Et,"zwierz",{ruch:1,cien:[1.15,.5]}),T(Mv(!0),Et,"zwierz",{ruch:1,cien:[1.15,.5]})],$t=T(h2(),Wt,"zwierz",{ruch:1,cien:[.75,.28]}),Nt=[],it=[],B=Array.from({length:6},(tt,pt)=>({x:0,z:0,k:0,v:0,t:0,st:0})),J=[{},{},{}],O=(tt,pt)=>{for(let Ft=0;Ft<60;Ft++){let D=h()*He,re=tt+(pt-tt)*Math.sqrt(h()),jt=g+Math.cos(D)*re,fe=m+Math.sin(D)*re;if(v(jt,fe)>28)return[jt,fe]}return[g,m]},j=tt=>B[tt%B.length],St=(tt,pt)=>{let Ft=j(tt),D=h()*He,re=.021*Math.sqrt(-Math.log(1-h()*.93));return Object.assign(Nt[tt]??={},{ox:Math.cos(D)*re,oz:Math.sin(D)*re,x:Ft.x+Math.cos(D)*re,z:Ft.z+Math.sin(D)*re,k:h()*He,v:0,f:h()*9,s:pt?.01:1,zyje:1,pad:0,gl:h()<.6?1:0,tg:h()*6,byk:tt%6===2,wl:.86+h()*.22})};s.zeruj=()=>{Object.assign(s,{E:{...gv,j:9e3,w:75,d:.75,b:9},hist:[],th:-1}),B.forEach((tt,pt)=>{[tt.x,tt.z]=pt<3?[g+M[0]*[.004,.05,.1][pt]-M[1]*[.008,-.034,.03][pt],m+M[1]*[.004,.05,.1][pt]+M[0]*[.008,-.034,.03][pt]]:O(.08,.22),tt.k=h()*He,tt.t=h()*5,tt.v=0});for(let tt=0;tt<Et;tt++)St(tt);for(let tt=0;tt<Wt;tt++)it[tt]={x:g+.3,z:m-.2,k:0,v:0,f:h()*9,s:0,ciem:h()<.35};J.forEach((tt,pt)=>{tt.h=pt*2,tt.t=0}),F=-1};let xt=(tt,pt,Ft)=>{let D=(pt-tt)%He;return D>Math.PI&&(D-=He),D<-Math.PI&&(D+=He),tt+Math.max(-Ft,Math.min(Ft,D))};s.krokZ=tt=>{let pt=s.E;tt&&xv(pt,s.sila,tt*t.lata),pt.t-s.th>.5&&(s.th=pt.t,s.hist.push([pt.j,pt.w,pt.d,pt.b]),s.hist.length>220&&s.hist.shift()),e.ziel.value=Ts(.05,.7,pt.d);let Ft=Math.min(Et,Math.round(pt.j/17500*Et*.96)),D=pt.w<.5?0:Math.min(Wt,Math.max(2,Math.round(pt.w/100*13)));if(Math.abs(pt.d-F)>.004){F=pt.d;for(let st=0;st<R;st++)V.A.cechy.array[st*4+1]=.001+Z[st]*Ts(G[st],G[st]+.38,pt.d)+.1*Ts(0,.15,pt.d-G[st]+.12);V.ok(["cechy"])}if(gt.forEach((st,Y)=>{let Mt=Ts(1.5+Y*2.1,4+Y*2.1,pt.b),[Bt,P]=zt[Y],w=p(Bt,P);st.visible=Mt>.01,st.scale.set(.026*Mt+.003,1,.022*Mt+.003),st.position.y=w+.0013*Mt,lt.ust(Y,[Bt+.006,w+.0012*Mt,P+.004],[Y,Mt>.01?3.1*Mt:0,0,0],[0,0,0,0],[.26,.2,.14]);for(let X of[0,1])yt.ust(Y*2+X,[Bt+(X?.006:.024),w+9e-4*Mt,P+(X?.004:0)],[X?Y:Y*1.3,Mt>.01?(X?1.12:2.6)*Mt:0,0,0],[0,0,0,0],[1,1,1])}),lt.ok(),yt.ok(),!tt&&s.raz)return;s.raz=1;let re=it.slice(0,D);for(let[st,Y]of B.entries()){Y.t-=tt;let Mt=Math.hypot(Y.x-g,Y.z-m),Bt=0,P=0,w=0;for(let Pt of re)if(Pt.s>.5){let ct=Math.hypot(Pt.x-Y.x,Pt.z-Y.z);if(ct<.062){let ht=1-ct/.062;Bt=Math.max(Bt,ht),P+=(Y.x-Pt.x)/(ct+1e-5)*ht,w+=(Y.z-Pt.z)/(ct+1e-5)*ht}}Bt>.05&&Mt<.24?(Y.k=xt(Y.k,Math.atan2(w,P),tt*2.2),Y.st=Math.min(1,Y.st+tt*2)):Y.st=Math.max(0,Y.st-tt*.35),Y.t<0&&(Y.t=5+h()*9,Y.id=h()<.45,Y.cel=Y.k+(h()-.5)*2);let X=g+M[0]*(st<3?.03:.06),vt=m+M[1]*(st<3?.03:.06);Math.hypot(Y.x-X,Y.z-vt)>[.022,.05,.075,.2,.2,.2][st]&&(Y.cel=Math.atan2(vt-Y.z,X-Y.x)+(h()-.5)*.2),Y.cel!=null&&Y.st<.1&&(Y.k=xt(Y.k,Y.cel,tt*.5));let Ct=(Y.id?.0011:0)+Y.st*.0105;Y.x+=Math.cos(Y.k)*Ct*tt,Y.z+=Math.sin(Y.k)*Ct*tt}let jt=0;for(let st of Nt)st.zyje&&jt++;if(s.tz=(s.tz||0)-tt,jt>Ft&&s.tz<0){s.tz=.12;let st=null,Y=1e9;for(let Mt of Nt)if(Mt.zyje)for(let Bt of re){let P=Math.hypot(Mt.x-Bt.x,Mt.z-Bt.z);P<Y&&(Y=P,st=Mt)}Y>.012&&(st=Nt.filter(Mt=>Mt.zyje).sort((Mt,Bt)=>Math.hypot(Bt.x-g,Bt.z-m)-Math.hypot(Mt.x-g,Mt.z-m))[0]),st&&(st.zyje=0,st.pad=Y<.012?.01:0,st.zn=Y<.012?5:0)}else if(jt<Ft&&s.tz<0){s.tz=.1;let st=Nt.findIndex(Y=>!Y.zyje&&Y.s<.02);st>=0&&St(st,!0)}let fe=[0,0];for(let[st,Y]of Nt.entries()){let Mt=j(st);if(Y.zyje){Y.s=Math.min(1,Y.s+tt*.7),Y.tg-=tt,Y.tg<0&&(Y.tg=3+h()*7,Y.pas=h()<.72,Y.ox+=f()*.004,Y.oz+=f()*.004,Math.hypot(Y.ox,Y.oz)>.045&&(Y.ox*=.7,Y.oz*=.7));let vt=Mt.x+Y.ox-Y.x,mt=Mt.z+Y.oz-Y.z,Ct=Math.hypot(vt,mt),Pt=.0014+Mt.st*.0125,ct=Ct<.0012&&Mt.st<.1?0:Math.min(Pt,Ct*.5+Mt.st*.009);Y.v+=(ct-Y.v)*Math.min(1,tt*2.5),Ct>6e-4&&(Y.k=xt(Y.k,Mt.st>.15?Mt.k+(st%7-3)*.05:Math.atan2(mt,vt),tt*(1.2+Mt.st*3)));let ht=Y.pas&&Mt.st<.05&&Y.v<6e-4?1.75:Mt.st>.2?.25:0;Y.gl+=(ht-Y.gl)*Math.min(1,tt*2),Y.x+=Math.cos(Y.k)*Y.v*tt,Y.z+=Math.sin(Y.k)*Y.v*tt}else Y.pad&&(Y.pad=Math.min(1,Y.pad+tt*1.8),Y.v=0),Y.zn-=tt,Y.zn<0&&(Y.s=Math.max(0,Y.s-tt*.8));Y.f+=tt*(Y.v>.005?9.5:Y.v*1e3*3.4);let Bt=Y.v>.005?.62:Math.min(.34,Y.v*280),P=Y.byk?1:0,w=v(Y.x,Y.z)<14?5e-4:0,X=1.2+st*37%17/40;Ut[P].ust(fe[P]++,[Y.x,p(Y.x,Y.z)-w+Math.abs(Math.sin(Y.f))*Bt*12e-5,Y.z],[Y.k,Y.s*Y.wl,Y.f,Y.gl],[Y.pad,Bt,0,0],[X,X,X])}Ut.forEach((st,Y)=>{st.ile(fe[Y]),st.ok()}),J.forEach((st,Y)=>{st.t-=tt,st.t<0&&(st.t=13+h()*12,st.h=h()*B.length|0,st.gon=h()<.75)});for(let st=0;st<Wt;st++){let Y=it[st],Mt=J[st%3],Bt=B[Mt.h];Y.s=Math.max(0,Math.min(1,Y.s+(st<D?tt:-tt))),Y.s<=0&&(Y.x=g+Math.cos(st%3*2.1)*.13+f()*.004,Y.z=m+Math.sin(st%3*2.1)*.13+f()*.004);let P=st*2.4,w=Mt.gon?.02:.075,X=Bt.x+Math.cos(P)*w,vt=Bt.z+Math.sin(P)*w,mt=X-Y.x,Ct=vt-Y.z,Pt=Math.hypot(mt,Ct),ct=Pt<.004?0:Mt.gon&&Pt<.09?.0125:.0032;Y.v+=(ct-Y.v)*Math.min(1,tt*2),Pt>.002&&(Y.k=xt(Y.k,Math.atan2(Ct,mt)+Math.sin(st*5+s.x*.7)*.25,tt*3)),Y.x+=Math.cos(Y.k)*Y.v*tt,Y.z+=Math.sin(Y.k)*Y.v*tt,Y.f+=tt*(Y.v>.006?13:Y.v*1e3*4.5);let ht=Y.ciem?.4:1.45;$t.ust(st,[Y.x,p(Y.x,Y.z),Y.z],[Y.k,Y.s*1.05,Y.f,Y.v>.006?.25:.1],[0,Y.v>.006?.7:Math.min(.4,Y.v*160),0,0],[ht,ht,ht])}$t.ok()},s.zeruj(),s.Wi=it,s.J=Nt,s.H=B}function x(C){let E=Qs();for(let I=0;I<90;I++){let U=(C()-.5)*1.6,N=(C()-.5)*7,V=Math.max(0,1-Math.abs(U)/.9)*(.3+C()*.5),G=C()*He,Z=.5+C()*.9,q=.025+C()*.03;E.loft([[U-Math.cos(G)*Z,V*.7,N-Math.sin(G)*Z,q,q],[U+Math.cos(G)*Z,V+C()*.25,N+Math.sin(G)*Z,q*.7,q*.7]],C()<.3?[.5,.42,.3]:[.24,.18,.12],void 0,5)}return E.geo()}function b(){let C=y(new fn(700,700).rotateX(-Math.PI/2),"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",x2(i));C.renderOrder=1;let E=[[0,0,.62,.3,1.15],[.75,-.45,.4,.5,1],[-.72,-.6,.48,.42,1.1],[.35,.85,.3,.42,1.1],[-.8,.75,.34,.5,1],[.1,-1.35,.55,.5,1.2],[1.6,.4,.5,.5,1],[-1.8,.1,.6,.45,1]],I=[qc(h,n?4:5),qc(h,n?4:5)],U=I.map(B=>T(B,4,"kamien"));E.forEach(([B,J,O,j,St],xt)=>{let tt=g+B*.001,pt=m+J*.001;U[xt%2].ust(xt>>1,[tt,p(tt,pt)-2e-5,pt],[xt*1.9,O,0,0],[j,St,0,0],[.2,.165,.145])}),U.forEach(B=>B.ok());let N=I.map(B=>new Me(B,new pi({side:$e}))),V=new Ja,G=(B,J)=>{let O=(p(g+B*.001,m+J*.001)-_)*1e3;return E.forEach(([j,St,xt,tt,pt],Ft)=>{let D=B-j,re=J-St;if(D*D+re*re>(xt*1.3)**2)return;let jt=-Ft*1.9,fe=Math.cos(jt),st=Math.sin(jt),Y=(D*fe-re*st)/xt/pt,Mt=(D*st+re*fe)/xt;V.set(new z(Y,5,Mt),new z(0,-1,0));let Bt=V.intersectObject(N[Ft%2])[0];Bt&&(O=Math.max(O,Bt.point.y*tt*xt+(p(g+j*.001,m+St*.001)-2e-5-_)*1e3))}),O};s.fok=[g,_+G(0,0)*.001,m];let Z=n?900:3600,q=T(qc(h,1),Z,"kamien");for(let B=0;B<Z;B++){let J=h()*He,O=.25+9*h()**1.7,j=Math.cos(J)*O,St=Math.sin(J)*O,xt=.012+.075*h()**4+O*.003,tt=.6+h()*.6;q.ust(B,[g+j*.001,p(g+j*.001,m+St*.001),m+St*.001],[J*5,xt,0,0],[.6,1,0,0],[.27*tt,.205*tt,.165*tt])}q.ok();let R=n?1600:6e3,F=T(bv(h),R,"trawa"),W=new Float32Array(R);for(let B=0;B<R;B++){let J=h()*He,O=B<R*.3,j=O?.7+7*h():5+130*h()**1.3,St=g+Math.cos(J)*j*.001,xt=m+Math.sin(J)*j*.001;W[B]=(O?.32:.6+j*.006)*(.6+h()*.9);let tt=p(St,xt);tt<.008&&(W[B]=0),F.ust(B,[St,tt,xt],[h()*He,W[B],0,0],[0,0,0,0],[1,1,1])}F.ok();let ut=n?60:190,dt=T(p2(h),ut,"lisc",{cien:[.4,.4]});for(let B=0;B<ut;B++){let J=h()*He,O=B<6?4.5+B*2:9+170*h(),j=g+Math.cos(B<6?B*1.05+.5:J)*O*.001,St=m+Math.sin(B<6?B*1.05+.5:J)*O*.001,xt=p(j,St),tt=xt<.01?.001:.55+h()*.6;dt.ust(B,[j,xt-2e-5,St],[J*3,tt,0,0],[0,0,0,0],[.8,.85,.75])}dt.ok();let zt=n?260:700,$=T(qc(h,1),zt,"kamien"),lt=[];for(let B=0;B<zt;B++){let J=h()*He,O=.75*Math.sqrt(h()),j=Math.cos(J)*O,St=Math.sin(J)*O;lt.push([j,G(j,St),St,h(),B%5===0])}let yt=-1,It=n?9:15,gt=T(u2(),It,"ptak",{ruch:1,cien:[.046,.024],mc:.6}),Et=[],Wt=[[0,0,t.yaw*-1+1.95],...[[.2,.5,1],[-.17,.34,2.4],[.02,-.42,-.4],[.42,.2,3],[.33,-.12,.5],[-.3,.12,1.9]].map(([B,J,O])=>{let j=-Math.cos(t.yaw),St=Math.sin(t.yaw);return[j*B-St*J,St*B+j*J,O]})];for(let B=0;B<900&&Wt.length<26;B++){let J=h()*He,O=.3+1.2*h(),j=[Math.cos(J)*O,Math.sin(J)*O,h()*He];Math.hypot(j[0]-.54*Math.cos(t.yaw),j[1]+.54*Math.sin(t.yaw))>.5&&Wt.every(St=>Math.hypot(St[0]-j[0],St[1]-j[1])>.13)&&Wt.push(j)}let Ut=Wt.map(([B,J])=>G(B,J)),$t=B=>{let J=[];for(let O=0;O<s.Zi.N;O++)s.Zi.z[O]&&!Et.some(j=>j!==B&&j.id===O)&&J.push(O);J.length&&(B.id=J[h()*J.length|0],B.dz=s.Zi.d[B.id],B.sam=s.Zi.plec[B.id],B.od=h())},Nt=B=>{let J=new Set(Et.filter(j=>j!==B).map(j=>j.m)),O=Wt.map((j,St)=>St).filter(j=>j&&!J.has(j));return O[Math.min(O.length-1,h()**1.6*O.length|0)]};s.zeruj=()=>{Object.assign(s,{Zi:vv(5),tl:0,hist:[],ost:{padlo:0,ur:0},h0:null}),s.h0=yv(s.Zi),s.sr0=cm(s.Zi),s.stat=s.sr0,Et.length=0;for(let B=0;B<It;B++){let J={m:B,x:Wt[B][0],y:Ut[B],z:Wt[B][1],k:Wt[B][2],g:0,gc:0,tg:h()*2,l:0,t:1+h()*9,s:1,f:h()*9,po:0,pc:0};Et.push(J),$t(J)}Et[0]&&(Et[0].t=6)};let it=(B,J,O)=>{B.a=[B.x,B.y,B.z],B.m=J,B.b=O?[B.x+(h()-.5)*6,B.y+2+h()*1.6,B.z-2.5-h()*3]:[Wt[J][0],Ut[J],Wt[J][1]],B.k0=B.k,B.l=.001,B.dl=Math.hypot(B.b[0]-B.a[0],B.b[2]-B.a[2]),B.T=O?1.5:Math.max(.34,B.dl*.85),B.zn=O};s.krokZ=B=>{let J=s.sila/100;if(e.ziel.value+=(1-Ts(.1,.75,J)-e.ziel.value)*Math.min(1,B*.9+(s.raz?0:1)),s.tl+=B/t.rok,s.tl>=1&&(s.tl-=1,s.ost=_v(s.Zi,J),s.stat=cm(s.Zi),s.hist.push(s.stat.sr)),Math.abs(J-yt)>.01){yt=J;let O=1-Ts(.15,.8,J);for(let j=0;j<R;j++){let St=j*7%10/10;F.A.kol.array.set([.4-.22*O,.34-.03*O+St*.03,.17-.1*O],j*3),F.A.cechy.array[j*4+1]=W[j]*(.45+.75*O)}F.ok(["kol","cechy"]),lt.forEach(([j,St,xt,tt,pt],Ft)=>{let D=pt?tt<.25+J*.75:tt<1.02-J*1.05;$.ust(Ft,[g+j*.001,_+St*.001+1e-6,m+xt*.001],[tt*40,D?pt?.0042+tt*.0018:.0012+tt*6e-4:0,0,0],[.8,1,0,0],pt?[.62,.47,.26]:[.85,.68,.36])}),$.ok()}!B&&s.raz||(s.raz=1,Et.forEach((O,j)=>{if((!O.l&&!s.Zi.z[O.id]||!O.l&&Math.abs(s.Zi.d[O.id]-O.dz)>.01)&&it(O,O.m,!0),O.f+=B,O.l){O.l+=B/O.T;let tt=Math.min(1,O.l),pt=O.zn?tt*tt:tt*tt*(3-2*tt);if(O.x=O.a[0]+(O.b[0]-O.a[0])*pt,O.z=O.a[2]+(O.b[2]-O.a[2])*pt,O.y=O.a[1]+(O.b[1]-O.a[1])*pt+(O.zn?0:Math.sin(tt*3.1416)*Math.min(.5,.05+O.dl*.32)),O.k=Math.atan2(O.b[2]-O.a[2],O.b[0]-O.a[0]),O.zn&&(O.s=1-Ts(.7,1,tt)),O.l>=1)if(O.l=0,O.zn){$t(O),O.x=O.x,O.s=1;let Ft=j?Nt(O):0;O.x=Wt[Ft][0]-2+h()*4,O.z=Wt[Ft][1]-3,O.y=1.6,it(O,Ft),O.T=1.1}else O.k=Wt[O.m][2]+(h()-.5)*.8,O.t=4+h()*11}else O.t-=B,O.tg-=B,O.tg<0&&(O.tg=.5+h()*2.2,O.gc=(h()-.5)*1.9,O.pc=h()<.28?1:0),O.t<0&&j?it(O,Nt(O)):O.t<0&&(O.t=7,O.k+=(h()-.5)*.3);O.g+=(O.gc-O.g)*Math.min(1,B*16),O.po+=((O.pc&&!O.l?.75+.2*Math.sin(O.f*21):O.l?.18:-.03+.02*Math.sin(O.f*3))-O.po)*Math.min(1,B*13);let St=O.l?Math.min(1,Math.min(O.l,1-(O.zn?0:O.l))*9):0,xt=.92+O.od*.16;gt.ust(j,[g+O.x*.001,_+O.y*.001,m+O.z*.001],[O.k,O.s,j,O.po],[St,O.dz/9.4,O.l?0:O.g,0],O.sam?[.05*xt,.045*xt,.042*xt]:[.17*xt,.118*xt,.07*xt])}),gt.ok())},s.zeruj(),s.P=Et}}var hm=s=>new z(...s),po=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),wv=(s,t,e)=>{let n=1.8*(1-po(5.2,6.6,s));return[(t.og[0]+.86*n)/t.km+.5,.5-(t.og[1]+.5*n)/t.km,750+s*90,e>260&&e<2300&&.5+.5*Math.sin(e/90)>.35?Math.max(0,s-3.4)**1.1*1.17:0]},es={wulkan:{p:"wezuwiusz",n:"Wezuwiusz",la:40.79,lo:14.4,km:44,og:[2.05,-3.45],oh:3,L:4.3,L0:3.75,yaw:-2.1,pitch:.2,slon:[-.62,.42,.55],mgla:[.56,.66,.78],gora:[.07,.2,.5],gest:.0042},tsunami:{p:"lizbona",n:"Lizbona",la:38.67,lo:-9.24,km:30,og:[-.6,-.9],oh:0,L:4.13,L0:3.45,yaw:-2.2,pitch:.36,slon:[-.55,.5,.35],mgla:[.7,.77,.83],gora:[.16,.36,.66],gest:.0085},tornado:{p:"oklahoma",n:"R\xF3wniny Oklahomy",la:35.45,lo:-98.05,km:24,og:[0,0],oh:.3,L:3.3,L0:2.95,yaw:-1.2,pitch:.075,slon:[-.75,.3,.42],mgla:[.62,.6,.47],gora:[.13,.16,.17],gest:.035},wilki:{p:"yellowstone",n:"Dolina Lamar",zyc:1,lata:0,la:44.888,lo:-110.225,km:18,og:[.7,1.1],oh:.004,mi:.0035,L:1.86,L0:1.3,yaw:.92,pitch:.13,slon:[.85,.45,-.1],mgla:[.62,.71,.8],gora:[.13,.3,.6],gest:.045},ewolucja:{p:"daphne",n:"Daphne Major",zyc:1,rok:1e9,la:-.4225,lo:-90.3715,km:1.8,og:[-.165,-.03],oh:6e-5,mi:4e-5,L:-.27,L0:-.6,yaw:2.75,pitch:.13,slon:[-.55,.55,.5],mgla:[.66,.78,.87],gora:[.1,.3,.66],gest:.02}},Gr=`uniform vec3 slon,mgla,gora;uniform float burza;
vec3 niebo(vec3 d){float h=max(d.y,0.);vec3 c=mix(mgla,gora,1.-exp(-h*4.2));float s=max(dot(d,slon),0.);c+=vec3(1.,.72,.42)*(pow(s,7.)*.16+pow(s,90.)*.35)*(1.-burza*.6);if(burza>0.)c=mix(c,vec3(.75,.66,.42),burza*.5*exp(-h*14.)*smoothstep(-.4,.8,dot(normalize(d.xz+1e-5),normalize(slon.xz))));return c;}`,S2="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",w2=`uniform sampler2D W,S;uniform float km,przew;uniform bool warstwa;varying vec3 vP;varying vec2 vU;varying float vQ;
void main(){vU=uv;float z=texture2D(W,uv).r;float q=0.;vQ=0.;vec3 p=vec3((uv.x-.5)*km,z*.001*przew,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,T2=`precision highp float;uniform sampler2D W,Z,S;uniform float km,przew,gest,tryb,popiol,czas,kropW;uniform vec3 oko;uniform vec4 slad,wiatr;uniform vec2 slad2;varying vec3 vP;varying vec2 vU;${Gr}${qn}${Mn}
void main(){float e=1./kropW;float a=texture2D(W,vU+vec2(e,0.)).r-texture2D(W,vU-vec2(e,0.)).r,b=texture2D(W,vU+vec2(0.,e)).r-texture2D(W,vU-vec2(0.,e)).r;float sk=1./(2.*e*km*1000.)*(tryb>2.5?2.5:1.6)*przew;vec3 n=normalize(vec3(-a*sk,1.,b*sk));float z=texture2D(W,vU).r;
 float D=length(vP-oko);vec3 c=texture2D(Z,vU).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12)*1.75;vec2 m=vP.xz*1000.;
 float bl=smoothstep(9.,.6,D);c*=1.+bl*.55*(sz(m*.11)*.5+sz(m*.37)*.3+sz(m*.9)*.2-.5);
 if(tryb<1.5){vec4 s=texture2D(S,vU);float mok=smoothstep(.15,.6,s.a)*step(.5,z);c=mix(c,vec3(.13,.095,.06)*(.75+.5*sz(m*.02)),mok*.72);}
 else if(tryb<2.5){vec4 s=texture2D(S,vU);float d=smoothstep(.25,2.,s.a);vec3 pop=vec3(.2,.185,.17)*(.8+.4*sz(m*.006));c=mix(c,pop,d*.93);vec2 w=vP.xz-wiatr.xy;float al=dot(w,wiatr.zw),po=dot(w,vec2(-wiatr.w,wiatr.z));float op=popiol*exp(-pow(po/(3.5+max(al,0.)*.33),2.))*smoothstep(-6.-popiol*3.,3.,al);c=mix(c,vec3(.27,.26,.245),clamp(op,0.,.9)*(.75+.25*sz(m*.003)));
  float kr=length(w);c=mix(c,vec3(.12,.1,.09),smoothstep(1.1,.2,kr)*.7);}
 else{vec2 p=vP.xz-slad.xy,k=slad.zw-slad.xy;float L=max(length(k),1e-4);k/=L;float al=dot(p,k),po=abs(dot(p,vec2(-k.y,k.x))+(sz(vec2(al*3.,1.))-.5)*slad2.x*.9);float t=smoothstep(slad2.x*(1.25+.5*sz(m*.01)),slad2.x*.4,po)*step(0.,al)*smoothstep(L+slad2.x*.3,L-slad2.x*.3,al);c=mix(c,vec3(.2,.13,.075)*(.6+.8*sz(m*.05)),t*slad2.y);c*=.62;}
 float li=max(dot(n,slon),0.);float am=.42+.2*n.y;vec3 sw=tryb>2.5?vec3(.78,.76,.7):vec3(1.12,1.,.86);c=c*(li*sw*(tryb>2.5?.75:1.15)+am*mix(gora,vec3(.6),.6));
 float f=1.-exp(-pow(D*gest,1.5));c=mix(c,niebo(normalize(vec3(vP.x-oko.x,.02,vP.z-oko.z))),f);gl_FragColor=vec4(ton(c),1.);}`,A2=`precision highp float;uniform sampler2D W,S;uniform float km,przew,tryb,czas,kropS;varying vec3 vP;varying vec2 vU;varying float vH;varying float vB;${qn}
void main(){vU=uv;float z=texture2D(W,uv).r;vec4 s=texture2D(S,uv);float y;if(tryb<1.5){vH=s.r+max(-z,0.);y=(max(z,0.)+s.r)*.001*przew;if(vH<.12)y=z*.001*przew-.004;vB=0.;}
 else{vH=s.r;vec2 m=uv*km;float v=length(s.gb);float g=smoothstep(.05,5.,s.r);float n=sz3(vec3(m*.95,czas*.2))*.6+sz3(vec3(m*2.1,czas*.42))*.3+sz3(vec3(m*4.4,czas*.8))*.1;vB=n;y=max(z,0.)*.001+(pow(g,.6)*(.12+1.15*n*n)*(.5+min(v/55.,1.)*.6)-.012)*step(.02,s.r);if(s.r<.03)y=z*.001-.05;}
 vec3 p=vec3((uv.x-.5)*km,y,(.5-uv.y)*km);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,E2=`precision highp float;uniform sampler2D W,Z,S;uniform float km,przew,gest,tryb,czas,kropS;uniform vec3 oko;varying vec3 vP;varying vec2 vU;varying float vH,vB;${Gr}${qn}${Mn}
void main(){float D=length(vP-oko);vec3 v=normalize(oko-vP),c;float al=1.;
 if(tryb<1.5){if(vH<.14)discard;float e=1./kropS;vec4 s=texture2D(S,vU);float zz=texture2D(W,vU).r;
  float hx=texture2D(S,vU+vec2(e,0.)).r-texture2D(S,vU-vec2(e,0.)).r,hy=texture2D(S,vU+vec2(0.,e)).r-texture2D(S,vU-vec2(0.,e)).r;float sk=przew/(2.*e*km*1000.);vec2 m=vP.xz*1000.;
  float fal=smoothstep(26.,2.,D);vec2 r=vec2(sz(m*.035+czas*.5)-sz(m*.035+vec2(9.,czas*.4)),sz(m*.05-czas*.45)-sz(m*.05+vec2(czas*.6,4.)))*.05+vec2(sz(m*.16+czas)-.5,sz(m*.17-czas)-.5)*.05*fal;vec3 n=normalize(vec3(-hx*sk*9.+r.x,1.,hy*sk*9.+r.y));
  float ld=step(.5,zz),gl=clamp(vH/45.,0.,1.),pr=length(s.gb);vec3 zd=texture2D(Z,vU).rgb;float mul=max(ld,smoothstep(2.5,8.,pr)*.5);vec3 w=mix(mix(vec3(.02,.1,.12),vec3(.005,.03,.062),gl),zd*.9,.3*(1.-ld));w=mix(w,vec3(.17,.135,.085),mul*.8);
  float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 rf=niebo(reflect(-v,n)*vec3(1.,sign(reflect(-v,n).y),1.));c=w*(.55+.75*max(dot(n,slon),0.))*1.5;c=mix(c,rf,min(fr,.75));c+=vec3(1.,.86,.62)*pow(max(dot(n,normalize(v+slon)),0.),240.)*.9;
  float str=length(vec2(hx,hy))*sk*1000.;float plz=smoothstep(12.,2.,vH-s.r);float pn=smoothstep(9.,46.,str)*(.55+.5*plz)+smoothstep(5.,13.,pr)*.4+ld*smoothstep(1.2,.2,vH)*smoothstep(1.2,4.,pr)*.55;float t=fbm(m*vec2(.016,.016)+czas*.05)*.6+fbm(m*.075-czas*.12)*.4;pn=smoothstep(.55,1.,pn*.8+(t-.18)*.75)*smoothstep(.03,.4,pn);c=mix(c,vec3(.86,.88,.86),clamp(pn,0.,.95));
  if(s.r>0.&&ld<.5)c+=vec3(.025,.075,.075)*clamp(s.r/14.,0.,1.);al=mix(.94,smoothstep(.14,.9,vH)*.95,ld);}
 else{if(vH<.05)discard;vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.y<0.)n=-n;vec2 m=vP.xz;float d=sz3(vec3(m*22.,vP.y*20.-czas*1.2))*.6+sz3(vec3(m*51.,vP.y*40.))*.4;float li=dot(n,slon)*.5+.5;c=mix(vec3(.035,.03,.027),vec3(.27,.225,.185),li*li*(.3+.95*vB*vB)*(.5+.75*d));c+=vec3(1.,.25,.04)*smoothstep(1.9,.3,length(vP.xz-vec2(2.05,-3.45)))*.5*d;al=smoothstep(.05,1.2,vH);}
 float f=1.-exp(-pow(D*gest,1.5));c=mix(c,niebo(normalize(vec3(-v.x,.02,-v.z))),f);gl_FragColor=vec4(ton(c),al);}`,R2="varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",C2=`precision highp float;varying vec3 vP;uniform float km,gest,czas,tryb;uniform vec3 oko;${Gr}${qn}${Mn}
void main(){vec2 p=vP.xz;float r=max(abs(p.x),abs(p.y))/km;float n=fbm(p*.22+czas*.004);float a=smoothstep(.36,.485,r+(n-.5)*.16);if(a<.01)discard;float D=length(vP-oko);float g=fbm(p*.5+n*2.);vec3 c=mix(mgla*.82,vec3(1.,.98,.95)*(tryb>2.5?.5:1.02),g*1.1);vec3 v=normalize(vP-oko);c=mix(c,niebo(normalize(vec3(v.x,.02,v.z))),1.-exp(-pow(D*gest*.9,1.4)));gl_FragColor=vec4(ton(c),a);}`,P2=`precision highp float;varying vec2 vUv;uniform mat4 odw;uniform vec3 oko;uniform float czas,tryb;${Gr}${qn}${Mn}
void main(){vec4 q=odw*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w);vec3 c=niebo(d);if(d.y>0.){vec2 p=d.xz/(d.y+(tryb>2.5?.3:.09));float n=fbm(p*(tryb>2.5?.9:.55)+czas*.003);if(tryb<2.5){float a=smoothstep(.52,.8,n)*smoothstep(0.,.18,d.y)*.55;c=mix(c,vec3(1.,.97,.93)*(.8+.3*fbm(p*1.7)),a);}else{float a=smoothstep(.09,.24,d.y+(n-.5)*.12);vec3 ch=mix(vec3(.02,.027,.032),vec3(.11,.13,.135),n*n*1.6);c=mix(c,ch,a*.96);}}gl_FragColor=vec4(ton(c),1.);}`,I2=`precision highp float;precision highp sampler3D;varying vec2 vUv;uniform sampler2D gleb;uniform sampler3D szum;uniform mat4 odw,kamP;uniform vec3 oko;uniform float czas,tryb,gest,ziarno;uniform vec4 A,B,C1,D1;${Gr}${Mn}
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
 float al=1.-Tr;gl_FragColor=vec4(al>.001?ton(c/al)*al:vec3(0.),al);}`,z2=`attribute vec3 poz;attribute vec4 cechy;uniform vec4 slad;uniform vec2 slad2;uniform float czas,v,y0;varying vec3 vN,vP,vK;attribute vec3 kol;
void main(){vec2 k=slad.zw-slad.xy;float L=max(length(k),1e-4);k/=L;vec2 q=poz.xz-slad.xy;float al=dot(q,k),po=abs(dot(q,vec2(-k.y,k.x)));float w=v*min(1.,slad2.x/max(po,1e-3));float zn=smoothstep(-.02,.1,L-al)*step(0.,al)*smoothstep(cechy.w-4.,cechy.w+8.,w);float cs=cos(cechy.x),sn=sin(cechy.x);vec3 p=position*vec3(cechy.y,cechy.z,cechy.y);p.y*=1.-.93*zn;p.xz*=1.+zn*.5;p=vec3(p.x*cs-p.z*sn,p.y,p.x*sn+p.z*cs);
 float dd=length(poz.xz-slad.zw);float ugi=(1.-zn)*min(.6,v*.006*slad2.x/max(dd,slad2.x))*(1.+.3*sin(czas*9.+poz.x*40.));if(cechy.w<46.)p.xz+=normalize(vec2(-(poz.z-slad.w),poz.x-slad.z)+1e-5)*p.y*ugi;
 vN=vec3(normal.x*cs-normal.z*sn,normal.y,normal.x*sn+normal.z*cs);vK=mix(kol*(normal.y>.4?.75:1.),vec3(.2,.14,.09),zn*.8);vec3 P=p+poz;vP=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,L2=`precision highp float;varying vec3 vN,vP,vK;uniform vec3 oko;uniform float gest;${Gr}${Mn}void main(){vec3 n=normalize(vN);vec3 c=vK*(max(dot(n,slon),0.)*.95+.3+.15*n.y);float D=length(vP-oko);c=mix(c,niebo(normalize(vec3(vP.x-oko.x,.02,vP.z-oko.z))),1.-exp(-pow(D*gest,1.5)));gl_FragColor=vec4(ton(c),1.);}`,D2="attribute vec4 los;uniform vec4 slad;uniform vec2 slad2;uniform float czas,v,y0,px,zb;varying float vA;varying vec3 vK;void main(){float zy=fract(czas*(.035+.05*los.w)+los.x);float h=zy*zb*(.25+.75*los.y)*min(1.,v/95.);float r=slad2.x*(.35+los.z*1.9+h*.9);float a=los.x*40.+czas*v*.001/max(r,slad2.x)*1.4;vec3 p=vec3(slad.z+cos(a)*r,y0+h+.004,slad.w+sin(a)*r);vA=smoothstep(0.,.08,zy)*smoothstep(1.,.75,zy)*step(los.w,(v-24.)/70.);vK=mix(vec3(.16,.12,.09),vec3(.42,.38,.33),step(.72,los.y));vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*(.0035+.009*pow(los.w,5.))/-q.z,1.,14.);if(vA<.01)gl_Position=vec4(3.);}",Tv="precision mediump float;varying float vA;varying vec3 vK;void main(){vec2 p=gl_PointCoord*2.-1.;if(abs(p.x)+abs(p.y)*.7>1.)discard;gl_FragColor=vec4(vK,vA);}",N2="attribute vec4 los;uniform float czas,moc,px;uniform vec3 zr;varying vec3 vK;void main(){float T=1.6+los.x*2.6,t=fract(czas/T*.5+los.y)*T*2.;float vy=(.1+.3*los.z)*moc,a=los.w*6.2832,vr=(.012+.075*los.x)*moc;vec3 p=zr+vec3(cos(a)*vr*t,vy*t-.055*t*t,sin(a)*vr*t);vK=mix(vec3(1.,.72,.3),vec3(.85,.13,.02),smoothstep(0.,T*1.2,t))*step(.01,moc);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*.022/-q.z,1.5,7.);if(moc<.01||p.y<zr.y-.35)gl_Position=vec4(3.);}",U2=`precision highp float;varying vec2 vUv;uniform float moc,czas,asp;${qn}void main(){vec2 p=(vUv-.5)*vec2(asp,1.);float r=length(p);float n=fbm(p*3./(1.+czas*.0)+vec2(czas*.12,0.)),m=fbm(p*1.3-czas*.07+n);float a=clamp(moc*1.75-.75+(m-.45)*1.5*(1.-moc*.6)+moc*moc*.5,0.,1.);gl_FragColor=vec4(mix(vec3(.72,.77,.83),vec3(.97,.97,.96),n*.9+.25),a);}`;function Av(){let t=new Uint8Array(262144),e=12345,n=()=>(e=e*48271%2147483647)/2147483647,i=l=>{let c=new Float32Array(l**3*3);for(let h=0;h<c.length;h++)c[h]=n();return(h,f,u)=>{let d=h*l,p=f*l,v=u*l,g=d|0,m=p|0,_=v|0,M=9;for(let y=-1;y<2;y++)for(let T=-1;T<2;T++)for(let S=-1;S<2;S++){let x=(g+y+l)%l,b=(m+T+l)%l,C=(_+S+l)%l,E=((x*l+b)*l+C)*3,I=g+y+c[E]-d,U=m+T+c[E+1]-p,N=_+S+c[E+2]-v,V=I*I+U*U+N*N;V<M&&(M=V)}return 1-Math.min(1,Math.sqrt(M))}},r=i(4),a=i(8),o=i(15);for(let l=0,c=0;c<64;c++)for(let h=0;h<64;h++)for(let f=0;f<64;f++)t[l++]=255*Math.min(1,(r(f/64,h/64,c/64)*.58+a(f/64,h/64,c/64)*.28+o(f/64,h/64,c/64)*.14)*1.12);return t}var F2=()=>new Promise(s=>{let t=()=>s(Av());try{let e=URL.createObjectURL(new Blob([`postMessage((${Av})())`],{type:"text/javascript"})),n=new Worker(e);n.onmessage=i=>{s(i.data),n.terminate(),URL.revokeObjectURL(e)},n.onerror=t}catch{t()}});function k2(s){let e=new ps(s,64,64,64);return e.format=Ss,e.minFilter=e.magFilter=Fe,e.wrapS=e.wrapT=e.wrapR=Yi,e.unpackAlignment=1,e.needsUpdate=!0,e}var O2=s=>s.k==="ewolucja"?s.fok[1]+1e-5:-9;function Ev(s,t,e){let n=new en(42,1,.01,400),i=new fn(2,2),r=t?320:640,a=t?256:512,o={},l={k:null,sila:0,t:0,faza:0,info:{},blysk:0,tb:0},c,h,f,u=null,d=1,p=1,v=1,g=0,m=F2(),_=()=>new Promise(R=>setTimeout(R,30)),M=new fn(1,1,r-1,r-1),y=R=>Object.fromEntries(Object.entries(R).map(([F,W])=>[F,{value:W}])),T=(R,F,W={})=>{let ut=new Me(i,new Xe({vertexShader:S2,fragmentShader:R,uniforms:F,depthTest:!1,depthWrite:!1,...W}));ut.frustumCulled=!1;let dt=new tn;return dt.add(ut),dt.m=ut.material,dt},S=T("uniform sampler2D a;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(a,vUv).rgb,1.);}",y({a:null})),x=T("uniform sampler2D a;varying vec2 vUv;void main(){gl_FragColor=texture2D(a,vUv);}",y({a:null}),{transparent:!0,blending:Ys,blendSrc:Nr,blendDst:js}),b=T(U2,y({moc:0,czas:0,asp:1}),{transparent:!0}),C=async(R,F)=>{let W=await fetch(R);if(!W.ok)throw Error("Brak pliku "+R);return createImageBitmap(await W.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...F})};async function E(R){return o[R]?o[R]:o[R]=(async()=>{let F=es[R],[W,ut]=await Promise.all([C(`miejsca/${F.p}-w.webp`),C(`miejsca/${F.p}${t?"-m":""}.webp`,{imageOrientation:"flipY"})]),dt=W.width,zt=new OffscreenCanvas(dt,dt),$=zt.getContext("2d",{willReadFrequently:!0});$.drawImage(W,0,0);let lt=$.getImageData(0,0,dt,dt).data,yt=new Float32Array(dt*dt),It=new Uint16Array(dt*dt);for(let O=0;O<dt;O++)for(let j=0;j<dt;j++){let St=(O*dt+j)*4,xt=(lt[St]*256+lt[St+1])/65535*1800-200;yt[(dt-1-O)*dt+j]=xt,It[(dt-1-O)*dt+j]=qs.toHalfFloat(xt)}let gt=null,Et=null,Wt=null;if(F.zyc){gt=new Uint8Array(dt*dt);for(let St=0;St<dt;St++)for(let xt=0;xt<dt;xt++)gt[(dt-1-St)*dt+xt]=lt[(St*dt+xt)*4+2];Et=new Qe(gt,dt,dt,Ss),Et.minFilter=Et.magFilter=Fe,Et.needsUpdate=!0;let O=new OffscreenCanvas(1024,1024),j=O.getContext("2d",{willReadFrequently:!0});j.translate(0,1024),j.scale(1,-1),j.drawImage(ut,0,0,1024,1024),Wt={w:1024,d:j.getImageData(0,0,1024,1024).data}}let Ut=new Qe(It,dt,dt,Ss,Tn);Ut.minFilter=Ut.magFilter=Fe,Ut.needsUpdate=!0;let $t=new Ye(ut);$t.flipY=!1,$t.colorSpace=xn,$t.anisotropy=e,$t.generateMipmaps=!0,$t.minFilter=Hn,$t.needsUpdate=!0,s.initTexture($t),s.initTexture(Ut);let Nt=await m;c??=k2(Nt),s.initTexture(c),await _();let it=U(R,F,Ut,$t,yt,dt,{rz:Et,rzB:gt,zdj:Wt});await _();let B=(O,j)=>{s.setRenderTarget(j);let St=s.compileAsync(O,n);return s.setRenderTarget(null),St},J=it.p&&[it.p.m1,it.p.m2].map(O=>{let j=new tn;return j.add(new Me(i,O)),B(j,it.p.a)});return await Promise.all([B(it.niebo,h),B(it.s,h),B(it.s2,h),...it.obl?[B(it.obl,f)]:[],...J||[],B(S,null),B(x,null),B(b,null)]),await _(),it.w=yt,it.n=dt,G(it,0,[0,3,0]),Z(it,n),it})().catch(F=>{throw delete o[R],F})}let I=(R,F,W)=>{let ut=R.M,dt=Math.min(R.n-1,Math.max(0,Math.round((F/ut.km+.5)*R.n))),zt=Math.min(R.n-1,Math.max(0,Math.round((.5-W/ut.km)*R.n)));return Math.max(0,R.w[zt*R.n+dt])/1e3*R.przew};function U(R,F,W,ut,dt,zt,$){let lt={k:R,M:F,w:dt,n:zt,przew:R==="tsunami"?2:1,s:new tn,s2:new tn},yt={tsunami:1,wulkan:2,tornado:3}[R]||2,It={slon:hm(F.slon).normalize(),mgla:hm(F.mgla),gora:hm(F.gora),burza:R==="tornado"?1:0},gt=lt.wsp=y({...It,W,Z:ut,S:null,km:F.km,przew:lt.przew,gest:F.gest,tryb:yt,czas:0,oko:new z,popiol:0,kropW:zt,kropS:a,slad:new Ce,slad2:new _t(.1,1),wiatr:new Ce(F.og[0],F.og[1],.86,.5),odw:new me,v:0,y0:0,px:1,zb:.6,moc:0,zr:new z});lt.niebo=T(P2,gt),F.zyc&&(lt.rzB=$.rzB,Sv(lt,{M:F,wsp:gt,tel:t,NIEBO:Gr,rz:$.rz,zdj:$.zdj}),lt.t=lt.sim=lt.x=0,lt.sila=R==="ewolucja"?25:0);let Et=(B,J,O={})=>new Xe({vertexShader:B,fragmentShader:J,uniforms:gt,...O}),Wt=(B,J=lt.s)=>(B.frustumCulled=!1,J.add(B),B);if(R==="ewolucja")return lt;F.zyc||Wt(new Me(M,Et(w2,T2))),yt<3&&!F.zyc&&Wt(new Me(M,Et(A2,E2,{transparent:!0,side:$e})),lt.s2);let Ut=Wt(new Me(new fn(1,1,1,1).rotateX(-Math.PI/2),Et(R2,C2,{transparent:!0,depthWrite:!0})),lt.s2);if(Ut.scale.set(F.km*9,1,F.km*9),Ut.position.y=R==="wulkan"?.42:R==="tsunami"?.3:.5,lt.mg=Ut,F.zyc)return Ut.position.y=.4,Ut.renderOrder=-1,lt;let $t=B=>{let J=B;return()=>(J=J*48271%2147483647)/2147483647},Nt=$t(77),it=(B,J,O)=>{let j=new pe,St=new Float32Array(B*4).map(Nt);j.setAttribute("position",new he(new Float32Array(B*3),3)),j.setAttribute("los",new he(St,4)),Wt(new Gn(j,J),O)};if(yt===1&&(lt.p=new fo(s,a,F.km*1e3/a,W,{brzeg:!0,cfl:42,lim:26,man:.026})),yt===2){lt.p=new fo(s,a,F.km*1e3/a,W,{mokro:!1,g:5.2,cfl:105,lim:125,man:.014,mu:.025,zanik:.0015});let B=-1,[J,O]=F.og;for(let j=0;j<zt;j+=1)for(let St=0;St<zt;St++){let xt=((St+.5)/zt-.5)*F.km,tt=(.5-(j+.5)/zt)*F.km;Math.hypot(xt-J,tt-O)<1.6&&dt[j*zt+St]>B&&(B=dt[j*zt+St],lt.szcz=[xt,tt])}lt.y0=B/1e3-.12,gt.zr.value.set(J,lt.y0,O),it(t?500:1400,Et(N2,Tv.replace("varying float vA;","").replace("vA)","1.)"),{transparent:!0,blending:$i,depthWrite:!1}),lt.s2)}if(yt===3){let B=new gi(1,1,1).translate(0,.5,0),J=new xs(.5,1).translate(0,.55,0),O=(St,xt,tt)=>{let pt=new ri;pt.index=St.index,pt.setAttribute("position",St.attributes.position),pt.setAttribute("normal",St.attributes.normal);let Ft=new Float32Array(xt*3),D=new Float32Array(xt*4),re=new Float32Array(xt*3);for(let jt=0;jt<xt;jt++){let[fe,st,Y]=tt(jt);fe[1]=I(lt,fe[0],fe[2])-5e-4,Ft.set(fe,jt*3),D.set(st,jt*4),re.set(Y,jt*3)}pt.setAttribute("poz",new on(Ft,3)),pt.setAttribute("cechy",new on(D,4)),pt.setAttribute("kol",new on(re,3)),pt.instanceCount=xt,Wt(new Me(pt,Et(z2,L2)))},j=Array.from({length:150},()=>{let St=(Nt()-.5)*11,xt=(Nt()-.5)*7;return[St,xt,Nt()*6.28]});O(B,640,St=>{let xt=j[St%150],tt=Nt()*6.28,pt=.012+Nt()*.05,Ft=St<150?.016:.008+Nt()*.016,D=Nt();return[[xt[0]+Math.cos(tt)*pt,0,xt[1]+Math.sin(tt)*pt],[xt[2]+(Nt()<.5?0:1.571),Ft,.0055+Nt()*.004,50+Nt()*26],D<.35?[.8,.78,.72]:D<.6?[.55,.2,.14]:[.5,.5,.48]]}),O(J,t?1500:5200,St=>{let xt=j[St%150],tt=St<1500,pt=Nt()*6.28,Ft=.03+Nt()**2*.13,D=.007+Nt()*.009,re=.6+Nt()*.5;return[[tt?xt[0]+Math.cos(pt)*Ft:(Nt()-.5)*14,0,tt?xt[1]+Math.sin(pt)*Ft:Math.round((Nt()-.5)*11)*.805+(Nt()-.5)*.02],[pt,D,D*1.25,32+Nt()*13],[.055*re,.088*re,.032*re]]}),it(t?1500:5e3,Et(D2,Tv,{transparent:!0,depthWrite:!1}),lt.s2)}return yt>1&&(lt.obl=T(I2,{...gt,...y({gleb:null,szum:null,ziarno:0,A:new Ce,B:new Ce,C1:new Ce,D1:new Ce})},{defines:{KROKI:yt===3?t?44:84:t?44:96,...yt===3?{TORNADO:1}:{}}}),lt.obl.m.uniforms.szum.value=c),lt.t=0,lt.sim=0,lt.sila=0,lt.x=0,lt.wsp=gt,lt}function N(R){if(R.M.zyc)return R.t=0,R.zeruj();R.t=0,R.sim=0,R.popiol=0,R.hc=0,R.p?.zero(),R.info={},R.odczyt=null}function V(R,F){let W=o[R+"_"];l.zadana=F,W&&(W.sila=F)}function G(R,F,W){let ut=R.wsp,dt=R.k,zt=R.sila;if(R.x+=F,ut.czas.value=R.x,ut.oko.value.set(...W),l.blysk*=Math.exp(-F*9),R.M.zyc){R.t+=F,R.sim=1;let $=Math.hypot(W[0]-R.fok[0],W[1]-R.fok[1],W[2]-R.fok[2]);return ut.gest.value=R.M.gest*Math.min(1,7/Math.max($,.001)),R.krokZ(F)}if(dt==="tsunami"){let $=R.t>3400?0:58;R.sim=$;let lt=F*$;R.t+=lt,lt&&R.p.krok(lt,(yt,It)=>{yt.fala.value=zt,yt.tt.value=It},t?8:12),ut.S.value=R.p.tex}else if(dt==="wulkan"){R.sim=22,R.t+=F*22;let $=od(zt),lt=zt>2.2;R.hc+=((zt<.05?.3:$)*(1-Math.exp(-R.t/170))-R.hc)*Math.min(1,F*1.6),R.popiol=Math.min(1,(R.popiol||0)+F*Math.max(0,zt-2.5)*.012),ut.popiol.value=R.popiol,ut.moc.value=Math.min(1.5,zt*.3),R.p.krok(F*22,(Et,Wt)=>Et.zr.value.set(...wv(zt,R.M,Wt)),t?8:14),ut.S.value=R.p.tex;let yt=R.obl.m.uniforms,It=ut.wiatr.value,gt=Math.max(.5,R.hc*.2+(R.hc>7?Math.min(1.05,.2+(R.t/1100)**.6)*R.hc*.7:0));if(yt.A.value.set(R.M.og[0],R.M.og[1],R.hc,gt),yt.B.value.set(It.z*.75,It.w*.75,Math.min(1.2,zt*.3),Math.min(1,.16+zt*.4)),yt.D1.value.set(R.y0,R.x,0,0),zt>3.4&&Math.random()<F*(zt-2.8)*.55){l.blysk=1.6;let Et=R.hc*(.08+Math.random()*.55);yt.C1.value.set(R.M.og[0]+(Math.random()-.5)*Et*.25+It.z*Et*.1,R.y0+Et,R.M.og[1]+(Math.random()-.5)*Et*.25,0)}yt.C1.value.w=l.blysk}else{R.sim=1,R.t+=F;let $=150,lt=R.t%$/$,yt=-4.2+8.4*lt,It=R.obl.m.uniforms,gt=[yt,Math.sin(yt*.55)*.5+.2],Et=zt*po(0,.045,lt)*po(1,.965,lt),Wt=ld(zt)/1e3,Ut=[-4.2,Math.sin(-4.2*.55)*.5+.2];R.poz=gt,R.rc=Wt;let $t=I(R,...gt);R.y=R.y==null||!F?$t:R.y+($t-R.y)*Math.min(1,F*2),ut.y0.value=R.y,ut.slad.value.set(gt[0]-9*(gt[0]-Ut[0])/9,Ut[1]+(gt[1]-Ut[1])*0,gt[0],gt[1]),ut.slad2.value.set(Wt,Math.min(1,Math.max(0,(zt-30)/30))),ut.v.value=Et,It.A.value.set(gt[0],gt[1],Wt,Et),It.B.value.set(.62,Math.min(1.2,Math.max(0,Et-22)/55),-.16,.1),It.D1.value.set(R.y,0,0,0),Math.random()<F*.22&&(l.blysk=1.1,It.C1.value.set(gt[0]+(Math.random()-.5)*6,R.y+.9,gt[1]+(Math.random()-.5)*6,0)),It.C1.value.w=l.blysk}if(R.p&&R.x-(R.xo||0)>1.1&&!R.czyta&&F){R.xo=R.x,R.czyta=!0;let $=R.t;R.p.czytaj().then(lt=>{let yt=0,It=0,gt=0,Et=(R.M.km/a)**2;for(let Wt=2;Wt<a-2;Wt++)for(let Ut=2;Ut<a-2;Ut++){let $t=(Wt*a+Ut)*4,Nt=R.w[((Wt+.5)/a*R.n|0)*R.n+((Ut+.5)/a*R.n|0)];if(Nt>.5&&lt[$t+3]>.3){yt+=Et,dt==="tsunami"&&Nt+lt[$t]>It&&lt[$t]>.3&&(It=Nt+lt[$t]);let it=Math.hypot(((Ut+.5)/a-.5)*R.M.km-R.M.og[0],(.5-(Wt+.5)/a)*R.M.km-R.M.og[1]);it>gt&&(gt=it)}}if(R.info={km:yt,mx:Math.max(R.info.mx||0,It),dal:gt,t:$},dt==="wulkan")for(let[Wt,Ut,$t]of[["Pompeje",7.3,4.5],["Neapol",-11.8,-7]]){let Nt=Math.round((Ut/R.M.km+.5)*a),it=Math.round((.5-$t/R.M.km)*a),B=lt[(it*a+Nt)*4+3]>.3;R.dot??={},$<40&&(R.dot={}),B&&!R.dot[Wt]&&(R.dot[Wt]=$)}R.czyta=!1}).catch(()=>R.czyta=!1)}}function Z(R,F){let W=R.wsp;if(!h)return;R.wsp.px.value=p*v/(2*Math.tan(F.fov*Math.PI/360));let ut=new me().copy(F.projectionMatrix).invert();ut.premultiply(new me().makeRotationFromQuaternion(F.quaternion)),W.odw.value.copy(ut),s.setRenderTarget(h),s.clear(),s.render(R.niebo,F),s.render(R.s,F),R.s2.children.forEach((dt,zt)=>dt.renderOrder=zt),s.render(R.s2,F),R.obl&&(s.setRenderTarget(f),s.setClearColor(0,0),s.clear(),R.obl.m.uniforms.gleb.value=h.depthTexture,s.render(R.obl,F),s.setClearColor(0,1)),s.setRenderTarget(null),s.clear(),S.m.uniforms.a.value=h.texture,s.render(S,F),R.obl&&(x.m.uniforms.a.value=f.texture,s.render(x,F))}function q(R,F,W){d=R,p=F,v=W;let ut=Math.max(2,R*W|0),dt=Math.max(2,F*W|0);if(h&&h.width===ut&&h.height===dt)return;h?.dispose(),f?.dispose(),h=new Ke(ut,dt,{samples:t?2:4,depthTexture:new mi(ut,dt,Xn)});let zt=t?.42:.5;f=new Ke(Math.max(2,ut*zt|0),Math.max(2,dt*zt|0),{depthBuffer:!1}),b.m.uniforms.asp.value=R/F}return{rozgrzej:()=>Promise.all([b,S,x].map(R=>s.compileAsync(R,n))),zrodlo:wv,MIEJSCA:es,st:l,cam:n,welon:b,rozmiar:q,wczytaj:E,wys:I,zeruj:N,rysuj:Z,ruszaj:G,obiekt:R=>u?.k===R?u:null,ustawAkt:R=>{u=R},get akt(){return u},Plyn:fo,T:Br,klatka(R,F,W,ut,dt,zt,$){u=R;let lt=R.M,yt=10**(W-3),It=R.k==="tornado"&&R.poz?R.poz:lt.og,gt=dt+(1.36-dt)*po(lt.L+.35,5.45,W);if(R.k==="tornado"){R.kx=R.kx??It[0];let B=Math.min(1,F*1.2)||1;Math.abs(It[0]-R.kx)>2&&(R.kx=It[0],R.kz=It[1]),R.kx+=(It[0]-R.kx)*B,R.kz=(R.kz??It[1])+(It[1]-(R.kz??It[1]))*B}let Et=R.k==="tornado"?R.kx:It[0],Wt=R.k==="tornado"?R.kz:It[1],Ut=lt.zyc?R.fok[1]+lt.oh*(1-po(lt.L+.3,5.4,W)):I(R,Et,Wt)*(R.k==="wulkan"?.3:1)+lt.oh*(1-po(lt.L+.3,5.4,W))*(R.k==="wulkan"?.45+.55*Math.min(1,(R.hc||0)/26):1),$t=Math.cos(gt),Nt=[Et+yt*$t*Math.cos(ut),Ut+yt*Math.sin(gt),Wt-yt*$t*Math.sin(ut)];R.k==="tornado"&&(Nt[1]=Math.max(Nt[1]-lt.oh*.8,0));let it=lt.zyc?Math.max(R.wysB(Nt[0],Nt[2])+lt.mi,O2(R)):I(R,Nt[0],Nt[2])+(R.k==="tornado"?.035:.16);Nt[1]<it&&(Nt[1]=it),G(R,F,Nt),n.fov=zt,n.aspect=d/p,n.position.set(...Nt),n.up.set(0,1,0),gt>1.3&&n.up.set(-Math.cos(ut)*.3,1,Math.sin(ut)*.3).normalize(),n.lookAt(Et,Ut,Wt),n.near=lt.zyc?Math.min(.05,yt*.06):R.k==="tornado"?.012:.05,n.far=Math.max(400,yt*4),$[0]||$[1]?n.setViewOffset(d,p,-$[0]*d,-$[1]*p,d,p):n.clearViewOffset(),n.updateProjectionMatrix(),n.updateMatrixWorld(),n.position.set(...Nt),Z(R,n)},rzut(R,F,W){let ut=new z(R,F,W).project(n);return ut.z>1||ut.z<-1?null:[(ut.x*.5+.5)*d,(.5-ut.y*.5)*p,1]},welonRys(R,F){b.m.uniforms.moc.value=R,b.m.uniforms.czas.value=F,s.render(b,n)}}}var B2=s=>1950+s*5,Rv=Math.log(.001),G2=Math.log(2e6),V2=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),um=s=>{let t=Math.exp(Rv+s/65535*(G2-Rv));return t<.00101?0:t},Cv=(()=>{let s=Array.from({length:21},(e,n)=>.07*Math.exp(-n/2.2)+.26*Math.exp(-(((n-5)/2)**2))+.02*Math.exp(-(((n-9)/5)**2))),t=s.reduce((e,n)=>e+n);return s.map(e=>e/t)})();function Pv(s,t){let e=s.length/651,n=Float64Array.from(s,um);return{n:e,P:n,W:t,p:(i,r,a)=>n[(i*31+r)*21+a],tfr:(i,r)=>t[(i*31+r)*4],mac:(i,r)=>t[(i*31+r)*4+1],mig:(i,r)=>t[(i*31+r)*4+2]}}function qf(s,t,e={}){let n=s.P.slice(t*31*21,(t+1)*31*21),i=n.slice();if(e.tfr==null&&e.dTfr==null&&e.mig==null)return n;for(let r=15;r<30;r++){let a=r*21,o=a+21,l=V2(2025,2035,B2(r)+2.5),c=s.mig(t,r)*5,h=e.mig!=null?c+(e.mig*5-c)*l:c,f=m=>Cv[m]+(m===1?Cv[0]*.5:0);for(let m=1;m<21;m++){let _=m<20?i[a+m-1]:i[a+21-2]+i[a+21-1],M=m<20?n[a+m-1]:n[a+21-2]+n[a+21-1],y=_>0?Math.max(0,i[o+m]-c*f(m)):0,T=i[o+m]-y;n[o+m]=Math.max(0,(_>0?M*y/_:0)+T+(h-c)*f(m))}let u=(s.mac(t,r)-2.5)/5,d=0,p=0;for(let m=3;m<10;m++){let _=Math.exp(-(((m-u)/1.13)**2)/2);d+=_*(i[a+m]+i[o+m]),p+=_*(n[a+m]+n[o+m])}let v=s.tfr(t,r),g=e.dTfr!=null?v+e.dTfr*(e.odRazu?Math.min(1,.5+(r-15)*.3):l):e.tfr!=null?v+(e.tfr-v)*l:v;n[o]=d>0?i[o]*(p/d)*(g/v):0}return n}var mo=(s,t)=>{let e=0;for(let n=0;n<21;n++)e+=s[t*21+n];return e};function Iv(s,t){let e=t*21,n=mo(s,t),i=0,r=0,a=0,o=0,l=0;for(let c=0;c<21;c++){let h=s[e+c];c>12?i+=h:c>3?r+=h:a+=h,o<n/2&&o+h>=n/2&&(l=(c+(n/2-o)/h)*5),o+=h}return{razem:n,starsi:i/n,naSeniora:r/i,mlodzi:a/n,mediana:l}}var fm=(s,t)=>{let e=Math.min(29.9999,Math.max(0,(t-1950)/5)),n=e|0,i=mo(s,n),r=mo(s,n+1);return i+(r-i)*(e-n)};var Yc=Math.PI/180,oi=(s,t)=>[Math.cos(s*Yc)*Math.cos(t*Yc),Math.sin(s*Yc),-Math.cos(s*Yc)*Math.sin(t*Yc)];var Zc=(s,t,e)=>{let n=Math.acos(Math.max(-1,Math.min(1,s[0]*t[0]+s[1]*t[1]+s[2]*t[2]))),i=Math.sin(n);if(i<1e-7)return s;let r=Math.sin((1-e)*n)/i,a=Math.sin(e*n)/i;return[0,1,2].map(o=>s[o]*r+t[o]*a)};function zv(s,t,e){let n=Array(s).fill(1/0),i=Array(s).fill(-1),r=Array(s).fill(!1);for(n[e]=0;;){let a=-1;for(let o=0;o<s;o++)!r[o]&&n[o]<1/0&&(a<0||n[o]<n[a])&&(a=o);if(a<0)return{D:n,P:i};r[a]=!0;for(let[o,l,c]of t[a])n[a]+l<n[o]&&(n[o]=n[a]+l,i[o]=[a,c])}}var Lv=s=>2*s/204+4;var X2=`uniform vec2 ekran;uniform float grub,moc,prog,czas,fala;attribute vec3 a,b;attribute vec4 kol;attribute vec2 inf;varying vec4 vK;varying float vU,vB;
void main(){vK=kol;vU=inf.x+position.x*.02;vB=position.y;mat4 M=projectionMatrix*modelViewMatrix;vec4 A=M*vec4(a,1.),B=M*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*ekran;d=length(d)>1e-4?normalize(d):vec2(1.,0.);vec4 p=mix(A,B,position.x);p.xy+=vec2(-d.y,d.x)*position.y*grub/ekran*p.w;gl_Position=p;if(inf.y<prog||kol.a<=0.)gl_Position=vec4(3.);}`,q2="precision mediump float;uniform float moc,czas,fala;varying vec4 vK;varying float vU,vB;void main(){float f=fala>0.?.55+2.2*pow(fract(vU*.32-czas*.22),14.):1.;gl_FragColor=vec4(vK.rgb*f,vK.a*moc*(1.-vB*vB*.4));}",Y2=`uniform sampler2D fk;uniform float moc,jest;attribute vec3 n;attribute vec2 dane;varying vec3 vK;
void main(){vec4 f=texelFetch(fk,ivec2(int(dane.y+.5),0),0);float p=dane.x*f.r;vec3 e=normalize(vec3(n.z,0.,-n.x)+1e-6),q=cross(n,e);float h=.00042*pow(max(p,0.),.6)*moc;float s=.0021*smoothstep(0.,.4,p);vec3 P=n*(1.0005+h*position.y)+(e*position.x+q*position.z)*s*(1.+h*position.y);
 float z=log2(max(f.g,.01));vec3 k=vec3(1.,.70,.10);k=z<0.?mix(k,vec3(.12,.42,1.),clamp(-z*1.25,0.,1.)):mix(k,vec3(1.,.10,.05),clamp(z*.72,0.,1.));float gl=.34+.66*pow(position.y,.8);gl*=mix(1.,normal.x+normal.z>.5?.72:normal.y>.5?1.25:1.,.8);gl*=mix(.42+.58*f.b,1.,1.-jest);vK=k*gl;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);if(p<=.02||moc<.01)gl_Position=vec4(3.);}`,Z2="uniform float czas,moc,prog,px,wys;attribute vec3 a,b;attribute vec4 los;varying float vA;void main(){float w=acos(clamp(dot(a,b),-1.,1.)),t=fract(los.x+czas*.0235*los.y/max(w,.02)),s=max(sin(w),1e-4);vec3 p=(a*sin((1.-t)*w)+b*sin(t*w))/s;p=normalize(p)*(1.0015+(.006+.05*w/3.14)*4.*t*(1.-t));vA=smoothstep(0.,.04,t)*smoothstep(1.,.96,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=los.w*px;if(los.z<prog)gl_Position=vec4(3.);}",j2="uniform float px,moc;attribute vec4 kol;attribute float roz;varying vec4 vK;void main(){vK=kol;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=roz*px;if(kol.a<=0.)gl_Position=vec4(3.);}",K2="precision mediump float;uniform float moc;varying vec4 vK;void main(){float r=length(gl_PointCoord*2.-1.);float a=smoothstep(1.,.7,r);if(a<.02)discard;gl_FragColor=vec4(vK.rgb,vK.a*a*moc);}",jf=[["suez","Suez",30.5,32.45],["panama","Panama",9,-79.7],["malakka","Malakka",3,100.9],["gibraltar","Gibraltar",35.95,-5.5],["ormuz","Ormuz",26.4,56.3]],dm=[["Szanghaj","Gda\u0144sk",[31,122.3],[54.5,18.9]],["Szanghaj","Rotterdam",[31,122.3],[52,3.9]],["Szanghaj","Nowy Jork",[31,122.3],[40.4,-73.8]],["Zatoka Perska","Rotterdam",[27,50.4],[52,3.9]],["Szanghaj","Los Angeles",[31,122.3],[33.7,-118.4]],["Santos","Szanghaj",[-24.2,-46.2],[31,122.3]],["Houston","Tokio",[29.2,-94.5],[35.1,139.8]],["Bombaj","Pireus",[18.9,72.6],[37.8,23.5]]],Dv=[["Morze Czerwone",21,38.2],["P\xF3\u0142nocny Atlantyk",46,-35],["Po\u0142udniowy Atlantyk",-6,-27],["Pacyfik",36,180],["Cie\u015Bnina Luzon",20.6,120.8]],$2=[["Warszawa","Nowy Jork"],["Warszawa","Bombaj"],["Nowy Jork","Tokio"],["S\xE3o Paulo","Kapsztad"],["Singapur","Tokio"]],Nv=25.93,Yf=[1,.77,.14],Zf=[1,.2,.1],pm=[.96,.93,.86];function Uv(s,t,e){let n=new zi,i={tryb:null,moc:{ludzie:0,loty:0,statki:0,kable:0},t:0,prog:0,mapa:0},r={value:new _t(1,1)},a={value:0},o=null,l=null,c=M=>Object.fromEntries(Object.entries(M).map(([y,T])=>[y,{value:T}])),h=(M,y,T=5)=>(M.frustumCulled=!1,M.renderOrder=T,M.userData.k=y,n.add(M),M),f=new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]);function u(M,y,T,S={}){let x=new ri;x.setAttribute("position",new he(f,3)),x.setIndex([0,1,2,0,2,3]);for(let[I,U]of[["a",3],["b",3],["kol",4],["inf",2]])x.setAttribute(I,new on(new Float32Array(M*U),U));x.instanceCount=0;let b=h(new Me(x,new Xe({vertexShader:X2,fragmentShader:q2,uniforms:{...c({grub:T,moc:0,prog:0,fala:S.fala?1:0}),ekran:r,czas:a},transparent:!0,depthWrite:!1,side:$e,blending:S.dodaj?$i:bs})),y,S.ro),C=0,E=x.attributes;return b.grub=T,b.zero=()=>{C=0,x.instanceCount=0},b.dodaj=(I,U,N,V=0,G=1e6)=>{C>=M||(E.a.array.set(I,C*3),E.b.array.set(U,C*3),E.kol.array.set(N,C*4),E.inf.array[C*2]=V,E.inf.array[C*2+1]=G,x.instanceCount=++C)},b.gotowe=()=>{for(let I in E)E[I].needsUpdate=!0},b.dopisz=I=>{for(let U in E){let N=E[U].itemSize;E[U].addUpdateRange(I*N,(C-I)*N),E[U].needsUpdate=!0}},Object.defineProperty(b,"ile",{get:()=>C}),b}function d(M,y,T=7){let S=new pe;for(let[b,C]of[["position",3],["kol",4],["roz",1]])S.setAttribute(b,new he(new Float32Array(M*C),C));let x=h(new Gn(S,new Xe({vertexShader:j2,fragmentShader:K2,uniforms:c({px:1,moc:0}),transparent:!0,depthWrite:!1})),y,T);return x.ustaw=(b,C,E,I,U=1.002)=>{S.attributes.position.array.set(C.map(N=>N*U),b*3),S.attributes.kol.array.set(E,b*4),S.attributes.roz.array[b]=I},x.gotowe=()=>{for(let b in S.attributes)S.attributes[b].needsUpdate=!0},x}let p=(M,y)=>M.map(T=>T*y),v=()=>new Promise(M=>setTimeout(M,0)),g=(M,y=1.0013)=>{let T=[],S=[];for(let x=0;x<M.length;x+=2)M[x]===32767?(T.push([S,M[x+1]]),S=[]):S.push(oi(M[x]/360,M[x+1]/180));return T};async function m(){return l??=(async()=>{let M=async(L,Q)=>{let bt=await fetch("ludzie/"+L);if(!bt.ok)throw Error("Brak pliku "+L);return Q==="j"?bt.json():bt.arrayBuffer()},y=(L,Q)=>new Q(L),[T,S,x,b,C,E,I,U,N,V,G,Z,q,R]=await Promise.all([M("wiek.bin"),M("wsk.bin"),M("kraje.json","j"),M("komorki.bin"),M("granice.bin"),M("granice.json","j"),M("woda.json","j"),M("loty.bin"),M("lotniska.json","j"),M("kable.bin"),M("kable.json","j"),M("szlaki.bin"),M("porty.json","j"),fetch("ludzie/kraje.png").then(L=>L.blob()).then(L=>createImageBitmap(L,{colorSpaceConversion:"none"}))]),F=Pv(y(T,Uint16Array),y(S,Float32Array)),W={D:F,kraje:x};{let L=new OffscreenCanvas(R.width,R.height),Q=L.getContext("2d",{willReadFrequently:!0});Q.drawImage(R,0,0);let bt=Q.getImageData(0,0,R.width,R.height).data;W.kto=(wt,Kt)=>{for(let kt=0;kt<5;kt++)for(let ge=-kt;ge<=kt;ge++)for(let Ot=-kt;Ot<=kt;Ot++){if(Math.max(Math.abs(ge),Math.abs(Ot))!==kt)continue;let xe=Math.min(R.height-1,Math.max(0,(90-wt)/180*R.height+ge|0)),Ee=(((Kt+180)/360*R.width+Ot|0)+R.width)%R.width,we=bt[(xe*R.width+Ee)*4];if(we)return we-1}return-1}}let ut=b.byteLength/7,dt=new Int16Array(b,0,ut),zt=new Int16Array(b,ut*2,ut),$=new Uint16Array(b,ut*4,ut),lt=new Uint8Array(b,ut*6,ut),yt=t?Math.min(16e3,ut):ut,It=new gi(2,1,2).translate(0,.5,0),gt=new ri,Et=new Float32Array(yt*3),Wt=new Float32Array(yt*2);for(let L=0;L<yt;L++)Et.set(oi(dt[L]/360,zt[L]/180),L*3),Wt[L*2]=um($[L]),Wt[L*2+1]=lt[L];gt.setAttribute("position",It.attributes.position),gt.setAttribute("normal",It.attributes.normal),gt.setIndex(Array.from(It.index.array).filter((L,Q)=>Q<18||Q>=24)),gt.setAttribute("n",new on(Et,3)),gt.setAttribute("dane",new on(Wt,2)),gt.instanceCount=yt;let Ut=new Qe(new Float32Array(256*4),256,1,hn,rn);W.fk=Ut,W.slupy=h(new Me(gt,new Xe({vertexShader:Y2,fragmentShader:"precision mediump float;varying vec3 vK;void main(){gl_FragColor=vec4(vK,1.);}",uniforms:c({fk:Ut,moc:0,jest:0})})),"ludzie",2),await v();let $t=new Int16Array(C),Nt=[];{let L=null;for(let Q=0;Q<$t.length;Q+=2){if($t[Q]===32767){L=null;continue}let bt=oi($t[Q+1]/360,$t[Q]/180);L&&Nt.push([L,bt,Q/2]),L=bt}}let it=u(Nt.length,"mapa",.8,{ro:1});for(let[L,Q]of Nt)it.dodaj(p(L,1.0011),p(Q,1.0011),[...pm,.34]);it.gotowe();let B=u(6e3,"ludzie",t?1.6:2.2,{ro:6});W.zaznacz=L=>{B.zero();let Q=E[L];if(L>=0&&Q)for(let[bt,wt,Kt]of Nt)Kt>=Q[0]&&Kt<Q[1]&&B.dodaj(p(bt,1.0016),p(wt,1.0016),[1,1,1,.95]);B.gotowe()},await v();let J=new Uint16Array(U,0,2),O=J[0],j=J[1],St=new Int16Array(U,4,O*2),xt=new Uint16Array(U,4+O*4,j*2),tt=new Uint8Array(U,4+O*4+j*4,j),pt=Array.from({length:O},(L,Q)=>oi(St[Q*2]/360,St[Q*2+1]/180)),Ft=t?2600:9e3,D=t?9:14,re=u(Ft*D,"loty",t?.8:.75,{dodaj:!0,ro:5});for(let L=0;L<Ft;L++){let Q=pt[xt[L*2]],bt=pt[xt[L*2+1]],wt=Math.acos(Math.max(-1,Math.min(1,Q[0]*bt[0]+Q[1]*bt[1]+Q[2]*bt[2]))),Kt=Ot=>p(Zc(Q,bt,Ot),1.0015+(.006+.05*wt/3.14)*4*Ot*(1-Ot)),kt=(t?.16:.085)+Math.min(.1,tt[L]*.008),ge=Kt(0);for(let Ot=1;Ot<=D;Ot++){let xe=Kt(Ot/D);re.dodaj(ge,xe,[1,.62,.16,kt],0,Math.min(xt[L*2],xt[L*2+1])),ge=xe}}re.gotowe(),W.luki=re,await v();{let L=t?2600:9500,Q=new pe,bt=new Float32Array(L*3),wt=new Float32Array(L*3),Kt=new Float32Array(L*4);for(let kt=0;kt<L;kt++){let ge=kt<j?kt:Math.random()*3e3|0,Ot=Math.random()<.5?0:1,xe=xt[ge*2+Ot],Ee=xt[ge*2+1-Ot];bt.set(pt[xe],kt*3),wt.set(pt[Ee],kt*3),Kt.set([Math.random(),.92+Math.random()*.16,Math.min(xe,Ee),1.5+Math.random()*.9],kt*4)}Q.setAttribute("position",new he(bt,3)),Q.setAttribute("a",new he(bt,3)),Q.setAttribute("b",new he(wt,3)),Q.setAttribute("los",new he(Kt,4)),W.sam=h(new Gn(Q,new Xe({vertexShader:Z2,fragmentShader:"precision mediump float;uniform float moc;varying float vA;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(1.,.97,.88,vA*moc*smoothstep(1.,.5,r));}",uniforms:{...c({moc:0,prog:0,px:1}),czas:a},transparent:!0,depthWrite:!1})),"loty",6)}let jt=d(O,"loty");W.lotn=L=>{for(let Q=0;Q<O;Q++)jt.ustaw(Q,pt[Q],Q<L?[...Zf,1]:[...Yf,Q<120?.95:.5],Q<L?8:Q<40?5:Q<300?3.2:1.8,Q<L?1.004:1.002);jt.gotowe(),W.luki.material.uniforms.prog.value=W.sam.material.uniforms.prog.value=L},W.lotn(0),W.LV=St,W.nazL=N;let fe=Array.from({length:O},()=>[]);for(let L=0;L<j;L++)fe[xt[L*2]].push(xt[L*2+1]),fe[xt[L*2+1]].push(xt[L*2]);let st=N.at(-1)[1],Y={};W.siecLotow=L=>Y[L]??=(()=>{let Q=0;for(let Ot=0;Ot<j;Ot++)Math.min(xt[Ot*2],xt[Ot*2+1])>=L&&Q++;let bt=new Int32Array(O).fill(-1),wt=(Ot,xe,Ee)=>{let we=[Ot];bt[Ot]=0,xe[Ot]=1;let Re=0;for(let Le=0;Le<we.length;Le++)for(let A of fe[we[Le]])A>=L&&!xe[A]&&(xe[A]=1,bt[A]=bt[we[Le]]+1,Ee&&(Re+=bt[A]),we.push(A));return[we.length,Re/Math.max(1,we.length-1)]},Kt=new Uint8Array(O),kt=0;for(let Ot=L;Ot<O;Ot++)Kt[Ot]||(kt=Math.max(kt,wt(Ot,Kt)[0]));let ge=st>=L?wt(st,new Uint8Array(O),1):null;return{strata:1-Q/j,odciete:O-L-kt,waw:ge&&{ile:ge[0]-1,sr:ge[1]}}})(),await v();let Mt=g(new Int16Array(Z)),Bt=Mt.reduce((L,Q)=>L+Q[0].length,0),P=u(Bt,"statki",.8,{ro:3});for(let[L,Q]of Mt)for(let bt=1;bt<L.length;bt++)P.dodaj(p(L[bt-1],1.0012),p(L[bt],1.0012),[.5,.72,.85,[.34,.2,.12][Q]]);P.gotowe();let w=d(q.length,"statki",4);q.forEach(([L,Q,bt],wt)=>w.ustaw(wt,oi(L,Q),[.62,.8,.9,.75],bt<5?3.4:2.2)),w.gotowe();let X=new Worker("trasy.js"),vt=new Map,mt=0;X.onmessage=({data:{id:L,t:Q}})=>{vt.get(L)[0](Q),vt.delete(L)},X.onerror=L=>{for(let Q of vt.values())Q[1](Error("Trasy: "+L.message));vt.clear()},X.postMessage({wod:I});let Ct=u(6e3,"statki",t?2:2.6,{ro:6}),Pt=u(6e3,"statki",t?1:1.3,{ro:5}),ct=d(500,"statki",8),ht=d(5,"statki",9),et={};W.dni=L=>L/Nv/24;let Qt=[],k=0,at=[],Rt=(L,Q,bt)=>et[L+"|"+Q.join()+bt]??=new Promise((wt,Kt)=>{vt.set(++mt,[wt,Kt]),X.postMessage({id:mt,A:dm[L][2],Z:dm[L][3],zamk:Q,arktyka:bt})}),Lt=(L,Q)=>Promise.all(dm.map((bt,wt)=>Rt(wt,L,Q)));at.push(...await Lt([],!1)),W.bazaR=at,W.statki=async L=>{let Q=++k,bt=await Lt(jf.filter((wt,Kt)=>L>>Kt&1).map(wt=>wt[0]),!!(L&32));if(Q===k)return Qt=bt,Ct.zero(),Pt.zero(),bt.forEach((wt,Kt)=>{let kt=!wt||Math.abs(wt.km-at[Kt].km)>60,ge=(Ot,xe,Ee)=>{let we=xe.map(Le=>oi(...Le)),Re=0;for(let Le=1;Le<we.length;Le++)Ot===Pt&&Le%2||Ot.dodaj(p(we[Le-1],1.0018),p(we[Le],1.0018),Ee,Re+=.1)};kt&&ge(Pt,at[Kt].p,[...pm,.55]),wt&&ge(Ct,wt.p,kt?[...Zf,1]:[...Yf,.9])}),Ct.gotowe(),Pt.gotowe(),jf.forEach(([,,wt,Kt],kt)=>ht.ustaw(kt,oi(wt,Kt),L>>kt&1?[...Zf,1]:[...Yf,1],L>>kt&1?15:10,1.003)),ht.gotowe(),W.wynikR=bt,bt},W.plyn=L=>{let Q=0;for(let bt of Qt){if(!bt)continue;bt.w??=bt.p.map(kt=>oi(...kt));let wt=bt.w.length-1,Kt=Math.max(2,Math.round(bt.km/1500));for(let kt=0;kt<Kt&&Q<500;kt++,Q++){let ge=(kt/Kt+L*Nv*12/bt.km)%1*wt,Ot=Math.min(wt-1,ge|0);ct.ustaw(Q,Zc(bt.w[Ot],bt.w[Ot+1],ge-Ot),[1,1,1,1],5,1.0024)}}for(;Q<500;Q++)ct.ustaw(Q,[0,1,0],[0,0,0,0],0);ct.gotowe()},await W.statki(0),Lt(["suez"],!1).catch(()=>0);let Dt=g(new Int16Array(V)),Gt=Dt.reduce((L,Q)=>L+Q[0].length,0),de=u(Gt,"kable",t?1.3:1.5,{fala:!0,ro:5}),At=d(G.wezly.length,"kable"),ve=u(3e3,"kable",t?2.6:3.4,{ro:6,fala:!0}),oe=d(Dv.length,"kable",9),Xt=G.kr.filter(L=>L[3]>=0),Te=L=>G.wezly.findIndex(Q=>Q[0]===L);G.wezly.forEach((L,Q)=>At.ustaw(Q,oi(L[1],L[2]),Q<G.ile?[...pm,.95]:[1,1,1,0],4.5)),At.gotowe();let qe=null;W.systemy=G.nazwy.length;let An=[[1,.72,.16],[.35,.8,1],[1,.45,.3],[.62,.95,.6],[.93,.9,.82]];W.kable=L=>{de.zero(),ve.zero();let Q=0,bt=new Set;Dt.forEach(([Ot],xe)=>{let[,,,Ee,we]=Xt[xe],Re=!!(we&L);Re&&(Q++,bt.add(Ee));let Le=xe*.37;for(let A=1;A<Ot.length;A++)de.dodaj(p(Ot[A-1],1.0014+Ee%9*1e-4),p(Ot[A],1.0014+Ee%9*1e-4),Re?[.75,.1,.06,.5]:[...An[Ee%5],.8],Le+=.02)});let wt=G.wezly.map(()=>[]);G.kr.forEach(([Ot,xe,Ee,,we],Re)=>{we&L||(wt[Ot].push([xe,Ee,Re]),wt[xe].push([Ot,Ee,Re]))});let Kt=$2.map(([Ot,xe])=>{let{D:Ee,P:we}=zv(G.wezly.length,wt,Te(Ot)),Re=Te(xe);if(!isFinite(Ee[Re]))return null;let Le=[];for(let A=Re;we[A]!==-1;A=we[A][0])Le.push(we[A][1]);return{ms:Lv(Ee[Re]),kr:Le}});qe??=Kt;let kt=new Set(Kt.flatMap((Ot,xe)=>Ot&&Math.abs(Ot.ms-qe[xe].ms)>1?Ot.kr:[])),ge=-1;return G.kr.forEach((Ot,xe)=>{if(Ot[3]>=0&&ge++,!!kt.has(xe))if(Ot[3]>=0){let Ee=Dt[ge][0],we=0;for(let Re=1;Re<Ee.length;Re++)ve.dodaj(p(Ee[Re-1],1.0028),p(Ee[Re],1.0028),[1,1,1,.95],we+=.02)}else{let Ee=oi(...G.wezly[Ot[0]].slice(1)),we=oi(...G.wezly[Ot[1]].slice(1)),Re=16;for(let Le=0;Le<Re;Le++)ve.dodaj(p(Zc(Ee,we,Le/Re),1.0028),p(Zc(Ee,we,(Le+1)/Re),1.0028),[1,1,1,.7],Le*.02)}}),de.gotowe(),ve.gotowe(),Dv.forEach(([,Ot,xe],Ee)=>oe.ustaw(Ee,oi(Ot,xe),L>>Ee&1?[...Zf,1]:[...Yf,0],16,1.004)),oe.gotowe(),{wyn:Kt,baza:qe,systemy:bt.size,odcinki:Q}},W.kable(0);let Es=F.n,Jn=Array.from({length:Es},(L,Q)=>qf(F,Q)),sr=L=>{let Q=new Float64Array(651);for(let bt of L)for(let wt=0;wt<Q.length;wt++)Q[wt]+=bt[wt];return Q},Hr=sr(Jn),Wr=Jn.map(L=>mo(L,15)),On=Jn;W.ONZ=L=>L<0?Hr:Jn[L],W.licz=(L,Q,bt)=>Q==null&&bt==null?(On=Jn,W.ONZ(L)):L<0?(On=Jn.map((wt,Kt)=>qf(F,Kt,{tfr:Q})),sr(On)):(On=Jn.slice(),On[L]=qf(F,L,{tfr:Q,mig:bt})),W.rok=(L,Q)=>{let bt=Ut.image.data;for(let wt=0;wt<Es;wt++){let Kt=fm(On[wt],L)/Wr[wt];bt[wt*4]=Kt,bt[wt*4+1]=Kt,bt[wt*4+2]=Q===wt?1:0}Ut.needsUpdate=!0,W.slupy.material.uniforms.jest.value=Q>=0?1:0},W.rok(2025,-1);for(let L of n.children)L.visible=!0;let rt=n.visible;return n.visible=!0,await e?.(n),n.visible=rt,o=W,W})().catch(M=>{throw l=null,M})}function _(M,y,T,S,x){i.pauza||(a.value+=M),r.value.set(T*x,S*x);let b=0;for(let E in i.moc){let I=i.tryb===E&&o?1:0;i.moc[E]+=(I-i.moc[E])*(1-Math.exp(-M*(I?2.6:6))),i.moc[E]<.004&&!I&&(i.moc[E]=0),b=Math.max(b,i.moc[E])}let C=i.tryb?1:0;if(i.mapa+=(C-i.mapa)*(1-Math.exp(-M*3)),n.visible=b>0&&y.visible,!!n.visible){n.position.copy(y.position),n.scale.copy(y.scale),n.quaternion.copy(y.quaternion);for(let E of n.children){let I=E.userData.k,U=I==="mapa"?b:i.moc[I],N=E.material.uniforms;E.visible=U>.004,N.moc.value=U,N.px&&(N.px.value=x),E.grub&&(N.grub.value=E.grub*x)}i.moc.statki>0&&(i.pauza||(i.t+=M),o.plyn(i.t))}}return{gr:n,st:i,wczytaj:m,klatka:_,get dane(){return o},miary:Iv,przy:fm,suma:mo}}var{AU:go,PC:Kf,RAD:Fn}=qr,jc=Kf*1e3,We=s=>new z(...s),mm=Math.log10,Oe=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),ns={blending:$i,transparent:!0,depthWrite:!1},bn={slonce:{n:"S\u0142o\u0144ce",R:6957e5,ob:609,b:[286.13,63.87],k:[1,.86,.6]},merkury:{n:"Merkury",R:2439700,ob:1407.6,b:[281,61.4],k:[.78,.7,.62]},wenus:{n:"Wenus",R:6051800,ob:-5832,b:[272.8,67.2],k:[1,.88,.64]},ziemia:{n:"Ziemia",R:6371e3,k:[.45,.68,1]},mars:{n:"Mars",R:3389500,ob:24.62,b:[317.7,52.9],k:[1,.5,.3]},jowisz:{n:"Jowisz",R:69911e3,ob:9.93,b:[268.06,64.5],k:[.95,.78,.58]},saturn:{n:"Saturn",R:58232e3,ob:10.66,b:[40.59,83.54],k:[.95,.85,.6]},uran:{n:"Uran",R:25362e3,ob:-17.24,b:[257.31,-15.18],k:[.6,.88,.92]},neptun:{n:"Neptun",R:24622e3,ob:16.11,b:[299.4,42.95],k:[.4,.55,1]},ksiezyc:{n:"Ksi\u0119\u017Cyc",R:1737400,k:[.85,.84,.8]}},Kc=Object.keys(bn),tr=s=>We(Ai(s)),$f=(s,t)=>{let e=t.clone().normalize(),n=new z().crossVectors(s,e).normalize(),i=new z().crossVectors(e,n);return new Ve().setFromRotationMatrix(new me().makeBasis(i,e,n))},J2=new Ve,$c=$f(tr(Vi),tr(ss)),Jf=$f(tr([1,0,0]),tr(ar([0,0,1]))),Q2=(s,t)=>$f(tr(rs(s+90,0)),tr(rs(s,t)));async function Fv(s,t,e,n){let i=new Wc({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1});i.autoClear=!1,i.setClearColor(0,1);let r=i.capabilities.maxTextureSize,a=Math.min(8,i.capabilities.getMaxAnisotropy()),o=new en(42,1,.01,2e3),l=new Qe(new Uint8Array([0,0,0,255]),1,1);l.needsUpdate=!0;let c=0,h=0;async function f(rt,L=!0){h++;let Q=await fetch("mapy/"+rt+".webp");if(!Q.ok)throw Error("Brak mapy "+rt);let bt=await createImageBitmap(await Q.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),wt=new Ye(bt);return wt.flipY=!1,wt.colorSpace=L?xn:_i,wt.anisotropy=a,wt.wrapS=Yi,wt.generateMipmaps=!0,wt.minFilter=Hn,wt.needsUpdate=!0,i.initTexture(wt),c++,n?.(c/h),wt}let u=(rt,L,Q,bt={})=>new Xe({vertexShader:rt,fragmentShader:L,uniforms:Q,...bt}),d=rt=>Object.fromEntries(Object.entries(rt).map(([L,Q])=>[L,{value:Q}])),p=new vs(1,e?96:160,e?64:100),v=new fn(2,2),g=new vs(10,32,16),m=e?1024:2048,_=new Ke(m,m,{generateMipmaps:!0,minFilter:Hn,anisotropy:a,depthBuffer:!1});{let rt=new tn,L=new Me(v,u(am,jx,{},{depthTest:!1,blending:$n}));L.frustumCulled=!1,rt.add(L),i.setRenderTarget(_),i.render(rt,o),i.setRenderTarget(null),L.material.dispose()}let M=new ye().setFromMatrix4(new me().makeRotationFromQuaternion($c.clone().invert())),y=new z(-8.2,.02,0),T=d({mapa:_.texture,oko:y.clone(),uklad:M,sila:1,ziarno:0,surowe:!1}),S=u(om,Kx,T,{side:dn,depthTest:!1,depthWrite:!1,defines:{KROKI:e?34:56}}),x=new Me(g,S),b=new tn;x.frustumCulled=!1,b.add(x);let C=new $s(e?768:1280,{type:Tn,generateMipmaps:!1}),E=new Ms(.1,100,C);S.defines.KROKI=120,T.surowe.value=!0,E.update(i,b),T.surowe.value=!1,S.defines.KROKI=e?34:56,S.needsUpdate=!0;let I=d({kub:C.texture,moc:1}),U=new tn,N=new Me(g,u(om,$x,I,{side:dn,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ys,blendSrc:Nr,blendDst:js}));N.frustumCulled=!1,U.add(N);let V=new Ke(4,4,{depthBuffer:!1}),G=new tn,Z=new Me(v,u(am,"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);}",d({t:V.texture}),{depthTest:!1,depthWrite:!1}));Z.frustumCulled=!1,G.add(Z);let q=(rt,L)=>{let Q=new Float32Array(rt*3),bt=new Float32Array(rt*3),wt=new Float32Array(rt);for(let kt=0;kt<rt;kt++){let[ge,Ot,xe]=L(kt);Q.set(ge,kt*3),bt.set(Ot,kt*3),wt[kt]=xe}let Kt=new pe;return Kt.setAttribute("position",new he(Q,3)),Kt.setAttribute("kolor",new he(bt,3)),Kt.setAttribute("roz",new he(wt,1)),Kt},R=7,F=()=>(R=R*16807%2147483647,R/2147483647),W=()=>Math.sqrt(-2*Math.log(F()+1e-9))*Math.cos(6.2832*F()),ut=(rt,L,Q)=>{let bt=new Gn(rt,u(tv,Vf,d({oko:new z,px:1,moc:1,skala:1,maks:Q}),{...ns,depthTest:!1}));return bt.frustumCulled=!1,L.add(bt),bt},dt=new tn,zt=ut(q(e?28e3:7e4,()=>{let rt,L;for(;;){if(rt=-Math.log(1-F())*4.6,rt>16)continue;L=F()*6.2832;let kt=L+Math.log(Math.max(rt,.3)/4)/Math.tan(.27),ge=Math.pow(.5+.5*Math.cos(2*kt+.55),3)+.55*Math.pow(.5+.5*Math.cos(2*kt+3.69),5);if(F()<.1+ge||rt<2.4)break}let Q=F(),bt=rt<3||F()<.45,wt=bt?[1,.78,.52]:[.6,.76,1],Kt=.1+.5*Q**5;return[[rt*Math.cos(L)+W()*.22,W()*(.09+(rt<2.6?.4*(1-rt/2.6):0)),-(rt*Math.sin(L))+W()*.22],wt.map(kt=>kt*Kt),.35+1.4*Q**8]}),dt,14);zt.quaternion.copy($c),zt.material.vertexShader=zt.material.vertexShader.replace("viewMatrix*vec4(d,0.)","viewMatrix*vec4(mat3(modelMatrix)*d,0.)");let $=new tn,lt=[],yt=new Tr(new fn(1,1),u("varying vec2 vUv;varying vec3 vC;attribute vec3 kol;void main(){vUv=uv;vC=kol;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*instanceMatrix*vec4(position,1.);}","precision mediump float;varying vec2 vUv;varying vec3 vC;uniform float moc;void main(){float r=length(vUv*2.-1.);if(r>1.)discard;gl_FragColor=vec4(vC*(exp(-r*4.5)*.75+exp(-r*16.)*.8)*(1.-r)*moc,1.);}",d({moc:1}),{...ns,depthTest:!1,side:$e}),e?500:1100);{let rt=new Float32Array(yt.count*3),L=new Ue;for(let Q=0;Q<yt.count;Q++){let bt=We([W(),W(),W()]).normalize(),wt=.035+.22*F()**9;L.position.copy(bt).multiplyScalar(8),L.lookAt(0,0,0),L.rotateZ(F()*6.3),L.scale.set(wt,wt*(.22+.7*F()),1),L.updateMatrix(),yt.setMatrixAt(Q,L.matrix);let Kt=F(),kt=.25+.75*F()**2;rt.set([kt*(.7+.3*Kt),kt*.75,kt*(1-.45*Kt)],Q*3)}yt.geometry.setAttribute("kol",new on(rt,3)),yt.frustumCulled=!1,$.add(yt)}let It=tr(rs(10.68,41.27)).multiplyScalar(780*jc),gt=new Me(new fn(1,1),u("varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*modelMatrix*vec4(position,1.);}","precision mediump float;uniform sampler2D t;uniform float moc;varying vec2 vUv;void main(){vec4 c=texture2D(t,vUv);float r=length(vUv-.5)*36.;vec3 k=c.rgb*(1.-c.a*.6)*2.4+vec3(1.,.78,.5)*exp(-r*.8)*1.3;gl_FragColor=vec4(k*moc*smoothstep(18.,13.,r),1.);}",d({t:_.texture,moc:1}),{...ns,depthTest:!1,side:$e}));gt.frustumCulled=!1,$.add(gt);let Et=t.gwiazdy,Wt=Et.length/5,Ut=new Float32Array(Wt*3),$t=new Float32Array(Wt),Nt=new Float32Array(Wt);for(let rt=0;rt<Wt;rt++)Ut.set(Ai(ar([Et[rt*5],Et[rt*5+1],Et[rt*5+2]])),rt*3),$t[rt]=Et[rt*5+3],Nt[rt]=Et[rt*5+4];let it=new pe;it.setAttribute("position",new he(Ut,3)),it.setAttribute("mag",new he($t,1)),it.setAttribute("ci",new he(Nt,1));let B=new tn,J=new Gn(it,u(Jx,Qx,d({zero:2.2,oko:new z,px:1,moc:1}),{...ns,depthTest:!1}));J.frustumCulled=!1,B.add(J);let O=new tn,j=(rt,L)=>{let Q=new pe,bt=[0,1,2,3].map(()=>new Float32Array(rt));for(let Kt=0;Kt<rt;Kt++)L(Kt).forEach((kt,ge)=>bt[ge][Kt]=kt);Q.setAttribute("position",new he(new Float32Array(rt*3),3)),["a","faza","wys","jas"].forEach((Kt,kt)=>Q.setAttribute(Kt,new he(bt[kt],1)));let wt=new Gn(Q,u(ev,Vf,d({oko:new z,px:1,moc:1,skala:1,lata:0}),{...ns,depthTest:!1}));return wt.frustumCulled=!1,O.add(wt),wt},St=j(e?3500:8e3,()=>{let rt;do rt=2.75+W()*.33;while(rt<2.06||rt>3.4||[2.5,2.82,2.96].some(L=>Math.abs(rt-L)<.022));return[rt,F()*6.2832,W()*.09*rt,.8*F()**5]}),xt=j(e?3500:9e3,()=>{let rt=42.5+W()*3.6+(F()<.15?F()*25:0);return[Math.max(33,rt),F()*6.2832,W()*.09*rt,.7*F()**5]}),tt=ut(q(e?5e3:12e3,()=>{let rt=We([W(),W(),W()]).normalize(),L=2500*Math.exp(F()*3.6),Q=F();return[[rt.x*L,rt.y*L,rt.z*L],[.5,.62,.8].map(bt=>bt*(.16+.5*Q**6)),1]}),O,1),pt=(rt,L,Q={})=>{let bt=new pe,wt=new Float32Array(rt*6),Kt=new Float32Array(rt*6),kt=new Float32Array(rt*2),ge=new Float32Array(rt*2),Ot=[];for(let Ee=0;Ee<rt;Ee++)if(kt[Ee*2]=-1,kt[Ee*2+1]=1,Ee<rt-1){let we=Ee*2;Ot.push(we,we+1,we+2,we+1,we+3,we+2)}bt.setAttribute("position",new he(wt,3)),bt.setAttribute("nast",new he(Kt,3)),bt.setAttribute("bok",new he(kt,1)),bt.setAttribute("udz",new he(ge,1)),bt.setIndex(Ot);let xe=new Me(bt,u(nv,iv,d({oko:new z,skala:1,grub:1.2,ekran:new _t(1,1),kolor:We(L),moc:1,ogon:0,kresk:0}),{...ns,depthTest:!!Q.gleb,side:$e}));return xe.frustumCulled=!1,xe.ustaw=Ee=>{let we=Ee(0);for(let Re=0;Re<rt;Re++){let Le=Re<rt-1?Ee(Re+1):we,A=Re<rt-1?Le:[2*we[0]-xe.pop[0],2*we[1]-xe.pop[1],2*we[2]-xe.pop[2]];for(let H of[Re*6,Re*6+3])wt.set(we,H),Kt.set(A,H);ge[Re*2]=ge[Re*2+1]=Re/(rt-1),xe.pop=we,we=Le}for(let Re of["position","nast","udz"])bt.attributes[Re].needsUpdate=!0},xe},Ft=Ti.map(rt=>{let L=pt(360,bn[rt].k);return L.material.uniforms.ogon.value=1,O.add(L),L}),D=Ti.map(()=>{let rt=pt(200,[.75,.75,.75]);return rt.material.uniforms.kresk.value=60,O.add(rt),rt});function re(rt,L){if(!isFinite(L.R))return;let Q=359;if(L.e===1/0)return rt.ustaw(wt=>Ai(L.r.map((Kt,kt)=>Kt+L.v[kt]*(6-wt/Q*12))));let bt=wt=>{let Kt=L.p/(1+L.e*Math.cos(wt));return Ai([0,1,2].map(kt=>Kt*(Math.cos(wt)*L.P[kt]+Math.sin(wt)*L.Q[kt])))};if(L.e<1)rt.ustaw(wt=>bt(L.nu-wt/rt.n*2*Math.PI));else{let wt=Math.acos(-1/L.e)-.03,Kt=Math.min(wt,Math.acos(Math.max(-1,Math.min(1,(L.p/400-1)/L.e))));rt.ustaw(kt=>bt(Kt-kt/Q*2*Kt))}}D.forEach(rt=>rt.n=199),Ft.forEach(rt=>rt.n=359);let jt=new pe;jt.setAttribute("position",new he(new Float32Array(30),3)),jt.setAttribute("kolor",new he(new Float32Array(Kc.flatMap(rt=>bn[rt].k)),3)),jt.setAttribute("roz",new he(new Float32Array(10),1));let fe=new Gn(jt,u("attribute vec3 kolor;attribute float roz;varying vec3 vK;uniform float px;void main(){vK=kolor*min(1.,roz);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_PointSize=max(roz,.01)*px;if(roz<=0.)gl_Position=vec4(3.);}",Vf,d({px:1}),{...ns,depthTest:!1}));fe.frustumCulled=!1;let st=new tn;st.add(fe);let Y=new tn,Mt={};for(let rt of Kc)Mt[rt]={n:rt,d:bn[rt],poz:[0,0,0],q:bn[rt].b?Q2(...bn[rt].b):new Ve,moc:1};let Bt=d({dzien:l,noc:l,chm:l,rel:l,prog:l,slon:We([1,0,0]),cam:new z,doLok:new ye,poziom:0,sztucz:0,obl:1,czas:0,moc:1,morze:0,lod:0,ludz:0});for(let rt of Kc){let L=Mt[rt];rt==="slonce"?L.m=u(Xc,ov,d({czas:0,moc:1,barwa:We([1,.86,.6]),cam:new z,sr:new z})):rt==="ziemia"?L.m=u(Xc,hv,Bt):L.m=u(Xc,sv,d({mapa:l,pmapa:l,slon:We([1,0,0]),jas:rt==="ksiezyc"?1.5:1.15,pier:rt==="saturn"?1:0,moc:1})),L.o=new Me(p,L.m),L.o.frustumCulled=!1,Y.add(L.o)}let P=new Me(new Cr(1.2,2.3,180,1).rotateX(-Math.PI/2),u(rv,av,d({pmapa:l,slon:We([1,0,0]),moc:1}),{transparent:!0,side:$e,depthWrite:!1}));P.frustumCulled=!1,Y.add(P);let w=new Me(p,u(Xc,uv,d({cam:new z,sr:new z,slon:We([1,0,0]),R:1,moc:1,sztucz:0}),{...ns,side:dn}));w.frustumCulled=!1,Y.add(w);let X=new Me(p,u(fv,dv,d({kKs:We([1,0,0]),kSl:We([1,0,0]),aKs:0,aSl:0,cam:new z,moc:0}),{...ns,side:ai}));X.frustumCulled=!1,Y.add(X);let vt=pt(2,[1,.77,.14],{gleb:!0}),mt=pt(40,[.55,.8,1],{gleb:!0});mt.material.uniforms.kresk.value=60,Y.add(vt,mt);let Ct=new Me(v,u(cv,lv,d({barwa:We([1,.82,.55]),moc:1,rdz:0}),{...ns,depthTest:!1}));Ct.frustumCulled=!1;let Pt=new tn;Pt.add(Ct);let ct=Ev(i,e,a),ht=Uv(i,e,rt=>i.compileAsync(rt,o,Y).catch(()=>0));Y.add(ht.gr);let et={miejsce:null,lok:null,yawL:0,pitchL:.3,dtL:0,L:21.3,yaw:0,pitch:.6,q:new Ve,dist:1,cel:"ziemia",lata:To(Date.now()),m:1,uklad:null,mk:1,tilt:null,plyw:0,poziom:0,sztucz:0,obl:1,pasy:1,blk:1,przes:[0,0],czas:0},Qt=1,k=1,at=1;function Rt(rt,L,Q){Qt=rt,k=L,at=Q,i.setPixelRatio(Q),i.setSize(rt,L,!1),o.aspect=rt/L,o.fov=rt/L<.8?56:42,ct.rozmiar(rt,L,Q);let bt=e?.5:.62;V.setSize(Math.max(2,rt*Q*bt|0),Math.max(2,L*Q*bt|0))}let Lt=[0,0,0],Dt=[0,0,0],Gt=new z,de=new Ve,At=new z,ve=rt=>Gt.set(rt[0]-Dt[0],rt[1]-Dt[1],rt[2]-Dt[2]);function oe(rt,L){return L.copy(J2),(et.cel==="ziemia"||et.cel==="ksiezyc")&&L.slerp(Jf,(1-Oe(8.7,10.3,rt))*(1-Oe(0,1,et.plyw))),L.slerp($c,Oe(15.5,18.6,rt))}let Xt=tr(Vi).multiplyScalar(8.2*jc).toArray();function Te(){let rt=et.uklad,L=rt[0],Q=rt[1],bt=rt[2];Ti.forEach((Kt,kt)=>{let ge=(kt+1)*6;Mt[Kt].poz=Ai([rt[ge]-L,rt[ge+1]-Q,rt[ge+2]-bt]).map(Ot=>Ot*go)});let wt=Ai(ad(et.lata));Mt.ksiezyc.wz=wt,Mt.ksiezyc.poz=wt.map((Kt,kt)=>Kt+Mt.ziemia.poz[kt])}function qe(rt){let L=[0,0,0],Q=et.cel,bt=Oe(19.4,20.9,rt);if(Q!=="slonce"){let wt=Q==="ksiezyc"?"ziemia":Q,Kt=Mt[wt].poz,kt=mm(Math.hypot(...Kt)),ge=1-Oe(kt-1.5,kt+.15,rt);for(let Ot=0;Ot<3;Ot++)L[Ot]+=Kt[Ot]*ge;if(Q==="ksiezyc"){let Ot=1-Oe(7.9,9,rt);for(let xe=0;xe<3;xe++)L[xe]+=Mt.ksiezyc.wz[xe]*Ot}}for(let wt=0;wt<3;wt++)L[wt]+=(Xt[wt]-L[wt])*bt;return L}let An=rt=>(280.46+360.98564737*(rt*Xr))%360*Fn,Es=-1;function Jn(rt){et.czas+=rt;let L=et.L,Q=et.dist=10**L;Te(),oe(L,de);let bt=Math.cos(et.pitch),wt=We([bt*Math.cos(et.yaw),Math.sin(et.pitch),-bt*Math.sin(et.yaw)]).applyQuaternion(de),Kt=We([0,1,0]).applyQuaternion(de),kt=qe(L);if(et.ogn=kt,et.miejsce){let Tt=es[et.miejsce],ne=1-Oe(6.9,7.9,L);if(et.lokalnie=L<5.55&&!!et.lok){ct.klatka(et.lok,et.dtL,L,et.yawL,et.pitchL,o.fov,et.przes);let Yt=Math.exp(-(((L-5.55)/.4)**2));Yt>.02&&ct.welonRys(Yt,et.czas);return}let qt=new Ve().setFromAxisAngle(We([1,0,0]),-(et.tilt??23.44)*Fn),le=We([0,1,0]).applyQuaternion(qt),Jt=We([Math.cos(Tt.la*Fn)*Math.cos(Tt.lo*Fn),Math.sin(Tt.la*Fn),-Math.cos(Tt.la*Fn)*Math.sin(Tt.lo*Fn)]).applyQuaternion(qt.multiply(new Ve().setFromAxisAngle(We([0,1,0]),An(et.lata))));for(let Yt=0;Yt<3;Yt++)kt[Yt]+=Jt.getComponent(Yt)*bn.ziemia.R*ne;wt.lerp(Jt,ne).normalize(),Kt.lerp(le.addScaledVector(Jt,-le.dot(Jt)).normalize(),ne).normalize()}else et.lokalnie=!1;for(let Tt=0;Tt<3;Tt++)Dt[Tt]=kt[Tt]+wt.getComponent(Tt)*Q;o.position.set(0,0,0),o.up.copy(Kt),o.lookAt(-wt.x,-wt.y,-wt.z),et.przes[0]||et.przes[1]?o.setViewOffset(Qt,k,-et.przes[0]*Qt,-et.przes[1]*k,Qt,k):o.clearViewOffset(),o.updateMatrixWorld();let ge=(Tt,ne)=>{o.near=Tt,o.far=ne,o.updateProjectionMatrix()},Ot=et.blk;ge(.05,100),i.setRenderTarget(null);let xe=Oe(18.3,19.1,L),Ee=We(Dt).multiplyScalar(1/jc).applyQuaternion($c.clone().invert()).add(y);T.oko.value.copy(Ee),T.sila.value=Ot*(.1+.07*(1-Oe(18.3,19.1,L))+.9*Oe(19.5,20.9,L)**1.6),xe>0?(i.setRenderTarget(V),i.clear(),i.render(b,o),i.setRenderTarget(null),i.clear(),i.render(G,o)):i.clear();let we=1-.55*(1-Oe(7.2,8.6,L));if(xe<1&&(I.moc.value=(1-xe)*(xe>0,1)*Ot*(.55+.45*we),N.material.blending=xe>0?Ys:$n,i.render(U,o)),L>19.4){let Tt=Oe(19.4,20.8,L)*Ot;yt.material.uniforms.moc.value=Tt,gt.material.uniforms.moc.value=Tt,ve(It.toArray());let ne=Gt.length()/jc;gt.position.copy(Gt).normalize().multiplyScalar(9),gt.quaternion.copy($c),gt.rotateX(1.15),gt.rotateZ(.5),gt.scale.setScalar(468/ne),i.render($,o)}if(xe>0){let Tt=zt.material.uniforms;Tt.oko.value.copy(Ee),Tt.skala.value=Q/jc,Tt.px.value=at,Tt.moc.value=xe*Ot*.9,Tt.maks.value=1.1,i.render(dt,o)}if(L<20.2){let Tt=J.material.uniforms;Tt.oko.value.set(Dt[0]/Kf,Dt[1]/Kf,Dt[2]/Kf),Tt.px.value=at,Tt.zero.value=2.2+.9*Oe(8,10,L)+3.1*Oe(14,16.8,L),Tt.moc.value=(1-Oe(19.3,20.2,L))*Ot*we,i.render(B,o)}At.set(Dt[0]/go,Dt[1]/go,Dt[2]/go);let Re=Q/go,Le=Oe(10.1,11,L)*(1-Oe(14,15.2,L))*Ot,A=[Qt*at,k*at];if(L>9.8&&L<18){let Tt=Math.abs(et.m-1)>.001?1:0;for(let qt of[St,xt]){let le=qt.material.uniforms;le.oko.value.copy(At),le.skala.value=Re,le.px.value=at*1.15,le.lata.value=et.lata,le.moc.value=et.pasy*Ot*(qt===St?.62*Oe(10.6,11.3,L)*(1-Oe(12.6,13.4,L)):.55*Oe(11.6,12.5,L)*(1-Oe(13.8,14.8,L))),qt.visible=le.moc.value>.004}{let qt=tt.material.uniforms;qt.oko.value.copy(At),qt.skala.value=Re,qt.px.value=at*1.2,qt.moc.value=1.5*Ot*Oe(14,15.3,L)*(1-Oe(16,16.8,L)),tt.visible=qt.moc.value>.004}let ne=et.czas;Le>0&&(ne-Es>.04||et.brud)&&(Es=ne,Ti.forEach((qt,le)=>{let Jt=lh(et.uklad,le,et.m);Mt[qt].orb=Jt,re(Ft[le],Jt),et.brud&&et.baza&&re(D[le],lh(et.baza,le,1))}),et.brud=!1),Ti.forEach((qt,le)=>{let Jt=Ft[le].material.uniforms,Yt=D[le].material.uniforms;for(let ue of[Jt,Yt])ue.oko.value.copy(At),ue.skala.value=Re,ue.ekran.value.set(...A);let De=Oe(0,.6,mm(Q)-mm(go*[.39,.72,1,1.5,5.2,9.5,19,30][le])+1.5);Jt.moc.value=Le*1.15*De,Jt.grub.value=(e?1.1:1.5)*at,Yt.moc.value=Tt*Le*.42*De,Yt.grub.value=.9*at,D[le].visible=Tt&&Yt.moc.value>.01,Ft[le].visible=Jt.moc.value>.01}),ge(.02,1e3),i.render(O,o)}let H=k*at/(2*Math.tan(o.fov*Fn/2)),ot=jt.attributes,K=1,nt=ve(Lt).clone(),Vt=nt.length(),ae=nt.clone().normalize(),Ht=bn.slonce.R*(et.m>0?et.m**.8:1);if(L<19){Kc.forEach((Yt,De)=>{let ue=Mt[Yt],Ie=Yt==="slonce"?Ht:ue.d.R;ve(ue.poz);let Je=Gt.length(),ie=Ie/Je*H;ue.kt=ie;let Ze=Je/Q,Ae=Gt.clone().multiplyScalar(1/Q);Ze>300&&(Ae.multiplyScalar(300/Ze),Ze=300),ue.o.position.copy(Ae),ue.o.scale.setScalar(Ie/Je*Ze),ue.o.visible=ie>.7&&!(Yt==="slonce"&&et.m<=0)&&!(Yt==="ksiezyc"&&et.mk<=0),Yt==="ksiezyc"&&et.mk>0&&ue.o.scale.multiplyScalar(et.mk**(1/3)),ot.position.setXYZ(De,Ae.x/Ze*5,Ae.y/Ze*5,Ae.z/Ze*5);let Si=Yt==="ksiezyc"?(1-Oe(9.7,10.2,L))*(et.mk>0?1:0):Yt==="slonce"?0:1-Oe(13.4,14.2,L);ot.roz.setX(De,ie<2.6?Si*(e?3.6:4.4)*(1-.35*Oe(12.5,13.5,L))*Ot*Math.max(.25,et.m>0?1:.55):0);let mn=We(ue.poz).multiplyScalar(-1).normalize();if(ue.sw=mn,Yt==="ziemia"){let Qn=et.tilt??23.43928,ti=new Ve().setFromAxisAngle(We([1,0,0]),-Qn*Fn);ue.o.quaternion.copy(ti).multiply(new Ve().setFromAxisAngle(We([0,1,0]),An(et.lata))),ue.osQ=ti}else if(Yt==="ksiezyc"){let Qn=We(ue.wz).multiplyScalar(-1).normalize();ue.o.quaternion.copy($f(Qn,We([0,1,0])))}else ue.o.quaternion.copy(ue.q).multiply(new Ve().setFromAxisAngle(We([0,1,0]),et.lata*Xr*24/ue.d.ob%1*6.28318));if(ue.m.uniforms.slon&&ue.m.uniforms.slon.value.copy(mn).applyQuaternion(ue.o.quaternion.clone().invert()),ue.m.uniforms.moc.value=Ot*(Yt!=="slonce"&&et.m<=0?.035:1),Yt!=="slonce"&&ue.o.visible){let Qn=Gt.dot(ae);if(Qn>0&&Qn<Vt){let ti=Math.sqrt(Math.max(0,Je*Je-Qn*Qn));K=Math.min(K,Oe(Ie*.985,Ie*1.012,ti))}}}),ot.position.needsUpdate=ot.roz.needsUpdate=!0;let Tt=Mt.slonce,ne=et.barwa||[1,.86,.6];Object.assign(Tt.m.uniforms.sr,{value:Tt.o.position}),Tt.m.uniforms.czas.value=et.czas,Tt.m.uniforms.barwa.value.set(...ne);let qt=Mt.ziemia;Bt.doLok.value.setFromMatrix4(new me().makeRotationFromQuaternion(qt.o.quaternion.clone().invert())),Bt.poziom.value=et.poziom,Bt.sztucz.value=et.sztucz,Bt.obl.value=et.obl,Bt.czas.value=et.czas,Bt.lod.value=Math.max(0,et.poziom)/66,Bt.ludz.value=ht.st.mapa,ht.klatka(rt,qt.o,Qt,k,at),w.visible=qt.kt>8,w.position.copy(qt.o.position),w.scale.copy(qt.o.scale).multiplyScalar(1.08),Object.assign(w.material.uniforms.sr,{value:qt.o.position}),w.material.uniforms.R.value=qt.o.scale.x,w.material.uniforms.slon.value.copy(qt.sw),w.material.uniforms.moc.value=Ot*(et.m<=0?.03:1),w.material.uniforms.sztucz.value=et.sztucz;let le=Mt.saturn;if(P.visible=le.o.visible,P.position.copy(le.o.position),P.scale.copy(le.o.scale),P.quaternion.copy(le.o.quaternion),P.material.uniforms.slon.value.copy(le.m.uniforms.slon.value),P.material.uniforms.moc.value=Ot*(et.m<=0?.035:1),X.visible=vt.visible=mt.visible=et.plyw>.01&&qt.kt>8,X.visible){let Yt=X.material.uniforms,De=.15;X.position.copy(qt.o.position),X.scale.copy(qt.o.scale),Yt.kKs.value.copy(We(Mt.ksiezyc.wz).normalize()),Yt.kSl.value.copy(qt.sw),Yt.aKs.value=De*et.mk,Yt.aSl.value=De*.46,Yt.moc.value=et.plyw*Ot;let ue=qt.o.position,Ie=qt.o.scale.x,Je=We([0,1,0]).applyQuaternion(qt.osQ),ie=Yt.kKs.value,Ze=Math.hypot(...Mt.ksiezyc.wz)/Q;vt.ustaw(Ae=>ue.clone().addScaledVector(Je,Ie*(Ae?1.75:-1.75)).toArray()),mt.ustaw(Ae=>ue.clone().addScaledVector(ie,Ie*1.3+(Ze-Ie*1.3)*Ae/39).toArray()),mt.visible=et.mk>0;for(let[Ae,Si]of[[vt,1.8],[mt,1.1]])Ae.material.uniforms.ekran.value.set(...A),Ae.material.uniforms.grub.value=Si*at,Ae.material.uniforms.moc.value=et.plyw*Ot*.9}fe.material.uniforms.px.value=at,ge(.05,100),i.render(st,o);let Jt=1;for(let Yt of Kc)Mt[Yt].o.visible&&(Jt=Math.min(Jt,Mt[Yt].o.position.length()-Mt[Yt].o.scale.x*(Yt==="saturn"?2.3:1.08)));if(ge(Math.max(.002,Math.min(.5,Jt*.5)),700),i.clearDepth(),i.render(Y,o),et.m>0){let Yt=Ht/Vt*H,De=Math.min(1.6,.7+.3*et.m),ue=Math.max(Yt*5.5,(e?24:34)*at*(1-.55*Oe(13,17,L))*(1+.9*(1-Oe(12,13,L))))*Math.sqrt(De);Ct.position.copy(ae).multiplyScalar(5),Ct.scale.setScalar(ue/H*5);let Ie=Ct.material.uniforms;Ie.rdz.value=Yt*.93/ue,Ie.barwa.value.set(ne[0],ne[1]*.95,ne[2]*.92),Ie.moc.value=K*Ot*(Yt>40*at?1.1:1.5)*(1-Oe(18.4,19,L)),ge(.05,100),i.render(Pt,o)}}if(et.miejsce&&L<6.9){let Tt=Math.exp(-(((L-5.55)/.4)**2));Tt>.02&&ct.welonRys(Tt,et.czas)}}let sr=rt=>{let L=ve(rt).clone(),Q=L.length();return L.multiplyScalar(5/Q).applyMatrix4(o.matrixWorldInverse),L.z>-.01?null:(L.applyMatrix4(o.projectionMatrix),[(L.x*.5+.5)*Qt,(.5-L.y*.5)*k,Q])};function Hr(rt,L){let Q=Mt.ziemia,bt=We([Math.cos(rt*Fn)*Math.cos(L*Fn),Math.sin(rt*Fn),-Math.cos(rt*Fn)*Math.sin(L*Fn)]).applyQuaternion(Q.o.quaternion),wt=Q.poz.map((kt,ge)=>kt+bt.getComponent(ge)*bn.ziemia.R),Kt=ve(wt).clone().normalize();return bt.dot(Kt)>-.12?null:sr(wt)}function Wr(rt,L){let Q=new z(rt/Qt*2-1,1-L/k*2,.5).unproject(o).normalize(),bt=Mt.ziemia.o,wt=Q.dot(bt.position),Kt=bt.position.lengthSq()-bt.scale.x**2,kt=wt*wt-Kt;if(kt<0)return null;let ge=Q.multiplyScalar(wt-Math.sqrt(kt)).sub(bt.position).normalize().applyQuaternion(bt.quaternion.clone().invert());return[Math.asin(ge.y)/Fn,Math.atan2(-ge.z,ge.x)/Fn]}return{zyw:ct,lud:ht,podKursorem:Wr,r:i,cam:o,stan:et,C:Mt,klatka:Jn,rozmiar:Rt,rzut:sr,naZiemi:Hr,wczytaj:async()=>{let rt=(L,Q,bt)=>f(L,bt).then(Q).catch(wt=>console.error(wt));await Promise.all([rt(!e&&r>=8192?"ziemia":"ziemia-m",L=>Bt.dzien.value=L),rt("noc",L=>Bt.noc.value=L,!1),rt("chmury",L=>Bt.chm.value=L,!1),rt("rzezba",L=>Bt.rel.value=L,!1),rt("prog",L=>{Bt.prog.value=L},!1),...["merkury","wenus","mars","jowisz","saturn","uran","neptun","ksiezyc"].map(L=>rt(L,Q=>Mt[L].m.uniforms.mapa.value=Q)),rt("pierscien",L=>{L.wrapS=En,Mt.saturn.m.uniforms.pmapa.value=L,P.material.uniforms.pmapa.value=L})])},ukladKam:oe,obrotZ:An,POZ_A:It.toArray(),GC:Xt,kompiluj:()=>{for(let rt of[b,G,U,dt,$,B,O,st,Y,Pt])i.compile(rt,o)}}}var tT=(s,t,e,n)=>s===1?t:s%10>1&&s%10<5&&(s%100<12||s%100>14)?e:n,As=s=>(s>=100||s>=10?Math.round(s):Math.round(s*10)/10).toLocaleString("pl-PL");function Jc(s){if(s>=94607e11*.95){let e=s/94607e11;if(e<1e3){let n=As(e),i=+n.replace(",",".");return n+"\xA0"+(Number.isInteger(i)?tT(i,"rok \u015Bw.","lata \u015Bw.","lat \u015Bw."):"roku \u015Bw.")}return As(e/1e3)+" tys. lat \u015Bw.".replaceAll(" ","\xA0")}let t=s/1e3;return s<1?As(s*100)+"\xA0cm":t<1?As(s)+"\xA0m":t<1e6?t<1e3?As(t)+"\xA0km":As(t/1e3)+"\xA0tys.\xA0km":t<1e9?As(t/1e6)+"\xA0mln\xA0km":t<1e12?As(t/1e9)+"\xA0mld\xA0km":As(t/1e12)+"\xA0bln\xA0km"}function kv(s,t){let e=s.querySelector("canvas"),n=e.getContext("2d"),i,r,a,o,l=null,c=Math.log10(94607e11),h=[];for(let m=-2;m<16;m++)h.push([m,Jc(10**m).split("\xA0"),0]);for(let m=0;m<9;m++)h.push([c+m,m<6?Jc(94607e11*10**m).split("\xA0"):[String(10**(m-6)),"mln","lat \u015Bw."],1]);function f(){a=Math.min(2,devicePixelRatio),i=s.clientWidth,r=s.clientHeight,e.width=i*a,e.height=r*a,o=Math.max(84,Math.min(128,r/7)),l=null}let u=m=>r/2-(m-d)*o,d=0;function p(m){if(d=m,l!==null&&Math.abs(m-l)<2e-4)return;l=m,n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,i,r),n.fillStyle="#16130b";let _=i<80,M=(y,T,S)=>{let x=u(y);x>-9&&x<r+9&&n.fillRect(0,x-S/2,T,S)};for(let[y,T,S]of h){if(y<m-r/o||y>m+r/o||!(S||y<15))continue;M(y,_?20:34,3);let b=y===14?c-14:1;for(let I=2;I<10;I++){let U=Math.log10(I);U<b&&M(y+U,I===5?_?14:24:_?9:14,I===5?2:1.3)}let C=u(y);n.textAlign="right",n.fillStyle=S&&y<c+.5?"#b3200d":"#16130b",n.font=`900 ${_?24:38}px Waska`,n.fillText(T[0],i-(_?6:12),C+(_?4:8)),n.font=`750 ${_?13:18}px Waska`;let E=T.slice(1).join(" ");_&&E.length>9?(n.fillText(T[1],i-6,C+17),n.fillText(T.slice(2).join(" "),i-6,C+30)):n.fillText(E,i-(_?6:12),C+(_?17:26)),n.fillStyle="#16130b"}}let v=null,g=0;s.addEventListener("pointerdown",m=>{m.target.closest("button")||(v=m.clientY,s.setPointerCapture(m.pointerId))}),s.addEventListener("pointermove",m=>{v!==null&&(t((m.clientY-v)/o),v=m.clientY)});for(let m of["pointerup","pointercancel"])s.addEventListener(m,()=>v=null);return{rozmiar:f,rysuj:p,y:m=>u(m),get H(){return r},get W(){return i}}}var be=s=>document.querySelector(s),{AU:qv,PC:Ov,RAD:xm,ROK:Am}=qr,bi=Math.log10,Bv=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Qc="\xA0",kn=document.body,Em=matchMedia("(prefers-reduced-motion:reduce)").matches,vm=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<800,Yv=[.39,.72,1,1.52,5.2,9.54,19.2,30.1].map(s=>bi(s*qv)),_m=s=>{be("#blad").textContent=s,be("#blad").hidden=!1},eT=[[20.25,"Droga Mleczna","Kilkaset miliard\xF3w gwiazd. Jedn\u0105 z nich jest S\u0142o\u0144ce, oko\u0142o 27 tysi\u0119cy lat \u015Bwietlnych od \u015Brodka."],[18.5,"Rami\u0119 Oriona","Nasza okolica w Galaktyce. \u015Awiat\u0142o potrzebuje tysi\u0119cy lat, \u017Ceby przelecie\u0107 przez ten kadr."],[16.6,"S\u0105siednie gwiazdy","To prawdziwe gwiazdy, ka\u017Cda na swoim miejscu. Najbli\u017Csza, Proxima Centauri, jest 4,2 roku \u015Bwietlnego od nas."],[14.4,"Ob\u0142ok Oorta","Prawdopodobnie otacza nas chmura lodowych bry\u0142, z kt\xF3rej przylatuj\u0105 komety. Nikt jej jeszcze nie zobaczy\u0142."],[12.45,"Uk\u0142ad S\u0142oneczny","Rozmiary i odleg\u0142o\u015Bci s\u0105 prawdziwe, dlatego z planet zosta\u0142y punkty. Kliknij dowoln\u0105, \u017Ceby do niej polecie\u0107."],[10.2,"Planety skaliste","Merkury, Wenus, Ziemia i Mars kr\u0105\u017C\u0105 najbli\u017Cej S\u0142o\u0144ca. Dalej zaczyna si\u0119 pas planetoid."],[8.35,"Ziemia i Ksi\u0119\u017Cyc","Pusto, prawda? W t\u0119 przerw\u0119 zmie\u015Bci\u0142yby si\u0119 obok siebie wszystkie pozosta\u0142e planety."],[0,"Ziemia","Na nocnej stronie wida\u0107 \u015Bwiat\u0142a miast. Obr\xF3\u0107 j\u0105 palcem albo mysz\u0105 i podejd\u017A bli\u017Cej."]],nT={slonce:"Zawiera 99,8% masy ca\u0142ego Uk\u0142adu S\u0142onecznego. Ziemia zmie\u015Bci\u0142aby si\u0119 w nim ponad milion razy.",merkury:"Rok trwa tu 88 dni, a mi\u0119dzy dniem i noc\u0105 jest ponad 600 stopni r\xF3\u017Cnicy.",wenus:"Pod chmurami jest oko\u0142o 460 \xB0C. To najgor\u0119tsza planeta, cho\u0107 nie le\u017Cy najbli\u017Cej S\u0142o\u0144ca.",mars:"Doba trwa tu prawie tyle co u nas, ale atmosfera jest ponad sto razy rzadsza.",jowisz:"Jest ponad dwa razy ci\u0119\u017Cszy ni\u017C wszystkie inne planety razem wzi\u0119te.",saturn:"Pier\u015Bcienie maj\u0105 ponad 270 tysi\u0119cy kilometr\xF3w \u015Brednicy, a zwykle tylko oko\u0142o 10 metr\xF3w grubo\u015Bci.",uran:"Le\u017Cy na boku. Przy biegunach dzie\u0144 i noc trwaj\u0105 po kilkadziesi\u0105t lat.",neptun:"Jeden rok trwa tu 165 ziemskich lat. Odwiedzi\u0142a go tylko jedna sonda, Voyager 2.",ksiezyc:"Oddala si\u0119 od nas o prawie 4 centymetry rocznie i zawsze pokazuje nam t\u0119 sam\u0105 stron\u0119."},vo=[["galaktyka","Droga Mleczna","kosmos"],["slonce","S\u0142o\u0144ce","kosmos"],["merkury","Merkury","kosmos"],["wenus","Wenus","kosmos"],["mars","Mars","kosmos"],["jowisz","Jowisz","kosmos"],["saturn","Saturn","kosmos"],["uran","Uran","kosmos"],["neptun","Neptun","kosmos"],["ksiezyc","Ksi\u0119\u017Cyc","kosmos"],["ziemia","Ca\u0142a Ziemia","ziemia"],["ludzie","Ludzie","ziemia","Gdzie mieszkamy","Im wy\u017Cszy s\u0142upek, tym wi\u0119cej ludzi. Ponad po\u0142owa ludzko\u015Bci mieszka w Azji.",[78,.42]],["loty","Loty","ziemia","Po\u0142\u0105czenia lotnicze","Ka\u017Cda linia \u0142\u0105czy dwa lotniska, mi\u0119dzy kt\xF3rymi lataj\u0105 samoloty. Dane s\u0105 z oko\u0142o 2014 roku.",[12,.62]],["statki","Statki","ziemia","Szlaki statk\xF3w","Osiem wa\u017Cnych tras i pi\u0119\u0107 w\u0105skich przej\u015B\u0107, przez kt\xF3re p\u0142ynie znaczna cz\u0119\u015B\u0107 \u015Bwiatowego handlu.",[48,.3]],["kable","Kable","ziemia","Kable na dnie","Prawie ca\u0142y ruch mi\u0119dzy kontynentami p\u0142ynie kablami. Tu wida\u0107 72 wa\u017Cne systemy z ponad 500.",[-28,.45]],["wulkan","Wezuwiusz","miejsca","Wezuwiusz","\u015Api od 1944 roku. Pod nim le\u017Cy Neapol, a po drugiej stronie ruiny Pompej\xF3w."],["tsunami","Lizbona","miejsca","Lizbona","Tu Tag wpada do Atlantyku. Na brzegach le\u017C\u0105 Lizbona, Bel\xE9m i Almada."],["wilki","Yellowstone","miejsca","Dolina Lamar","Jedno z najlepszych miejsc na \u015Bwiecie, \u017Ceby zobaczy\u0107 dzikiego wilka. Podejd\u017A bli\u017Cej do stada jeleni."],["ewolucja","Galapagos","miejsca","Daphne Major","Bezludna wyspa na Galapagos. Przez 40 lat Peter i Rosemary Grantowie badali tu ewolucj\u0119 zi\u0119b."]],_o=Object.fromEntries(vo.map(s=>[s[0],s])),id=s=>!!_o[s]?.[5],iT=s=>s in es,sT={wulkan:"wezuwiusz",tsunami:"lizbona",wilki:"yellowstone",ewolucja:"galapagos"},rT={wezuwiusz:"wulkan",lizbona:"tsunami",yellowstone:"wilki",galapagos:"ewolucja",morza:"ziemia",tornado:"ziemia",epidemia:"ludzie"},Se,ft,nr,ym,Vr=0,Mm=0,pn=null,ir=!1,In=null,Zv=!1,Qf=[0,0],Mi={yaw:0,pitch:0},Pn={L:21.3,przes:[0,0],sztucz:0,obl:1},aT=()=>ft.miejsce?es[ft.miejsce].L0:bi(bn[ft.cel].R*(id(In)?1.27:1.45)),Rm=s=>Math.min(21.5,Math.max(aT(),s)),jv=[["Droga Mleczna",21.25],["S\u0105siednie gwiazdy",17.35],["Ob\u0142ok Oorta",15.75],["Uk\u0142ad S\u0142oneczny",13.12],["Planety skaliste",11.82],["Ziemia i Ksi\u0119\u017Cyc",9.08],["Ziemia",7.42],["Wezuwiusz",4.3,"wulkan"],["Yellowstone",1.86,"wilki"],["Galapagos",-.27,"ewolucja"]],xo=[[7.6,1500],[9,15e4],[10.5,8e5],[12,45e5],[13.1,16e6]],Gv=s=>{if(s<=xo[0][0])return xo[0][1];for(let t=1;t<xo.length;t++)if(s<xo[t][0]){let[e,n]=xo[t-1],[i,r]=xo[t];return 10**(bi(n)+(s-e)/(i-e)*(bi(r)-bi(n)))}return 16e6};function yo(s,t={}){let e=t.cel??ft.cel,n=null;if(e!==ft.cel){let a=[e,ft.cel].every(l=>l==="ziemia"||l==="ksiezyc"),o=l=>l==="slonce"?9.4:Yv[Ti.indexOf(l==="ksiezyc"?"ziemia":l)];n=a?9.35:Math.max(o(e),o(ft.cel))+.45,ft.L>n&&(ft.cel=e,n=null)}let i=t.miejsce??null;i!==ft.miejsce&&ft.L<8&&(s<8.1||n!==null)&&(n=Math.max(n??0,8.1)),i!==ft.miejsce&&ft.L>=8&&n===null&&(ft.miejsce=i),i&&(s=Math.max(s,es[i].L0),hT(i));let r=n===null?Math.abs(s-ft.L):n-ft.L+Math.abs(n-s);pn={nm:i,t:0,L0:ft.L,L1:s,szczyt:n,nc:e,yaw0:ft.yaw,pitch0:ft.pitch,yaw:t.yaw,pitch:t.pitch,dop:t.dop,po:t.po,T:Em?.01:t.T??Math.min(15,1.6+r*.95)},kn.classList.add("lot")}var oT=s=>s<.16?s*s/(2*.16*(1-.16)):s>1-.16?1-(1-s)**2/(2*.16*(1-.16)):(s-.16/2)/(1-.16);function lT(s){let t=pn;if(t.nm&&ft.miejsce===t.nm&&!ft.lok&&ft.L<5.8)return;let n=t.t;if(t.t=Math.min(1,t.t+s/t.T),ft.miejsce!==t.nm&&ft.L>7.95&&(ft.miejsce=t.nm,ft.lok=t.nm?sd[t.nm]??null:null),t.dl){let a=o=>Bv(t.dt0,Math.min(1,t.dt0+(t.nm?t.dt0<.05?.25:.13:.38)),o);ft.lata+=t.dl*(a(t.t)-a(n))}let i=oT(t.t);if(t.szczyt!==null){let a=t.szczyt-t.L0,o=t.szczyt-t.L1,l=i*(a+o);l<a?ft.L=t.szczyt-(a-l):(ft.cel!==t.nc&&(ft.cel=t.nc),ft.miejsce!==t.nm&&(ft.miejsce=t.nm,ft.lok=t.nm?sd[t.nm]??null:null),ft.L=t.szczyt-(l-a));let c=.3,h=Math.abs(l-a);h<c&&(ft.L-=(c-h)**2/(2*c)*.6)}else ft.L=t.L0+(t.L1-t.L0)*i,ft.cel=t.nc;t.dop&&ft.cel===t.nc&&ft.L<9.9&&(t.dop(t),t.dop=null,t.zeg=1);let r=Bv(.25,1,t.t);if(t.yaw!=null){let a=(t.yaw-t.yaw0)%6.28318;a>Math.PI&&(a-=6.28318),a<-Math.PI&&(a+=6.28318),ft.yaw=t.yaw0+a*r}if(t.pitch!=null&&(ft.pitch=t.pitch0+(t.pitch-t.pitch0)*r),Pn.L=ft.L,t.t>=1){let a=t.po;pn=null,kn.classList.remove("lot"),a?.()}}var Cm=(s,t)=>e=>{let n=Se.C.ziemia.sw.clone().applyQuaternion(Jf.clone().invert()),r=Math.atan2(-n.z,n.x)+t,o=((r-s*xm-Se.obrotZ(ft.lata))%6.28318+6.28318)%6.28318/6.30039;e.dl=(o>.5?o-.9973:o)/Am,e.dt0=Math.min(e.t,.9),e.t<1?(e.yaw0=ft.yaw,e.yaw=r):ft.yaw=r},cT=(s={})=>yo(7.42+Vr,{cel:"ziemia",pitch:.52,dop:Cm(17,.78),...s});function td(s){if(s==="ziemia")return cT();yo(bi(bn[s].R*(s==="saturn"?7.6:4))+Vr,{cel:s,pitch:s==="saturn"?.42:.22,dop:s==="slonce"?null:t=>{let e=Se.C[s].sw,n=s==="ksiezyc"?new z(...Se.C.ksiezyc.wz).normalize().applyQuaternion(Jf.clone().invert()):e;t.yaw0=ft.yaw,t.yaw=Math.atan2(-n.z,n.x)+(s==="ksiezyc"?Math.PI:-.85)}})}var sd={};function hT(s){Se.zyw.wczytaj(s).then(t=>{sd[s]=t,ft.miejsce===s&&(ft.lok=t)}).catch(t=>{console.error(t),(pn?.nm===s||ft.miejsce===s)&&(Bi("ziemia"),Kv("Nie uda\u0142o si\u0119 wczyta\u0107 terenu. Sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie."))})}var Kv=s=>{_m(s),setTimeout(()=>be("#blad").hidden=!0,6e3)};function bm(s){if(ft.miejsce&&ft.L<7.95)return;let t=ft.L>14.3?1e4:pn?pn.zeg?pn.nm?60:1500:Math.min(25e5,Gv(ft.L)):Gv(ft.L);if(bm.t=t,ir||id(In))return;let e=s*t/(Am*86400);ft.lata+=e,oh(ft.uklad,1,e),oh(ft.baza,1,e),ft.lata>400&&(ft.lata=To(Date.now()),ft.baza=ah(ft.lata),ft.uklad=ft.baza.slice(),ft.brud=!0)}function uT(s){let t=es[s];ed=!1,yo(t.L+Vr*.9,{cel:"ziemia",miejsce:s,dop:Cm(t.lo,.55),T:Em?void 0:Math.min(17,5+Math.abs(ft.L-8.1)*.5+3+Math.max(0,3.2-t.L)*.9)})}var ed=!1,fT=()=>ft.L<5.4;function Pm(s){In=s,Se.lud.st.tryb=s&&Se.lud.dane?s:null,Pn.sztucz=s?1:0,Pn.obl=s?0:1,zm()}async function dT(s){try{let t=!Se.lud.dane;await Se.lud.wczytaj(),t&&(Se.lud.dane.rok(2025,-1),mT()),In===s&&(Se.lud.st.tryb=s)}catch(t){if(console.error(t),In!==s)return;Bi("ziemia"),Kv("Nie uda\u0142o si\u0119 wczyta\u0107 danych o \u015Bwiecie. Sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie.")}}function Bi(s){if(!(!Zv||!_o[s]))if(be("#blad").hidden=!0,kn.classList.contains("start")&&ih(),Qv(_o[s][2]),Pm(id(s)?s:null),history.replaceState(null,"","#"+(sT[s]||s)),s==="galaktyka")yo(21.25,{pitch:.72});else if(id(s)){let[t,e]=_o[s][5];yo(7.36+Vr,{cel:"ziemia",pitch:e,dop:Cm(t,.3)}),dT(s)}else iT(s)?uT(s):td(s)}function Im(){if(pn&&pn.klucz)return pn.klucz;if(ft.miejsce&&ft.L<6.6)return ft.miejsce;if(In)return In;if(ft.L>=20.25)return"galaktyka";let s=ft.cel;return ft.L<Math.min(s==="ksiezyc"||s==="ziemia"?8.3:10.3,bi(bn[s].R)+2.1)?s:null}function Sm(){let s=vo.findIndex(t=>t[0]===(Im()??$v));Bi(vo[(s+1)%vo.length][0])}var $v="galaktyka";function zm(){let s=innerWidth<=760;Pn.przes=kn.classList.contains("start")?s?[-.06,-.14]:[.16,-.03]:s?[-.07,-.12]:[innerWidth>1100?.13:.07,0]}var sh=[];function li(s,t,e,n,i,r=1,a=null){let o=document.createElement(i?"button":"span");return o.className="et "+t,o.textContent=s,i&&(o.onclick=i,o.tabIndex=-1),be("#etykiety").append(o),sh.push({e:o,poz:e,wid:n,pri:r,w:0,lok:a}),o}function pT(){li("Tu jeste\u015Bmy","tu",()=>Se.rzut([0,0,0]),t=>t>18.7,null,9),li("S\u0142o\u0144ce","kl",()=>Se.C.slonce.kt>60?null:Se.rzut([0,0,0]),t=>t>9.6&&t<18.7,()=>td("slonce"),8),Ti.forEach((t,e)=>li(bn[t].n,"kl",()=>Se.C[t].kt>90?null:Se.rzut(Se.C[t].poz),n=>n>(t==="ziemia"?7.9:9.4)&&n<14.1&&n<Yv[e]+1.75,()=>td(t),t==="ziemia"?7:6)),li("Ksi\u0119\u017Cyc","kl",()=>Se.C.ksiezyc.kt>90?null:Se.rzut(Se.C.ksiezyc.poz),t=>t<9.75,()=>td("ksiezyc"),5);let s=Ai(rs(259,12.4)).map(t=>t*173*qv);li("Voyager 1, najdalszy wytw\xF3r cz\u0142owieka","gw",()=>Se.rzut(s),t=>t>13.5&&t<14.9,null,4),li("Galaktyka Andromedy","gw",()=>Se.rzut(Se.POZ_A),t=>t>20.6&&!kn.classList.contains("start"),null,3);for(let[t,...e]of ym.nazwy){let n=Ai(ar(e)).map(r=>r*Ov),i=Math.hypot(...e);li(t,"gw",()=>Se.rzut(n),r=>r>15.2&&r<18.9&&r<bi(i*Ov)+1.7,null,i<9?3:2)}for(let[t,e,n,i]of[["wulkan","Neapol",-11.8,-7],["wulkan","Pompeje",7.3,4.5],["tsunami","Lizbona",8.6,-4.6],["tsunami","Bel\xE9m",2.8,-2.6],["tsunami","Almada",7.3,-.9],["tsunami","Caparica",.6,2.9]])li(e,"mi",()=>{let r=ft.lok;return r&&Se.zyw.rzut(n,Se.zyw.wys(r,n,i)+.03,i)},r=>r<5.1,null,5,t);sh.sort((t,e)=>e.pri-t.pri)}function mT(){let s=Se.lud.dane;jf.forEach(([,n,i,r],a)=>li(n,"mi",()=>Se.naZiemi(i,r),()=>In==="statki",null,9));for(let[n,i,r]of[["Szanghaj",31,122.3],["Rotterdam",52,3.9],["Gda\u0144sk",54.5,18.9],["Nowy Jork",40.4,-73.8],["Los Angeles",33.7,-118.4],["Bombaj",18.9,72.6],["Santos",-24.2,-46.2],["Houston",29.2,-94.5],["Tokio",35.1,139.8]])li(n,"gw",()=>Se.naZiemi(i,r),()=>In==="statki",null,4);for(let[n,i,r]of[["Warszawa",52.2,21],["Nowy Jork",40.7,-74.2],["Tokio",35.7,139.7],["Bombaj",19.1,73],["S\xE3o Paulo",-23.5,-46.6],["Kapsztad",-33.9,18.5],["Singapur",1.3,104],["Lizbona",38.5,-9.2],["Marsylia",43.2,5.3],["Sydney",-33.8,151.3]])li(n,"gw",()=>Se.naZiemi(i,r),()=>In==="kable",null,4);let t={Frankfurt:"Frankfurt",Paris:"Pary\u017C",Istanbul:"Stambu\u0142",Beijing:"Pekin",Munich:"Monachium",Moscow:"Moskwa",Dubai:"Dubaj",London:"Londyn",Rome:"Rzym",Brussels:"Bruksela",Vienna:"Wiede\u0144",Zurich:"Zurych",Copenhagen:"Kopenhaga",Madrid:"Madryt",Shanghai:"Szanghaj","New York":"Nowy Jork",Newark:"Newark",Milano:"Mediolan",Milan:"Mediolan",Guangzhou:"Kanton",Seoul:"Seul",Singapore:"Singapur",Stockholm:"Sztokholm",Dublin:"Dublin",Athens:"Ateny",Geneva:"Genewa",Lisbon:"Lizbona",Philadelphia:"Filadelfia",Prague:"Praga",Tokyo:"Tokio",Duesseldorf:"D\xFCsseldorf",Cairo:"Kair","Hong Kong":"Hongkong",Antwerp:"Antwerpia",Doha:"Doha"},e=new Set;s.nazL.slice(0,50).forEach(([,n],i)=>{let r=t[n]||n;e.has(r)||(e.add(r),li(r,"gw",()=>Se.naZiemi(s.LV[i*2]/360,s.LV[i*2+1]/180),()=>In==="loty"&&i<14,null,5-i/20))});for(let[n,i,r]of[["Warszawa",52.2,21],["Nowy Jork",40.7,-74],["S\xE3o Paulo",-23.5,-46.6],["Delhi",28.6,77.2],["Lagos",6.5,3.4],["Pekin",39.9,116.4],["Tokio",35.7,139.7],["Londyn",51.5,-.1],["Kair",30,31.2],["Meksyk",19.4,-99.1],["Sydney",-33.9,151.2],["Moskwa",55.7,37.6]])li(n,"gw",()=>Se.naZiemi(i,r),()=>In==="ludzie",null,5);sh.sort((n,i)=>i.pri-n.pri)}function gT(){let s=innerWidth,t=innerHeight,e=[...wm,Jv],n=innerWidth<=760?58:104,i=kn.classList.contains("start")?null:Mo;for(let r of sh){let a=(r.lok?ft.lokalnie&&ft.miejsce===r.lok:!ft.miejsce||ft.L>7.2)&&r.wid(ft.L)?r.poz():null;if(a&&!Number.isFinite(a[0])&&(a=null),a){r.sz??=r.e.offsetWidth;let o=a[0],l=a[1],c=[o-6,l-15,o+r.sz+6,l+15];o<4||o+r.sz>s-n-4||l<54||l>t-12||e.some(h=>c[0]<h[2]&&c[2]>h[0]&&c[1]<h[3]&&c[3]>h[1])||[i].some(h=>h&&c[0]<h.right&&c[2]>h.left&&c[1]<h.bottom&&c[3]>h.top)?a=null:(e.push(c),r.e.style.transform=`translate(${o.toFixed(1)}px,${(l-16).toFixed(1)}px)`)}!!a!==r.w&&(r.w=!!a,r.e.classList.toggle("w",r.w))}}var wm=[],Jv=[0,0,0,0],Mo=null,Vv="",gm=0;function th(){let[,s,t]=ft.miejsce&&ft.L<6.6?[0,..._o[ft.miejsce].slice(3)]:In&&ft.L<8.4?[0,..._o[In].slice(3)]:eT.find(o=>ft.L>=o[0]),e=ft.cel,n=!In&&e!=="ziemia"&&ft.L<Math.min(e==="ksiezyc"?8.3:10.3,bi(bn[e].R)+2.1),i=n?bn[e].n:s==="Ziemia"&&e!=="ziemia"?bn[e].n:s==="Ziemia i Ksi\u0119\u017Cyc"&&e!=="ziemia"&&e!=="ksiezyc"?bn[e].n:s,r=i===s?t:nT[e]||t;if(i===Vv)return;Vv=i;let a=be("#opis");a.classList.add("zm"),clearTimeout(th.t),th.t=setTimeout(()=>{a.querySelector("h2").textContent=i,a.querySelector("p").textContent=r,a.classList.remove("zm"),Mo=a.getBoundingClientRect()},th.raz?240:0),th.raz=1}function Qv(s){document.querySelectorAll("[data-gr]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.gr===s)),document.querySelectorAll("[data-w]").forEach(t=>t.hidden=t.dataset.w!==s),Mo=be("#opis").getBoundingClientRect()}function Tm(){pn&&(pn.dop=null,pn=null,kn.classList.remove("lot"),Pn.L=ft.L)}function er(s){Tm(),kn.classList.contains("start")&&ih(),Pn.L=Rm(Pn.L+s)}var ih=()=>{kn.classList.remove("start"),zm()},nd=(s,t)=>{ft.lokalnie?(ft.yawL+=s,ft.pitchL=Math.max(.02,Math.min(1.35,ft.pitchL+t))):(ft.yaw+=s,ft.pitch=Math.max(-1.5,Math.min(1.5,ft.pitch+t)))};function Lm(){let s=be("#scena"),t=new Map,e=0;s.addEventListener("wheel",n=>{n.preventDefault(),er(Math.max(-90,Math.min(90,n.deltaY*(n.deltaMode?30:1)))*.0024)},{passive:!1}),be("#tasma").addEventListener("wheel",n=>{n.preventDefault(),er(Math.sign(n.deltaY)*.2)},{passive:!1}),s.addEventListener("pointerdown",n=>{s.setPointerCapture(n.pointerId),t.set(n.pointerId,[n.clientX,n.clientY]),Mi.yaw=Mi.pitch=0,pn&&t.size>1&&Tm(),e=0}),s.addEventListener("pointermove",n=>{let i=t.get(n.pointerId);if(!i)return;let r=n.clientX-i[0],a=n.clientY-i[1];if(t.set(n.pointerId,[n.clientX,n.clientY]),t.size===2){let[l,c]=[...t.values()],h=Math.hypot(l[0]-c[0],l[1]-c[1]);e&&er(-bi(h/e)*1.6),e=h;return}pn&&(pn.yaw=pn.pitch=null,pn.dop=null);let o=ft.lokalnie?.004:.0052*Math.min(1,Math.max(.16,(ft.dist/bn[ft.cel].R-1)*.32));Mi.yaw=-r*o,Mi.pitch=a*o,nd(Mi.yaw,Mi.pitch),t.t=performance.now()});for(let n of["pointerup","pointercancel"])s.addEventListener(n,i=>{t.delete(i.pointerId),e=0,performance.now()-(t.t||0)>60&&(Mi.yaw=Mi.pitch=0)});Lm.P=t,addEventListener("keydown",n=>{if(be("#dane").open||n.target.matches("input"))return;let i={ArrowUp:()=>er(-.18),ArrowDown:()=>er(.18),"+":()=>er(-.18),"-":()=>er(.18),ArrowLeft:()=>nd(-.09,0),ArrowRight:()=>nd(.09,0),n:Sm}[n.key];i?(n.preventDefault(),i()):n.key===" "&&!n.target.closest("button,a")&&(n.preventDefault(),be("#pauza").click())}),be("#lec").onclick=()=>Bi("ziemia"),be("#sam").onclick=()=>{ih(),be("#scena").focus()},be("#logo").onclick=()=>Bi("galaktyka"),be("#dalej").onclick=Sm,be("#eksy").innerHTML=vo.map(([n,i,r])=>`<button data-w="${r}" data-k="${n}"${r==="kosmos"?"":" hidden"}>${i}</button>`).join(""),be("#eksy").onclick=n=>{let i=n.target.closest("button");i&&Bi(i.dataset.k)},document.querySelectorAll("[data-gr]").forEach(n=>n.onclick=()=>{Qv(n.dataset.gr),be("#eksy").scrollLeft=0}),be("#pauza").onclick=()=>{ir=!ir,be("#pauza").classList.toggle("st",ir),be("#pauza").setAttribute("aria-label",ir?"Wzn\xF3w ruch":"Zatrzymaj ruch")},be("#o").onclick=()=>be("#dane").showModal(),be("#d-z").onclick=()=>be("#dane").close(),be("#dane").onclick=n=>{n.target.id==="dane"&&n.target.close()},be("#skala").oninput=n=>{Tm(),kn.classList.contains("start")&&ih(),Pn.L=Rm(+n.target.value)};for(let[n,i,r]of jv){let a=document.createElement("button");a.textContent=n,a.onclick=()=>{if(r)return Bi(r);if(i>20)return Bi("galaktyka");if(i<8)return Bi("ziemia");Pm(null),kn.classList.contains("start")&&ih(),history.replaceState(null,"",location.pathname),yo(i>20?i:i+Vr,{cel:i<10?"ziemia":ft.cel,pitch:i>20?.72:i<14&&i>10?.6:null})},be("#miejsca").append(a)}}var rd=1,ci=1,eh=16,nh=0;function Hv(){rd=Math.min(devicePixelRatio,vm?2:1.75),ci=Math.min(ci,rd);let s=innerWidth,t=innerHeight;Se.rozmiar(s,t,ci);let e=Math.tan(Se.cam.fov*xm/2)*Math.min(1,(s-(s>760?104:58))/t);Vr=Math.max(0,bi(.384/e)),Mm=bi(2*Math.tan(Se.cam.fov*xm/2)*s/t),nr.rozmiar(),zm(),Mo=be("#opis").getBoundingClientRect(),sh.forEach(n=>n.sz=void 0)}function t_(s){if(pn)lT(s);else{if(ft.miejsce&&Pn.L>7.9&&(ft.miejsce=ft.lok=null),In&&Pn.L>8.5&&Pm(null),Pn.L=Rm(Pn.L),ft.L+=(Pn.L-ft.L)*(1-Math.exp(-s*7)),!Lm.P.size){nd(Mi.yaw,Mi.pitch);let i=Math.exp(-s*4.2);Mi.yaw*=i,Mi.pitch*=i}kn.classList.contains("start")&&!Em&&(ft.yaw+=s*.012)}let t=i=>1-Math.exp(-s*i);for(let i of["sztucz","obl"])ft[i]+=(Pn[i]-ft[i])*t(2.6);for(let i of[0,1])Qf[i]+=(Pn.przes[i]-Qf[i])*t(2.4);if(ft.przes=Qf.map(i=>Math.round(i*1e4)/1e4),Se.lud.st.pauza=ir,bm(s),ft.lokalnie&&!ed){ed=!0;let i=es[ft.miejsce];ft.yawL=i.yaw,ft.pitchL=i.pitch,Se.zyw.zeruj(ft.lok),ft.lok.sila=ft.miejsce==="ewolucja"?25:0}else ft.lokalnie||(ed=!1);kn.classList.toggle("dzien",!!ft.lokalnie&&fT()),ft.dtL=ir?0:Math.min(s,.05),Se.klatka(s),gT(),th();let e=ft.L+Mm;if(nr.rysuj(e),gm+=s,gm>.09){gm=0,be("#wskaz b").textContent=Jc(10**e),document.activeElement!==be("#skala")&&(be("#skala").value=ft.L),be("#skala").setAttribute("aria-valuetext",Jc(10**e)),be("#data").textContent=new Date(Date.UTC(2e3,0,1,12)+ft.lata*Am*864e5).toLocaleDateString("pl-PL",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});let i=bm.t||0,r=i/3600,a=i/86400;be("#tempo").textContent=ir?"zatrzymane":"1"+Qc+"s = "+(r<1?Math.round(i/60)+Qc+"min":a<2?Math.round(r)+Qc+"godz.":a<60?Math.round(a)+Qc+"dni":Math.round(a/30.4)+Qc+"mies."),kn.classList.contains("start")||be("#czas").classList.toggle("nie",ft.L>14.3||!!In||!!ft.miejsce&&ft.L<7.95);let o=Im();o&&($v=o),o!==Wv&&(Wv=o,document.querySelectorAll("#eksy button").forEach(l=>{l.setAttribute("aria-pressed",l.dataset.k===o),l.dataset.k===o&&(be("#eksy").scrollLeft=l.offsetLeft-be("#eksy").offsetLeft-60)}))}wm=[];let n=innerWidth<=760&&Mo?Mo.top-16:1e4;if(nh%20===0){let i=be("#wskaz").getBoundingClientRect();Jv=[i.left-8,i.top,i.right,i.bottom]}[...be("#miejsca").children].forEach((i,r)=>{let a=nr.y(jv[r][1]+(r?Vr:0)+Mm),o=a<70||a>nr.H-(innerWidth>760?118:60)||Math.abs(a-nr.H/2)<46||a>n;o||(i.sz??=i.offsetWidth,wm.push([innerWidth-nr.W-i.sz-14,a-16,innerWidth,a+16])),i.classList.toggle("u",o),i.style.transform=`translateY(${(a-23).toFixed(1)}px)`})}var Wv=null,Xv=0;function e_(s){if(requestAnimationFrame(e_),window.__stop)return;let t=Math.min(.1,(s-Xv)/1e3||.016);Xv=s,t_(t),document.visibilityState==="visible"&&t<.1&&(eh+=(t*1e3-eh)*.04,++nh>70&&(eh>25&&ci>.7?(ci=Math.max(.7,ci*.84),Se.rozmiar(innerWidth,innerHeight,ci),nh=0):eh<12&&ci<rd&&nh>400&&(ci=Math.min(rd,ci*1.12),Se.rozmiar(innerWidth,innerHeight,ci),nh=0)))}async function xT(){try{let s=a=>fetch(a).then(o=>{if(!o.ok)throw Error(a);return o}),[t,e,n]=await Promise.all([s("dane/gwiazdy.bin").then(a=>a.arrayBuffer()),s("dane/nazwy.json").then(a=>a.json()),s("dane/morza.json").then(a=>a.json()),document.fonts.load("900 38px Waska","0\u017C")]);ym={gwiazdy:new Float32Array(t),nazwy:e,morza:n},Se=await Fv(be("#scena"),ym,vm,a=>be("#lec").style.setProperty("--post",a)),ft=Se.stan,ft.tilt=23.44,ft.baza=ah(ft.lata),ft.uklad=ft.baza.slice(),ft.brud=!0,ft.m=ft.mk=1,ft.barwa=[1,.86,.6],nr=kv(be("#tasma"),a=>er(a)),ci=Math.min(devicePixelRatio,vm?1.6:1.5),ft.yaw=2.5,ft.pitch=.62,pT(),Lm(),Hv(),Qf=[...Pn.przes],addEventListener("resize",Hv),new ResizeObserver(()=>nr.rozmiar()).observe(be("#tasma")),Se.kompiluj();let i=()=>{let a=ft.L,o=ft.plyw;for(let l of[18.7,15.5,12.5,9,7.4])ft.L=l,ft.plyw=l<8?1:0,Se.klatka(0);ft.L=a,ft.plyw=o,ft.brud=!0};i(),requestAnimationFrame(e_),kn.classList.add("zywe"),await Se.wczytaj(),i(),await Se.zyw.rozgrzej(),Zv=!0,be("#lec").disabled=!1,be("#lec span").textContent="Le\u0107 na Ziemi\u0119",kn.classList.add("gotowe");let r=location.hash.match(/^#([a-z]+)/)?.[1];r&&Bi(rT[r]||r),window.__S={GOT:sd,S:Se,st:ft,cel:Pn,wybierz:Bi,nastepne:Sm,gdzie:Im,klatka:t_,WID:vo,get lot(){return pn},get dpr(){return ci},get sr(){return eh}},be("#scena").addEventListener("webglcontextlost",a=>{a.preventDefault(),_m("Karta graficzna przerwa\u0142a rysowanie. Od\u015Bwie\u017C stron\u0119, \u017Ceby wr\xF3ci\u0107 do lotu.")})}catch(s){console.error(s),_m(/WebGL/i.test(s.message)?"Ta przegl\u0105darka nie uruchamia grafiki 3D. W\u0142\u0105cz przyspieszenie sprz\u0119towe albo otw\xF3rz stron\u0119 w Chrome, Edge lub Firefoksie.":"Nie uda\u0142o si\u0119 wczyta\u0107 danych. Sprawd\u017A po\u0142\u0105czenie i od\u015Bwie\u017C stron\u0119.")}}xT();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
