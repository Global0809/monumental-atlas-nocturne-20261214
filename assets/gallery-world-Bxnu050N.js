import{a as e,c as t,n,o as r,r as i,s as a,t as o}from"./gallery-space-tDWVr574.js";import{BoxGeometry as s,BufferGeometry as c,CanvasTexture as l,CatmullRomCurve3 as u,Float32BufferAttribute as d,Group as f,MathUtils as p,Mesh as m,PlaneGeometry as h,Points as g,Raycaster as _,SRGBColorSpace as v,Scene as y,ShaderMaterial as b,TextureLoader as x,TubeGeometry as S,Vector2 as C,Vector3 as w,VideoTexture as T,WebGLRenderTarget as E}from"./three.module-CeVBJVoU.js";import{d as D}from"./index-CuSImqen.js";function O(e){let t=[],n=[],r=[],i=e?48:90,a=e?11:18;for(let e=-14;e<=14;e++){let s=e*.648,c=s*.472+.21*Math.sin(s*1.54),l=t.length/3,u=.727+.182*Math.sin(s*1.27)+.111*Math.cos(s*2.05);for(let e=0;e<i;e++){let d=o*e/i,f=d+c,p=(.5+.5*Math.sin(d*3+.5*Math.sin(d*2+s*.67)))**2,m=u*(.72+.62*p+.12*Math.sin(d*2+s*.9));for(let c=0;c<a;c++){let u=o*c/a,h=.5+.5*Math.sin(u),g=.26+h*(m-.26),_=s+.145*Math.sin(d*3+.3)+.26*p*h**2+Math.cos(u)*(.168-.105*h+.022*Math.cos(d*6))-.18*h*(1-p);t.push(Math.cos(f)*g,_,Math.sin(f)*g),r.push(h,p);let v=l+e*a+c,y=e===i-1?-(i-1)*a:a,b=c===a-1?1-a:1;n.push(v,v+b,v+y,v+y,v+b,v+b+y)}}}let s=new c;return s.setAttribute(`position`,new d(t,3)),s.setAttribute(`fold`,new d(r,2)),s.setIndex(n),s.computeVertexNormals(),s}function k(e,t){let n=new f;e.add(n);let r={value:0},i={value:0},a={value:0},s={clock:r,phase:i,strength:a},c=new b({uniforms:s,side:2,vertexShader:`
      varying vec3 view,n;
      varying float h;
      varying vec2 facet;
      attribute vec2 fold;
      uniform float clock,phase,strength;
      void main(){
        vec3 p=position;
        float a=.087*sin(p.y*1.3-.6*clock)+.15*strength*sin(p.y+phase);
        mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
        p.xz=turn*p.xz*(1.+.025*sin(clock*.6+p.y)+strength*.13*fold.x);
        vec3 norm=normal;norm.xz=turn*norm.xz;
        vec4 v=modelViewMatrix*vec4(p,1.);
        view=v.xyz;h=p.y;facet=fold;n=normalMatrix*norm;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec3 view,n;
      varying float h;
      varying vec2 facet;
      uniform float clock,phase,strength;
      float brush(float x,float width){return exp(-abs(x)*width);}
      vec3 skylight(vec3 r,float blur){
        float a=r.x*.46+r.y*.92+.18*r.z;
        float b=r.x*.82-r.y*.41+.37*r.z;
        vec3 c=vec3(.16,.49,.63)*brush(a-.69,6.);
        c+=vec3(.74,.92,.99)*brush(a-.73,39.*blur);
        c+=vec3(.54,.74,.88)*brush(b+.58,23.*blur);
        c+=vec3(.62,.44,.87)*brush(a+.57,15.*blur);
        c+=vec3(.98,.51,.32)*brush(b-.58,29.*blur)*smoothstep(-.7,.7,-r.y);
        return c;
      }
      void main(){
        vec3 P=normalize(view),N=normalize(n);
        if(dot(N,P)>0.)N=-N;
        vec3 R=reflect(P,N),T=refract(P,N,.68);
        float edge=1.-clamp(-dot(N,P),0.,1.);
        float lip=facet.x;
        float margin=pow(max(0.,lip),8.);
        float path=h*1.07-clock*.95+phase;
        float flare=pow(.5+.5*cos(path),12.)*(.78+strength);
        vec3 hue=mix(vec3(.78,.43,.41),vec3(.28,.71,.74),.5+.5*sin(h*1.32+phase*.55));
        vec3 c=vec3(.012,.033,.046)+mix(vec3(.114,.047,.15),vec3(.028,.13,.135),.5+.5*cos(h+T.x*3.6))*(.32+.67*lip);
        vec3 iris=reflect(T,normalize(vec3(T.z,-N.y,T.x)));
        c+=skylight(iris,.56)*(.14+.48*margin);
        c+=skylight(R,1.)*(.41+.56*edge+.15*facet.y);
        float etch=brush(lip-.851,64.)+.72*brush(lip-.91,101.);
        c+=hue*(.26*edge+margin*.125+etch*(.19+.42*flare));
        c+=vec3(.74,.84,.94)*pow(edge,6.)*.59;
        c+=hue*flare*(margin*.22+.14*edge+.11*facet.y);
        c*=.66+.34*smoothstep(.12,.68,abs(T.y)+.52*margin);
        gl_FragColor=vec4(c,1.);
      }`});n.add(new m(O(t),c));let l=new b({uniforms:s,vertexShader:`varying float h;
      void main(){h=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float clock,phase,strength;varying float h;
      void main(){
        float pulse=pow(.5+.5*cos(h*1.07-clock*.95+phase),12.);
        gl_FragColor=vec4(mix(vec3(.14,.27,.35),vec3(.81,.96,1.),pulse*(.75+.4*strength)),1.);
      }`});for(let e=0;e<3;e++){let r=Array.from({length:112},(t,n)=>{let r=(n/111-.5)*18,i=r*1.25+e*o/3,a=e===2?.154:.23;return new w(Math.cos(i)*a,r,Math.sin(i)*a)});n.add(new m(new S(new u(r),t?135:240,e===2?.038:.013,6),l))}return{root:n,clock:r,phase:i,strength:a}}function A(e,t){let n=a(14008),r=[],i=[],s=t?13800:43500;for(let e=0;e<s;e++){let t=n()*o,a=n()**1.62;if(e/s<.69){let i=e/s<.52?0:1,o=3.4+a*2.8*(n()+n()-1),c=o*Math.cos(t)*2.44,l=o*Math.sin(t)*1.33,u=-1.72+Math.cos(2*t+.88)*.86+.17*c+.72*Math.sin(t*3+.73)+a*(n()+n()-1)*4.6+i*.38;r.push(c,u,l)}else if(e/s<.89){let e=n()*18-9,t=.96+n()**2*1.72,i=1.12*e+n()*o;r.push(t*Math.cos(i),e,t*Math.sin(i))}else r.push((n()-.5)*24,(n()-.5)*15,(n()-.5)*12+1);i.push(n(),n(),n())}let l=new c;l.setAttribute(`position`,new d(r,3)),l.setAttribute(`seed`,new d(i,3));let u={clock:{value:0},phase:{value:0},strength:{value:0},pointer:{value:new C},flow:{value:new C},size:{value:1},focus:{value:8}},f=new g(l,new b({uniforms:u,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    attribute vec3 seed;
    uniform float clock,phase,strength,size,focus;
    uniform vec2 pointer,flow;
    varying vec3 hue;varying float opacity,defocus;
    void main(){
      float u=clock*.17;
      vec3 p=position;
      float a=u*.26+.337*phase+.31*sin(p.y*.41+u);
      p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
      float wave=pow(.5+.5*cos(p.y*1.07-clock*.95+phase),9.);
      p.y+=.31*sin(p.x*.91+u*2.)+.21*sin(p.x*.95+p.y*2.1+seed.y+u+phase*.8);
      p.x+=.23*cos(p.z+u+seed.y);
      p.xz*=1.+.12*strength*(.75+wave)*seed.y;
      vec4 eye=modelViewMatrix*vec4(p,1.);
      vec4 clip=projectionMatrix*eye;
      vec2 d=clip.xy/max(.001,clip.w)-pointer;
      float feather=exp(-dot(d,d)*11.);
      float dz=abs(-eye.z-focus);
      defocus=smoothstep(1.6,8.,dz);
      clip.xy+=feather*clip.w*(flow*.27+d*.18);
      gl_Position=clip;
      float bokeh=1.1+pow(seed.x,4.)*3.2+defocus*(1.52+pow(seed.z,13.)*13.);
      gl_PointSize=clamp(size*bokeh*(1.+.46*strength+.15*wave),1.,21.);
      hue=mix(vec3(.54,.42,.82),vec3(.32,.75,.78),smoothstep(-3.,3.,p.x+sin(p.y*1.8)));
      hue=mix(hue,vec3(1.,.54,.34),smoothstep(.73,.99,seed.y)+.16*wave);
      opacity=(.063+.93*seed.x*seed.x)*(1.-defocus*.58)*(.75+.28*sin(u*3.4+seed.y*32.)+.61*wave);
      opacity*=1.-smoothstep(14.,24.,-eye.z);
      opacity*=1.-.62*smoothstep(.5,3.,p.y);
    }`,fragmentShader:`
    varying vec3 hue;varying float opacity,defocus;
    void main(){
      float r=length(gl_PointCoord-.5)*2.;
      float blur=(1.-smoothstep(.69,1.,r))*(.29+.35*smoothstep(.4,.8,r));
      float core=exp(-4.*r*r)+.34*exp(-11.*r*r);
      gl_FragColor=vec4(hue,opacity*mix(core,blur,defocus));
    }`}));f.frustumCulled=!1,e.add(f);let p=new m(new h(2,2),new b({uniforms:u,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99,1.);}`,fragmentShader:`
    uniform float clock,phase;uniform vec2 pointer;varying vec2 st;
    void main(){
      vec2 q=st-.5+.026*pointer;
      float t=clock*.076+.27*phase;
      vec3 c=vec3(.007,.015,.023);
      c+=vec3(.058,.193,.19)*exp(-3.62*length(q-vec2(.52,.43)));
      c+=vec3(.143,.067,.218)*exp(-4.3*length(q+vec2(.31,.47)));
      c+=vec3(.035,.09,.157)*exp(-4.*length(q-vec2(.04,.57)));
      c+=vec3(.215,.093,.049)*exp(-6.8*length(q-vec2(.108+.1*sin(t),-.44)));
      gl_FragColor=vec4(c,1.);
    }`}));return p.renderOrder=-30,p.frustumCulled=!1,e.add(p),u}var j=4.16,M=2.68,N=4.74,P=1.035,F=Math.PI,I=`
  varying vec2 st;
  varying vec3 N,P;
  varying float facing;
  void main(){
    vec3 pos=position;
    st=position.xy/vec2(4.16,2.68)+.5;
    pos.z-=position.x*position.x*.028;
    vec4 v=modelViewMatrix*vec4(pos,1.);
    N=normalMatrix*(normal+vec3(.056*position.x*normal.z,0.,0.));
    P=v.xyz;facing=normal.z;
    gl_Position=projectionMatrix*v;
  }`,L=`
  uniform sampler2D picture,letters,spine;
  uniform float light,clock,seed,video,ready,speed,hover,passing;
  uniform vec3 shade;
  uniform vec2 fit,head,screen;
  varying vec2 st;
  varying vec3 N,P;
  varying float facing;
  float line(float x,float w){return exp(-abs(x)/w);}
  float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){
    vec3 n=normalize(N),v=normalize(P),r=reflect(v,n);
    float edge=1.-clamp(abs(dot(n,v)),0.,1.);
    vec2 u=st-.5;
    vec2 qd=(abs(u)-.5)*vec2(1.552,1.)+.059;
    float dist=.059-length(max(qd,0.))-min(max(qd.x,qd.y),0.);
    float alive=clock*.16+seed;
    float meniscus=1.-smoothstep(.001,.035,dist);
    vec2 drift=vec2(sin(alive*.72)*.007,cos(alive)*.01);
    vec2 offset=head*vec2(-.017,.017)*light;
    vec2 q=(u*(.95-.036*hover-.115*passing)-meniscus*u*.088+drift+offset)*fit+.5;
    vec2 shear=vec2(.0005+.009*meniscus+.003*speed,.0002+.002*meniscus);
    float lod=1.23*pow(1.-light,2.)+speed*.58;
    vec3 image=vec3(texture2D(picture,q+shear,lod).r,texture2D(picture,q,lod).g,texture2D(picture,q-shear,lod).b);
    if(video>.5)image=pow(max(image,vec3(0.)),vec3(2.2));
    float gray=dot(image,vec3(.25,.62,.13));
    image=mix(vec3(gray),image,.82+.12*hover);
    vec3 base=mix(.065*shade+vec3(.002),image,ready);
    vec3 c=pow(max(base,vec3(.0)),vec3(.477));
    // The film sits below the optical surface. The outer picture floats in
    // the glass, with an exposure hold under the white centre lettering.
    float reveal=smoothstep(.1,.82,passing);
    float shadow=.54+.34*smoothstep(.065,.27,abs(u.y));
    shadow*=1.-.52*smoothstep(.25,.47,abs(u.y));
    c*=mix((.79+.14*hover)*shadow,1.,reveal);
    c+=vec3(.008,.018,.025)+shade*.02;

    // Refract the live 3D scene at three wavelengths. The curved panel
    // changes the direction and separation of the rays at the polished rim.
    vec2 uv=gl_FragCoord.xy/screen;
    vec3 ray=refract(v,n,.681);
    vec2 bend=(ray.xy-v.xy)*vec2(screen.y/screen.x,1.);
    vec2 path=uv+bend*(.12+.27*meniscus)-u*meniscus*.048;
    vec2 split=bend*(.018+.035*meniscus+.012*speed);
    vec3 behind=vec3(texture2D(spine,path+split).r,texture2D(spine,path).g,texture2D(spine,path-split).b);
    vec3 echo=texture2D(spine,vec2(1.-uv.x,uv.y)+.11*r.xy).rgb;
    float clear=(.32+.29*meniscus+.21*edge)*(1.-reveal);
    vec2 blur=vec2(.002,.003)*(1.-meniscus);
    behind=.58*behind+.21*(texture2D(spine,path+blur).rgb+texture2D(spine,path-blur).rgb);
    float film=smoothstep(.0,.06,dist);
    c*=.77+.23*film;
    c+=behind*clear*(.29+.71*smoothstep(.04,.195,abs(u.y)));
    c+=echo*(.047+.23*edge+.05*speed)*(1.-reveal);
    float f=r.x*.73+r.y*.38-.26*head.x;
    vec3 foil=mix(vec3(.48,.76,.91),vec3(1.,.74,.59),.5+.5*cos(4.4*f+r.z*3.5+seed));
    float key=f-.15-.21*cos(alive*.78)+.54*speed;
    float beam=line(key,.12);
    float glint=line(f+.57,.19)+line(f-.26,.078)+.77*line(f-.65,.147);
    float rim=line(dist-.019,.00174)+.31*line(dist-.027,.00084);
    vec3 reflection=foil*(.06+.16*glint+.13*edge)*beam;
    reflection+=foil*(rim*(.14+.52*glint)+.145*pow(edge,2.));
    reflection+=vec3(.55,.72,.89)*meniscus*(.031+.28*glint);
    reflection+=vec3(.85,.94,.98)*line(key,.031)*line(dist-.014,.009);
    if(facing>.72){
      vec2 filmUV=st+vec2(.0026*head.x,.002*head.y);
      vec4 word=texture2D(letters,filmUV,lod*.68);
      c=mix(c,word.rgb,word.a*(1.-smoothstep(.038,.47,passing))*mix(1.-.94*smoothstep(.3,.68,1.-light),1.,1.-smoothstep(.275,.41,abs(u.y))));
    }else{
      float cut=abs(sin(f*6.+alive*.38+seed));
      c=vec3(.008,.025,.032)+.37*behind+.135*c+foil*(.06+.44*glint)*pow(cut,5.);
      c+=vec3(.72,.83,.98)*line(f+.44,.024);
    }
    float trace=pow(max(0.,cos(5.*(u.x+.43*u.y)-clock*.65-head.x*1.4)),16.);
    reflection+=foil*(.18+.5*speed+.28*hover)*trace*line(dist-.012,.0075);
    c+=reflection*(1.-reveal);
    c=mix(vec3(.015,.031,.045),c,.076+.924*light);
    c+=.027*(noise(gl_FragCoord.xy)-.5);
    gl_FragColor=vec4(c,1.);
  }`;function R(e,t){let n=new E(1,1,{stencilBuffer:!1,samples:t?0:2}),r={spine:{value:n.texture},screen:{value:new C}},a=new y,o=new m(new h(2,2),new b({uniforms:r,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99,1.);}`,fragmentShader:`
      varying vec2 st;uniform sampler2D spine;uniform vec2 screen;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){
        vec2 d=2.1/screen;
        vec3 c=texture2D(spine,st).rgb;
        vec3 glow=texture2D(spine,st+d).rgb+texture2D(spine,st-d).rgb;
        glow+=texture2D(spine,st+vec2(-d.x,d.y)).rgb+texture2D(spine,st+vec2(d.x,-d.y)).rgb;
        c+=max(vec3(0.),glow*.25-.107)*.22;
        c+=.026*(noise(gl_FragCoord.xy)-.5);
        gl_FragColor=vec4(c,1.);
      }`}));return o.frustumCulled=!1,o.renderOrder=-50,e.add(o),{set:a,uniforms:r,expose(e,i){let{x:o,y:s}=e.getDrawingBufferSize(r.screen.value),c=Math.min(1,Math.sqrt((t?534e3:162e4)/(o*s)));n.setSize(Math.max(1,Math.round(o*c)),Math.max(1,Math.round(s*c))),e.setRenderTarget(n);try{e.render(a,i)}finally{e.setRenderTarget(null)}return c},dispose(){n.dispose(),i(a)}}}function z(e,t){let n=t.getContext(`2d`),r=e.title.replace(/\s+/g,` `).trim().toUpperCase(),i=`Chivo,monospace`,a=window.innerWidth<660,o=D(e.city)?.name||e.city||`Atlas`;n.clearRect(0,0,t.width,t.height),n.save();let s=r.split(` `),c=[r],l=r.length<=6?116:100;n.font=`340 100px Space,Geist,sans-serif`,n.letterSpacing=r.length<8?`4px`:`0px`;let u=e=>n.measureText(e).width,d=u(r);if(d>940&&s.length>1){for(let e=1;e<s.length;e++){let t=[s.slice(0,e).join(` `),s.slice(e).join(` `)],n=Math.max(...t.map(u));n<d&&(d=n,c=t)}l=89}l=Math.floor(Math.min(l,83300/Math.max(1,d))),n.textAlign=`center`,n.textBaseline=`alphabetic`,n.fillStyle=`#f4f6f6`,n.shadowColor=`#010809b0`,n.shadowBlur=14,n.shadowOffsetY=2,n.font=`340 `+l+`px Space,Geist,sans-serif`;let f=330+l*.35+(c.length-1)*l*.503;c.forEach((e,t)=>n.fillText(e,512,f+(t-c.length+1)*l*1.005,843)),n.textAlign=`left`,n.font=a?`400 31px `+i:`400 24px `+i,n.letterSpacing=`1.55px`,n.fillStyle=`#daf0f1`,n.shadowBlur=8,n.fillText((o+`    /    `+(e.interest||`Discovery`)).toUpperCase(),68,92,711);let p=e.caption||e.source||``;n.font=a?`400 32px `+i:`400 25px `+i,n.letterSpacing=`0px`,n.fillStyle=`#dee9eb`;let m=p.length>42?p.slice(0,41).trimEnd()+`…`:p;n.fillText(m,68,592,676),n.strokeStyle=`#e3f7fa`,n.lineWidth=2.5,n.beginPath(),n.moveTo(952,572),n.lineTo(932,592),n.moveTo(932,572),n.lineTo(952,572),n.lineTo(952,592),n.stroke(),n.font=a?`400 31px `+i:`400 24px `+i,n.letterSpacing=`1.35px`,n.textAlign=`right`,n.fillText(e.action?.startsWith(`saveWorld`)?`EXPLORE`:`OPEN`,910,591),n.restore()}function B(t,n,r,i){let a=document.createElement(`canvas`);a.width=1024,a.height=660;let o=new l(a);o.anisotropy=4;let s={...i,head:{value:new C},passing:{value:0},hover:{value:0},speed:{value:0},fit:{value:new C(1,1)},clock:{value:0},light:{value:1},video:{value:0},ready:{value:0},seed:{value:0},shade:{value:new w(.16,.35,.44)},picture:{value:null},letters:{value:o}},c=new b({uniforms:s,vertexShader:I,fragmentShader:L}),u=new m(t,c);n.add(u);let d=null,f=null,p=null,h=null,g=()=>{p&&(p.pause(),p.removeAttribute(`src`),p.load(),h?.dispose(),h=null,p=null,s.picture.value=f,s.video.value=0)};function _(t){if(d===t||(g(),f&&=(f.dispose(),null),s.picture.value=null,s.ready.value=0,d=t,u.visible=!!t,!t))return;s.seed.value=e(t.id)%13;let n=[[.29,.52,.66],[.48,.34,.57],[.33,.58,.52],[.63,.34,.28],[.27,.45,.62]];s.shade.value.fromArray(n[e(t.id)%n.length]),z(t,a),o.needsUpdate=!0;let i=t.image||`./gallery/`+t.id+`.webp`;f=new x().load(i,e=>{if(e!==f){e.dispose();return}e.colorSpace=v,e.anisotropy=4;let t=e.image.width/e.image.height*M/j;s.fit.value.set(Math.min(1,1/t),Math.min(1,t)),s.picture.value=e,s.ready.value=1,r()},void 0,()=>r())}function y(){d&&(z(d,a),o.needsUpdate=!0)}function S(e){if(!e){g();return}if(p||!d?.video)return;let t=document.createElement(`video`);p=t,t.src=d.video,t.playsInline=!0,t.loop=!0,t.muted=!0,t.play().then(()=>{t===p&&(h=new T(t),s.picture.value=h,s.ready.value=1,s.video.value=1)}).catch(()=>{p===t&&g()})}return{box:u,properties:s,bind:_,refresh:y,play:S,dispose(){_(null),o.dispose()}}}function V(e,i,a,o,c){let l,u,d,m,h,g,v=e.querySelector(`.hx-save`),y=new w,b=!0,x=1,S=i.length,T=new Map,E=new C,D=new C,O=!1,I=a.pos,L=0,z=0;try{if(l=t(e,{reduced:a.reduced,onFallback:o,quality:c,frame:(t,o,s)=>{let{camera:c,width:f,height:m,renderer:_}=t,C=a.pos,w=Math.round(C),O=f/m<.99,k=f<=850,A=O?.384:n(f/m*.31,.475,.585),R=O?.872:k?.48:.528,B=Math.max(M/A,j/(R*f/m)),V=B/(2*Math.tan(c.fov*F/360)),H=t.still?1:1-Math.exp(-s*6.5);E.lerp(a.aim,H);let U=a.flight,W=O?0:k?.064:.018,G=O?.008:-.023,K=n(Math.abs(C-I)/Math.max(.001,s)*.24,0,1);L=t.still?0:r(L,K,1-Math.exp(-s*14)),I=C,z=t.still?0:r(z,a.hover*(1-L),H);let q=t.still?0:1-p.smoothstep(o,0,1.33),J=C-q*.31;c.position.set(E.x*.4+.079*Math.sin(o*.221),E.y*.27+q*.6,N+V*(1-.8*U-.021*z+.115*L+.19*q)),c.lookAt(0,.02+.022*Math.cos(o*.51),N),c.rotation.z+=.044*q+.021*L,(l.lastW!==f||l.lastH!==m)&&(l.lastW<660!=f<660&&h.forEach(e=>e.refresh()),l.lastW=f,l.lastH=m,c.setViewOffset(f,m,-W*f,G*m,f,m),e.style.setProperty(`--panel-w`,(m*j/B).toFixed(1)+`px`),e.style.setProperty(`--panel-h`,(m*M/B).toFixed(1)+`px`),e.style.setProperty(`--panel-x`,((.513+W)*100).toFixed(2)+`%`),e.style.setProperty(`--panel-y`,((.496-G)*100).toFixed(2)+`%`));let Y=u;Y.clock.value=o,Y.phase.value=J,Y.strength.value=L,Y.pointer.value.copy(E),Y.flow.value.subVectors(E,D).multiplyScalar(4),Y.size.value=_.getPixelRatio()*x*n(m/670,.69,1.68),Y.focus.value=V,D.copy(E),d.root.rotation.y=-J*.84+.132*o,d.root.rotation.z=.052+.067*Math.sin(o*.29+J),d.clock.value=o,d.phase.value=J,d.strength.value=L,d.root.position.y=Math.sin(J*.57)*.82,d.root.position.x=.037+.28*Math.cos(o*.244)+.24*E.x,d.root.position.z=.96;let X=new Set,Z=Math.min(2,Math.floor((S-1)/2)),Q=Math.min(2,Math.ceil((S-1)/2));for(let e=w-Z;e<=w+Q;e++)X.add(e);for(let[e,t]of T)X.has(e)||(t.bind(null),T.delete(e));for(let e of X){let n=i[(e%S+S)%S];if(!T.has(e)){let t=h.find(e=>!e.box.visible);t.bind(n),T.set(e,t)}let{box:r,properties:a,play:s}=T.get(e),c=e-J,l=Math.abs(c),u=c*P;a.light.value=1-p.smoothstep(l,.18,1.77)*(c<0?.99:.97),c<0&&!O&&(a.light.value*=1-.69*p.smoothstep(l,.55,1.11)),O&&(a.light.value*=1-.31*p.smoothstep(l,.59,1.11)),a.clock.value=o,a.speed.value=L,a.passing.value=U,a.head.value.copy(E),a.hover.value=z*a.light.value;let d=O?3.89:1.26,f=N*Math.sin(u)*(O?.27:1)*(c<0?.994:1.045),m=O?1:c<0?2.25:.88;r.position.set(f,-c*d+.039*Math.sin(o*.42+e),N*(1-(1-Math.cos(u))*m)+.05*z);let g=u*(O?.43:c<0?.55:.846)-.172*(1-U)+E.x*.085;r.rotation.set(.009-.044*Math.sin(c)+E.y*.061,g,.017*Math.sin(e*.82-.51)-.018*Math.cos(o*.22),`YXZ`),s(!t.still&&l<.15&&!document.hidden)}if(x=g.expose(_,c),v){let e=T.get(w).box;e.updateMatrixWorld(),y.set(j*(O?.385:.407),M*(O?.341:.372),-.009).applyMatrix4(e.matrixWorld).project(c);let t=(y.x*.5+.5-.513-W)*f,n=(.5-y.y*.5-.496+G)*m;v.style.transform=`translate(-50%,-50%) translate(`+Math.round(t)+`px,`+Math.round(n)+`px)`;let r=(1-p.smoothstep(Math.abs(a.target-J),.07,.265))*(1-U);v.style.opacity=String(r),b!==r>.3&&(b=r>.3,v.style.pointerEvents=b?``:`none`)}}}),!l)return null;let _=l.scene,C=c===`performance`||innerWidth<620;g=R(_,C),u=A(g.set,C),d=k(g.set,C),m=new f,_.add(m);let O=new s(j,M,.179,90,54,7),V=O.attributes.position,H=O.attributes.normal,U=.158,W=new w(j/2-U,M/2-U,.0145),G=W.clone().negate(),K=new w,q=new w;for(let e=0;e<V.count;e++){K.fromBufferAttribute(V,e),q.copy(K).clamp(G,W);let t=K.x-q.x,n=K.y-q.y,r=Math.min(1,.083/Math.max(1e-5,Math.hypot(t,n)));q.x+=t*r,q.y+=n*r,K.sub(q).normalize(),H.setXYZ(e,K.x,K.y,K.z),K.multiplyScalar(.075).add(q),V.setXYZ(e,K.x,K.y,K.z)}h=Array.from({length:Math.min(5,S)},()=>{let e=B(O,m,l.request,g.uniforms);return e.box.visible=!1,e})}catch(e){return g?.dispose(),l?.dispose(),console.warn(`Discovery renderer unavailable`,e),null}let V=new C,H=new _;return document.fonts.ready.then(()=>{O||(h.forEach(e=>e.refresh()),l.request())}),{request:l.request,hit(t,n){let r=e.getBoundingClientRect();V.set(2*(t-r.left)/r.width-1,1-2*(n-r.top)/r.height),H.setFromCamera(V,l.camera);let i=H.intersectObjects([...T.values()].map(e=>e.box),!1)[0];if(i){for(let[e,t]of T)if(t.box===i.object)return e}},dispose(){O=!0,h.forEach(e=>e.dispose()),g.dispose(),l.dispose(),v&&(v.style.removeProperty(`transform`),v.style.removeProperty(`opacity`),v.style.removeProperty(`pointer-events`))}}}export{V as mountHelix};