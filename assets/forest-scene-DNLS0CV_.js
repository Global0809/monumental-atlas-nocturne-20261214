import{BoxGeometry as e,BufferGeometry as t,Camera as n,CatmullRomCurve3 as r,Color as i,DataTexture as a,Float32BufferAttribute as o,Group as s,HalfFloatType as c,IcosahedronGeometry as l,InstancedMesh as u,LinearFilter as d,LinearMipmapLinearFilter as f,MathUtils as p,Mesh as m,MeshBasicMaterial as h,Object3D as g,PerspectiveCamera as _,PlaneGeometry as v,Points as y,RepeatWrapping as b,Scene as x,ShaderMaterial as S,SphereGeometry as C,TubeGeometry as w,UnsignedByteType as T,Vector2 as E,Vector3 as D,WebGLRenderTarget as O,WebGLRenderer as k}from"./three.module-CeVBJVoU.js";import{h as A}from"./index-CuSImqen.js";import{t as j}from"./terrestrial-reflection-CcsL5jZQ.js";import{t as M}from"./forest-figure-DMCqRHNh.js";function N(e){let t=new Float32Array(65536);for(let n=32;n>=1;n/=2){let r=256/n,i=Float32Array.from({length:r*r},e),a=.12*n**.22;for(let e=0;e<256;e++){let o=Math.floor(e/n),s=(o+1)%r,c=e/n-o;c*=c*(3-2*c);for(let l=0;l<256;l++){let u=Math.floor(l/n),d=(u+1)%r,f=l/n-u;f*=f*(3-2*f);let p=i[o*r+u]*(1-f)+i[o*r+d]*f,m=i[s*r+u]*(1-f)+i[s*r+d]*f;t[e*256+l]+=a*(p*(1-c)+m*c)}}}let n=new Uint8ClampedArray(4*t.length);for(let r=0;r<t.length;r++)n[r*4]=t[r]*228,n[r*4+1]=128+(t[r]-t[r&-256|r+1&255])*815,n[r*4+2]=128+(t[r]-t[(r+256)%t.length])*815,n[r*4+3]=e()*255;let r=new a(new Uint8Array(n.buffer),256,256);return r.wrapS=r.wrapT=b,r.magFilter=d,r.minFilter=f,r.generateMipmaps=r.needsUpdate=!0,r}var P=`
  uniform sampler2D reliefMap;
  uniform vec3 sky,deep,sun,lightTint;
  uniform float time,haze;
  vec3 keyLight=normalize(vec3(.39,.76,-.48));
  float canopy(vec3 p){
    vec2 q=p.xz-vec2(.51,-.63)*p.y;
    float broad=texture2D(reliefMap,q*.021+time*.00076).r;
    float narrow=texture2D(reliefMap,q*.087).r;
    return smoothstep(.425,.67,.68*broad+.32*narrow);
  }
  vec3 dawn(vec3 dir){
    float shaft=pow(max(0.,dot(dir,normalize(vec3(.10,.16,-1.)))),9.);
    float disk=pow(max(0.,dot(dir,normalize(vec3(.18,.33,-1.)))),41.);
    return sky*(.19+.85*shaft+.15*smoothstep(.0,.55,dir.y))
      +sun*(.11*shaft+.68*disk+.11*pow(max(.0,dot(dir,keyLight)),6.));
  }
  vec3 mist(vec3 p,vec3 c){
    vec3 view=p-cameraPosition;
    float dist=length(view);
    vec3 dir=view/max(.01,dist);
    float depth=max(0.,dist-2.8);
    float low=1.-smoothstep(.0,3.4,p.y);
    float fog=1.-exp(-haze*.045*depth*(.87+low*.44));
    return mix(c,dawn(dir),fog*fog);
  }
`,F=p.lerp,{PI:I,cos:L,sin:R,max:z,min:B,abs:V,sqrt:H}=Math,U=2*I,W=(e,t,n)=>new D(e,t,n);function G(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var K={amazon:[`#050f11`,`#53747b`,`#8bb6a5`,`#255445`,`#e6f5ff`,`#ffb870`,1.04,12],congo:[`#0d0e15`,`#696071`,`#beac90`,`#51593b`,`#ffe9d4`,`#ffc087`,1.18,10],mist:[`#060e16`,`#5b758d`,`#96c9d7`,`#2c5155`,`#e5f5ff`,`#caf2ff`,.78,15],borneo:[`#031117`,`#40697b`,`#78bab4`,`#185659`,`#d9fff7`,`#bcfff6`,.94,13],temperate:[`#0c1017`,`#576974`,`#9caa94`,`#2b4d3f`,`#ffebd1`,`#ffc889`,.64,19],coastal:[`#09111a`,`#66707c`,`#b4b3a6`,`#3c5c4d`,`#ffebcc`,`#fbc481`,.77,8]};function ee(e,t){let[n,r,a,o,s,c,l,u]=K[e]||K.amazon,d=G(t),f=e=>new i(e).offsetHSL((d()-.5)*.021,0,0),m=f(r),h=e===`coastal`?1.72:e===`mist`?.94:e===`temperate`?1.17:1.34,g=d()*2,_=e=>.74*R(e*.21+g)-.31*R(e*.31-.1*g),v=e=>_(e)+1.04+.85*R(e*.26+g);return{deep:f(n),sky:m,light:f(a),leaf:f(o),sun:f(s),pollen:f(c),girth:l,height:u,id:e,seed:t,wave:g,path:_,water:v,level:(e,t)=>{let n=e-v(t),r=V(n),i=h*(n<0?1:1.6)+.21*R(t*.82),a=p.smoothstep(r,i-.54,i+.87),o=.22*R(e*1.4+t*.19)+.17*L(t*.92-e*.28)+.031*R(e*7.8+t*2.4),s=(.33+.37*R(t*.33+g))*p.smoothstep(r,3,9);return B(-.46+.74*a+(o+s)*a,.12+p.smoothstep(V(_(t)-e),.81,1.88)*1.74)}}}function q(){let e=[],n=[],r=[],i=[],a=0;return{pos(t,i,o,s,c,l,u=0,d=0,f=0){return e.push(t,i,o),n.push(s,c,l),r.push(u,d,f),a++},pair(e,t,n,r){i.push(e,t,n,t,r,n)},build(){let a=new t;for(let[t,i]of[[`position`,e],[`normal`,n],[`mark`,r]])a.setAttribute(t,new o(i,3));return i.length&&a.setIndex(i),a}}}function J(e,t,n,i,a){t.length===3&&n[0]>.048&&(t=new r(t).getPoints(6),n=t.map((e,t)=>t<3?F(n[0],n[1],t/3):F(n[1],n[2],(t-3)/3)));let o=W(0,0,0),s=W(0,0,0),c=W(0,0,0),l=0,u=0,d=0;for(let r=0;r<t.length;r++){s.copy(t[B(t.length-1,r+1)]).sub(t[z(0,r-1)]).normalize(),r===0&&o.set(.32,.06,.95),c.crossVectors(o,s).normalize(),o.crossVectors(s,c).normalize();let f=t[r];r>0&&(d+=f.distanceTo(t[r-1]));for(let t=0;t<=i;t++){let s=U*t/i,p=o.x*L(s)+c.x*R(s),m=o.y*L(s)+c.y*R(s),h=o.z*L(s)+c.z*R(s),g=n[r]*(1+.068*R(5*s+d*.6)+.046*L(s*3)),_=e.pos(f.x+p*g,f.y+m*g,f.z+h*g,p,m,h,s,d,a);t||(u=_),r>0&&t>0&&e.pair(l+t-1,l+t,u+t-1,u+t)}l=u}}function Y(e,t,n,r,i,a,o,s=5){let c=0,l=L(n),u=R(n),d=o*2-1;for(let n=0;n<=s;n++){let f=n/s,p=f*r,m=i*(.005+R(f*I)**.91)*(1.34-f*.61),h=R(f*I)*(.18+o*.19)+a*f-.12*f*f,g=L(f*I)*(.18+o*.19)*I+a-.24*f,_=t.y+r*h,v=0;for(let i=-1;i<=1;i++){let a=i*m+r*.26*f*f*d,s=t.x+l*p-a*u,h=t.z+u*p+a*l,y=.47*i-.74*f*d,b=e.pos(s,_-m*(.35*V(i)-i*f*d),h,-u*y-l*g,1,l*y-u*g,o,f,i);i===-1&&(v=b),n&&i>-1&&e.pair(c+i,c+i+1,b-1,b)}c=v}}var te=`
  varying vec3 wp,wn,f;
  attribute vec3 mark;
  uniform float time,wind;
  void main(){
    wp=position;wn=normal;f=mark;
    #ifdef LEAF
      wp+=vec3(.095*sin(time*.76+position.z*.42),.06*cos(.62*time+position.x*2.5),.04*sin(time+position.y))*f.y*wind;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
  }`,X=`
  ${P}
  varying vec3 wp,wn,f;
  uniform vec3 leaf;
  uniform float mirrored;
  void main(){
    if(mirrored>.5&&wp.y<.0)discard;
    vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
    float spot=canopy(wp);
    vec3 H=normalize(keyLight+V);
    vec3 c;
    #ifdef LEAF
      float mid=abs(f.z);
      vec4 cuticle=texture2D(reliefMap,vec2(f.z*.13,f.y*.45+f.x));
      float vein=(1.-smoothstep(.0,.034,mid))*.6+
        .29*pow(.5+.5*cos((f.y-.17*mid+.055*mid*mid)*112.),7.);
      float edge=smoothstep(.973,.996,mid);
      float holes=smoothstep(.63,.72,cuticle.r)*smoothstep(.55,.98,mid);
      if(holes>.54)discard;
      N=normalize(N+vec3(cuticle.g-.5,.0,cuticle.b-.5)*.36);
      if(dot(N,V)<.0)N=-N;
      float back=max(.0,dot(-N,keyLight));
      float front=max(.0,dot(N,keyLight));
      float gloss=pow(max(.0,dot(H,N)),29.);
      float rim=pow(clamp(1.-dot(N,V),.0,1.),3.);
      c=mix(leaf,lightTint,.19*f.x)*(.16+.95*spot*(.19+front+.57*back));
      c*=mix(.25,1.,f.y)*(.59+.63*cuticle.r+.29*vein);
      c+=sun*(.24*gloss+.042*rim+.011*edge)*(.09+.91*spot);
    #elif defined(BARK)
      // The stem generator duplicates the UV seam. Follow the growth of
      // every branch instead of projecting across a slanted trunk.
      vec2 q=vec2(f.x/6.2831853,f.y);
      vec4 broad=texture2D(reliefMap,q*vec2(1.,.064));
      vec4 furrow=texture2D(reliefMap,q*vec2(4.,.24)+.097*broad.r);
      float crevice=smoothstep(.28,.49,furrow.r);
      float moss=smoothstep(.53,.66,broad.r*.72+furrow.r*.28+f.z*.06);
      vec3 tangent=normalize(vec3(N.z,.01,-N.x));
      N=normalize(N+tangent*(furrow.g-.5)*1.48+vec3(.0,(broad.b-.5)*.42,.0));
      float front=max(dot(N,keyLight),0.);
      float rim=pow(clamp(1.-abs(dot(N,V)),.0,1.),3.);
      float gloss=pow(max(.0,dot(N,H)),17.);
      c=mix(vec3(.052,.042,.037),leaf*.82,moss);
      c*=(.11+.58*front)*(.45+.74*spot)*(.34+.66*crevice);
      c*=.44+.56*smoothstep(-.15,1.3,wp.y);
      c+=sun*(.075*gloss+.041*rim)*(.15+.85*spot)*furrow.r;
      c+=sky*.12*rim;
    #else
      vec4 mineral=texture2D(reliefMap,wp.xz*.29);
      vec4 grit=texture2D(reliefMap,wp.xz*2.34);
      N=normalize(N+vec3(mineral.g-.5,.0,mineral.b-.5)*.62);
      float front=max(dot(N,keyLight),.0);
      float glint=pow(max(.0,dot(N,H)),16.);
      c=mix(vec3(.014,.013,.012),leaf*.51,mineral.r)*(.33+.73*front*spot);
      c*=.24+.77*grit.r;
      c+=sun*.17*spot*glint;
      c*=.38+.62*smoothstep(-.07,.42,wp.y);
    #endif
    gl_FragColor=vec4(mist(wp,c),1.);
    #include <colorspace_fragment>
  }`;function Z(e,t,n,r){let i=new S({uniforms:r,defines:n,side:2,vertexShader:te,fragmentShader:X}),a=new m(t,i);e.add(a)}function ne(e,n,i,a){let{id:s,seed:c,level:u,path:d,water:f,girth:m,height:h,wave:g}=n,_=G(c),b=G(c+718),x=[],C=q(),w=q(),T=[],E=[],D=a?41:73,O=s===`temperate`,k=s===`coastal`,A=s===`borneo`,j=new v(58,69,144,186).rotateX(-I/2),M=j.attributes.position;for(let e=0;e<M.count;e++){let t=M.getX(e),n=M.getZ(e)-15,r=p.smoothstep(V(t),8,26);M.setXYZ(e,t,u(t,n)+r*(5.8+1.21*R(n*.54)+.82*L(n*.73+t)),n)}j.computeVertexNormals(),j.setAttribute(`mark`,new o(new Float32Array(M.count*3),3)),Z(e,j,{},i);function N(e,t,n,r,i,a,o,s=_()){for(let c=0;c<o;c++){let o=_()*U,c=_()*2-1,l=(.45+.55*_())*H(1-c*c)*(.78+.14*L(o*3)+.12*R(c*6+o*5)),u=e+L(o)*r*l,d=n+R(o)*r*l,f=t+c*i;T.push(u,f,d),E.push(a*(.45+_()*.92),s*.6+_()*.4,_())}}for(let e=0;e<D;e++){let t=e%2==0?1:-1,n=e<31?7.1-e*1.48:-42+_()*53,i=e<31?2.75+_()*1.63:5.2+_()*14.34,o=d(n)+t*i+(t===1?.75:0),c=u(o,n)-.23,l=(.51+.72*_())*h,f=(_()-.4)*1.8,p=(_()-.5)*1.5,g=_()-.5,v=(.14+_()**1.3*.66)*m,y=e<31?13:6,S=_(),T=[],E=[],D=_()*I,A=e=>W(o+f*e+.39*R(e*5.7+D)*e+g*1.7*R(e*3.5),c+l*e,n+p*e+.57*R(e*5.72)*e);for(let e of[0,.035,.075,.14,.25,.33,.43,.57,.68,.76,.84,.92,1])T.push(A(e)),E.push(v*(1.01-.78*e+.78*Math.exp(-34*e)));if(J(C,T,E,y,S),e<31)for(let e=0;e<(k?10:6);e++){let r=U*e/(k?10:6)+D,i=(.8+_()*1.49)*(s===`congo`?1.77:k?2.13:1),a=o+L(r)*i,f=n+R(r)*i;if((a-d(f))*t<1.12)continue;let p=(s===`congo`?3.7:k?2.39:1.55)*(.62+.69*b()),m=W(F(o,a,.39)-.28*R(r),c+p*(.19+.31*b()),F(n,f,.42)+.27*L(r)),h=W(a,u(a,f)-.36,f);if(J(C,[A(p/l),m,h],[v*.44,v*(k?.17:.32),.035],7,S),b()>.36){let e=h.clone().add(W(.61*R(r),-.22,-.61*L(r)));J(C,[m,m.clone().lerp(e,.41).add(W(.24*R(r),.12,.32*L(r))),e],[v*.23,.079,.012],5,S)}}let j=O?11:7;for(let t=0;t<j;t++){let n=.26+t/j*.67,i=A(n),o=t*2.4+D,c=(1.64+_()*2.34)*(O?1-n*.75:1),l=A(n).add(W(L(o)*c,O?.1:.51+_()*2.64,R(o)*c)),u=i.clone().lerp(l,.55).add(W(_()-.5,(O?-.31:.11)-_()*.43,_()-.5));if(V(l.x-d(l.z))<1.8&&l.y<4.7&&(l.y+=2.65),V(u.x-d(u.z))<1.71&&(u.y=z(u.y,3.33)),J(C,[i,u,l],[v*.34,.13*v,.018],5,S),e<31&&i.y<10){let e=u.clone().lerp(l,.24);for(let t=0;t<(a?1:3);t++){let n=o+(.29+b())*(t%2==0?-1:1),r=e.clone().add(W(L(n)*(1+b()),.28+b(),R(n)*(1+b())));J(C,[e,e.clone().lerp(r,.37).add(W(.32*b(),-.32,.15*b())),r],[.064*v,.036*v,.005],4,S),x.push(r)}}let f=O?1.34:k?1.7:2;for(let t=0;t<(e<31?3:1);t++){let t=l.clone().add(W((_()-.5)*.83,_()*.4,(_()-.5)*.63)),n=f*(.39+.58*_());if(N(t.x,t.y,t.z,n,.35*n+.25,1.12,a?26:e<31?82:43),!(e>=31&&a))for(let n=0;n<(e<31?10:5);n++)Y(w,t,_()*U,.29+_()*.67,.06+_()*.13,-.24+.4*_(),_(),3)}if(e<31&&_()<(s===`mist`?.75:.27)){let e=l.clone(),t=[e];for(let n=1;n<=5;n++){let r=e.clone().add(W(.29*R(n*.95+o),-n*.92,.35*L(n+o)));if(r.y<.35||V(r.x-d(r.z))<1.38)break;t.push(r),_()>.42&&N(r.x,r.y,r.z,.27,.4,.74,20)}if(t.length>1){let e=a?t:new r(t).getPoints(t.length*3);J(C,e,e.map((t,n)=>.027-.024*n/(e.length-1)),4,.98)}}}}for(let e=0;e<(a?460:830);e++){let t=10-_()*42,n=e%2==0?-1:1,r=d(t)+n*(1.2+_()**1.9*8.9),i=u(r,t);if(i<.02)continue;let o=.24+_()**2*.97,s=W(r,i-.04,t),c=_()*U;for(let e=0;e<(a?5:9);e++)Y(w,s,c+e*2.4,o*(.49+.6*_()),o*(.04+_()*.1),.24+_()*.69,_(),a?4:7);_()>.42&&N(r,i+.34*o,t,.73*o,.43*o,.72,a?12:43)}if(A)for(let e=0;e<12;e++){let t=(e%2==0?1:-1)*(5+_()*6),n=-6-e*2.6,r=3+_()*9.3;J(C,[W(t,-.4,n),W(t+.28,r*.52,n-.4),W(t-.42,r*.88,n),W(t-.74,r,n)],[2.8,2.44,1.67,.047],11,.8),N(t-.45,r,n,2.34,1.24,.91,550)}for(let e of x)N(e.x,e.y,e.z,.79,.27,.93,a?23:62);let B=G(c+163);for(let e=0;e<153;e++){let t=e%2==0?1:-1,n=e<91?7-B()*41:-26-B()*21,r=d(n)+t*((e<91?6.4:0)+B()*17),i=.07+B()**1.5*.49,o=h*(.9+B()*.95),s=(B()-.5)*3;J(C,[W(r,-.4,n),W(r+s*.12,.25*o,n+.21),W(r+s*.39,.62*o,n-.11),W(r+s,o,n)],[1.37*i,i,.63*i,.12*i],5,.63),e%2==0&&N(r,1.6+_()*1.7,n,2.66,1.97,2.91,a?72:190)}let K=G(c+334),ee=q(),te=new l(1,1),X=te.attributes;for(let e=0;e<(a?194:448);e++){let t=8-K()*38,n=e%2==0?-1:1,r=f(t)+n*((k?1.72:s===`mist`?.94:O?1.17:1.34)*(n<0?1:1.6)+K()*1.3-.41),i=u(r,t);if(i<-.29||V(r-d(t))<1.2)continue;let a=.03+K()**2*.32,o=U*K(),c=.21+K()*.52,l=W(),p=W();for(let e=0;e<X.position.count;e++){l.fromBufferAttribute(X.position,e);let n=.87+.16*R(l.z*4.3+l.x*6.5+o);l.multiplyScalar(a*n),l.y*=c,l.z*=.71,p.fromBufferAttribute(X.normal,e),p.y/=c,p.z/=.71,ee.pos(r+l.x*L(o)-l.z*R(o),i+l.y,t+l.x*R(o)+l.z*L(o),p.x*L(o)-p.z*R(o),p.y,p.x*R(o)+p.z*L(o))}}te.dispose(),Z(e,ee.build(),{},i),Z(e,C.build(),{BARK:1},i),Z(e,w.build(),{LEAF:1},i);let ne=new t;ne.setAttribute(`position`,new o(T,3)),ne.setAttribute(`spore`,new o(E,3));let re=new S({uniforms:i,depthWrite:!1,transparent:!0,blending:1,vertexShader:`
      ${P}
      uniform float wind,travel,sizeScale,presence;
      varying vec2 slope;
      uniform vec2 pointer;
      uniform vec3 leaf;
      attribute vec3 spore;
      varying vec4 tint;
      void main(){
        vec3 p=position;
        float phi=time*.47+p.y*.29+spore.z*6.28;
        vec2 wake=p.xz-cameraPosition.xz;
        float dynamic=(1.-smoothstep(.0,4.8,length(wake)))*travel;
        p.xz+=vec2(cos(phi),sin(phi*1.48))*(.048+dynamic*.32)*wind;
        p.y+=(.096*sin(p.x*1.35+time*.46)+dynamic*spore.z*.28)*wind;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*mv;
        vec2 delta=clip.xy/max(.1,clip.w)-pointer;
        float force=(1.-smoothstep(.02,.4,length(delta)))*wind*presence*(1.-smoothstep(2.,17.,-mv.z));
        mv.xy+=vec2(delta.x-delta.y*.37,delta.y+delta.x*.37)*force*1.72;
        gl_Position=projectionMatrix*mv;
        float faraway=1.-smoothstep(21.,46.,-mv.z);
        float dapple=pow(.5+.5*sin(p.x*1.57+p.z*.87+p.y*.56),2.);
        float angle=spore.z*6.28;
        slope=vec2(cos(angle),sin(angle));
        vec3 base=mix(leaf,lightTint,spore.y*.17)*(.04+.32*dapple+spore.z*.12);
        tint=vec4(mist(p,base),(.55+.37*spore.y)*faraway*smoothstep(.25,2.,-mv.z));
        gl_PointSize=clamp((spore.x*sizeScale*79.)/max(1.,-mv.z),1.,29.);
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec2 slope;
      void main(){
        vec2 p=gl_PointCoord-.5;
        vec2 q=mat2(slope.x,slope.y,-slope.y,slope.x)*p;
        float dd=abs(q.x)*1.95+q.y*q.y*2.;
        if(dd>.5)discard;
        float edge=1.-smoothstep(.28,.5,dd);
        gl_FragColor=vec4(tint.rgb*(.86+.28*edge),tint.a*edge);
        #include <colorspace_fragment>
      }`}),ie=new y(ne,re);ie.renderOrder=1,e.add(ie)}function re(e,n,r,i){let a=G(n.seed+12),s=n.path(-17.3),c=i?5200:13900,l=[],u=[],d=8+Math.floor(a()*7),f=a()*.45+.65;for(let e=0;e<c;e++){let t=e%d*2.3999,n=.5+.5*Math.cos(5*t),r=a(),i=.24+n*.25,o=Math.max(0,(r-i)/(1-i)),c=t+f+Math.sin(r*7+t)*.23,p=.1+o**1.38*(3.18-.69*n)+.32*Math.exp(-14*r),m=Math.floor(a()*4)*1.57+t,h=Math.max(0,(o-.34)*1.5)**1.36,g=a()**2*(.14+h*.67),_=r*7.6,v=s-.18+.32*Math.sin(_)+Math.cos(c)*p+Math.cos(m)*h+g*(a()-.5),y=-17.3+.21*Math.cos(_)+Math.sin(c)*p+Math.sin(m)*h+g*(a()-.5),b=.53+r*(4.74+n*1.86)+o*.28*Math.sin(_+t)+Math.sin(m*4.3)*h*.68+g*(a()-.5);l.push(v,b,y),u.push(a(),r,a())}let p=new t;p.setAttribute(`position`,new o(l,3)),p.setAttribute(`identity`,new o(u,3));let m=new S({uniforms:r,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 identity;
      varying vec4 ink;
      uniform float time,wind,sizeScale,arrival,presence;
      uniform vec3 pollen,leaf,sun,lightTint;
      uniform vec2 pointer;
      void main(){
        float leafMass=identity.y;
        float phi=identity.x*6.283+time*.34;
        float packedMass=smoothstep(.0,.54,arrival+.22-identity.y*.59);
        vec3 rest=vec3(cos(phi)*3.1,.23+sin(phi)*.15,sin(phi)*4.);
        vec3 p=position;
        p.xz+=rest.xz*(1.-packedMass);
        p.y=mix(rest.y,p.y,packedMass);
        p.xz+=vec2(cos(phi+p.y),sin(phi))*leafMass*.059*wind;
        p.x+=.12*leafMass*sin(time*.71+p.y)*wind;
        vec4 view=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*view;
        vec2 off=clip.xy/max(.01,clip.w)-pointer;
        float wake=(1.-smoothstep(.0,.34,length(off)))*wind*presence;
        view.xy+=off*wake*(1.+2.1*identity.x);
        gl_Position=projectionMatrix*view;
        float pointLight=.5+.5*pow(.5+.5*sin(3.*phi),4.);
        vec3 c=mix(sun,pollen,.18+leafMass*.5+.19*identity.x);
        ink=vec4(c,pointLight*(.016+.61*packedMass)*(.03+.97*arrival)*(.38+.62*identity.x));
        gl_PointSize=clamp((1.33+identity.z*2.96)*sizeScale*8./max(1.,-view.z),.7,15.);
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        float radius=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.015,.5,radius)));
      }`}),h=new y(p,m);h.renderOrder=5,e.add(h)}function ie(e,t){let r=!t&&e.extensions.has(`EXT_color_buffer_float`),i=new O(64,64,{depthBuffer:!0,samples:t?0:2,type:r?c:T}),a={frame:{value:i.texture},texel:{value:new E(1/640,1/480)}},o=new m(new v(2,2),new S({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame;
      uniform vec2 texel;
      float hash(vec2 p){vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
      void main(){
        vec2 uv=st-.5;
        float v=dot(uv,uv);
        vec3 c=texture2D(frame,st).rgb;
        vec3 halo=vec3(0.);
        for(int i=0;i<10;i++){
          float n=float(i),a=2.399963*n;
          vec2 sampleAt=st+vec2(cos(a),sin(a))*(2.+n*1.18)*texel;
          vec3 hit=texture2D(frame,sampleAt).rgb;
          halo+=max(hit-.25,vec3(0.));
        }
        c+=halo*.052;
        c*=mix(1.12,.42,smoothstep(.04,.47,v));
        // Gentle film shoulder. Keep the toe cool, and apply dither after
        // conversion so shadow detail never sparkles along the boardwalk.
        c=1.-exp(-c*1.27);
        c=pow(max(c,vec3(.0)),vec3(1.11,1.067,1.052));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hash(floor(gl_FragCoord.xy))-.5)*.017;
      }`}));o.frustumCulled=!1;let s=new n;return{resize(e,t){i.setSize(e,t),a.texel.value.set(1/e,1/t)},draw(t,n){e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(null),e.render(o,s)},dispose(){i.dispose(),o.material.dispose(),o.geometry.dispose()}}}var ae=2*Math.PI,oe=(e,t,n)=>new D(e,t,n),se={fern:`#70df94`,copper:`#ee9a5c`,glacier:`#87e0f4`,indigo:`#ac9cfa`},ce=e=>{let t=new Set,n=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material),e.isInstancedMesh&&e.dispose()});for(let e of t)e.dispose();for(let e of n)e.dispose();e.clear()},Q=(e,t,n)=>{let r=new m(t,n);return e.add(r),r};function le(e,t){let n=Q(e,new C(67,24,16),new S({uniforms:t,side:1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position-cameraPosition;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${P}
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(dawn(normalize(direction)),1.);
        #include <colorspace_fragment>
      }`}));n.renderOrder=-2}function ue(t,n,i){let a=G(i.seed+311),{path:o}=i,s=(e=!1)=>new S({uniforms:n,defines:e?{METAL:1}:{},vertexShader:`
      varying vec3 p,n;
      varying float plank;
      varying vec2 st;
      void main(){
        st=uv;n=normal;plank=0.;
        vec4 pt=vec4(position,1.);
        #ifdef USE_INSTANCING
          pt=instanceMatrix*pt;
          plank=fract(sin(instanceMatrix[3].z*12.4)*427.73);
          n=mat3(instanceMatrix)*normal;
        #endif
        p=pt.xyz;
        gl_Position=projectionMatrix*modelViewMatrix*pt;
      }`,fragmentShader:`
      ${P}
      uniform vec3 walker;
      varying vec3 p,n;
      varying float plank;
      varying vec2 st;
      void main(){
        vec3 V=normalize(cameraPosition-p);
        vec3 N=normalize(n);
        float cover=canopy(p);
        vec3 c;
        #ifdef METAL
          float rim=pow(clamp(1.-abs(dot(N,V)),.0,1.),2.);
          float glint=pow(max(.0,dot(normalize(keyLight+V),N)),24.);
          float reflection=smoothstep(.2,.88,reflect(-V,N).y);
          c=vec3(.006,.009,.012)+sky*(.06+.21*rim)+sun*(.19*reflection+.72*glint)*(.25+.75*cover);
          c*=.24+.76*smoothstep(.0,.77,p.y);
        #else
          // Keep the grain local to each board, even on the turns.
          vec2 q=st*vec2(.18,.7)+vec2(0.,plank);
          vec4 stain=texture2D(reliefMap,p.xz*vec2(.075,.2));
          vec4 wood=texture2D(reliefMap,q+stain.r*.077);
          vec4 grain=texture2D(reliefMap,q*vec2(2.2,1.73)+wood.r*.031);
          float edge=smoothstep(.0,.057,min(st.y,1.-st.y));
          float rain=smoothstep(.34,.66,stain.r*.52+wood.r*.48);
          N=normalize(N+vec3(.017*(grain.g-.5),.0,.092*(grain.b-.5)));
          vec3 reflected=reflect(-V,N);
          float side=pow(max(.0,reflected.y),.42);
          float gleam=pow(max(.0,dot(reflected,normalize(vec3(.06,.24,-1.)))),18.);
          float spec=(.008+.21*gleam)*(.21+.79*rain)*(.19+.81*cover);
          c=mix(vec3(.024,.018,.014),vec3(.076,.052,.035),plank)*(.24+.62*wood.r+.14*grain.r)*(.32+.76*cover);
          c+=sun*spec*(.32+.68*grain.r)+sky*.12*side*rain;
          c*=.32+.68*edge;
          c*=.51+.49*smoothstep(.0,.21,min(st.x,1.-st.x));
          c*=.16+.84*max(.0,N.y);
          vec2 shadow=(p.xz-walker.xz-vec2(-.06,.11))*vec2(2.71,1.44);
          c*=1.-.89*exp(-dot(shadow,shadow));
        #endif
        gl_FragColor=vec4(mist(p,c),1.);
        #include <colorspace_fragment>
      }`}),c=s(),l=s(!0);function d(e,n,r){let i=new u(e,n,r.length),a=new g;r.forEach(([e,t,n,r,o,s,c],l)=>{a.position.set(e,t,n),a.scale.set(r,o,s),a.rotation.y=c,a.updateMatrix(),i.setMatrixAt(l,a.matrix)}),t.add(i)}let f=[],p=[],m=[],_=[];for(let e=0;e<211;e++){let t=10-e*.22,n=o(t),r=Math.atan2(o(t+.1)-o(t-.1),.2);if(f.push([n,.32,t,1.82+.027*a(),.105,.213,r]),e%11==0)for(let e of[-1,1]){let i=n+.865*e;p.push([i,.2,t,.038,1.26,.065,r]),p.push([i,.394,t,.075,.042,.143,r]),p.push([i,.806,t,.052,.066,.124,r]),m.push([i,.758,t,.043,.021,.069,r]),_.push(i,.758,t+.029)}}d(new e,c,f),d(new e,l,p),d(new e,new h({color:`#ffd4a0`}),m);for(let e of[-1,1]){let n=new r(Array.from({length:64},(t,n)=>{let r=10-n*.735;return oe(o(r)+.865*e,.84,r)}));Q(t,new w(n,144,.022,9),l);let i=new w(n,144,.0038,5);for(let e of[-.22,-.37])Q(t,i,l).position.y=e}return _}function de(e,n,r,i,a){let s=G(r.seed+912),c=[],l=[],u=(e,t,n,r,i)=>{c.push(e,t,n),l.push(s()*ae,r,i)};for(let e=0;e<a.length;e+=3)u(...a.slice(e,e+3),1.3,2);for(let e=0;e<(i?480:963);e++){let e=10-s()*45;u(r.path(e)+(s()-.5)*16,.14+s()**2*7,e,.63+s()*.82,0)}for(let e=0;e<207;e++){let t=8-s()*33,n=r.path(t)+(e%2?1:-1)*(1.15+s()*3.3);u(n,Math.max(.07,r.level(n,t)+.23*s()),t,.57+s(),1)}let d=new t;d.setAttribute(`position`,new o(c,3)),d.setAttribute(`state`,new o(l,3));let f=new S({uniforms:n,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 state;
      uniform vec3 pollen,lightTint,sun;
      uniform float time,wind,sizeScale;
      varying vec4 tone;
      void main(){
        float phase=state.x+time*.72;
        vec3 p=position;
        if(state.z<.5)p+=.37*wind*vec3(sin(phase+p.y),sin(phase*.67+p.x),cos(phase*.73));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float d=-mv.z;
        gl_Position=projectionMatrix*mv;
        float brightness=.65+.35*sin(phase*2.3+p.z*1.2);
        float lamp=step(1.5,state.z);
        vec3 color=mix(mix(sun,pollen,.18+.63*state.z),vec3(1.,.53,.24),lamp);
        tone=vec4(color,(.06+.47*brightness*brightness+lamp*.12)*smoothstep(.48,2.,d)*(1.-smoothstep(13.,37.,d)));
        gl_PointSize=clamp((36.+lamp*91.)*sizeScale*state.y/max(1.,d),2.,93.);
      }`,fragmentShader:`
      varying vec4 tone;
      void main(){
        float d=length(gl_PointCoord-.5);
        float core=(1.-smoothstep(.012,.048,d));
        float energy=.39*exp(-13.*d)+core*.98;
        gl_FragColor=vec4(tone.rgb+vec3(.33,.35,.34)*core,tone.a*energy);
      }`}),p=new y(d,f);p.renderOrder=4,e.add(p)}function fe(e,n,r){let i=G(r.seed+37),a=new t,s=[],c=[];for(let e=0;e<20;e++){let t=-1.5-e*1.18,n=-4.2+i()*6.8,r=.3+i()*3.77,a=6.94+i()*.28;for(let[e,i]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])s.push(n+i*a+e*r*(1-.5*i),-.5+13.8*i,t),c.push(e,i)}a.setAttribute(`position`,new o(s,3)),a.setAttribute(`uv`,new o(c,2));let l=Q(e,a,new S({uniforms:n,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 st;
      varying vec3 p;
      uniform float time;
      void main(){
        st=uv;p=position;
        p.x+=.14*sin(time*.2+p.z*.11);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;varying vec3 p;
      uniform vec3 sun;uniform float time;
      uniform sampler2D reliefMap;
      void main(){
        float veil=texture2D(reliefMap,vec2(st.x*.52+.25*p.z+time*.0017,st.y*.23)).r;
        float ray=exp(-5.*st.x*st.x)*(.46+.69*veil);
        float edge=smoothstep(.0,.14,st.y)*(1.-smoothstep(.76,1.,st.y));
        float distance=abs(p.z-cameraPosition.z);
        float fade=smoothstep(1.4,4.,distance)*(1.-smoothstep(17.,32.,distance));
        gl_FragColor=vec4(sun,ray*edge*fade*.037);
      }`}));l.renderOrder=3,l.material.forceSinglePass=!0}function pe(e,t){return Q(e,new v(54,56).rotateX(-Math.PI/2).translate(0,0,-12),new S({uniforms:t,vertexShader:`varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec3 p;uniform vec3 sky,lightTint,deep;
        uniform vec2 pixels;uniform sampler2D reflection;
        uniform float time;
        uniform sampler2D reliefMap;
        void main(){
          vec2 uv=gl_FragCoord.xy/pixels;
          float f=pow(1.-abs(normalize(cameraPosition-p).y),2.);
          vec2 wave=texture2D(reliefMap,p.xz*vec2(.13,.49)+time*vec2(.0034,-.017)).gb-.5;
          wave+=.54*(texture2D(reliefMap,p.xz*vec2(.26,1.1)+time*vec2(-.01,.009)).gb-.5);
          vec2 flow=wave*vec2(.021,.047);
          vec3 reflected=texture2D(reflection,uv+flow).rgb;
          reflected=mix(reflected,texture2D(reflection,uv+flow*2.3).rgb,.26);
          vec3 c=deep*.36+sky*.035+reflected*(.35+.56*f);
          c+=lightTint*.089*smoothstep(.16,.32,wave.y);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}))}function me(e,t,n=100557,{quality:r=`high`,slug:a=``}={}){let o=document.createElement(`canvas`),c=o.getContext(`webgl2`,{antialias:!0,powerPreference:`high-performance`});if(!c)throw Error(`Forest graphics unavailable. Using the still clearing.`);let l=new k({canvas:o,context:c,antialias:!0,powerPreference:`high-performance`});l.domElement.setAttribute(`aria-hidden`,`true`);let u=r===`performance`||innerWidth<770,d=new _(54,1,.12,86),f=e.parentElement?.querySelector(`.grovecap`),m=new s,h=new x;h.add(m);let g=j(m,0,u),v=r===`performance`?null:ie(l,u),y=new E,b=new E,S=new D,C={...g.uniforms,mirrored:{value:0},walker:{value:oe(200,0,0)},reliefMap:{value:N(G(n+804))},arrival:{value:0},time:{value:0},wind:{value:+!t},travel:{value:0},pointer:{value:b},presence:{value:0},sizeScale:{value:1},seed:{value:n%5717/5717},sky:{value:null},lightTint:{value:null},leaf:{value:null},deep:{value:null},sun:{value:null},pollen:{value:null},haze:{value:1},suit:{value:new i(se.glacier)}},w=pe(h,C),T=new AbortController,O={entry:[9,3.4,2.91],walk:[4.45,1.94,2.07],clearing:[-6.85,2.02,3.31]},P={z:9,y:3,ty:3,amount:0},F=!1,I=1,L=null,R,z=!1,B=!1,V=!1,H=`entry`,U=null,W=0,K=0,q=matchMedia(`(prefers-reduced-motion: reduce)`),J=()=>!!t||q.matches;function Y(t,n=!1){if(z||B||!L||!R||!e.clientWidth)return;let r=J()?0:t/1e3,i=Math.max(.01,Math.min(.15,(t-K)/1e3));K=t,C.time.value=r,C.wind.value=+!J(),b.lerp(y,1-Math.exp(-i*7.2)),C.presence.value=p.lerp(C.presence.value,+F,1-Math.exp(-i*7.2));let a=J()?0:b.x*p.clamp(d.aspect,.46,1),o=J()?0:b.y,{z:s,y:c,ty:f,amount:m}=P,_=J()?0:.078*Math.sin(r*.49),x=V?-.62*I:0,T=m>.01&&!J(),{path:E}=L;C.travel.value=T?m:0,C.arrival.value=p.smoothstep(3-s,.2,9.76),d.position.set(E(s)+_+x+a*.21,c+(V?.34:0)+.017*Math.sin(r*1.5),s);let D=1-p.smoothstep(d.aspect,.54,1.18),O=E(s-9)+(V?.32*I:0);if(D&&V){let e=d.position.x,t=e+(E(s-4.67)+.272*I-e)*11/4.67,n=e+(E(-17.3)-e)*11/(s+17.3);O=p.lerp(O,p.lerp(t,n,.49*C.arrival.value),D)}let k=f+o*(.87-.53*D)-(V?.49+.54*D:0);if(d.lookAt(S.set(O+a*(1.46-.97*D),k,s-11)),R.root.visible=V&&H!==`entry`,R.root.visible){let e=s-4.67;R.root.position.set(E(e)+.272*I,.372,e),R.root.rotation.y=Math.atan2(E(e+.1)-E(e-.1),.2),R.pose((4.45-s)*Math.PI/.582,m,r)}R.root.visible?C.walker.value.copy(R.root.position):C.walker.value.set(200,0,0);let A=T||Math.abs(y.x-b.x)+Math.abs(y.y-b.y)>.004;C.mirrored.value=1;try{g.render(l,h,d,[w],n||A,t,u?6:12)}finally{C.mirrored.value=0}v?v.draw(h,d):l.render(h,d)}function te(e){W=0,z||B||document.hidden||J()||!L||(e-K>=1e3/(u?30:60)-1&&Y(e),X())}function X(){W||z||B||document.hidden||J()||!L||(W=requestAnimationFrame(te))}function Z(){let t=e.clientWidth,n=e.clientHeight;if(!t||!n||z)return;let r=Math.min(devicePixelRatio||1,u?1.24:1.69,Math.sqrt((u?5e5:16e5)/(t*n)));d.aspect=t/n,d.fov=54+8*(1-p.smoothstep(d.aspect,.54,1.18));let i=f?Math.min(n*.28,Math.max(0,f.offsetHeight-48)):0;d.setViewOffset(t,n,0,i,t,n),d.updateProjectionMatrix(),l.setPixelRatio(r),l.setSize(t,n,!1),v?.resize(l.domElement.width,l.domElement.height),C.sizeScale.value=r*p.clamp(n/570,.63,1.39),Y(performance.now(),!0)}function ae(e,t=!1){if(!O[e]||z)return;H=e,U?.kill();let[n,r,i]=O[e];if(J()||t||Math.abs(n-P.z)<.04){Object.assign(P,{z:n,y:r,ty:i,amount:0}),Y(performance.now(),!0);return}let a={t:0},o={...P};U=A.to(a,{t:1,duration:p.clamp(Math.abs(n-P.z)/2.14,1.98,7),ease:`sine.inOut`,onUpdate(){for(let[e,t]of Object.entries({z:n,y:r,ty:i}))P[e]=p.lerp(o[e],t,a.t);P.amount=Math.sin(a.t*Math.PI)**.54},onComplete(){P.amount=0,Y(performance.now(),!0)}})}function Q(e){if(L?.id===e||z)return;ce(m),L=ee(e,n);let t=O.clearing[0];I=L.path(t-4.67)<p.lerp(L.path(t),L.path(-17.3),4.67/10.45)?-1:1;for(let e of[`sky`,`leaf`,`deep`,`sun`,`pollen`])C[e].value=L[e];C.lightTint.value=L.light,C.haze.value=e===`mist`?1.85:e===`coastal`?.74:e===`congo`?1.28:1,h.background=L.sky.clone().lerp(L.sun,.21),le(m,C),ne(m,L,C,u);let r=ue(m,C,L);de(m,C,L,u,r),fe(m,C,L),re(m,L,C,u),R=M(m,C),Y(performance.now(),!0),X()}function me(e,t){V=!!e,C.suit.value.set(se[t]||se.glacier),Y(performance.now(),!0)}function he(t){if(J())return;F=!0;let n=e.getBoundingClientRect();y.set((t.clientX-n.left)/n.width*2-1,1-(t.clientY-n.top)/n.height*2)}function ge(t){t.preventDefault(),B=!0,e.dataset.scene=`fallback`,cancelAnimationFrame(W)}function _e(){J()?(U?.kill(),ae(H,!0)):X()}let{signal:$}=T;e.addEventListener(`pointermove`,he,{signal:$}),e.addEventListener(`pointerleave`,()=>{F=!1,y.set(0,0)},{signal:$}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(cancelAnimationFrame(W),W=0):X()},{signal:$}),q.addEventListener(`change`,_e,{signal:$}),l.domElement.addEventListener(`webglcontextlost`,ge,{signal:$}),e.append(l.domElement);let ve=new ResizeObserver(Z);return Z(),ve.observe(e),f&&ve.observe(f),queueMicrotask(()=>{!L&&!z&&Q(`amazon`)}),{habitat:Q,shot:ae,setAvatar:me,dispose(){z=!0,T.abort(),ve.disconnect(),U?.kill(),cancelAnimationFrame(W),ce(h),C.reliefMap.value.dispose(),v?.dispose(),g.dispose(),l.dispose(),l.forceContextLoss?.(),l.domElement.remove()}}}export{me as createForestScene};