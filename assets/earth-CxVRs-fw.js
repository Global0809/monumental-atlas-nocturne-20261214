import{BufferGeometry as e,CanvasTexture as t,Color as n,Float32BufferAttribute as r,MathUtils as i,Mesh as a,MeshBasicMaterial as o,MirroredRepeatWrapping as s,Points as c,RepeatWrapping as l,ShaderMaterial as u,SphereGeometry as d,Sprite as f,SpriteMaterial as p,TextureLoader as m,Vector3 as h}from"./three.module-CeVBJVoU.js";import{t as g}from"./solar-V53oOFfj.js";function _(e=2004){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var v=Math.PI*2,y=(e,t,n)=>new h(e,t,n);function b(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.geometry&&t.add(e.geometry),e.material)for(let t of[e.material].flat())n.add(t)});for(let e of t)e.dispose();for(let e of n)e.map?.dispose(),e.dispose();e.removeFromParent()}var x=(e=0)=>({value:e}),S=(e,t=1)=>new o({color:e,transparent:t<1,opacity:t,depthWrite:t===1}),C=(e,t,n)=>{let r=new a(t,n);return e.add(r),r};function w(e=`#aeeeff`,n=1,r=n,i=1){let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`),s=o.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.04,.74],[.16,.27],[.37,.09],[.68,.024],[1,0]])s.addColorStop(e,`rgba(255,255,255,`+t+`)`);o.fillStyle=s,o.fillRect(0,0,128,128);let c=new f(new p({map:new t(a),color:e,transparent:!0,depthWrite:!1,blending:2,opacity:i}));return c.scale.set(n,r,1),c}var T=`
 varying vec3 vN;varying vec3 vP;varying vec2 st;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=p.xyz;st=uv;gl_Position=projectionMatrix*p;}`,E=`
 varying vec3 vN,vP;varying vec2 st;uniform float time,strength,glass;
 vec3 film(float q){return .5+.5*cos(6.28318*(q+vec3(.08,.39,.67)));}
 float band(float x,float w){return 1.-smoothstep(w*.28,w,abs(x));}
 vec3 env(vec3 d){
   float k=d.y+.24*d.x-.17*d.z;
   float f=d.x-.44*d.y+.13*d.z;
   vec3 cool=vec3(.8,.9,1.);
   vec3 light=vec3(.027,.038,.06)+cool*.12*(.52+.4*d.y);
   light+=band(k-.5,.42)*vec3(.34,.52,.58)+band(k-.44,.115)*vec3(1.2,1.25,1.35);
   light+=band(k-.64,.026)*cool*.8+band(k+.53,.11)*vec3(.55,.39,.44);
   light+=band(f+.53,.24)*vec3(.23,.31,.64)+band(f-.88,.21)*vec3(.57,.67,.6);
   light+=band(d.x+.62*d.z+.32,.055)*vec3(.91,1.,.89)+band(k+.83,.045)*vec3(.6,.75,.85);
   return light;
 }
 void main(){
   vec3 N=normalize(vN),I=normalize(vP);
   if(dot(N,I)>0.)N=-N;
   float bias=dot(-I,N);
   float edge=pow(1.-bias,2.);
   vec3 R=reflect(I,N),T=refract(I,N,.726);
   float grain=fract(137.01*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
   vec3 pr=film(.11*R.x+.39*R.y+1.1*bias+.16*sin(vP.x*1.8+vP.y*2.+time*.31)+time*.036);
   vec3 rgb=mix(env(R),env(T+N*.13),glass*(.64-edge*.47));
   rgb*=vec3(.64)+.61*pr;
   rgb+=edge*vec3(.38,.47,.59)+.16*pr*pr;
   rgb+=band(bias-.28,.028)*pr*.32;
   rgb+=pow(abs(sin(3.14159*st.y)),46.)*pr*.071;
   gl_FragColor=vec4(pow(rgb*strength/(.67+rgb*.52),vec3(1.38))+(grain-.5)*.05,1.);
 }`;function D(e,t=1,n=0){return new u({uniforms:{time:e,strength:x(t),glass:x(n)},vertexShader:T,fragmentShader:E,side:2})}var O;function k(){if(!O){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`,{alpha:!1}),n=_(86137),r=document.createElement(`canvas`);t.globalCompositeOperation=`lighter`,t.imageSmoothingQuality=`medium`;for(let[i,a]of[.34,.24,.156,.1,.068,.047,.03,.019].entries()){r.width=r.height=4<<i;let o=r.getContext(`2d`),s=o.createImageData(r.width,r.height),c=s.data;for(let e=0;e<c.length;e+=4){let t=n()*16777216;c[e]=t&255,c[e+1]=t>>>8&255,c[e+2]=t>>>16&255,c[e+3]=255}o.putImageData(s,0,0),t.globalAlpha=a,t.drawImage(r,0,0,e.width,e.height)}O=e}let e=new t(O);return e.wrapS=e.wrapT=s,e}var A=`
 varying vec3 dir;
 uniform sampler2D tex;
 uniform float intensity,motion,level,chamber;
 uniform vec3 tint;
 float gauss(float t){return exp(-t*t);}
 void main(){
   vec3 ray=normalize(dir);
   // Oblique projections avoid a seam at either pole. One belt is behind the
   // eclipse. A tilted second one comes up into view in the planetary atlas.
   vec2 uv=ray.xy+vec2(-.53,.37)*(ray.z+1.);
   vec2 st=mat2(.955,-.305,.305,.955)*uv+vec2(.39,.59);
   vec2 drift=vec2(.00020,-.00009)*motion;
   vec3 base=texture2D(tex,st*.9+drift).rgb-.5;
   vec2 flow=st+base.gr*.29;
   vec3 mid=texture2D(tex,flow*vec2(1.31,2.16)+.18-drift).rgb-.5;
   vec2 knot=flow+mid.gb*vec2(.154,.078);
   vec3 high=texture2D(tex,knot*vec2(3.15,4.31)+.611+drift*1.6).rgb-.5;
   vec3 dust=texture2D(tex,knot*vec2(11.4,17.2)+high.gb*.11).rgb-.5;
   float haze=texture2D(tex,st*32.41+high.rb).b-.5;
   float ripple=base.g*.40+mid.g*.23+high.r*.086+dust.r*.038+haze*.008;
   float front=ray.y-.37*ray.x-.222+.095*ray.x*ray.x;
   float rear=ray.y-.395*ray.x+.47+.23*ray.x*ray.x;
   // Smooth the switch between great circles to avoid a visible horizon.
   float d=abs(front)<abs(rear)?front:rear;
   float envelope=smoothstep(0.,.13,abs(abs(front)-abs(rear)));
   float n=d+ripple;
   float gas=clamp(.53+base.r*2.1+mid.b*1.6+high.b*1.26+dust.g*.68+haze*.46,0.,1.25);
   float cloud=gauss((d+base.g*.36)*4.8);
   float concentration=gauss(n*15.);
   float valley=n+.19*high.b+.066*dust.g;
   float cut=gauss(valley*35.);
   float folds=gauss((abs(valley)-.019)*133.);
   float spray=gauss((n+.075+mid.r*.51+high.b*.18)*31.);
   float body=.065+envelope*(.5*cloud+concentration*.77+spray*.47);
   float ridge=folds*(.24+cloud*.76)*(.45+high.g*3.+dust.r*1.5)*envelope;
   vec3 edge=vec3(.235,.55,.67);
   vec3 sea=mix(vec3(.062,.224,.295),vec3(.202,.132,.326),smoothstep(-.12,.59,ray.x+base.b*1.13-ray.z*.12));
   float furnace=smoothstep(.065,.31,mid.r+base.r*.75+high.b*.23);
   vec3 gasColor=mix(sea,vec3(.475,.25,.158),furnace);
   vec3 light=gasColor*body*(.054+.87*gas*gas);
   light+=mix(edge,vec3(.8,.63,.46),furnace)*ridge*gas*gas*.52;
   light+=vec3(.11,.2,.27)*concentration*gas*.24*envelope;
   light*=1.-.9*cut*envelope;
   light*=1.09+.68*dust.b+.51*haze;
   // A cool scattered bloom on one side of the void, behind the actual sun.
   vec3 back=vec3(.009,.015,.026)+vec3(.035,.079,.10)*pow(max(0.,dot(ray,normalize(vec3(-.4,.35,-1.)))),11.);
   float aperture=smoothstep(-.69,.22,ray.y+abs(ray.x)*.58);
   float veil=.61+.39*aperture;
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
   // Broad edgelight falls off into a quiet, almost black chamber.
   float caress=pow(max(0.,dot(ray,normalize(vec3(-.54,.58,-1.)))),17.);
   float sweep=pow(max(0.,dot(ray,normalize(vec3(.62,-.44,-1.)))),14.);
   vec3 stage=vec3(.043,.061,.066)+vec3(.10,.244,.23)*caress+vec3(.069,.056,.091)*sweep;
   back=mix(.81*back+vec3(.009,.014,.016),stage,chamber);
   light=mix(light,vec3(dot(light,vec3(.23,.66,.11))),.26)*mix(.42,.048,chamber);
   gl_FragColor=vec4(max(vec3(0.),back+light*level*veil)*tint*intensity+(grain-.5)*.014,1.);
 }`;function j(t,n,a){let o=new e,s=[],l=[],d=_(4322),f=26e3;for(let e=0;e<f;e++){let e=d()*v,t=d()*2-1,n=Math.sqrt(1-t*t),r=y(Math.cos(e)*n,t,Math.sin(e)*n);d()<.36&&(r.y=r.x*.38+(d()+d()+d()-1.5)*.19+(d()<.48?.2:-.47),r.normalize()),l.push(...r.multiplyScalar(274).toArray()),s.push(d(),d(),d())}o.setAttribute(`position`,new r(l,3)),o.setAttribute(`seed`,new r(s,3));let p=new c(o,new u({depthWrite:!1,transparent:!0,blending:2,uniforms:n,vertexShader:`attribute vec3 seed;uniform float density,level,motion,intensity,chamber;varying vec3 hue;varying vec2 scale;
    void main(){
      float age=seed.x;
      float mag=pow(age,12.);
      float highlight=pow(age,145.);
      float depth=seed.z*seed.z;
      vec3 pos=(modelMatrix*vec4(position,1.)).xyz;
      pos-=cameraPosition*.034*depth*level;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      gl_PointSize=(2.3+mag*1.8+highlight*8.)*density;
      vec3 tint=mix(vec3(.51,.75,1.),vec3(.97,.92,.84),seed.y*1.3);
      if(seed.y>.84)tint=vec3(1.,.61,.31);
      float pulse=sin(26.32*seed.y+motion*(.4+seed.z*1.5));
      hue=tint*(.125+mag*.49+highlight*.84)*(.96+.28*pulse)*min(.16+.9*intensity,1.13)*(.35+level*.65);
      scale=vec2(gl_PointSize,highlight);
    }`,fragmentShader:`uniform float chamber;varying vec3 hue;varying vec2 scale;
    void main(){
      vec2 p=abs(gl_PointCoord-.5)*scale.x;
      float r=dot(p,p);
      float flux=exp(-r*(1.14-.69*scale.y));
      float glow=exp(-sqrt(r)*.47)*.32;
      float beam=exp(-min(p.x,p.y)*3.-(p.x+p.y)*.15);
      float fade=1.-smoothstep(.31,.5,length(gl_PointCoord-.5));
      gl_FragColor=vec4(hue*(.73-.41*chamber),fade*(flux+scale.y*(glow+.04*beam)));
    }`}));p.renderOrder=-10,t.add(p),t.onBeforeRender=e=>{let t=a.quality===`performance`||a.fx===`low`,r=a.fx===`off`;n.level.value=r?0:t?.64:a.fx===`high`?1.13:1,n.density.value=i.clamp(e.domElement.height/880,.92,1.56),o.setDrawRange(0,r?5e3:t?13e3:f)}}function M(e={}){let t=k(),r={tex:x(t),intensity:x(1),tint:x(new n(.88,1,1)),motion:x(0),chamber:x(0),level:x(1),density:x(1)},i=new a(new d(360,44,32),new u({side:1,depthWrite:!1,depthTest:!1,uniforms:r,vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:A}));i.renderOrder=-12,j(i,r,e);let{intensity:o,tint:s,motion:c}=r;return{sky:i,intensity:o,tint:s,motion:c,chamber:r.chamber,dispose:()=>t.dispose()}}var N=h,P=Math.PI/180;function F(e,t){let n=Math.cos(e*P);return new N(n*Math.cos(t*P),Math.sin(e*P),-n*Math.sin(t*P))}var I=`
 varying vec3 eye,N,pos,solarView;
 varying vec2 st;
 uniform vec3 sun;
 void main(){
   vec4 view=modelViewMatrix*vec4(position,1.);
   eye=-view.xyz;
   N=normalMatrix*normal;
   pos=normal;
   st=uv;
   solarView=normalize(normalMatrix*sun);
   gl_Position=projectionMatrix*view;
 }`,L=`
 varying vec3 eye,N,pos,solarView;
 varying vec2 st;
 uniform sampler2D day,night,wet,clouds,heightMap;
 uniform vec3 sun,umbra;
 uniform float relief,weather,lights,localTime,drift;
 float luma(vec3 c){return dot(c,vec3(.25,.65,.10));}
 float sat(float x){return clamp(x,0.,1.);}
 void main(){
    vec3 n=normalize(N),v=normalize(eye),p=normalize(pos);
    vec3 ray=normalize(mix(vec3(-.74,.68,.45),solarView,localTime));
    float ocean=texture2D(wet,st).r;
    vec3 tex=texture2D(day,st).rgb;
    float sunCos=dot(p,sun);
    float incidence=mix(.60,sunCos,localTime);
    float sunlight=smoothstep(-.115,.245,incidence);
    float warm=exp(-abs(incidence-.095)*10.0);
    float h=sat(dot(n,v)), edge=1.-h;
    vec3 longitude=normalize(vec3(p.z,0.,-p.x)+vec3(.00001,0.,0.));
    vec3 latitude=cross(p,longitude);
    vec2 slope=vec2(dot(longitude,sun),dot(latitude,sun));
    vec2 texel=vec2(1./3072.,1./1536.);
    vec2 dx=texel*slope;
    float reliefSun=texture2D(heightMap,st-dx).r-texture2D(heightMap,st+dx).r;
    float terrain=1.+clamp(2.4*reliefSun*relief,-.54,.66);
    vec3 halfV=normalize(ray+v);
    float spec=sat(dot(halfV,n));
    float glitter=pow(spec,56.)*.29+pow(spec,264.)*.43;
    float blue=dot(tex,vec3(.06,.43,.51));
    vec3 sea=vec3(.012,.057,.094)+blue*vec3(.19,.59,.77)+tex*vec3(.075,.13,.22);
    float landGrey=luma(tex);
    vec3 rock=mix(vec3(landGrey),tex,.67)*vec3(.85,.91,.98);
    vec3 pigment=mix(rock,sea,ocean);
    vec3 dazzle=vec3(.97,.86,.71)*glitter*ocean*(.28+.72*sunlight);
    float direct=.33+.81*pow(max(0.,incidence),.65);
    vec3 daylight=(pigment*terrain*direct+dazzle)*(vec3(.92,.97,1.)+vec3(.18,.05,-.12)*warm);

    // The higher cloud sample lags its shadow at low solar angles. A second
    // shifted lookup catches the sunlit edges of storm systems at low cost.
    vec2 air=st+vec2(drift*(.84+.22*cos(17.*st.y)),.0007*sin(st.x*31.416+drift*44.));
    float vapor=texture2D(clouds,air).r;
    float shadow=texture2D(clouds,air+dx*(3.1+7.*warm)).r;
    float loft=texture2D(clouds,air+dx*1.5).r;
    float cover=weather*(.35*vapor+.69*smoothstep(.012,.91,vapor));
    float cloudLight=clamp(.72+.42*(vapor-loft)+.15*vapor,.36,1.);
    daylight*=1.-weather*.38*shadow;
    vec3 cirrus=mix(vec3(.99,.76,.62),vec3(.84,.91,.99),1.-warm*.84);
    daylight=mix(daylight,cirrus*(.54+.63*direct)*cloudLight,cover*.94);

    // The source night raster includes blue terrain. Warm-channel extraction
    // keeps city lights distinct from it, even at lower mip levels.
    vec3 nightTex=texture2D(night,st).rgb;
    vec3 citySoft=texture2D(night,st,2.6).rgb;
    float cities=max(0.,nightTex.r-.42*nightTex.b-.008);
    float spill=max(0.,citySoft.r-.43*citySoft.b-.011);
    vec3 unlit=vec3(.006,.012,.028)+pigment*vec3(.085,.166,.225)+nightTex*vec3(.041,.106,.19);
    unlit+=cover*vec3(.031,.053,.075);
    unlit+=(vec3(1.,.76,.54)*pow(cities,.77)*2.42+vec3(.98,.58,.25)*spill*1.21)*lights*(1.-cover*.42);
    vec3 rgb=mix(unlit,daylight,sunlight);

    // Forward scattering, an opal core to the illuminated limb, and a warm
    // penumbra. Keep fill on the dark side low enough to silhouette the disc.
    float sunward=smoothstep(-.39,.73,incidence);
    float facing=sat(.5-.5*dot(v,ray));
    float shaft=pow(facing,3.);
    float rim=pow(edge,3.);
    vec3 scatter=mix(vec3(.10,.28,.59),vec3(.17,.47,.79),sunward);
    rgb+=vec3(.009,.044,.071)*sunlight;
    rgb+=vec3(.022,.069,.15)*exp(-abs(incidence+.095)*8.);
    rgb+=vec3(.11,.079,.063)*warm*sunlight*(.27+.73*edge);
    rgb+=scatter*(.12+.73*sunward+shaft*.45)*(.45*rim+.43*pow(edge,8.));
    rgb+=vec3(.70,.88,1.)*(.17+sunward*.78+shaft*.32)*pow(edge,14.);
    float transit=1.-smoothstep(.045,.31,distance(p,umbra));
    rgb*=1.-.95*transit;
    rgb=rgb/(1.+max(vec3(0.),rgb-.76)*.66);
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
    gl_FragColor=vec4(rgb+(grain-.5)*.014,1.);
 }`;function R(e){let t=new u({uniforms:e,side:1,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform vec3 sun;
      varying vec3 ray,centre,illum;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        centre=modelViewMatrix[3].xyz/length(modelViewMatrix[0].xyz);
        illum=normalize(normalMatrix*sun);
        ray=view.xyz;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      uniform float localTime;
      varying vec3 ray,centre,illum;
      void main(){
        vec3 r=normalize(ray);
        vec3 tang=r*dot(r,centre)-centre;
        float d=length(tang),e=max(0.,d-1.);
        float facing=dot(tang/max(.001,d),illum);
        float edge=mix(.74,smoothstep(-.35,.90,facing),localTime);
        float forward=pow(max(dot(r,illum),.0),4.);
        float power=.18+.97*edge+.31*forward;
        vec3 c=vec3(.21,.60,1.)*exp(-e*104.)*.64+
               vec3(.72,.89,1.)*exp(-e*305.)*.46+
               vec3(.13,.38,.71)*exp(-e*26.)*.43+
               vec3(.14,.38,.57)*exp(-e*8.)*.20;
        c+=vec3(.41,.24,.16)*forward*exp(-e*13.);
        gl_FragColor=vec4(c*power,1.-smoothstep(.19,.31,e));
      }`});return new a(new d(1.32,96,58),t)}async function z(){let e=new m,t=await Promise.all([`earth_day.jpg`,`earth_night.jpg`,`earth_water.png`,`earth_clouds.png`,`earth-elevation.jpg`].map(async t=>{let n=await e.loadAsync(`./earth/`+t);return n.wrapS=l,n.anisotropy=4,n})),n=Object.fromEntries([`day`,`night`,`wet`,`clouds`,`heightMap`,`sun`,`relief`,`weather`,`lights`,`localTime`].map((e,n)=>[e,{value:t[n]??1}]));n.drift={value:0},n.umbra={value:new N};let r=new a(new d(1,192,128),new u({vertexShader:I,fragmentShader:L,uniforms:n})),i=R(n);i.renderOrder=-7,r.add(i);let o=()=>{let e=g();n.sun.value=F(e.latitude,e.longitude)};return o(),{earth:r,uniforms:n,now:o,dispose(){t.forEach(e=>e.dispose()),i.removeFromParent(),i.geometry.dispose(),i.material.dispose()}}}export{k as a,b as c,x as d,D as f,y as h,z as i,w as l,v as m,P as n,M as o,_ as p,F as r,S as s,N as t,C as u};