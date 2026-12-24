/* MIT licenses of the bundled code: see https://github.com/bilalgursen/liquid-glass */
(()=>{var Vr=Object.defineProperty;var Yr=(t,e,a)=>e in t?Vr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var Xe=(t,e,a)=>Yr(t,typeof e!="symbol"?e+"":e,a);var Kr=["TopLeft","TopRight","BottomRight","BottomLeft"];function jr(t,e,a){let o=t.borderRadius;if(o&&!o.includes("%")&&!o.includes(" ")&&!o.includes("/"))return Math.min(parseFloat(o)||0,e/2,a/2);let r=t.borderTopLeftRadius;return!r.includes("%")&&!r.includes(" ")&&r===t.borderTopRightRadius&&r===t.borderBottomRightRadius&&r===t.borderBottomLeftRadius?Math.min(parseFloat(r)||0,e/2,a/2):Kr.map(s=>{let[d="0",u=d]=t[`border${s}Radius`].split(" ");return{x:Math.max(0,Yt(d,e)),y:Math.max(0,Yt(u,a))}})}var Qa=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),Zr=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(a=>({x:Math.max(0,a.x-e),y:Math.max(0,a.y-e)})),Sn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Xt(t,e){let a=[],o=0,r=0;for(let s=0;s<t.length;s++){let d=t[s];d==="("?o++:d===")"?o--:d===e&&o===0&&(a.push(t.slice(r,s)),r=s+1)}return a.push(t.slice(r)),a.map(s=>s.trim()).filter(Boolean)}var Yt=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function nn(t,e){if(!t)return e/2;let a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?Yt(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function pa(t,e,a){let[o,r,s,d]=Xt(t," ");return d?[o==="right"?e-nn(r,e):nn(r,e),s==="bottom"?a-nn(d,a):nn(d,a)]:((o==="top"||o==="bottom"||r==="left"||r==="right")&&([o,r]=[r,o]),[nn(o,e),nn(r,a)])}var qa=new WeakMap;function rn(t,e=""){let a=qa.get(t);if(a&&a.key===e)return a.ok;let o=!1;try{let r=document.createElement("canvas");r.width=r.height=1;let s=r.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),o=!0)}catch{}return qa.set(t,{key:e,ok:o}),o}var da=new WeakMap;function ga(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=da.get(t);if(!a){let o=a=new Set;da.set(t,o),t.addEventListener("load",()=>{da.delete(t),o.forEach(r=>r())},{once:!0})}return a.add(e),!1}var Jr=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},In=new Map;function er(t){let e=In.get(t);return e||(In.size>200&&In.clear(),e=new Image,Jr(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,In.set(t,e)),e}function $a(t,e,a,o,r,s,d){let u=d.objectFit,l=r.w,h=r.h;if(u!=="fill"){let v=Math.min(r.w/a,r.h/o),A=u==="cover"?Math.max(r.w/a,r.h/o):u==="none"?1:u==="scale-down"?Math.min(1,v):v;l=a*A,h=o*A}let[g,f]=pa(d.objectPosition,r.w-l,r.h-h),x=Qa(s)||l>r.w+.5||h>r.h+.5;x&&(t.save(),t.beginPath(),t.roundRect(r.x,r.y,r.w,r.h,s),t.clip()),t.drawImage(e,r.x+g,r.y+f,l,h),x&&t.restore()}var Va=new WeakMap,Ya=!1;function Qr(t,e,a,o,r,s){if(Ya)return;let d=`${a}|${s}|${Math.round(o.w)}x${Math.round(o.h)}`,u=Va.get(e);if(!u||u.key!==d){let l=e.cloneNode(!0),h=[e,...e.querySelectorAll("*")],g=[l,...l.querySelectorAll("*")];h.forEach((x,v)=>{let A=getComputedStyle(x),F=g[v];F.removeAttribute("class"),F.style.fill=A.fill,F.style.stroke=A.stroke,F.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(o.w)),l.setAttribute("height",String(o.h)),l.style.color=a;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,u={key:d,image:f},Va.set(e,u)}ga(u.image,r)&&(rn(u.image)?t.drawImage(u.image,o.x,o.y,o.w,o.h):Ya=!0)}function Ka(t,e){let a=[];for(let o of t){let r=Xt(o," "),s=[];for(;r.length&&/^-?[\d.]+(%|px)$/.test(r[r.length-1]);)s.unshift(r.pop());if(!r.length)continue;let d=r.join(" ").replace(/currentcolor/gi,e);s.length||a.push({color:d,at:null,px:!1});for(let u of s)a.push({color:d,at:parseFloat(u),px:u.endsWith("px")})}return a.length>1?a:null}function tr(t,e){let a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};let o=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!o)return null;let r=!!o[1],s=Xt(o[3],","),d=s[0]??"",u=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=u===""&&d!=="";if(o[2]==="linear"){let A=Math.PI,F="",B=l;if(/^to\s/.test(u)){let S=/top/.test(u)?"t":/bottom/.test(u)?"b":"",y=/left/.test(u)?"l":/right/.test(u)?"r":"";S&&y?F=S+y:A={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[S||y]??Math.PI,B=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(u)){let S=parseFloat(u);A=u.endsWith("turn")?S*Math.PI*2:u.endsWith("grad")?S*Math.PI/200:u.endsWith("rad")?S:S*Math.PI/180,B=!0}let L=Ka(B?s.slice(1):s,e);return L&&{kind:"linear",repeating:r,stops:L,angle:A,corner:F}}let h=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(u),[g="",f="center"]=h?u.split(/\s*\bat\s+/):[],x=g.match(/-?[\d.]+(px|%)/g)??[],v=Ka(h?s.slice(1):s,e);return v&&{kind:"radial",repeating:r,stops:v,circle:/circle/.test(g)||x.length===1,extent:/(closest|farthest)-(side|corner)/.exec(g)?.[0]??"farthest-corner",size:x,at:f}}var On=new Map;function eo(t){let e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e,o=On.get(a);return o||(On.size>300&&On.clear(),o=Xt(e,",").map(r=>tr(r,t.color)),On.set(a,o)),o}function ja(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function Za(t,e,a,o=1){let r=t.map(g=>g.at===null?null:g.px?g.at/Math.max(e,1e-6):g.at/100);r[0]===null&&(r[0]=0),r[r.length-1]===null&&(r[r.length-1]=1);for(let g=1;g<r.length;g++){if(r[g]===null){let f=g;for(;r[f]===null;)f++;let x=r[g-1],v=Math.max(r[f],x);for(let A=g;A<f;A++)r[A]=x+(v-x)*(A-g+1)/(f-g+1)}r[g]=Math.max(r[g],r[g-1])}let s=[];t.forEach((g,f)=>{let x=r[f],v=t[f-1],A=t[f+1],F=!Sn(g.color),B=F&&!!v&&Sn(v.color),L=F&&!!A&&Sn(A.color);B&&s.push([x,ja(v.color)]),L&&s.push([x,ja(A.color)]),!B&&!L&&s.push([x,g.color])});let d=s[0][0],u=s[s.length-1][0],l=u-d;if(a&&l>1e-4){let g=Math.floor(-d/l),f=Math.ceil((o-d)/l)-g;if(f>200)return null;let x=s;s=[];for(let v=g;v<g+f;v++)for(let[A,F]of x)s.push([A+v*l,F]);d+=g*l,u=d+f*l}let h=Math.max(u-d,.02/Math.max(e,1e-6));return{from:d,to:d+h,stops:s.map(([g,f])=>[Math.min(1,Math.max(0,(g-d)/h)),f])}}function nr(t,e,a,o){if(e.kind==="linear"){let A=e.angle;if(e.corner){let D=Math.atan2(o,a);A={tr:D,br:Math.PI-D,bl:Math.PI+D,tl:-D}[e.corner]??D}let F=Math.sin(A),B=Math.cos(A),L=Math.abs(a*F)+Math.abs(o*B),S=Za(e.stops,L,e.repeating);if(!S)return;let y=D=>a/2+F*L*(D-.5),R=D=>o/2-B*L*(D-.5),b=t.createLinearGradient(y(S.from),R(S.from),y(S.to),R(S.to));for(let[D,Z]of S.stops)b.addColorStop(D,Z);t.fillStyle=b,t.fillRect(0,0,a,o);return}let[r,s]=pa(e.at,a,o),d=[Math.abs(r),Math.abs(a-r)],u=[Math.abs(s),Math.abs(o-s)],l=e.extent.startsWith("closest")?Math.min:Math.max,h=l(...d),g=l(...u);if(e.size.length?(h=Yt(e.size[0],a),g=e.size[1]?Yt(e.size[1],o):h):e.circle?h=g=e.extent.endsWith("corner")?Math.hypot(h,g):l(h,g):e.extent.endsWith("corner")&&(h*=Math.SQRT2,g*=Math.SQRT2),h<.01||g<.01)return;let f=Za(e.stops,h,e.repeating,Math.hypot(Math.max(...d)/h,Math.max(...u)/g));if(!f)return;let x=Math.max(0,h*f.from),v=t.createRadialGradient(0,0,x,0,0,Math.max(h*f.to,x+.001));for(let[A,F]of f.stops)v.addColorStop(A,F);t.save(),t.translate(r,s),t.scale(1,g/h),t.fillStyle=v,t.fillRect(-r,-s*h/g,a,o*h/g),t.restore()}function to(t,e,a,o,r){let s=eo(e),d=Xt(e.backgroundSize,","),u=Xt(e.backgroundPosition,","),l=Xt(e.backgroundRepeat,",");for(let h=s.length-1;h>=0;h--){let g=s[h];if(!g)continue;let f=null,x=a.w,v=a.h;if(g.kind==="url"){if(f=er(g.src),!ga(f,r)||!rn(f))continue;x=f.naturalWidth,v=f.naturalHeight}let A=d[h%d.length]??"auto";if(A==="cover"||A==="contain"){let se=(A==="cover"?Math.max:Math.min)(a.w/x,a.h/v);x*=se,v*=se}else{let[se="auto",ke="auto"]=Xt(A," "),W=x/v;se!=="auto"&&(x=Yt(se,a.w)),ke!=="auto"&&(v=Yt(ke,a.h)),f&&se!=="auto"&&ke==="auto"&&(v=x/W),f&&se==="auto"&&ke!=="auto"&&(x=v*W)}if(!(x>=.5&&v>=.5))continue;let[F,B]=pa(u[h%u.length]??"0% 0%",a.w-x,a.h-v),L=l[h%l.length]??"repeat",[S,y=S]=L.split(" "),R=L!=="repeat-y"&&S!=="no-repeat",b=L!=="repeat-x"&&y!=="no-repeat",D=a.x+F,Z=a.y+B,J=R?Math.floor((o.x-D)/x):0,N=R?Math.floor((o.x+o.w-D-.01)/x):0,ee=b?Math.floor((o.y-Z)/v):0,O=b?Math.floor((o.y+o.h-Z-.01)/v):0;if(!((N-J+1)*(O-ee+1)>400))try{for(let se=ee;se<=O;se++)for(let ke=J;ke<=N;ke++)t.save(),t.translate(D+ke*x,Z+se*v),f?t.drawImage(f,0,0,x,v):nr(t,g,x,v),t.restore()}catch{t.restore()}}}function no(t,e,a,o,r,s,d,u){let l=e.textContent??"",h=l.replace(/\s+/g," ").trim();if(!h)return;u.selectNodeContents(e);let g=[...u.getClientRects()].filter(y=>y.width>.5);if(!g.some(d))return;let f=a.textTransform;f==="uppercase"?h=h.toLocaleUpperCase(s):f==="lowercase"?h=h.toLocaleLowerCase(s):f==="capitalize"&&(h=h.replace(/(^|\s)(\S)/g,(y,R,b)=>R+b.toUpperCase()));let x=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=x?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";let v=t.measureText("Hg\u0130\u015F"),A=v.fontBoundingBoxAscent,F=v.fontBoundingBoxDescent,B=t.measureText(" ").width,L=h.split(" "),S=0;g.forEach((y,R)=>{let b="";if(R===g.length-1)b=L.slice(S).join(" ");else for(;S<L.length;){let J=b?`${b} ${L[S]}`:L[S];if(b&&t.measureText(J).width>y.width+1)break;b=J,S++}if(!b||!d(y))return;let D=R===0&&!x&&/^\s/.test(l)&&y.width-t.measureText(b).width>B*.5?B:0,Z=y.top-r+(y.height-(A+F))/2+A;t.fillText(b,y.left-o+D,Z)})}var Nt;function ao(t,e,a,o){let r=t.getTransform(),s=r.a,d=r.d,u=Math.max(0,Math.floor(e.x*s+r.e)),l=Math.max(0,Math.floor(e.y*d+r.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+r.e))-u,g=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+r.f))-l;if(h<1||g<1)return;let f=Math.ceil(o*s*3);Nt??(Nt=document.createElement("canvas")),Nt.width=h+2*f,Nt.height=g+2*f;let x=Nt.getContext("2d");x&&(x.imageSmoothingEnabled=!1,x.drawImage(t.canvas,u,l,h,g,f,f,h,g),x.drawImage(Nt,f,f,1,g,0,f,f,g),x.drawImage(Nt,f+h-1,f,1,g,f+h,f,f,g),x.drawImage(Nt,0,f,h+2*f,1,0,0,h+2*f,f),x.drawImage(Nt,0,f+g-1,h+2*f,1,0,f+g,h+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(u,l,h,g),t.filter=`blur(${o*s}px)`,t.drawImage(Nt,u-f,l-f),t.restore())}function ro(t,e){let a=t.maskImage||t.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||Xt(a,",").length!==1)return null;let o=t.maskSize||"auto",r=t.maskPosition||"0% 0%";if(o!=="auto"&&o!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(r))return null;let d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?e.w:e.h,u=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(h,g,f,x)=>`${d*Number(g)/100+(f==="-"?-1:1)*Number(x)}px`);if(u.includes("calc("))return null;let l=tr(u,t.color);return l&&l.kind!=="url"?l:null}var fa=[],Mn=0;function oo(t,e,a,o){let r=t.getTransform(),s=Math.max(0,Math.floor(e.x*r.a+r.e)),d=Math.max(0,Math.floor(e.y*r.d+r.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r.a+r.e))-s,l=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*r.d+r.f))-d;if(u<1||l<1)return;let h=fa[Mn]??(fa[Mn]=[document.createElement("canvas"),document.createElement("canvas")]),g=h.map(v=>(v.width=u,v.height=l,v.getContext("2d"))),[f,x]=g;if(!f||!x)return void o();f.drawImage(t.canvas,s,d,u,l,0,0,u,l),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),Mn++;try{o()}finally{Mn--,t.restore()}x.drawImage(t.canvas,s,d,u,l,0,0,u,l);try{for(let[v,A]of[[f,"destination-out"],[x,"destination-in"]])v.globalCompositeOperation=A,v.setTransform(r.a,0,0,r.d,r.e-s+e.x*r.a,r.f-d+e.y*r.d),nr(v,a,e.w,e.h),v.setTransform(1,0,0,1,0,0),v.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(s,d,u,l),t.drawImage(h[0],s,d),t.globalCompositeOperation="lighter",t.drawImage(h[1],s,d),t.restore()}function io(t,e){let a=t.position!=="static",o=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return o?[o<0?0:3,o]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function so(t,e){if(!t||t==="none")return null;let a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){let F=new Path2D;return F.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),F}let o=/^inset\((.*)\)$/s.exec(t);if(!o)return null;let[r,s=""]=o[1].split(/\s+round\s+/),d=(F,B)=>F.endsWith("%")?parseFloat(F)/100*B:parseFloat(F)||0,u=r.trim().split(/\s+/),l=d(u[0],e.h),h=d(u[1]??u[0],e.w),g=d(u[2]??u[0],e.h),f=d(u[3]??u[1]??u[0],e.w),x=Math.max(0,e.w-f-h),v=Math.max(0,e.h-l-g),A=new Path2D;return A.roundRect(e.x+f,e.y+l,x,v,Math.min(s?d(s.trim().split(/\s+/)[0],Math.min(x,v)):0,x/2,v/2)),A}var lo=["Top","Right","Bottom","Left"],an=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Ja=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,ma;function uo(t){if(ma?.of===t)return ma.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return ma={of:t,is:e},e}function on(t,e,a){let{origin:o,region:r,pinnedIn:s,skip:d,onStale:u,cacheKey:l=document.documentElement.className,found:h}=a,g=o.left,f=o.top,x=[],v=S=>!r||S.right>r.left&&S.left<r.right&&S.bottom>r.top&&S.top<r.bottom,A=uo(document.documentElement.lang),F=document.createRange(),B=(S,y,R=!1,b=getComputedStyle(S),D)=>{if(d?.(S))return;let Z=b.display;if(Z==="none"||b.visibility==="hidden")return;let J=y*Number(b.opacity);if(J<.01)return;let N=R||S===e?"":b.position;if(N==="fixed"||N==="sticky"){x.push({element:S,opacity:y}),h?.pinned.push(S);return}let ee=()=>{let W=/flex|grid/.test(Z),ae=[];if(b.contentVisibility==="hidden")return;let he=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let G of S.childNodes){if(he!==void 0&&G!==he)continue;if(!(G instanceof Element)){ae.push({node:G,childStyle:null,layer:1,z:0});continue}let I=getComputedStyle(G),Re,Ee=I.position;if(Ee!=="fixed"&&Ee!=="sticky"&&I.display!=="contents"&&(Re=G.getBoundingClientRect(),Ja(Re)||!v(Re)))continue;let[xe,ie]=io(I,W);ae.push({node:G,childStyle:I,layer:xe,z:ie,rect:Re})}ae.sort((G,I)=>G.layer-I.layer||G.z-I.z);for(let{node:G,childStyle:I,rect:Re}of ae)I?B(G,J,!1,I,Re):G.nodeType===Node.TEXT_NODE&&(t.globalAlpha=J,no(t,G,b,g,f,A,v,F))};if(Z==="contents"){ee();return}let O=D??S.getBoundingClientRect();if(Ja(O)||!v(O))return;if(h){if(R)h.touched=!0;else if(!h.loose){let W=S.style;h.loose=b.animationName!=="none"||b.backgroundImage!=="none"&&b.backgroundAttachment.includes("fixed")||!!W&&!!(W.transform||W.translate||W.rotate||W.scale)}}let se={x:O.left-g,y:O.top-f,w:O.width,h:O.height},ke=so(b.clipPath,se);ke&&(t.save(),t.clip(ke));try{let W=ro(b,se);W?oo(t,se,W,()=>L(S,b,O,se,J,ee)):L(S,b,O,se,J,ee)}finally{ke&&t.restore()}},L=(S,y,R,b,D,Z)=>{let J,N=()=>J??(J=jr(y,R.width,R.height)),ee=/blur\(([\d.]+)px\)/.exec(y.backdropFilter);ee&&ao(t,b,N(),Number(ee[1])),t.globalAlpha=D;let O=y.backgroundClip!=="text",se=O?y.backgroundColor:"";if(O&&Sn(se)&&(t.beginPath(),t.roundRect(b.x,b.y,b.w,b.h,N()),t.fillStyle=se,t.fill()),O&&y.backgroundImage!=="none"){let W={...b};r&&(W.x=Math.max(b.x,r.left-g),W.y=Math.max(b.y,r.top-f),W.w=Math.min(b.x+b.w,r.right-g)-W.x,W.h=Math.min(b.y+b.h,r.bottom-f)-W.y);let ae=y.backgroundAttachment.includes("fixed")?{x:-g,y:-f,w:innerWidth,h:innerHeight}:b;t.save(),t.beginPath(),t.roundRect(b.x,b.y,b.w,b.h,N()),t.clip(),to(t,y,ae,W,u),t.restore()}if(y.borderWidth!=="0px"){let W=lo.map(ie=>({width:parseFloat(y[`border${ie}Width`])||0,line:y[`border${ie}Style`],color:y[`border${ie}Color`]})),[ae,he,G,I]=W.map(ie=>ie.width),Re=W.every(ie=>ie.width===ae&&ie.line===W[0].line&&ie.color===W[0].color),Ee=[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]],xe=[[b.x+I,b.y+ae],[b.x+b.w-he,b.y+ae],[b.x+b.w-he,b.y+b.h-G],[b.x+I,b.y+b.h-G]];W.forEach(({width:ie,line:K,color:fe},Ae)=>{if(!(!(ie>0)||K==="none"||!Sn(fe)||Re&&Ae>0)){if(t.save(),t.beginPath(),Re)t.roundRect(b.x+ie/2,b.y+ie/2,b.w-ie,b.h-ie,Zr(N(),ie/2));else{let[De,te,ne,le]=[Ee[Ae],Ee[(Ae+1)%4],xe[(Ae+1)%4],xe[Ae]];Qa(N())&&(t.roundRect(b.x,b.y,b.w,b.h,N()),t.clip(),t.beginPath());for(let[ge,$e]of[an(De,le),an(te,ne),an(ne,te),an(le,De)])t.lineTo(ge,$e);t.clip(),t.beginPath();let pe=[(De[0]+le[0])/2,(De[1]+le[1])/2],Ce=[(te[0]+ne[0])/2,(te[1]+ne[1])/2];t.moveTo(...an(pe,Ce)),t.lineTo(...an(Ce,pe))}t.lineWidth=ie,t.strokeStyle=fe,t.setLineDash(K==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}if(S instanceof SVGSVGElement){Qr(t,S,y.color,b,u,l);return}if(S instanceof HTMLCanvasElement){if(S.width&&S.height){typeof S.glassBeforePaint=="function"&&S.glassBeforePaint();rn(S)&&t.drawImage(S,b.x,b.y,b.w,b.h)}return}if(S instanceof HTMLImageElement){let W=S.currentSrc||S.src;if(!W)return;let ae=S.complete&&S.naturalWidth&&rn(S,W)?S:er(W);ga(ae,u)&&rn(ae,W)&&$a(t,ae,ae.naturalWidth,ae.naturalHeight,b,N(),y);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&rn(S,S.currentSrc)&&$a(t,S,S.videoWidth,S.videoHeight,b,N(),y);return}let ke=S!==e&&y.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;ke&&(t.save(),t.beginPath(),t.roundRect(b.x,b.y,b.w,b.h,N()),t.clip()),Z(),ke&&t.restore()};B(e,1);for(let S=0;S<x.length;S++){if(s){let y=x[S].element.getBoundingClientRect();if(!(y.right>s.left&&y.left<s.right&&y.bottom>s.top&&y.top<s.bottom))continue}B(x[S].element,x[S].opacity,!0)}t.globalAlpha=1}var Rn={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var or={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function co(t){for(let e in Rn)if(Rn[e]===t)return or[e];return t}var sn={colour:.6,blur:.35,trail:.5};function Hn(t){let e={...t};return e.strength*=sn.colour,e.rimStrength*=sn.colour,e.hairlineOpacity*=sn.colour,e.gatherGlow*=sn.colour,e.blur*=sn.blur,e.blurBehind*=sn.trail,(t.palette===Rn.mono||t.palette===or.mono)&&(e.hairlineOpacity=0),e.palette=co(t.palette),e}function Xn(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Rn.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Rn.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Tn(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function wa(t,e,a,o){let r=(s,d,u)=>{let l=1-s;return 3*l*l*s*d+3*l*s*s*u+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let d=0,u=1;for(let l=0;l<24;l++){let h=(d+u)/2;r(h,t,a)<s?d=h:u=h}return r((d+u)/2,e,o)}}var ir=wa(.22,1,.36,1),En=[.22,1,.36,1],ar=ir;function ho(t){let e=t.easeX1??.22,a=t.easeY1??1,o=t.easeX2??.36,r=t.easeY2??1;return e===.22&&a===1&&o===.36&&r===1?ir:((e!==En[0]||a!==En[1]||o!==En[2]||r!==En[3])&&(En=[e,a,o,r],ar=wa(Math.min(Math.max(e,0),1),a,Math.min(Math.max(o,0),1),r)),ar)}var rr=wa(.42,0,.58,1),ze=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};function kn(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var ln=60,fo=1.4,mo=.22,po=.5,go=100,bo=.45,wo=.2,xo=.55;function qn(t,e,a,o,r,s,d){let u=Tn(r),l=Math.min(Math.max(t,0),1)*u,h=l-r.anticipation,g=ze(0,Math.max(r.anticipation,.001),l),f=Math.min(Math.max(h/r.travel,0),1),x=ho(r)(f),v=r.type==="center",A=r.type==="horizontal",F=v?1:fo,B=e.x+e.w/2,L=e.y+e.h/2,S=Math.min(e.w,e.h)/2,y=A?e.h:e.w,R=v?0:Math.max(0,y/2-S),b=A?Math.PI/2:0,D=Math.cos(b),Z=Math.sin(b),J=0;if(!v&&s){let Ae=A?s.y-L:s.x-B;J=Math.min(Math.max(Ae/Math.max(y/2,1),-1),1)}let N=J*y/2*r.orientation,ee=J*r.orientation*bo,O=b+ee,se=ze(0,.45,x),ke=Math.cos(O),W=Math.sin(O),ae=0;for(let Ae=0;Ae<4;Ae++){let De=(Ae&1?a:0)-B-N*D,te=(Ae&2?o:0)-L-N*Z;ae=Math.max(ae,Math.hypot((ke*De+W*te)*F,-W*De+ke*te))}let he=ae+(r.swell+ln)*F,G=1-ze(wo,xo,f),I=S+Math.max(r.launchGap,0),Re=h<0?I+r.inhale*(1-g):I+(he+go-I)*x,Ee=Math.min(po*Math.max(r.gatherGlow,0),1),xe=S-r.rimSoftness,ie=ae+(r.rimSoftness+r.swell)*F,K=d??kn(),fe=ze(0,.1,x);return K.ox=B+N*fe*D,K.oy=L+N*fe*Z,K.tilt=b+ee*fe,K.spine=R*(1-se),K.radius=Re,K.moved=x,K.squash=1+(F-1)*ze(0,.5,x),K.time=l,K.energy=ze(0,.05,f)*G,K.swell=r.swell*ze(0,.3,x),K.width=a,K.height=o,K.gravity=r.pull*g*(1-ze(0,mo,h)),K.glow=h<0?Ee*g:(Ee+(1-Ee)*ze(0,.07,f))*G,K.clearRadius=xe+(ie-xe)*rr((h-r.linger)/Math.max(r.rimFade,.01)),K.hairClearRadius=xe+(ie-xe)*rr((h-r.linger-r.hairlineLinger)/Math.max(r.hairlineFade,.01)),K.rim=r.rimStrength*ze(0,.1,f)*(1-ze(.9,1,l/u)),K.sparkle=ze(0,Math.max(r.anticipation,.001)*.35,l),K.flying=Math.max(h,0),K.launched=h>0,K.hasCleared=Re>he,K.ring=v,K.sideways=A,K.hold=v?S:0,K}var Kt=7,vo=new Float32Array(Kt*3),ba=(t,e,a)=>{let o=Math.sin(t*e+a)*43758.5453;return o-Math.floor(o)};function sr(t,e,a,o,r){let s=Math.max(e/2-o,0),d=Math.max(a/2-o,0),u=4*(s+d+.5*Math.PI*o),l=vo;for(let h=0;h<Kt;h++){let g=ba(h,12.9898,1.3),f=ba(h,78.233,4.1),x=ba(h,39.425,2.7),v=u*(h+.35*g)/Kt+t*(-22+44*f)*(1+2*r),A=u/Kt*(.2+.25*x),F=(.25+.3*r)*Math.sin(t*(1.1+1.2*g)*(1+r)+h*2.4);l[h*3]=v,l[h*3+1]=A,l[h*3+2]=(.2+2.6*f)*(1+F)}return l}var yo=.22,Mo=.3,Wn=(t,e,a)=>{let o=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return o-Math.floor(o)};function $n(t){let e=[];for(let a=0;a<Math.round(t.particleCount);a++){let o=a+1,r=d=>o*d%1,s=r(.5497004779);e.push({index:o,column:(r(.7548776662)*2-1)*.92,heading:r(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(r(.8191725134)),drift:15+50*r(.6710436067),sway:3+11*r(.4142135624),swayRate:2.5+3.5*r(.7320508076),twinkleRate:8+12*r(.2360679775),phase:r(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*r(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*r(.6055512755),hop:.16+.14*r(.1231056256),hopOffset:r(.472135955)})}return e}function Vn(t,e,a,o,r={x:0,y:0,a:0}){let s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),d=t.brightness*(.7+.3*s),u=Math.min(Math.max(o.particleSpread,0),1),l=a.x+a.w/2,h=a.y+a.h/2;if(!e.launched){let y=e.time/t.hop+t.hopOffset,R=Math.floor(y),b=y-R,D=ze(0,.25,b)*(1-ze(.55,1,b)),Z=1-ze(o.anticipation*.75,o.anticipation,e.time),J=e.sparkle*D*Z*d*o.gatherDots;if(e.ring){let K=Wn(t.index,R,1)*2*Math.PI,fe=Math.min(a.w,a.h)/2+o.particleGap+o.particleFlight,De=fe+Math.max(o.particleReach-fe,0)*Wn(t.index,R,2)-o.particleFlight*b*b;return r.x=l+Math.cos(K)*De,r.y=h+Math.sin(K)*De,r.a=J,r}let N=(e.sideways?a.h:a.w)/2,ee=(e.sideways?a.w:a.h)/2,O=(Wn(t.index,R,1)*2-1)*(N+24),se=o.particleGap+o.particleFlight,ke=se+Math.max(o.particleReach-se,0)*Wn(t.index,R,2),W=Math.min(a.w,a.h)/2,ae=ee+ke,he=Math.min(Math.max(O,-N+W),N-W),G=e.sideways?l+ae:l+O,I=e.sideways?h+O:h-ae,Re=(e.sideways?l+ee:l+he)-G,Ee=(e.sideways?h+he:h-ee)-I,xe=Math.max(Math.hypot(Re,Ee),1),ie=o.particleFlight*b*b;return r.x=G+Re/xe*ie,r.y=I+Ee/xe*ie,r.a=J,r}let f=(1-ze(t.life*.55,t.life,e.flying))*d,x=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let y=Math.min(a.w,a.h)/2,R=y+((e.radius-y)*t.pace+t.drift*e.flying)*u,b=Math.cos(t.heading),D=Math.sin(t.heading);return r.x=e.ox+b*R-D*x,r.y=e.oy+D*R+b*x,r.a=f,r}let v=Math.min(a.w,a.h)/2,A=1+yo*e.moved*t.pace*u,F=t.column*(e.sideways?a.h:a.w)/2*A+x,B=(v+(e.radius-v)*t.pace*u)*(1-Mo*t.column*t.column)+t.drift*e.flying*u,L=Math.cos(e.tilt),S=Math.sin(e.tilt);return r.x=e.ox+L*F+S*B,r.y=e.oy+S*F-L*B,r.a=f,r}function Yn(t){let e=l=>{let h=l/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)},[a,o,r]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*a+.5363325363*o+.0514459929*r),d=Math.cbrt(.2119034982*a+.6806995451*o+.1073969566*r),u=Math.cbrt(.0883024619*a+.2817188376*o+.6299787005*r);return[.2104542553*s+.793617785*d-.0040720468*u,1.9779984951*s-2.428592205*d+.4505937099*u,.0259040371*s+.7827717662*d-.808675766*u]}function An(t,e,{omega:a,zeta:o},r){let s=t.x-e;if(o>.9995){let l=t.v+a*s,h=Math.exp(-a*r);t.x=e+(s+l*r)*h,t.v=(t.v-a*l*r)*h}else{let l=a*Math.sqrt(1-o*o),h=(t.v+o*a*s)/l,g=Math.exp(-o*a*r),f=Math.cos(l*r),x=Math.sin(l*r),v=(s*f+h*x)*g;t.x=e+v,t.v=g*l*(h*f-s*x)-o*a*v}let d=Math.max(1,Math.abs(e)),u=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return u&&(t.x=e,t.v=0),!u}var Cn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ye={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},va={...Cn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},So={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},lr={...Cn,stack:3.5,hold:.5},si={...va,stack:lr.stack,hold:lr.hold},gt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var Ie={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},It={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Eo(t){return It.on?Math.min(Math.max(It.reach*t,It.reachMin),Math.max(It.reachMin,It.reachMax)):0}var xa=new WeakSet;function ur(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}var cr=(t,e,a)=>t+(e-t)*a,_=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),Kn=(t,e,a)=>{let o=_((a-t)/(e-t));return o*o*(3-2*o)};var Ro=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Ln(t){for(let e=t;e;e=e.parentElement){let a=getComputedStyle(e).backgroundColor;if(Ro(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var To=120,hr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],ko=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ao=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Co=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Lo(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let a=(n,i)=>{let m=e.createShader(n);return m?(e.shaderSource(m,i),e.compileShader(m),m):null},o=a(e.VERTEX_SHADER,ko),r=a(e.FRAGMENT_SHADER,Co),s=e.createProgram();if(!o||!r||!s)return null;if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let n of[o,r])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},l=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},h=n=>{let i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(n),n&&e.generateMipmap(e.TEXTURE_2D),i},g=u(),f=(n,i,m,p)=>n.tex&&n.w===i&&n.h===m?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),l(p),e.texStorage2D(e.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(i,m)))+1:1,e.RGBA8,i,m),n.w=i,n.h=m,!0),x=(n,i,m,p)=>{let E=i.width,w=i.height;if(f(n,E,w,m)&&(p=null),p&&g.ctx){let c=Math.min(E,Math.max(g.canvas.width,p.w)),C=Math.min(w,Math.max(g.canvas.height,p.h));(g.canvas.width!==c||g.canvas.height!==C)&&(g.canvas.width=c,g.canvas.height=C),p={x:Math.min(p.x,E-c),y:Math.min(p.y,w-C),w:c,h:C};let P=g.ctx;P.globalCompositeOperation="copy",P.imageSmoothingEnabled=!1,P.drawImage(i,p.x,p.y,p.w,p.h,0,0,p.w,p.h),e.texSubImage2D(e.TEXTURE_2D,0,p.x,w-p.y-p.h,e.RGBA,e.UNSIGNED_BYTE,g.canvas)}else p=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,i);return m&&e.generateMipmap(e.TEXTURE_2D),p??null},v=u(),A=u();if(!v.ctx||!A.ctx)return null;let F=12,B=new Map,L=0,S=(n,i)=>{let m=u();return m.canvas.width=n,m.canvas.height=i,m},y=(n,i,m,p)=>{let E=`${n}x${i}|${m}x${p}`,w=B.get(E);if(!w){if(B.size>=F){let c="",C=1/0;for(let[H,oe]of B)oe.used<C&&([c,C]=[H,oe.used]);let P=B.get(c);for(let H of P?[P.back,P.front]:[])H&&(H.canvas.width=H.canvas.height=0);B.delete(c)}B.set(E,w={back:S(n,i),front:null,used:0})}return m&&!w.front&&(w.front=S(m,p)),w.used=++L,w},R={most:2},b=(n,i)=>{let m=n.refraction;if(!m||n.blob?.material||_(m.blurMix??1)<1)return 0;let p=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*i;return p>0?_(Math.floor(Math.log2(p*.8)-.5),0,R.most):0},D=new Map,Z=u();if(!Z.ctx)return null;let J=[],N=new Map,ee=.5,O=new Set,se=.25,ke=2,W=document.createElement("canvas"),ae=W.getContext("2d",{willReadFrequently:!0}),he=n=>{if(!ae)return null;let i=Math.max(1,Math.round(n.width*se)),m=Math.max(1,Math.round(n.height*se));return(W.width<i||W.height<m)&&(W.width=Math.max(W.width,i),W.height=Math.max(W.height,m)),ae.globalCompositeOperation="copy",ae.imageSmoothingQuality="high",ae.drawImage(n,0,0,n.width,n.height,0,0,i,m),ae.getImageData(0,0,i,m).data},G=(n,i)=>{if(n.length!==i.length)return!0;for(let m=0;m<n.length;m++)if(Math.abs(n[m]-i[m])>ke)return!0;return!1},I,Re=()=>{if(I!==void 0)return I;I=null;let n=a(e.FRAGMENT_SHADER,Ao),i=e.createProgram(),m=e.createFramebuffer();return!n||!i||!m||(e.attachShader(i,o),e.attachShader(i,n),e.bindAttribLocation(i,d,"a"),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))?null:(e.useProgram(i),e.uniform1i(e.getUniformLocation(i,"uWas"),4),e.uniform1i(e.getUniformLocation(i,"uNext"),5),e.useProgram(s),I={program:i,at:e.getUniformLocation(i,"uMix"),fbo:m,sure:!1})},Ee=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},xe=(n,i,m,p)=>{let E=Re();if(!E)return Ee(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),f(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,E.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!E.sure&&(E.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),I=null,Ee(n);e.viewport(0,0,n.w,n.h),e.useProgram(E.program),e.uniform4f(E.at,n.dx,n.dy,i,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(s),e.viewport(0,0,m,p),e.generateMipmap(e.TEXTURE_2D)},ie=400,K=2e3,fe=!1,Ae=!1,De={back:h(!0),front:h(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,De.front),e.activeTexture(e.TEXTURE0);let te=120,ne={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let le={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let pe=e.getUniformLocation(s,"uFrostPass"),Ce=0,ge={tex:null,fbo:null,w:0,h:0,broken:!1},$e=(n,i)=>{if(ge.broken)return!1;if(ge.tex&&ge.w>=n&&ge.h>=i)return!0;let m=Math.max(ge.w,n),p=Math.max(ge.h,i);return ge.tex&&e.deleteTexture(ge.tex),ge.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ge.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,m,p),ge.fbo??(ge.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ge.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ge.tex,0),ge.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ge.w=m,ge.h=p,!ge.broken},je=new Map,tt=n=>(je.has(n)||je.set(n,e.getUniformLocation(s,n)),je.get(n)??null),Oe=[],nt=[],yt=[],k=(n,i,m,p,E)=>{nt.push(n),yt.push(m===void 0?1:p===void 0?2:E===void 0?3:4),Oe.push(i,m??0,p??0,E??0)},ht=new Map,dt=()=>{for(let n=0;n<nt.length;n++){let i=n*4,m=Oe[i],p=Oe[i+1],E=Oe[i+2],w=Oe[i+3],c=ht.get(nt[n]);if(c&&c[0]===m&&c[1]===p&&c[2]===E&&c[3]===w)continue;c?[c[0],c[1],c[2],c[3]]=[m,p,E,w]:ht.set(nt[n],c=[m,p,E,w]);let C=tt(nt[n]);yt[n]===1?e.uniform1f(C,m):yt[n]===2?e.uniform2f(C,m,p):yt[n]===3?e.uniform3f(C,m,p,E):e.uniform4f(C,m,p,E,w)}},Ke=new WeakMap,Ze=new Set,at=window.matchMedia("(prefers-reduced-motion: reduce)"),ft=!1,Rt=document.createElement("canvas");Rt.width=Rt.height=1;let bt=Rt.getContext("2d",{willReadFrequently:!0}),rt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ce=new Map,be=n=>{if(!bt)return[1,1,1,1];let i=rt.test(n)&&!/currentcolor/i.test(n),m=i?ce.get(n):void 0;if(m)return[m[0],m[1],m[2],m[3]];let p=document.createElement("span");p.style.color=n,document.body.appendChild(p);let E=getComputedStyle(p).color;p.remove(),bt.clearRect(0,0,1,1),bt.fillStyle=E,bt.fillRect(0,0,1,1);let[w,c,C,P]=bt.getImageData(0,0,1,1).data;return i&&(ce.size>400&&ce.clear(),ce.set(n,[w/255,c/255,C/255,P/255])),[w/255,c/255,C/255,P/255]},z={x:0,y:0,active:!1,moved:!1,mix:0},re={x:0,y:0,over:null,id:-1},we=new Map,Le=!1,ve=n=>n.canvas.parentElement,Mt=n=>!!n.blob&&Math.abs(re.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(re.y-(n.sy+n.blob.y))<=n.blob.hy,Ve=(n,i)=>{if((Math.abs(re.x-i.sx)>i.hx||Math.abs(re.y-i.sy)>i.hy)&&!Mt(i))return!1;if(i.free)return!0;let m=ve(n);return!!m&&re.over instanceof Node&&m.contains(re.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},X=n=>{let i=ve(n);for(let[m,p]of we){let E=ve(m);if(m!==n&&!p.free&&m.visible&&i&&E&&E!==i&&i.contains(E)&&Ve(m,p))return!1}return!0},Te=(n,i,m)=>{let p=we.get(n);if(!p)return!1;let E=p.press||p.key,w=gt.on&&E?gt.press:0;if(m){let c=p.glow.x!==w;return p.glow.x=w,p.glow.v=0,c}return An(p.glow,w,E?{omega:2*Math.PI/Math.max(gt.rise,.01),zeta:_(1-gt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(gt.fade,.01),zeta:1},i)},Pe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Me=new Map,V=(n,i=!1)=>{if(i)return{...V(n),...So};if(n<=0)return Cn;if(n>=1)return va;let m={...Cn};for(let p of Object.keys(m))m[p]=cr(Cn[p],va[p],n);return m},$=(n,i,m,p,E,w=!1,c=!1)=>{let C=ve(n);if(!C)return null;let P=Me.get(n);P||Me.set(n,P={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let H=C.getBoundingClientRect();P.glow.x<.08&&(P.spread.x=P.spread.v=0),P.x=i===void 0?0:_(i-(H.left+H.width/2),-H.width/2,H.width/2),P.y=m===void 0?0:_(m-(H.top+H.height/2),-H.height/2,H.height/2),P.choice=!!p,P.halo=w,P.brief=c,P.height=(p??E??C).offsetHeight,P.small=p?0:1-Kn(2,2.4,(E??C).offsetWidth/Math.max(P.height,1));let oe=V(P.small,P.brief);return P.level=Math.min(Math.max(P.glow.x,0)+(p?oe.select:1),oe.stack),P.hold=oe.hold,Ne(),P},q=(n,i,m)=>{let p=Me.get(n);if(!p)return!1;if(m){let H=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,H}let E=p.by!==-1||p.key||p.hold>0,w=p.hold>0;p.hold=Math.max(0,p.hold-i);let c=V(p.small,p.brief),C=An(p.glow,E?p.level:0,{omega:E?c.riseSpeed:c.fadeSpeed,zeta:1},i),P=An(p.spread,E||p.glow.x>.004?1:0,{omega:c.spreadSpeed,zeta:1},i);return w||C||P&&p.glow.x>.004},Y=n=>{let i=Me.get(n);if(!i||i.glow.x<=.004)return;let m=V(i.small,i.brief),p=Math.max(.5,n.grow??1),E=_(i.spread.x),w=i.choice?m.selectReach+m.selectSpread*E:m.reach+m.spread*E;return{x:i.x/p,y:i.y/p,r:i.height*w,amount:Math.max(0,i.glow.x)*m.amount,blob:1,halo:i.halo?{around:"body",amount:m.halo}:void 0}},Q=new Map,Se=n=>{let i=Q.get(n);return i||Q.set(n,i={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),i},Fe=(n,i)=>{let m=n.getBoundingClientRect();return{x:m.left+m.width/2-i.x.x,y:m.top+m.height/2-i.y.x}},Be=(n,i)=>{i.by=null,n.held=!1},We=(n,i,m)=>{let p=Q.get(n);if(!p&&n.grow===void 0)return!1;let E=ve(n);if(!E)return!1;let w=p??Se(n);w.by&&(n.pull!==!0||!Ie.on)&&Be(n,w);let c=1,C=1,P=!1;if(m)w.x.x=w.x.v=w.y.x=w.y.v=w.driftX=w.driftY=0;else if(w.by||w.x.x!==0||w.y.x!==0||w.x.v!==0||w.y.v!==0||w.driftX!==0||w.driftY!==0){let Je=Math.max(E.offsetWidth,1),Ge=Math.max(E.offsetHeight,1),ot=Math.max(Je,Ge),it=ot<=Ie.smallUntil,st=0,He=0,me=w.by;if(me){let Qe=Fe(E,w),Qt=it?me.nowX-me.x-(Qe.x-me.cx):me.nowX-_(me.nowX,Qe.x-Je/2,Qe.x+Je/2),en=it?me.nowY-me.y-(Qe.y-me.cy):me.nowY-_(me.nowY,Qe.y-Ge/2,Qe.y+Ge/2),vn=it?Ie.smallReach+Ie.smallReachPerPx*ot:Math.min(Ie.reachMax,Ie.reach+Ie.reachPerPx*ot);st=ur(Qt,vn,Ie.resistance),He=ur(en,vn,Ie.resistance),i>0&&(w.driftX+=((Qe.x-me.lastX)/i-w.driftX)*Math.min(1,i*Ie.driftIn),w.driftY+=((Qe.y-me.lastY)/i-w.driftY)*Math.min(1,i*Ie.driftIn)),me.lastX=Qe.x,me.lastY=Qe.y}else w.driftX=Math.abs(w.driftX)<1?0:w.driftX*Math.exp(-i*Ie.driftOut),w.driftY=Math.abs(w.driftY)<1?0:w.driftY*Math.exp(-i*Ie.driftOut);let Bt=me?{omega:2*Math.PI/(Ie.follow+Ie.followPerPx*me.size),zeta:1}:{omega:2*Math.PI/Ie.release,zeta:1-Ie.releaseBounce},$t=An(w.x,st,Bt,i),wn=An(w.y,He,Bt,i),_n=it?Ie.smallStretchMax:Ie.stretchMax,wt=(Qe,Qt,en)=>Math.min(_n,Ie.stretch*Math.abs(Qe.x)/Qt+Ie.stretchPerSpeed*Math.abs(Qe.v)+Ie.stretchPerDrift*Math.abs(en)),Ot=wt(w.x,Je,w.driftX),xn=wt(w.y,Ge,w.driftY);c=(1+Ot)/Math.sqrt(1+xn),C=(1+xn)/Math.sqrt(1+Ot),P=!!me||$t||wn||w.driftX!==0||w.driftY!==0}let H=Math.abs(w.x.x)>.01||Math.abs(w.y.x)>.01,oe=`${w.x.x.toFixed(3)}px`,ue=`${w.y.x.toFixed(3)}px`,M=H?w.own?`calc(${w.own[0]} + ${oe}) calc(${w.own[1]??"0px"} + ${ue})`:`${oe} ${ue}`:"",j=n.grow??1,de=Math.abs(c-1)<1e-4&&Math.abs(C-1)<1e-4,U=de?j===1?"":j.toFixed(4):`${(j*c).toFixed(5)} ${(j*C).toFixed(5)}`;(M!==w.moved||U!==w.scaled)&&(P=!0),M!==w.moved&&(E.style.translate=w.moved=M),U!==w.scaled&&(E.style.scale=w.scaled=U);let Ue=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return Ue.x=H?w.x.x:0,Ue.y=H?w.y.x:0,Ue.sx=de?1:c,Ue.sy=de?1:C,P},mt=n=>{let i=z.x-n.screenX,m=z.y-n.screenY,p=Math.hypot(i,m),E=n.cursorLight?z.mix:0;return{aim:E>0&&p>.5?Math.round(Math.atan2(m,i)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:E}},Lt=(n,i)=>{let m=gt.on&&i.pointerLight!==!1?_(n.glow.x):0;if(m<=0)return null;let p=.2126*i.surface[0]+.7152*i.surface[1]+.0722*i.surface[2],E=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(i.hx,i.hy),w=_(gt.size*2*E,gt.sizeMin,Math.max(gt.sizeMin,gt.sizeMax));return[n.x,n.y,w,m*_(cr(gt.strengthDark,gt.strength,Kn(.25,.6,p)))]},ut=4,Tt=Array.from({length:ut},(n,i)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${i}]`)),Pt=Array.from({length:ut},(n,i)=>`uNearPair[${i}]`),Ut=Tt[0].length*4+2,Ft=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*_((1-n.refraction.frost)/.4):0,Pn=n=>{let i=n.reflection?_(n.reflection.height*ye.reach,ye.reachMin,Math.max(ye.reachMin,ye.reachMax)):0;return{deep:Math.max(.01,ye.depth)*Math.max(1,Math.min(n.hx,n.hy,i||1/0)),reach:Ft(n)>0&&n.reflection?i:0,soft:Math.max(0,ye.soft)*i}},St=new Map,ra=new Set,Fn=!1,_r=(n,i)=>{let m=ve(n);if(!m||!i||i.width<2||i.height<2)return null;let p=i.scale&&i.scale>0?i.scale:1,E=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)),w=i.refraction?(i.band??0)*i.unit:0;return{v:n,m:i,host:m,g:p,sx:i.screenX,sy:i.screenY,x:i.screenX+i.bodyX*p,y:i.screenY,hx:Math.max(i.hx,.5*i.unit)*p,hy:Math.max(i.hy,.5*i.unit)*p,r:E*p,fr:Math.min(Math.max(E,w),Math.max(0,Math.min(i.hx,i.hy)-.5))*p,rest:To*i.unit*p,du:i.unit*p}},Ra=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,Nr=(n,i,m,p,E)=>{let w=1/n.du,c=i.m,C=c.refraction,P=c.border?Math.max(0,c.borderWidth??1):0,H=c.border??c.color;E.push((i.x-n.sx)*w,(i.y-n.sy)*w,i.hx*w,i.hy*w),E.push(i.r*w,i.fr*w,Math.max(m*w,.001),Math.max(c.bevel,2)*i.du*w),E.push(c.color[0],c.color[1],c.color[2],C?_(C.frost):0),E.push(H[0],H[1],H[2],P>0?_(c.borderAlpha??1):0),E.push((C?.refract??0)*i.du*w,C?1:0,P*i.g*w,mt(c).aim),E.push(c.shadow*c.strength,c.shadowSoftness*i.du*w,c.shadowOffset*i.du*w,i.du*w);let oe=Pn(c),ue=Ft(n.m);E.push(oe.deep*i.g*w,oe.reach*i.g*w,oe.soft*i.g*w,ue>0?Ft(c)/ue:0);let M=c.glow??Y(i.v);M?E.push((i.sx+M.x*i.g-n.sx)*w,(i.sy+M.y*i.g-n.sy)*w,M.r*i.g*w,Math.max(0,M.amount)):E.push(0,0,1,0);let j=we.get(i.v),de=j?Lt(j,c):null;de?E.push((i.sx+de[0]*i.g-n.sx)*w,(i.sy+de[1]*i.g-n.sy)*w,de[2]*i.g*w,de[3]):E.push(0,0,1,0);let[U,Ue]=[Ra(n.host),Ra(i.host)];E.push((U!==Ue?Ue>U:n.host.compareDocumentPosition(i.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},Ir=n=>{let i=[],m=new Set;for(let c of Ze){if(c.button!==!0||!c.visible)continue;m.add(c);let C=n.get(c);C===void 0&&n.set(c,C=c.lens(!1));let P=_r(c,C);P&&i.push(P)}ra=m;let p=new Set,E=new Set,w=new Set;for(let c of i){let C=[];for(let M of i){if(M===c||c.host.contains(M.host)||M.host.contains(c.host))continue;let j=Eo(Math.min(c.rest,M.rest));if(j<=0)continue;let de=Math.max(Math.abs(M.x-c.x)-c.hx-M.hx,Math.abs(M.y-c.y)-c.hy-M.hy),U=j*(1-Kn(.5,1,de/j));U>.05&&C.push({b:M,gap:de,k:U,join:(1-Kn(j/4,j/2,de))*_(It.light)})}C.sort((M,j)=>M.gap-j.gap);let P=[],H=[];for(let{b:M,k:j,join:de}of C.slice(0,ut))Nr(c,M,j,de,P),H.push(M.host);let oe=St.get(c.v);((oe?.length??0)!==P.length||P.some((M,j)=>M!==oe[j]))&&p.add(c.v),P.length?(St.set(c.v,P),w.add(c.v)):St.delete(c.v);let ue=c.v.near??[];(ue.length!==H.length||H.some(M=>!ue.includes(M)))&&(c.v.near=H.length?H:void 0,E.add(c.v))}for(let c of[...St.keys()])w.has(c)||(St.delete(c),p.add(c));return{changed:p,regrouped:E}},oa={grain:32,most:.85},Or=(n,i,m,p,E,w)=>{let c=i.refraction;if(!c?.part||w||(c.blur??0)>0||(c.radial??0)>0||c.bezel&&c.bezel.depth>0||c.magnify<=-1||i.blob||i.droplet&&i.droplet.r>0||i.droplets?.length||n.button===!0&&It.on&&St.get(n)?.length)return null;let C=i.unit,P=c.magnify>=0?1:1/(1+c.magnify),H=Math.max(i.hx,C/2)+2,oe=Math.max(i.hy,C/2)+2,ue=Math.abs(c.refract)*(1+.35*Math.abs(c.dispersion))*C,M=Math.max(c.blurCenter,c.blurEdge)+Math.log2(Math.max(C*m/2.27,.001)),j=2**(Math.ceil(Math.max(M,0))+2)+4,de=(ot,it,st)=>{let He=Math.max(0,Math.floor(_(ot*m,0,st)-j)),me=Math.min(st,Math.ceil(_(it*m,0,st)+j)),Bt=Math.min(st,Math.ceil((me-He)/oa.grain)*oa.grain);return[Math.max(0,Math.min(He,st-Bt)),Bt]},[U,Ue]=de(i.cx+Math.min(0,P*(i.bodyX-H))-ue,i.cx+Math.max(0,P*(i.bodyX+H))+ue,p),[Je,Ge]=de(i.cy-P*oe-ue,i.cy+P*oe+ue,E);return Ue*Ge<oa.most*p*E?{x:U,y:Je,w:Ue,h:Ge}:null},Wr=(n,i)=>!n||!!i&&n.x<=i.x&&n.y<=i.y&&n.x+n.w>=i.x+i.w&&n.y+n.h>=i.y+i.h,gn={pad:3,most:.85},Hr=(n,i,m,p,E,w)=>{if(E||w||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let c=n.unit,C=Math.max(n.hx/c,.5),P=Math.max(n.hy/c,.5),H=C,oe=P,ue=P;if(n.shadow*n.strength>0){let ot=n.shadowSoftness,it=n.shadowOffset;if(!(ot>0)||!Number.isFinite(it))return null;H=C+1.5*ot,oe=P+Math.max(0,ot-it,1.5*ot-1.6*it),ue=P+Math.max(0,ot+it,1.5*ot+1.6*it)}let M=c*i,j=(n.cx+n.bodyX)/c,de=n.cy/c,U=Math.max(0,Math.floor((j-H)*M)-gn.pad),Ue=Math.min(m,Math.ceil((j+H)*M)+gn.pad),Je=Math.max(0,Math.floor((de-oe)*M)-gn.pad),Ge=Math.min(p,Math.ceil((de+ue)*M)+gn.pad);return Ue>U&&Ge>Je&&(Ue-U)*(Ge-Je)<gn.most*m*p?{x:U,y:Je,w:Ue-U,h:Ge-Je}:null},ia=(n,i,m,p,E=!1,w=!1)=>{let c=p!==void 0?p:n.lens(i),C=Ke.get(n);if(C||Ke.set(n,C={sent:[],box:""}),!c||c.width<2||c.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),C.sent.length=0;return}let P=`${c.left}|${c.top}|${c.width}|${c.height}`;if(P!==C.box){C.box=P;let T=n.canvas.style;T.left=`${c.left}px`,T.top=`${c.top}px`,T.width=`${c.width}px`,T.height=`${c.height}px`}let H=Math.min(window.devicePixelRatio||1,2),oe=Math.max(2,Math.round(c.width*H)),ue=Math.max(2,Math.round(c.height*H));(n.canvas.width!==oe||n.canvas.height!==ue)&&(n.canvas.width=oe,n.canvas.height=ue,C.sent.length=0);let M=c.unit,j=c.refraction,de=!0,U,Ue,Je=!!j&&j.paint.length>1,Ge=b(c,H),ot=j?.part?Or(n,c,H,oe,ue,Ge):null;if(j){U=D.get(n),U||D.set(n,U={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let T=performance.now(),pt=U.w===oe&&U.h===ue&&U.skip===Ge,ct=Wr(U.held,ot);z.active&&Math.abs(z.x-c.screenX)<=c.width/2+ne.reach&&Math.abs(z.y-c.screenY)<=c.height/2+ne.reach&&(U.near=T);let vt=w&&T-U.near>ne.after;if(de=!m&&pt&&ct&&(E||vt||T-U.at<te),!de){let Dt=Ge?Math.max(2,Math.ceil(oe/2**Ge)):oe,Gt=Ge?Math.max(2,Math.ceil(ue/2**Ge)):ue,Ye=y(Dt,Gt,Je?oe:0,Je?ue:0);Ye.back.ctx.setTransform(1,0,0,1,0,0),Ye.back.ctx.clearRect(0,0,Dt,Gt),Ge?Ye.back.ctx.setTransform(Dt/c.width,0,0,Gt/c.height,0,0):Ye.back.ctx.setTransform(H,0,0,H,0,0),Je&&Ye.front&&(Ye.front.ctx.setTransform(1,0,0,1,0,0),Ye.front.ctx.clearRect(0,0,oe,ue),Ye.front.ctx.setTransform(H,0,0,H,0,0)),de=j.paint(Ye.back.ctx,(Ye.front??A).ctx)===!1&&pt&&ct,de||(Ue=Ye,U.w=oe,U.h=ue,U.skip=Ge,U.at=T)}}Oe.length=nt.length=yt.length=0;let it=j?_((1-j.frost)/.4):0,st=c.strength*Math.max(0,c.tune?.mirror??1)*it,He=st>.001?c.reflection:void 0;if(i&&c.reflection&&!He){let T=N.get(n);T&&(T.due=!0)}let me,Bt=!1,$t,wn=-1;if(He){let T=N.get(n);T||(ye.fade>0&&Re(),N.set(n,T={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),$t=T;let pt=T,ct=_(He.height*ye.reach,ye.reachMin,Math.max(ye.reachMin,ye.reachMax)),vt=Math.max(2,Math.ceil((c.width+2*ct)*ee)),Dt=Math.max(2,Math.ceil((c.height+2*ct)*ee)),Gt=performance.now();if((i||He.live&&m||T.w!==vt||T.h!==Dt||T.reach!==ct)&&(T.due=!0),!(T.due&&T.w&&n.around==="moving"&&!He.live)){if(T.due&&T.w&&fe&&!He.live&&Gt-T.at<K)T.busy=!0;else if(T.due&&T.w&&Gt-T.at<ie)T.timer||(T.timer=window.setTimeout(()=>{pt.timer=0,N.get(n)===pt&&(n.repaint=!0,Ne())},ie-(Gt-T.at)));else if(T.due){T.due=!1,(Z.canvas.width!==vt||Z.canvas.height!==Dt)&&(Z.canvas.width=vt,Z.canvas.height=Dt);let Ye=Z.ctx;Ye.setTransform(1,0,0,1,0,0),Ye.clearRect(0,0,vt,Dt),Ye.setTransform(ee,0,0,ee,ct*ee,ct*ee),He.paint(Ye,ct),me=T,T.since&&Gt-T.since>=T.over&&Ee(T);let Ha=Math.max(0,He.live?Math.min(ye.fade,ie):ye.fade),Xa=T.pic.tex!==null&&T.w===vt&&T.h===Dt&&T.reach===ct,ha=Ha>0?he(Z.canvas):null;Xa&&ha&&T.glance&&G(ha,T.glance)&&Re()?(Bt=!0,T.since=Gt,T.over=Ha,T.even=!!He.live,T.dx=(c.left-T.left)*ee/vt,T.dy=-(c.top-T.top)*ee/Dt):Xa||(T.since=0),T.glance=ha,T.w=vt,T.h=Dt,T.at=Gt,T.left=c.left,T.top=c.top,T.reach=ct,J.push(T),de=!1}}if(T.since){de=!1;let Ye=(Gt-T.since)/T.over;wn=Ye>=1?1:T.even?Ye:.5-.5*Math.cos(Math.PI*Ye),Ye<1&&O.add(n)}k("uAroundBox",(T.left-c.left-T.reach)/M,(T.top-c.top-T.reach)/M,T.w/ee/M,T.h/ee/M),k("uAroundScale",ee*M),k("uReach",ct/M)}else k("uAroundBox",0,0,1,1),k("uAroundScale",1),k("uReach",0);k("uTextured",j?1:0),k("uRefract",j?.refract??0),k("uMag",j?.magnify??0),k("uDisp",j?.dispersion??0),k("uBlurCenter",j?.blurCenter??0),k("uBlurEdge",j?.blurEdge??0),k("uBlurShift",Math.log2(Math.max(M*H/2.27,.001))),k("uFrost",j?.frost??0),k("uBackSkip",Ge),k("uFrostBlur",Math.max(0,j?.blur??0)/M),k("uFrostMix",_(j?.blurMix??1));let _n=Math.max(0,j?.radial??0);k("uRadial",_n*window.innerWidth/M,_n*window.innerHeight/M);let wt=j?.bezel&&j.bezel.depth>0?j.bezel:void 0;k("uBezel",wt?wt.depth/M:0,wt?wt.bend/M:0,wt?_(wt.zoom??1,.25,8):1,wt?Math.max(0,wt.split??0):0),k("uBezelShine",wt?_(wt.shine??0):0),k("uCssPx",1/M),k("uSize",oe,ue),k("uRoom",Math.max(0,c.room?.x??0)*H,Math.max(0,c.room?.top??0)*H),k("uUnit",M*H),k("uDevicePx",1/(M*H)),k("uCenter",c.cx/M,c.cy/M),k("uHalf",Math.max(c.hx/M,.5),Math.max(c.hy/M,.5));let Ot=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)/M);k("uRadius",Ot);let xn=j?wt?wt.depth/M:c.band??0:0;k("uBand",xn);let Qe=T=>Math.min(Math.max(T,xn),Math.max(0,(Math.min(c.hx,c.hy)-.5)/M));k("uFieldRadius",Qe(Ot));let[Qt,en,vn,za]=c.corners?c.corners.map(T=>Math.max(0,Math.min(T,c.hx-.5,c.hy-.5)/M)):[Ot,Ot,Ot,Ot];k("uCorners",Qt,en,vn,za),k("uFieldCorners",Qe(Qt),Qe(en),Qe(vn),Qe(za)),k("uBodyX",c.bodyX/M),k("uDrop",(c.droplet?.x??0)/M,(c.droplet?.r??0)/M,(c.droplet?.k??0)/M);let tn=c.droplets,Ua=tn?Math.min(hr.length,tn.length):0;k("uDropCount",Ua);for(let T=0;T<Ua;T++)k(hr[T],tn[T].x/M,tn[T].y/M,tn[T].r/M,tn[T].k/M);let lt=c.blob;k("uBlob",(lt?.x??0)/M,(lt?.y??0)/M,(lt?.hx??0)/M,(lt?.hy??0)/M),k("uBlobShape",(lt?.r??0)/M,(lt?.k??0)/M),k("uBlobNeck",(lt?.neck?.x??0)/M,(lt?.neck?.w??0)/M),k("uBlobFade",lt?.fade?.amount??0,lt?.fade?.reach??.5);let _t=lt?.material;k("uBlobMat",_(_t?.frost??0),Math.max(0,_t?.blur??0)/M,Math.max(.05,_t?.bendCurve??1.6),.35*Math.max(.05,_t?.bendDepth??1)),k("uBlobLine",Math.max(0,_t?.borderWidth??0)/M,_(_t?.borderAlpha??0),_t?1:0,_(_t?.borderShade??1));let la=_t?.color??c.color;k("uBlobLook",la[0],la[1],la[2],Math.max(0,_t?.saturation??c.tune?.saturation??1)),k("uBevel",Math.max(c.bevel,2));let kt=c.tune??{};k("uRim",.55*c.strength*(kt.rim??1)),k("uCaustic",.08*c.strength*(kt.caustic??1)),k("uInner",.1*c.strength*(kt.inner??1)),k("uTopRefl",.3*c.strength*(kt.reflection??1)),k("uTopBase",.02*c.strength*(kt.reflection??1)),k("uRimWidth",Math.max(.05,kt.rimWidth??1)),k("uFresnel",.02*(kt.fresnel??1));let _a=c.reflection?_(c.reflection.height*ye.reach,ye.reachMin,Math.max(ye.reachMin,ye.reachMax)):0,qr=Math.max(.01,ye.depth)*Math.max(1,Math.min(c.hx,c.hy,_a||1/0))/M;k("uMirror",_(ye.line)*st,ye.band*st,qr,_(ye.dim)),k("uSoft",Math.max(0,ye.soft)*_a/M);let ua=Math.max(ye.near+ye.mid+ye.far,.001);k("uSeen",ye.near/ua,ye.mid/ua,ye.far/ua,Math.max(0,ye.gain)),k("uBounce",Math.max(0,ye.bounce),_(ye.tint)*it),k("uFall",Math.max(.05,ye.fall)),k("uUnder",Math.max(0,ye.under),Math.max(ye.under+.001,ye.underFull)),k("uBendCurve",Math.max(.05,kt.bendCurve??1.6)),k("uEdgeBand",.35*Math.max(.05,kt.bendDepth??1)),k("uSaturation",Math.max(0,kt.saturation??1)),k("uFrostEdge",Math.max(.05,kt.frostEdge??1)),k("uShadow",c.shadow*c.strength),k("uShadowSoft",c.shadowSoftness),k("uShadowOffset",c.shadowOffset),k("uShadowFlush",c.shadowFlush?1:0),k("uSurface",...c.surface),k("uColor",...c.color),k("uEdgeClear",c.edgeClear),k("uBorder",...c.border??c.color);let ca=c.outline&&c.outline.alpha>0?Math.max(0,c.outline.width):0;k("uBorderWidth",c.border?(Math.max(0,c.borderWidth??1)+ca)/M:0),k("uOutline",...c.outline?.color??c.color,ca?_(c.outline.alpha):0),k("uOutlineWidth",ca/M),k("uBorderAlpha",_(c.borderAlpha??1));let{aim:Na,mix:$r}=mt(c);k("uLightDir",Math.cos(Na),Math.sin(Na)),k("uLightMix",$r);let Wt=c.glow??Y(n);k("uGlow",(Wt?.x??0)/M,(Wt?.y??0)/M,(Wt?.r??0)/M,Math.max(0,Wt?.amount??0)),k("uGlowHalo",Wt?.halo?Wt.halo.around==="blob"&&lt?2:1:0,_(Wt?.halo?.amount??0)),k("uGlowBlob",_(Wt?.blob??1));let _e=we.get(n),Vt=c.lightOf&&c.lightOf!==n?we.get(c.lightOf):void 0;if(Vt)_e={...Vt,x:Vt.x+Vt.sx-Vt.bodyX-c.screenX,y:Vt.y+Vt.sy-c.screenY};else if(gt.on&&c.pointerLight!==!1){if(!_e){let pt=ve(n);_e={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!pt&&getComputedStyle(pt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},we.set(n,_e)}_e.sx=c.screenX+c.bodyX,_e.sy=c.screenY,_e.hx=c.hx,_e.hy=c.hy,_e.bodyX=c.bodyX,_e.blob=lt?{x:lt.x,y:lt.y,hx:lt.hx,hy:lt.hy}:null;let T=_e.press||re.id!==-1&&Ve(n,_e)&&X(n);T!==_e.press&&(Le=!0,T&&(_e.x=re.x-c.screenX,_e.y=re.y-c.screenY,_e.onBlob=Mt(_e)&&(Math.abs(re.x-_e.sx)>_e.hx||Math.abs(re.y-_e.sy)>_e.hy))),_e.press=T}let yn=_e?Lt(_e,c):null;yn?k("uLight",yn[0]/M,yn[1]/M,yn[2]/M,yn[3]):k("uLight",0,0,1,0);let qt=n.button===!0&&It.on?St.get(n):void 0,Nn=qt?Math.min(ut,qt.length/Ut):0;k("uNearCount",Nn),Nn&&k("uNearFade",Math.max(.01,It.lightFade));for(let T=0;T<Nn;T++){let pt=Tt[T];for(let ct=0;ct<pt.length;ct++){let vt=T*Ut+ct*4;k(pt[ct],qt[vt],qt[vt+1],qt[vt+2],qt[vt+3])}k(Pt[T],qt[T*Ut+Ut-2],qt[T*Ut+Ut-1])}if(de&&C.sent.length===Oe.length&&Oe.every((T,pt)=>T===C.sent[pt]))return;C.sent=Oe.slice(),(t.width<oe||t.height<ue)&&(t.width=Math.max(t.width,oe),t.height=Math.max(t.height,ue)),e.viewport(0,0,oe,ue),e.activeTexture(e.TEXTURE0),U&&Ue?U.held=x(U.back,Ue.back.canvas,!0,ot):e.bindTexture(e.TEXTURE_2D,U?.back.tex??De.back),e.activeTexture(e.TEXTURE1),U&&Ue?.front&&Je?x(U.front,Ue.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Je&&U?.front.tex||De.front),me&&Bt?([me.pic,me.was]=[me.was,me.pic],e.activeTexture(e.TEXTURE5),x(me.next,Z.canvas,!0)):me&&(e.activeTexture(me.since?e.TEXTURE5:e.TEXTURE2),x(me.since?me.next:me.pic,Z.canvas,!0)),$t?.since&&(wn>=1?Ee($t):xe($t,wn,oe,ue)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,$t?.pic.tex||De.back),dt();let Ia=j&&!lt?.material?Math.max(0,j.blur??0)*Math.min(1,Math.max(.05,kt.frostEdge??1))*H:0,Ht=Ia>=le.sigma&&4*c.hx*c.hy*H*H>=le.area?Math.min(le.most,Math.floor(Ia/le.texel)):0,Oa=Ht>=2?Math.ceil(oe/Ht)+1:0,Wa=Ht>=2?Math.ceil(ue/Ht)+1:0;if(Ht>=2&&$e(Oa,Wa)){let T=1/(Ht*ge.w),pt=1/(Ht*ge.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,De.front),e.bindFramebuffer(e.FRAMEBUFFER,ge.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Oa,Wa),e.uniform4f(pe,1,Ht,T,pt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,oe,ue),e.bindTexture(e.TEXTURE_2D,ge.tex),e.uniform4f(pe,2,Ht,T,pt),Ce=2}else Ce&&(e.uniform4f(pe,0,1,0,0),Ce=0);let xt=Hr(c,H,oe,ue,Nn,!!Wt?.halo);xt&&(e.enable(e.SCISSOR_TEST),e.scissor(xt.x,ue-xt.y-xt.h,xt.w,xt.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,oe,ue),xt?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,xt.x,t.height-ue+xt.y,xt.w,xt.h,xt.x,xt.y,xt.w,xt.h)):n.ctx.drawImage(t,0,t.height-ue,oe,ue,0,0,oe,ue),n.drawn?.()},bn=new Set,Ta=n=>{let i=!1;for(let m of[...bn])m(n)?i=!0:bn.delete(m);return i},Bn=!1,Dn=0,ka=n=>{let i=Dn?Math.min((n-Dn)/1e3,.03333333333333333):.016666666666666666;Dn=n,Bn=Ta(i),Bn?requestAnimationFrame(ka):Dn=0},Aa=()=>{Bn||!bn.size||(Bn=!0,requestAnimationFrame(ka))},Gn=0,zn=0,Xr=n=>{if(Gn=0,ft)return;let i=zn?Math.min((n-zn)/1e3,1/30):1/60;zn=n;let m=at.matches,p=z.active&&!m?1:0,E=z.mix;z.mix+=(p-z.mix)*Math.min(1,i*6),Math.abs(z.mix-p)<.002&&(z.mix=p);let w=z.moved||z.mix!==E;z.moved=!1;let c=z.mix!==p;fe=Ae||c,Ta(i)&&(c=fe=!0);let C=It.on;if(!C&&St.size){for(let M of St.keys())M.near=void 0,M.dirty=!0;St.clear()}let P=[],H=!1,oe=!1,ue=Fn;Fn=!1;for(let M of Ze){let j=M.step(i,m),de=We(M,i,m),U=j||de,Ue=Te(M,i,m),Je=q(M,i,m),Ge=Ue||Je;(U||Ge)&&(c=fe=!0);let ot=C&&M.button===!0;ot&&M.visible!==ra.has(M)&&(ue=!0);let it=O.delete(M);if(!M.visible)continue;let st=M.repaint===!0;if(M.around==="changed"){let He=N.get(M);He&&H?oe=!0:(M.around=void 0,He&&(H=it=He.due=!0))}if(U||Ge||M.dirty||st||w||it){let He=!(U||Ge||M.dirty||st||w),me=M.dirty;M.dirty=!1,M.repaint=!1;let Bt=!(U||Ge||me||st);ot?P.push({v:M,refresh:me,repaint:U||me||st,kept:He,lightOnly:Bt}):ia(M,me,U||me||st,void 0,He,Bt)}}if(C&&(P.length||ue)){let M=new Map;for(let U of P)M.set(U.v,U.v.lens(U.refresh));let{changed:j,regrouped:de}=Ir(M);for(let U of P)ia(U.v,U.refresh,U.repaint||de.has(U.v),M.get(U.v),U.kept,U.lightOnly&&!j.has(U.v)&&!de.has(U.v));for(let U of j)U.visible&&!P.some(Ue=>Ue.v===U)&&ia(U,!1,de.has(U),M.get(U))}if(Le&&(c=!0),Le=!1,c)for(let M of J)M.busy=!0;if(J.length=0,Ae=c,c)Ne();else{Gn||(zn=0);let M=!1;for(let[j,de]of N)de.busy&&(de.busy=!1,de.due=!0,de.at=0,j.repaint=!0,M=!0);M&&Ne()}(O.size||oe)&&Ne()},Ne=()=>{!Gn&&!ft&&(Gn=requestAnimationFrame(Xr))},Un=()=>{for(let n of Ze)n.dirty=!0;Ne()},Ca=120,Et={at:0,timer:0,boxes:new Set,beside:new Set},La=()=>{let n=Ca-(performance.now()-Et.at);if(n>1){Et.timer=window.setTimeout(La,n);return}Et.timer=0,Et.boxes.clear();let i=!1;for(let m of Et.beside)Ze.has(m)&&(m.around="changed",i=!0);Et.beside.clear(),i&&Ne()};window.addEventListener("scroll",n=>{let i=n.target instanceof Element?n.target:null;if(!(!i||!N.size)){if(!Et.boxes.has(i)){Et.boxes.add(i);let m;for(let[p,E]of N){if(!p.visible||!E.w||Et.beside.has(p)||i.contains(p.canvas))continue;m??(m=i.getBoundingClientRect());let w=p.canvas.getBoundingClientRect();m.right>w.left-E.reach&&m.left<w.right+E.reach&&m.bottom>w.top-E.reach&&m.top<w.bottom+E.reach&&(Et.beside.add(p),p.around="moving")}}Et.at=n.timeStamp,Et.timer||(Et.timer=window.setTimeout(La,Ca))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(z.x=n.clientX,z.y=n.clientY,z.active=!0,z.moved=!0,Ne())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{z.active=!1,z.moved=!0,Ne()}),window.addEventListener("pointerdown",n=>{if(!Ie.on||n.button!==0||at.matches||!(n.target instanceof Node)||xa.has(n))return;let i=null,m=null;for(let w of Ze){let c=ve(w);if(!(w.pull!==!0||!c||!c.contains(n.target)||c.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Q.get(w)?.by)return;(!m||m.contains(c))&&(i=w,m=c)}}if(!i||!m)return;let p=Se(i);if(!p.moved){let w=getComputedStyle(m).translate;p.own=!w||w==="none"?null:w.split(" ")}let E=Fe(m,p);p.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:E.x,cy:E.y,lastX:E.x,lastY:E.y,size:Math.max(m.offsetWidth,m.offsetHeight)},p.driftX=p.driftY=0,i.held=!0,Ne()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let i of Q.values())i.by?.id===n.pointerId&&(i.by.nowX=n.clientX,i.by.nowY=n.clientY,Ne())},{passive:!0,capture:!0});let Pa=n=>{for(let[i,m]of Q)m.by?.id===n.pointerId&&(Be(i,m),Ne())};window.addEventListener("pointerup",Pa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Pa,{passive:!0,capture:!0});let sa=()=>{z.moved=!0,Ne()};window.addEventListener("pointermove",n=>{!gt.on||n.pointerId!==re.id||(re.x=n.clientX,re.y=n.clientY,re.over=n.target,sa())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!gt.on||n.button!==0||xa.has(n)||(re.x=n.clientX,re.y=n.clientY,re.over=n.target,re.id=n.pointerId,sa())},{passive:!0,capture:!0});let Fa=n=>{if(n.pointerId===re.id){re.id=-1;for(let i of we.values())i.press=!1;sa()}};window.addEventListener("pointerup",Fa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Fa,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||xa.has(n)||!(n.target instanceof Node))return;let i=n.target instanceof Element?n.target.closest(Pe):null,m=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null,p=null,E=null;for(let c of Ze){let C=ve(c);!C||C.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(c.button===!0?!(c.pressArea??C).contains(n.target):!m||c.choices===!1||!c.visible||!C.contains(m))||(!E||E.contains(C))&&(p=c,E=C)}let w=p&&$(p,n.clientX,n.clientY,p.button===!0?void 0:m??void 0);w&&(w.by=n.pointerId)},{passive:!0,capture:!0});let Ba=n=>{for(let i of Me.values())i.by===n.pointerId&&(i.by=-1,Ne())};window.addEventListener("pointerup",Ba,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ba,{passive:!0,capture:!0});let Da=n=>{if(n.key!==" "&&n.key!=="Enter")return;let i=n.type==="keydown";if(i&&n.repeat)return;if(!i){for(let C of Me.values())C.key=!1;return Ne()}let m=document.activeElement;if(!m)return;let p=m.closest(Pe),E=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,w=null,c=null;for(let C of Ze){let P=ve(C);if(!(!P||P.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(C.button===!0){if(!m.contains(C.canvas))continue;let H=$(C);H&&(H.key=!0)}else E&&C.choices!==!1&&C.visible&&P.contains(E)&&(!c||c.contains(P))&&(w=C,c=P)}if(w&&E){let C=E.getBoundingClientRect(),P=$(w,C.left+C.width/2,C.top+C.height/2,E);P&&(P.key=!0)}Ne()};window.addEventListener("keydown",Da,!0),window.addEventListener("keyup",Da,!0),window.addEventListener("focusout",()=>{for(let n of Me.values())n.key=!1;Ne()},!0);let Ga=n=>{if(n.key!==" "&&n.key!=="Enter")return;let i=n.type==="keydown";if(i&&(!gt.on||n.repeat))return;let m=document.activeElement;for(let[p,E]of we){let w=i&&!E.free&&!!m&&m.contains(p.canvas);w&&!E.key&&!E.press&&(E.x=E.bodyX,E.y=0),E.key=w}Ne()};return window.addEventListener("keydown",Ga,!0),window.addEventListener("keyup",Ga,!0),window.addEventListener("focusout",()=>{for(let n of we.values())n.key=!1;Ne()},!0),new MutationObserver(Un).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Un).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Un),window.addEventListener("resize",Un,{passive:!0}),t.addEventListener("webglcontextlost",()=>{ft=!0;for(let n of Ze)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,i]of Q){let m=ve(n);n.held=!1,m&&i.moved&&(m.style.translate=""),m&&i.scaled&&(m.style.scale="")}Q.clear(),Aa(),jn=void 0}),{add:n=>{Ze.add(n),Fn=!0,Ne()},remove:n=>{Ze.delete(n),we.delete(n),Me.delete(n),n.button===!0&&(Fn=!0,Ne()),St.delete(n),ra.delete(n),n.near=void 0;let i=Q.get(n);if(i){Q.delete(n),n.held=!1;let E=ve(n);E&&i.moved&&(E.style.translate=""),E&&i.scaled&&(E.style.scale="")}let m=N.get(n);m&&(N.delete(n),O.delete(n),clearTimeout(m.timer),e.deleteTexture(m.pic.tex),e.deleteTexture(m.was.tex),e.deleteTexture(m.next.tex));let p=D.get(n);p&&(D.delete(n),e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex))},wake:Ne,light:(n,i)=>{n.button===!0||i?.press?$(n,void 0,void 0,void 0,i?.on,i?.press===!0&&n.button!==!0,i?.brief):$(n,void 0,void 0,i?.on??ve(n)??void 0,void 0,!1,i?.brief)},lit:n=>(Me.get(n)?.glow.x??0)>.004||(we.get(n)?.glow.x??0)>.004,drive:n=>(bn.add(n),ft?Aa():Ne(),()=>{bn.delete(n)}),resolveColor:be}}var jn;function un(){return typeof window>"u"?null:(jn===void 0&&(jn=Lo()),jn)}var qe={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Po=120,Fo=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Bo=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Zn=.19;function Do(t,e,a,o){let r=u=>u*t*Math.exp(-u/a)+e*Math.exp(-2*u/a);if(t*a/Math.E+e*Math.exp(-96/a)<Zn)return 0;if(r(o)>=Zn)return o;let s=Math.min(a,o);if(r(s)<Zn)return s;let d=o;for(let u=0;u<24;u++){let l=(s+d)/2;r(l)>=Zn?s=l:d=l}return d}var cn;function fr(){if(cn!==void 0)return cn;cn=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),o=a.getContext("2d");if(!e||!o)return null;let r=(g,f)=>{let x=e.createShader(g);return x?(e.shaderSource(x,f),e.compileShader(x),x):null},s=r(e.VERTEX_SHADER,Fo),d=r(e.FRAGMENT_SHADER,Bo),u=e.createProgram();if(!s||!d||!u)return null;if(e.attachShader(u,s),e.attachShader(u,d),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){for(let g of[s,d])e.getShaderParameter(g,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(g));return null}e.useProgram(u),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=e.getAttribLocation(u,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(u,"uPage"),0);let h={};for(let g of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])h[g]=e.getUniformLocation(u,g);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{jt?.end(),cn=null}),cn={canvas:t,gl:e,at:h,tex:null,tw:0,th:0,picture:a,ctx:o},cn}var jt=null;function mr(t,e,a,o){if(!Go())return null;let r=un(),s=fr();if(!r||!s)return null;let{canvas:d,gl:u,at:l,picture:h,ctx:g}=s,f=Math.max(120,e.span??qe.span),x=f*qe.reach,v=Math.max(0,Math.floor(t.x-x)),A=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-x)),F=Math.min(innerWidth,Math.ceil(t.x+x)),B=Math.min(innerHeight,Math.ceil(t.y+x)),L=F-v,S=B-A;if(L<8||S<8)return null;let y=e.snapshot?.ratio??Math.min(2,devicePixelRatio||1),R=jt?.gather??0;jt?.end();let b=te=>te.hasAttribute("data-glass-skip")||!!e.skip?.(te),D=!1,Z=()=>{D=!1,g.setTransform(y,0,0,y,0,0),g.fillStyle=Ln(document.body),g.fillRect(0,0,L,S),e.snapshot?g.drawImage(e.snapshot.picture,e.snapshot.rect.left-v,e.snapshot.rect.top-A,e.snapshot.rect.width,e.snapshot.rect.height):on(g,document.body,{origin:{left:v,top:A},region:{left:v,top:A,right:F,bottom:B},skip:b,onStale:()=>{D=!0}}),u.texSubImage2D(u.TEXTURE_2D,0,0,0,u.RGBA,u.UNSIGNED_BYTE,h),u.generateMipmap(u.TEXTURE_2D)},J=()=>document.getAnimations().some(te=>{if(te.playState!=="running")return!1;let ne=te.effect?.target;if(!ne)return!1;for(let pe=ne;pe;pe=pe.parentElement)if(b(pe))return!1;let le=ne.getBoundingClientRect();return le.width>0&&le.height>0&&le.right>v&&le.left<F&&le.bottom>A&&le.top<B});h.width=Math.round(L*y),h.height=Math.round(S*y),d.width=h.width,d.height=h.height,d.style.left=`${v}px`,d.style.top=`${A}px`,d.style.width=`${L}px`,d.style.height=`${S}px`,u.viewport(0,0,d.width,d.height),u.activeTexture(u.TEXTURE0),!s.tex||s.tw!==h.width||s.th!==h.height?(s.tex&&u.deleteTexture(s.tex),s.tex=u.createTexture(),u.bindTexture(u.TEXTURE_2D,s.tex),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texStorage2D(u.TEXTURE_2D,Math.floor(Math.log2(Math.max(h.width,h.height)))+1,u.RGBA8,h.width,h.height),s.tw=h.width,s.th=h.height):u.bindTexture(u.TEXTURE_2D,s.tex),Z();let N=performance.now(),ee=_(f/600,.25,1),O=.5*x/Math.sqrt(qe.tight);u.uniform2f(l.uRes,L,S),u.uniform1f(l.uDpr,y),u.uniform2f(l.uO,t.x-v,t.y-A),u.uniform1f(l.uSpan,f),u.uniform1f(l.uReach,x),u.uniform1f(l.uScale,ee),u.uniform1f(l.uWidth,O);let se=qe.pull,ke=qe.falloff*f,W=(e.haze??qe.haze)*ee;u.uniform2f(l.uLean,se,qe.falloff),u.uniform4f(l.uWave,e.haze??qe.haze,qe.crest,qe.trough,qe.wake),u.uniform1f(l.uSplit,qe.split);let ae=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,he=Math.max(0,e.soft??0),G="",I=()=>{let te=e.keep?.getBoundingClientRect(),ne=te?`${te.left},${te.top},${te.width},${te.height}`:"";if(!te||ne===G)return;G=ne,u.uniform4f(l.uKeep,te.left+te.width/2-v,te.top+te.height/2-A,te.width/2,te.height/2),u.uniform1f(l.uKeepR,Math.min(te.width/2,te.height/2,ae));let le=e.keep instanceof HTMLElement&&e.keep.offsetWidth?te.width/e.keep.offsetWidth:1;u.uniform1f(l.uKeepSoft,he*le)};u.uniform4f(l.uKeep,0,0,0,0),u.uniform1f(l.uKeepR,0),u.uniform1f(l.uKeepSoft,0),I();let Re=performance.now(),Ee=!1,xe=()=>{},ie=()=>{Ee||(Ee=!0,xe(),removeEventListener("scroll",K,{capture:!0}),removeEventListener("resize",ie),d.remove(),jt===fe&&(jt=null))},K=()=>{o?.()||ie()},fe={end:ie,gather:R};jt=fe;let Ae=!0,De=()=>{if(Ee)return!1;let te=performance.now();o?.()||(D?Z():te-N>=Po&&(N=te,J()&&Z())),e.keep?.isConnected&&!o?.()&&I();let ne=a(te-Re,R,x);if(!ne)return ie(),!1;fe.gather=ne.gather;let le=ne.ring>0?x:Do(Math.abs(ne.gather)*se,Math.abs(ne.haze)*W,ke,x);if(le<=0)return Ae||(Ae=!0,u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT)),!0;Ae=!1,u.uniform1f(l.uGather,ne.gather),u.uniform1f(l.uHaze,ne.haze),u.uniform1f(l.uFront,ne.front),u.uniform1f(l.uRing,ne.ring),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT);let pe=Math.max(0,Math.floor((t.x-v-le-1)*y)),Ce=Math.min(d.width,Math.ceil((t.x-v+le+1)*y)),ge=Math.max(0,Math.floor((t.y-A-le-1)*y)),$e=Math.min(d.height,Math.ceil((t.y-A+le+1)*y)),je=Ce-pe<d.width||$e-ge<d.height;return je&&(u.enable(u.SCISSOR_TEST),u.scissor(pe,d.height-$e,Math.max(0,Ce-pe),Math.max(0,$e-ge))),u.drawArrays(u.TRIANGLES,0,3),je&&u.disable(u.SCISSOR_TEST),!0};return addEventListener("scroll",K,{capture:!0,passive:!0}),addEventListener("resize",ie),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),document.body.appendChild(d),xe=r.drive(De),{end:ie,canvas:d}}function Go(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!un()&&!!fr()}var dr=2;function gr(t,e={}){let a=0,o=0,r=0,s=0,d=!1,u=mr(t,e,(l,h,g)=>({gather:a,haze:o,front:r*g,ring:s}),()=>d);return u&&{lean:(l,h=l)=>{a=_(l,0,dr),o=_(h)},ripple:(l,h)=>{r=_(l),s=_(h,0,dr)},still:()=>{d=!0},end:u.end,canvas:u.canvas}}var br=[{name:"\u0421\u0438\u043D\u044F\u044F",colors:["#0b3fb8","#0a6cff","#5aa9ff","#d6e9ff"],button:"#0a6cff"},{name:"\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u0430\u044F",colors:["#4320a5","#813bff","#bd8dff","#f3e7ff"],button:"#7935f0"},{name:"\u0420\u043E\u0437\u043E\u0432\u0430\u044F",colors:["#95136d","#fb338d","#ff84c0","#ffe4f2"],button:"#d92178"},{name:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u0430\u044F",colors:["#c4410f","#ff7514","#ffb64f","#fff2c6"],button:"#db570e"},{name:"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u0430\u044F",colors:["#00674c","#00cb98","#5ff1cd","#d4fff0"],button:"#009975"},{name:"\u0421\u043F\u0435\u043A\u0442\u0440",colors:["#6c2cef","#117fff","#ff538f","#ffdf8d"],button:"#5262f8",swatch:"linear-gradient(130deg,#42ecff 5%,#5959ff 38%,#ff58a6 62%,#ffe670 93%)"}];var ya=Math.exp,zt=Math.min,et=Math.max,wr=t=>zt(1,et(0,t)),xr=t=>ya(-t*t),zo=t=>new Promise(e=>setTimeout(e,t)),Uo=Math.PI*2;function _o(t,e,a,o,r){let s=r.getContext("2d",{willReadFrequently:!0});r.width=Math.round(e*o),r.height=Math.round(a*o),s.setTransform(o,0,0,o,0,0),s.fillStyle=getComputedStyle(document.body).backgroundColor,s.fillRect(0,0,e,a),on(s,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:e,bottom:a},skip:d=>d===t||d.hasAttribute("data-glass-skip")})}function Jn(t,e,a){let s=256-a;return Math.imul(t&16711935,s)+Math.imul(e&16711935,a)>>>8&16711935|Math.imul(t>>>8&16711935,s)+Math.imul(e>>>8&16711935,a)&4278255360}function vr(t,e,a,o,r,s,d,u){let l=performance.now(),h=innerWidth,g=innerHeight,f=h<g,x=zt(devicePixelRatio||1,1.5,Math.sqrt((f?52e4:1e6)/(h*g))),v=Math.round(h*x),A=Math.round(g*x),F=e.x*x-.5,B=e.y*x-.5,L=et(120,a??zt(h,g)),S=zt(1,et(.25,L/600)),y=zt(2.2,et(.6,Math.sqrt(h*g/(393*852)))),R=y*x,b=t.getBoundingClientRect(),D={x:b.x/y,y:b.y/y,w:b.width/y,h:b.height/y},Z=r||br[0].colors,J=!document.documentElement.classList.contains("dark"),N=o.intro==="classic",ee=Xn("center");N&&Object.assign(ee,{anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0}),ee.particleSize/=Math.sqrt(y);let O=J?Hn(ee):ee,se=Tn(O)*1e3,ke=$n(O),W={x:0,y:0,a:0},ae=kn(),he=document.createElement("canvas");he.className="page-wave",he.setAttribute("data-glass-skip",""),he.setAttribute("data-sweep-band",""),he.setAttribute("aria-hidden","true"),he.width=v,he.height=A;let G=he.getContext("2d"),I=document.createElement("canvas");I.setAttribute("aria-hidden","true"),I.setAttribute("data-glass-skip",""),I.style.cssText="position:fixed;visibility:hidden;width:0;height:0;pointer-events:none";let Re=G.createImageData(v,A),Ee=new Uint32Array(Re.data.buffer),xe,ie,K=Math.ceil(Math.hypot(v,A))+2,fe=new Float32Array(K*2),Ae=new Uint16Array(K*2),De=Float32Array.from({length:v},(ce,be)=>(be-F)**2),te=Float32Array.from({length:A},(ce,be)=>(be-B)**2),ne=0,le=!1,pe=-1,Ce=-1,ge=0,$e=0,je=!1,tt=!1,Oe=!1,nt=!1;function yt(){document.body.append(I);try{_o(t,h,g,x,I);let ce=I.getContext("2d");xe=new Uint32Array(ce.getImageData(0,0,v,A).data.buffer),ce.resetTransform();let be=document.createElement("canvas"),z=et(2,Math.round(O.blur*R/2.5));be.width=et(1,Math.round(v/z)),be.height=et(1,Math.round(A/z));let re=be.getContext("2d",{willReadFrequently:!0});re.imageSmoothingQuality="medium","filter"in re&&(re.filter="blur("+et(1,O.blur*R*.87/z)+"px)"),re.drawImage(I,0,0,be.width,be.height),ce.drawImage(be,0,0,v,A),ie=new Uint32Array(ce.getImageData(0,0,v,A).data.buffer),je=!0}finally{I.remove()}}function k(){le||(le=!0,cancelAnimationFrame(ne),he.remove(),removeEventListener("resize",ht),removeEventListener("scroll",ht,!0),document.removeEventListener("visibilitychange",ht),u())}function ht(){le||(Oe=!0,he.remove(),nt&&!tt&&(tt=!0,d()),tt&&k())}function dt(ce,be,z){let re=qe.reach*L,we=z?.radius??0,Le=z?.gravity??0,ve=z?.energy??0,Mt=L*qe.falloff,Ve=0,X=fe.length;for(let $=0;$<fe.length;$++){let q=$*.5/x,Y=q/y,Q=ya(-q/Mt),Se=1-ze(.6*re,re,q),Fe=ze(.9*ae.hold,1.8*ae.hold+1e-4,Y),Be=Y-we,We=-O.amplitude*ve*xr(Be/(O.lensWidth*(Be>0?.85:1.5)))+Le*ya(-Y/900),mt=q*ce*qe.pull*Q*Se+y*Fe*We,ut=be*qe.haze*S*Q*Q*ze(48,48+.22*L,q)*Se+y*Fe*O.blur*ve*xr(Be/(Be>0?O.blurAhead:O.blurBehind));if(Math.abs(mt)+ut<.035){fe[$]=0,Ae[$]=0;continue}X=zt(X,$),Ve=$,fe[$]=mt/et(q,.01),Ae[$]=Math.round(256*ze(0,y*O.blur*.86,ut))}if(Ve===0){G.clearRect(0,0,v,A);return}let Te=A-1.0001,Pe=v-1.0001,Me=et(0,Math.floor(B-Ve*.5)),V=zt(A,Math.ceil(B+Ve*.5)+1);Ee.fill(0);for(let $=Me;$<V;$++){let q=te[$],Y=$-B,Q=v*$,Se=Math.sqrt(et(0,Ve*Ve*.25-q)),Fe=et(0,Math.floor(F-Se)),Be=zt(v,Math.ceil(F+Se)+1);for(let We=Fe;We<Be;We++){let mt=Math.sqrt(De[We]+q)*2|0;if(mt<X||mt>Ve)continue;let Lt=fe[mt],ut=zt(Pe,et(0,We+(We-F)*Lt)),Tt=zt(Te,et(0,$+Y*Lt)),Pt=(Tt|0)*v+(ut|0),Ut=Ae[mt];if(Ut===256){Ee[Q+We]=ie[Pt];continue}let Ft=xe[Pt];if(Ft!==xe[Pt+1]||Ft!==xe[Pt+v]||Ft!==xe[Pt+v+1]){let Pn=(ut-(ut|0))*256|0,St=(Tt-(Tt|0))*256|0;Ft=Jn(Jn(Ft,xe[Pt+1],Pn),Jn(xe[Pt+v],xe[Pt+v+1],Pn),St)}Ee[Q+We]=Ut===0?Ft:Jn(Ft,ie[Pt],Ut)}}G.putImageData(Re,0,0)}let[Ke,Ze,at,ft]=Z,Rt=J?at:"#f3fbff";function bt(ce){let be=ce.radius*R;if(G.save(),G.translate(F+.5,B+.5),ce.glow>1e-4){let z=be+O.lead*R,re=O.tail*R,we=et(0,be-re),Le=G.createRadialGradient(0,0,we,0,0,z),ve=(Mt,Ve,X)=>{let Te=(be+Mt*R-we)/(z-we);Te>=0&&Te<=1&&Le.addColorStop(Te,Ve+Math.round(255*X).toString(16).padStart(2,"0"))};Le.addColorStop(0,Ke+"00"),ve(-146,Ke,.045),ve(-96,Ke,.23),ve(-61,Ze,.44),ve(-37,at,.61),ve(-10,Rt,.78),ve(0,J?Ze:"#dceaff",.78),ve(19,ft,.65),ve(39,at,.34),ve(67,at,.032),Le.addColorStop(1,at+"00"),G.globalAlpha=ce.glow*O.strength,G.fillStyle=Le,G.fillRect(-F-1,-B-1,v,A)}if(ce.rim>0)for(let z=0;z<4;z++){let re=z%2?A:v,we=[B,v-F,A-B,F][z],Le=[F,B,v-F,A-B][z],ve=ce.rim*ze(-.32*O.lead,O.lead,(be-we)/R)*(1-ze(-O.rimSoftness,O.rimSoftness,ce.clearRadius-we/R));if(ve<.001)continue;G.save(),G.resetTransform(),G.translate(z===1||z===2?v:0,z>=2?A:0),G.rotate(z*Math.PI/2);let Mt=Math.sqrt(et(0,(be+R*O.lead)**2-we**2)),Ve=R*(30+13*Math.sin(ce.time*3+z)**2),X=G.createLinearGradient(0,0,0,Ve);X.addColorStop(0,ft),X.addColorStop(.14,at+"bb"),X.addColorStop(.46,Ze+"66"),X.addColorStop(1,Ke+"00"),G.fillStyle=X;let Te=zt(re,Le+Mt),Pe=et(4,Math.round(6*R));for(let Me=Math.floor(et(0,Le-Mt));Me<Te;Me+=Pe)G.globalAlpha=ve*ze(-.52*O.lead,.56*O.lead,(be-Math.hypot(Me-Le+Pe/2,we))/R),G.fillRect(Me,0,Pe,Ve);G.restore()}G.fillStyle=J?"#101012":"#ffffff";for(let z of ke)Vn(z,ce,D,O,W),!(W.a<.004)&&(G.globalAlpha=W.a,G.beginPath(),G.arc((W.x-ce.ox)*R,(W.y-ce.oy)*R,z.size*R*.5,0,Uo),G.fill());G.restore()}function rt(ce){if(le||Oe)return;let be=ce-l;if(!je&&(N&&be>90||Ce!==-1))try{yt()}catch{ht();return}let z=0,re=0;if(Ce===-1){let we=wr(be/o.gather);N&&(z=o.hold*ze(0,1,we)*we),$e=z}else if(!tt){let we=N?o.snap*(1-ge/o.strike):0,Le=we>0?wr((ce-Ce)/we):1;N&&(z=ge+(o.strike-ge)*(1-(1-Le)**3),re=ze(0,1,Le)),Le>=1&&(tt=!0,pe=ce,d())}if(!je||!N&&!tt){N&&(ne=requestAnimationFrame(rt));return}if(he.isConnected||t.parentElement.appendChild(he),tt){let we=(ce-pe)*o.waveSpeed;if(we>=se){k();return}let Le=N?et(0,1-we/o.letGo)**2:0;qn(we/se,D,h/y,g/y,O,null,ae),ae.energy>0||ae.gravity>0||Le>0?dt(o.strike*Le,Le,ae):G.clearRect(0,0,v,A),bt(ae)}else z>.003&&dt(z,re,null);ne=requestAnimationFrame(rt)}return addEventListener("scroll",ht,{capture:!0,passive:!0}),addEventListener("resize",ht),document.addEventListener("visibilitychange",ht),N&&(ne=requestAnimationFrame(rt)),Promise.all([s,zo(N?o.gather:0)]).then(()=>{if(!le){if(Oe||document.hidden){d(),k();return}nt=!0,Ce=performance.now(),ge=$e,N||(ne=requestAnimationFrame(rt))}},k),k}var Ma=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,No=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Io=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Oo=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${Kt}];
out vec4 outColor;

const float coverZone = ${ln.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Kt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Wo=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Ho=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function yr(t,e,a){let o=t.createShader(e);if(t.shaderSource(o,a),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(o)}`);return o}function Qn(t,e,a){let o=t.createProgram();if(t.attachShader(o,yr(t,t.VERTEX_SHADER,e)),t.attachShader(o,yr(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(o,0,"aPos"),t.bindAttribLocation(o,0,"aDot"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)||"link");let r=new Map;return{p:o,loc:d=>(r.has(d)||r.set(d,t.getUniformLocation(o,d)),r.get(d))}}var Xo=["uC0","uC1","uC2","uR0","uR1","uR2"],Zt=7;function Mr(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var ea=class{constructor(e,a={}){Xe(this,"canvas",e);Xe(this,"gl");Xe(this,"quad");Xe(this,"dots");Xe(this,"main");Xe(this,"blur");Xe(this,"copy");Xe(this,"dot");Xe(this,"screens",{content:null,revealed:null});Xe(this,"blank",null);Xe(this,"sizePt",{w:1,h:1});Xe(this,"farBlur",-1);Xe(this,"field",new Float32Array(19));Xe(this,"dotsSize",0);Xe(this,"pal",new Float32Array(27));Xe(this,"palKey",null);Xe(this,"ahead",new Float32Array(3));Xe(this,"behind",new Float32Array(3));Xe(this,"alpha");Xe(this,"ok");Xe(this,"scratches",new Map);this.alpha=!!a.alpha;let o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Qn(o,Ma,Oo),this.blur=Qn(o,Ma,No),this.copy=Qn(o,Ma,Io),this.dot=Qn(o,Wo,Ho),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,o,r=!1){let s=this.gl,d=s.createTexture();return s.bindTexture(s.TEXTURE_2D,d),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,a,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,r?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),r&&s.generateMipmap(s.TEXTURE_2D),d}target(e,a){let o=this.gl,r=this.texture(e,a),s=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,r,0),{tex:r,fb:s,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,o,r,s){let d=this.gl,u=a/this.sizePt.w,l=r*u,h=Math.max(1,Math.round(l/5)),g=Math.max(1,Math.round(a/h)),f=Math.max(1,Math.round(o/h)),x=s;(!x||x.w!==g||x.h!==f)&&(this.drop(x),x=this.target(g,f));let v=this.scratch(g,f);d.viewport(0,0,g,f),d.bindFramebuffer(d.FRAMEBUFFER,x.fb),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,e),d.useProgram(this.copy.p),d.uniform1i(this.copy.loc("uTex"),0),d.uniform1f(this.copy.loc("uLod"),Math.log2(h)),this.quadDraw(this.copy);let A=l/h;return d.useProgram(this.blur.p),d.uniform1i(this.blur.loc("uTex"),0),d.uniform1f(this.blur.loc("uSigma"),Math.max(A,.01)),d.bindFramebuffer(d.FRAMEBUFFER,v.fb),d.bindTexture(d.TEXTURE_2D,x.tex),d.uniform2f(this.blur.loc("uStep"),1/g,0),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,x.fb),d.bindTexture(d.TEXTURE_2D,v.tex),d.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,null),x}scratch(e,a){let o=`${e}x${a}`,r=this.scratches.get(o);return r||(r=this.target(e,a),this.scratches.set(o,r)),r}setScreen(e,a,o,r,s="content"){if(!this.ok)return;let d=this.gl,{w:u,h:l}=Mr(e);this.sizePt.w=a,this.sizePt.h=o;let h=this.screens[s];h&&(h.w!==u||h.h!==l)&&(this.dropScreen(h),h=null),h?(d.bindTexture(d.TEXTURE_2D,h.sharp),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,e),d.generateMipmap(d.TEXTURE_2D)):h={sharp:this.texture(u,l,e,!0),near:null,far:null,w:u,h:l},h.near=this.blurred(h.sharp,h.w,h.h,Zt,h.near),h.far=this.blurred(h.sharp,h.w,h.h,Math.max(r,Zt),h.far),this.screens[s]=h,this.farBlur=r}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,o,r){if(!this.ok)return;let s=this.screens[e];if(!s)return;let{w:d,h:u}=Mr(a);if(o<0||r<0||o+d>s.w||r+u>s.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,o,r,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;let a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,Zt,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,Zt),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,Zt),a.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,o,r,s={}){if(!this.ok)return;let d=this.screens.content;if(!d&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let u=s.same?d:this.screens.revealed??d,l=this.gl,h=this.canvas.width,g=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,h,g),l.disable(l.BLEND);let f=this.main;l.useProgram(f.p);let x=d?null:this.blankTexture();for(let R=0;R<6;R++){let b=R<3?d:u,D=b?R%3===0?b.sharp:R%3===1?b.near.tex:b.far.tex:x;l.activeTexture(l.TEXTURE0+R),l.bindTexture(l.TEXTURE_2D,D),l.uniform1i(f.loc(Xo[R]),R)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),h,g);let v=!!e;if(l.uniform1i(f.loc("uLive"),v?1:0),!e){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}let A=d?Math.min(Math.max(s.gain??1,0),1):0,F=e.energy*A,B=e.gravity*A,L=this.field;L[0]=e.ox,L[1]=e.oy,L[2]=e.spine,L[3]=e.radius,L[4]=e.squash,L[5]=e.time,L[6]=F,L[7]=e.swell,L[8]=e.width,L[9]=e.height,L[10]=B,L[11]=e.glow,L[12]=e.clearRadius,L[13]=e.rim,L[14]=e.tilt,L[15]=e.ring?1:0,L[16]=e.hold,L[17]=e.launched?1:0,L[18]=e.hairClearRadius,l.uniform1fv(f.loc("uF"),L);let S=F>0;l.uniform1i(f.loc("uContent"),e.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),e.launched?1:0),l.uniform1i(f.loc("uLens"),S||B>0?1:0),l.uniform1i(f.loc("uSame"),s.same||u===d?1:0),l.uniform1i(f.loc("uRound"),s.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(s.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(s.release??0,0)),l.uniform1f(f.loc("uAmplitude"),a.amplitude),l.uniform1f(f.loc("uLensWidth"),a.lensWidth),l.uniform1f(f.loc("uAberration"),a.aberration),l.uniform1f(f.loc("uBlur"),S?Math.max(a.blur,Zt):0),l.uniform1f(f.loc("uBlurAhead"),a.blurAhead),l.uniform1f(f.loc("uBlurBehind"),a.blurBehind),l.uniform1f(f.loc("uNear"),Zt);let y=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let R=0;R<y;R++)this.pal.set(Yn(a.palette.colors[R]),R*3);this.ahead.set(Yn(a.palette.ahead)),this.behind.set(Yn(a.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(y,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),a.lead),l.uniform1f(f.loc("uTail"),a.tail),l.uniform1f(f.loc("uStrength"),a.strength),l.uniform1f(f.loc("uRimWidth"),a.rimWidth),l.uniform1f(f.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(f.loc("uCorner"),a.cornerRadius),l.uniform1f(f.loc("uUneven"),a.rimUnevenness),l.uniform1f(f.loc("uPulse"),a.rimPulse),l.uniform1f(f.loc("uHairW"),a.hairlineWidth),l.uniform1f(f.loc("uHairO"),a.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),a.hairlineWhite),l.uniform1f(f.loc("uLight"),s.light?1:0),l.uniform3fv(f.loc("uLumps"),o),this.quadDraw(f),r&&r.count>0){let R=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(R.p),l.uniform2f(R.loc("uSize"),this.sizePt.w,this.sizePt.h);let b=h/this.sizePt.w;l.uniform1f(R.loc("uScale"),b),l.uniform1f(R.loc("uLight"),s.light?1:0),l.uniform1f(R.loc("uPoint"),Math.ceil((a.particleSize+1)*b)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(l.bufferData(l.ARRAY_BUFFER,r.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=r.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,r.data,0,r.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,r.count),l.disable(l.BLEND)}}prime(e,a,o,r,s={}){if(!this.ok)return;let d=this.gl;d.enable(d.SCISSOR_TEST),d.scissor(0,0,1,1),this.render(e,a,o,r,s),d.disable(d.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let a of this.scratches.values())this.drop(a);this.scratches.clear();for(let a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var qo=["top","bottom","left","right","center"],pn={intro:"quick",waveSpeed:1,look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},$o=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Sr=200,na=["pointerdown","wheel","keydown"],Vo=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Yo=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,hn;function Er(){if(hn!==void 0)return hn;hn=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;let a=(l,h)=>{let g=e.createShader(l);return g?(e.shaderSource(g,h),e.compileShader(g),g):null},o=a(e.VERTEX_SHADER,Vo),r=a(e.FRAGMENT_SHADER,Yo),s=e.createProgram();if(!o||!r||!s)return null;if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(r)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])u[l]=e.getUniformLocation(s,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),hn=void 0}),Rr(),hn={canvas:t,gl:e,at:u,hue:Math.random()*.4,born:performance.now()},hn}function Rr(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=$o,document.head.appendChild(t)}function aa(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),a=e.nextNode();for(;a;){let o=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){let r=getComputedStyle(a),s=r.getPropertyValue("view-transition-name");s&&s!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),o=r.display!=="none"}a=o?e.nextNode():Ko(e)}}function Ko(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Tr(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var dn,jo=393*852,Zo=9e6,Jo={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function kr(){if(dn!==void 0)return dn;dn=null;let t=document.createElement("canvas"),e=new ea(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let a=()=>{let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",r},o={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let r of o.pictures)r.remove();dn=void 0}),Rr();try{let r=document.createElement("style");r.setAttribute("data-sweep-cut",""),document.head.appendChild(r);let s=r.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),o.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return dn=o,o}var Qo=t=>{let[e,a,o]=Cr(t);return[e*255,a*255,o*255]},ta=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function ei(t,e){if(t){let[o,r,s,d]=[0,1,2,3].map(u=>Qo(t[u%t.length]));return{colors:[r,s,o,d,r,ta(s,d,.5),ta(r,o,.5)],ahead:d,behind:o}}let a=o=>[0,1,2].map(r=>_(e.a[r]+e.b[r]*Math.cos(2*Math.PI*(e.c[r]*o+e.d[r])))*255);return{colors:[0,1,2,3,4,5,6].map(o=>a(o/7)),ahead:ta(a(.2),[255,255,255],.45),behind:ta(a(.7),[0,0,0],.3)}}var Jt=null;function ti(t){if(!Jt){let s=document.createElement("canvas");s.width=s.height=1,Jt=s.getContext("2d",{willReadFrequently:!0})}if(!Jt)return!1;Jt.clearRect(0,0,1,1),Jt.fillStyle=t,Jt.fillRect(0,0,1,1);let[e,a,o]=Jt.getImageData(0,0,1,1).data,r=s=>(s/=255)<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);return .2126*r(e)+.7152*r(a)+.0722*r(o)>.3}function ni({point:t,keep:e,under:a,span:o,above:r,work:s,change:d,S:u,from:l,colors:h,taken:g,engine:f,w:x}){Ct=!0;let v=e instanceof HTMLElement?e:null,A=v?.contains(document.activeElement)?document.activeElement:null;v&&(v.inert=!0);let F=()=>{!v||!v.inert||(v.inert=!1,A?.isConnected&&document.activeElement===document.body&&A.focus({preventScroll:!0}))},B=!1,{canvas:L,renderer:S,pictures:y}=x,R=document.documentElement,b=innerWidth,D=innerHeight,Z=g?.lean.canvas.isConnected?g:null,J=!Z&&(l!=="center"||u.intro!=="classic"),N=Z?Z.lean:J?null:Br(t,o,e,r),ee=Z?.gather??0,O=Z?.haze??0,se=Gr(e,t,u.sink,ee),ke=()=>u.beat>0?fn(u.beat):void 0,W=l==="center",ae=W?"center":l==="left"||l==="right"?"horizontal":"vertical",he=l==="right",G=l==="top",I=_(Math.sqrt(b*D/jo),.6,2.2),Re=b/I,Ee=D/I,xe=Xn(ae),ie=xe;for(let[V,$]of Object.entries({...W&&!J?Jo:null,...u.wave}))typeof $=="number"&&Number.isFinite($)&&(ie[V]=$);xe.palette=ei(h,u.palette),xe.cornerRadius=0,xe.hairlineWidth/=Math.sqrt(I),xe.particleSize/=Math.sqrt(I);let K=ti(Ln(document.body)),fe=K?Hn(xe):xe,Ae=Tn(fe),De=$n(fe),te={data:new Float32Array(De.length*3),count:0},ne=kn(),le={x:0,y:0,a:0},pe=W&&a?.isConnected?a.getBoundingClientRect():null,Ce=he?b-t.x:t.x,ge=G?D-t.y:t.y,$e;if(W)$e=pe&&pe.width>0?{x:pe.left,y:pe.top,w:pe.width,h:pe.height}:{x:Ce-29*I,y:ge-29*I,w:58*I,h:58*I};else if(ae==="horizontal"){let V=D-48*I;$e={x:-20*I,y:(D-V)/2,w:40*I,h:V}}else{let V=b-48*I;$e={x:(b-V)/2,y:D-20*I,w:V,h:40*I}}let je={x:$e.x/I,y:$e.y/I,w:$e.w/I,h:$e.h/I},tt=Math.min(window.GLASS_TEX&&GLASS_TEX.max||2,devicePixelRatio||1,Math.sqrt((window.GLASS_TEX&&GLASS_TEX.px||Zo)/(b*D))),Oe=Math.max(1,Math.round(b*tt)),nt=Math.max(1,Math.round(D*tt)),yt=V=>V.hasAttribute("data-glass-skip")||V===e,k=(V,$)=>{let q=y[V];q.isConnected||document.body.appendChild(q),(q.width!==Oe||q.height!==nt)&&(q.width=Oe,q.height=nt);let Y=q.getContext("2d");return Y?(Y.setTransform(he?-tt:tt,0,0,G?-tt:tt,he?Oe:0,G?nt:0),Y.globalAlpha=1,Y.fillStyle=Ln(document.body),Y.fillRect(0,0,b,D),on(Y,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:b,bottom:D},skip:yt}),S.setScreen(q,Re,Ee,fe.blur,$),!0):!1};L.width=Oe,L.height=nt,L.style.width=`${b}px`,L.style.height=`${D}px`,L.style.transform=he||G?`scale(${he?-1:1}, ${G?-1:1})`:"",S.clear();let ht=(V=0,$=0)=>{let q=ne.radius-ln;if(q<=0)return"none";let Y=[],Q=(Be,We)=>Y.push(`${(Be-V).toFixed(1)}px ${(We-$).toFixed(1)}px`);for(let[Be,We]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Q(Be*b,We*D);let Se=Math.cos(ne.tilt),Fe=Math.sin(ne.tilt);for(let Be=0;Be<=56;Be++){let We=Be/56*Math.PI*2,mt=((Math.cos(We)>=0?ne.spine:-ne.spine)+q*Math.cos(We))/ne.squash,Lt=q*Math.sin(We),ut=(ne.ox+Se*mt-Fe*Lt)*I,Tt=(ne.oy+Fe*mt+Se*Lt)*I;Q(he?b-ut:ut,G?D-Tt:Tt)}return`polygon(evenodd, ${Y.join(", ")})`},dt=ln+fe.swell+12,Ke="waiting",Ze=performance.now(),at=0,ft=0,Rt=0,bt=1,rt={gather:ee,haze:O},ce=!1,be=null,z=null,re=new Set,we=()=>{for(let V of x.cut??[])V.style.clipPath=""},Le=()=>{let V=!!be&&!ne.hasCleared;be?.skipTransition(),N?.end(),N=null,F(),V&&ce&&(ce=!1,k(1,"content"))},ve=V=>{Le(),V instanceof PointerEvent&&V.isPrimary&&V.button===0&&Lr(V)},Mt=()=>{be=null,z?.cancel(),z=null,we();for(let V of na)removeEventListener(V,ve,!0);R.removeAttribute("data-sweep"),Tr(re),e?.removeAttribute("data-sweep-kept"),Ke==="run"&&Le()},Ve=()=>{B||(Rt=performance.now(),bt=rt.gather,Ke="run")},X=V=>V.catch(()=>{}).then(()=>{B||(Le(),ce=!1,k(0,"content"),requestAnimationFrame(Ve))}),Te=()=>{Ke="turn",N?.still(),k(0,"content"),document.body.appendChild(L),aa(re),R.setAttribute("data-sweep",""),pe&&e?.setAttribute("data-sweep-kept","");let V=Promise.resolve(),$=!1,q=document.startViewTransition(async()=>{B||(V=Promise.resolve().then(d),$=!await Promise.race([V.then(()=>!0,()=>!0),fn(Sr).then(()=>!1)]),$||(ce=k(1,"revealed"),aa(re)))});be=q,q.finished.catch(()=>{}).then(Mt),q.ready.then(()=>{if(!B){if($){q.skipTransition(),X(V);return}if(pe)try{z=R.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),z.pause()}catch{}for(let Y of na)addEventListener(Y,ve,{capture:!0,passive:!0});Ve()}},()=>{X(V)})},Pe=()=>{B||(B=!0,mn=void 0,N?.end(),N=null,se.end(),be?.skipTransition(),we(),S.lost||S.clear(),L.remove(),Ct=!1,F())};mn=Pe,Promise.all([s,fn(J?0:u.gather)]).then(ke).then(()=>{at=performance.now(),ft=rt.gather,Ke="snap"},Pe);let Me=pe?Math.max(...[pe.left,pe.right].flatMap(V=>[pe.top,pe.bottom].map($=>Math.hypot(V-(pe.left+pe.width/2),$-(pe.top+pe.height/2))))):0;return f.drive(()=>{if(!Ct||B)return!1;let V=performance.now(),{gather:$,haze:q}=rt;if(J&&Ke==="snap")return Te(),!0;if(J&&Ke==="waiting")return!0;if(Ke==="waiting"||Ke==="snap"){let Y=_((V-Ze)/(u.gather+u.beat));if($=ee+Math.max(0,u.hold-ee)*At(Y)*Y,q=O,Ke==="snap"){let Q=Math.max(u.strike,ft),Se=Q>0?u.snap*(1-ft/Q):0,Fe=Se>0?_((V-at)/Se):1;if($=ft+(Q-ft)*Ar(Fe),q=O+(1-O)*At(Fe),Fe>=1)return rt={gather:$,haze:q},N?.lean($,q),se.to($),Te(),!0}}else if(Ke==="run"){if(S.lost)return Pe(),!1;let Y=(V-Rt)*u.waveSpeed,Q=_(Y/(Ae*1e3)),Se=Math.max(0,1-Math.max(0,Y-fe.anticipation*1e3)/Math.max(1,u.letGo))**2;if($=bt*Se,q=Math.min(1,bt)*Se,Q>=1)return Pe(),!1;if(qn(Q,je,Re,Ee,fe,null,ne),be){if(ne.hasCleared)Le();else if(x.cut){x.cut[0].style.clipPath=ht();let Be=N?.canvas.getBoundingClientRect();x.cut[1].style.clipPath=Be?ht(Be.left,Be.top):""}z&&(z.currentTime=At(_((ne.radius*I-Me-24)/(.3*D)))*1e3)}let Fe=0;for(let Be of De)Vn(Be,ne,je,fe,le),!(le.a<=.002)&&(te.data[Fe*3]=le.x,te.data[Fe*3+1]=le.y,te.data[Fe*3+2]=Math.floor(Be.size*10)+Math.min(le.a,.999),Fe++);te.count=Fe,S.setSize(Re,Ee),S.setBlur(fe.blur),S.render(ne,fe,sr(Q*Ae,Re,Ee,0,fe.rimPulse),te,{floor:0,gain:1,round:!0,same:!ce,light:K,release:ce?dt:0})}return rt={gather:$,haze:q},N?.lean($,q),se.to($),!0}),!0}var At=t=>t*t*(3-2*t),Ar=t=>1-(1-t)**3,Cr=t=>{let e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},fn=t=>new Promise(e=>setTimeout(e,t));function Lr(t){let e=r=>{if(o(),r.target!==document.documentElement)return;let s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(r.stopImmediatePropagation(),s.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),s.click())},a=setTimeout(()=>o(),1500),o=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function ai({zone:t,along:e,lag:a,center:o,sideways:r,far:s}){let l=a+t,h=Math.ceil((l+t+1.5*e)/4),g=h*4,f=document.createElement("canvas");f.width=r?h:96,f.height=r?96:h;let x=f.getContext("2d");if(!x)return null;let v=x.createImageData(f.width,f.height);for(let B=0;B<96;B++){let L=_(((B+.5)/96-o)/.5,-1,1),S=l-a*L*L;for(let y=0;y<h;y++){let R=_(((y+.5)*4-S+t)/(2*t)),b=s?h-1-y:y;v.data[(r?B*f.width+b:b*f.width+B)*4+3]=Math.round(255*R*R*(3-2*R))}}x.putImageData(v,0,0);let A=f.toDataURL("image/png"),F=new Image;return F.src=A,F.decode?.().catch(()=>{}),{url:A,length:g,crest:l,read:F}}var Ct=!1,mn;function Pr(){mn?.()}var Fr=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Br=(t,e,a,o)=>gr(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,soft:Dr(a),above:o,skip:a&&(r=>r===a)}),Dr=t=>{if(!t?.hasAttribute("data-sweep-keep"))return 0;let e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Gr(t,e,a,o){let r=a>0&&t instanceof HTMLElement?t:null;if(!r)return{to:u=>{},end:()=>{}};let s=r.getBoundingClientRect(),d={origin:r.style.transformOrigin,transform:r.style.transform};return r.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:u=>{r.style.transform=`scale(${(1/(1+a*qe.pull*Math.max(0,u-o))).toFixed(4)})`},end:()=>{r.style.transformOrigin=d.origin,r.style.transform=d.transform}}}var Sa=null;function zr({at:t,keep:e,under:a=e,span:o,above:r,tune:s,work:d,change:u,...l}){let h={...pn,...s},g=l.from??h.from,f=l.colors!==void 0?l.colors:h.colors,x=Sa;Sa=null;let v=Fr()&&!Ct?un():null,A=null;try{A=v&&h.look==="wave"?kr():null}catch{dn=null}if(!A&&g==="center"&&e&&!document.hidden&&!Ct&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&h.look==="wave"){x?.lean.end(),Ct=!0;try{return mn=vr(e,t,o,h,f,d,u,()=>{Ct=!1,mn=void 0}),!0}catch{return Ct=!1,mn=void 0,!1}}if(v&&A)return ni({point:t,keep:e,under:a,span:o,above:r,work:d,change:u,S:h,from:g,colors:f?.length?f:null,taken:x,engine:v,w:A});let F=v&&Er();if(!v||!F)return x?.lean.end(),!1;Ct=!0;let B=e instanceof HTMLElement?e:null,L=B?.contains(document.activeElement)?document.activeElement:null;B&&(B.inert=!0);let{canvas:S,gl:y,at:R}=F,b=document.documentElement,D=innerWidth,Z=innerHeight,J=Math.min(2,devicePixelRatio||1),N=x?.lean.canvas.isConnected?x:null,ee=N?N.lean:Br(t,o,e,r),O=N?.gather??0,se=N?.haze??0,ke=Gr(e,t,h.sink,O),W=()=>h.beat>0?fn(h.beat):void 0,ae=f?.length?f:null,he=g==="center",G=g==="left"||g==="right",I=g==="bottom"||g==="right",Re=h.wake>0&&!!ae,Ee=Math.max(.2,h.linger),xe=Re?Ee:Math.max(.2,Math.sqrt(4.6/h.tight)),ie=Math.hypot(Math.max(t.x,D-t.x),Math.max(t.y,Z-t.y))/Z,K=he?{start:0,end:ie+xe}:{start:-.2,end:1+xe+h.curve},fe=_(G?t.y/Z:t.x/D),Ae=(X,Te)=>{let Pe=I?1-Te:Te;return G?[Pe*D,X*Z]:[X*D,Pe*Z]},De=(X,Te=0,Pe=0)=>{let Me=K.start+(K.end-K.start)*X,V=[],$=(q,Y)=>V.push(`${(q-Te).toFixed(1)}px ${(Y-Pe).toFixed(1)}px`);if(he){let q=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[Y,Q]of q)$(Y*D,Q*Z);for(let Y=0;Y<=48;Y++){let Q=Y/48*Math.PI*2;$(t.x+Math.cos(Q)*Me*Z,t.y+Math.sin(Q)*Me*Z)}return`polygon(evenodd, ${V.join(", ")})`}for(let q=0;q<=32;q++){let Y=-.02+1.04*q/32,Q=_((Y-fe)/.5,-1,1);$(...Ae(Y,Me-h.curve*Q*Q))}return $(...Ae(1.02,Me+3)),$(...Ae(-.02,Me+3)),`polygon(${V.join(", ")})`},te=G?D:Z,ne=he?0:Math.max(0,h.soft)*.5*te/Math.sqrt(h.tight),le=ne>0?ai({zone:ne,along:te,lag:h.curve*te,center:fe,sideways:G,far:I}):null,pe=((he?ie:1+h.curve+ne/te)-K.start)/(K.end-K.start);S.width=Math.round(D*J),S.height=Math.round(Z*J),S.style.width=`${D}px`,S.style.height=`${Z}px`,y.viewport(0,0,S.width,S.height),y.uniform2f(R.uRes,S.width,S.height),y.uniform1f(R.uTight,h.tight),y.uniform2f(R.uTravel,K.start,K.end),y.uniform1f(R.uHue,F.hue),y.uniform1f(R.uBrightness,b.getAttribute("data-theme")==="dark"?h.dim:h.brightness),y.uniform1f(R.uSwell,h.swell),y.uniform1f(R.uCurve,h.curve),y.uniform1f(R.uCenter,fe),y.uniform1f(R.uFrom,qo.indexOf(g)),y.uniform2f(R.uOrigin,t.x*J,t.y*J),y.uniform1f(R.uEdge,h.edge*J),y.uniform1f(R.uTones,h.tones),y.uniform1f(R.uWake,h.wake*J),y.uniform1f(R.uLine,Math.max(.5,h.line)*J),y.uniform1f(R.uDots,h.dots),y.uniform1f(R.uDpr,J),y.uniform1f(R.uLinger,Ee);let Ce=he&&a?a.getBoundingClientRect():null,ge=()=>{let X=a?.isConnected?a.getBoundingClientRect():null;if(!a||!X||X.width<=0)return;let Te=Math.min(X.width/2,X.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);y.uniform4f(R.uUnder,(X.left+X.width/2)*J,(X.top+X.height/2)*J,X.width/2*J,X.height/2*J),y.uniform1f(R.uUnderR,Te*J)};y.uniform4f(R.uUnder,0,0,0,0),Ce&&ge();let $e=Ce?Math.max(Math.hypot(Ce.left-t.x,Ce.top-t.y),Math.hypot(Ce.right-t.x,Ce.top-t.y),Math.hypot(Ce.left-t.x,Ce.bottom-t.y),Math.hypot(Ce.right-t.x,Ce.bottom-t.y)):0,je=[($e+24)/(K.end*Z),($e+24)/(K.end*Z)+.3/K.end].map(X=>_(X,0,.98)),tt=X=>1-At(_((X-je[0])/Math.max(.001,je[1]-je[0])));if(y.uniform1f(R.uStops,ae?1:0),ae)for(let X=0;X<4;X++)y.uniform3f(R[`uC${X}`],...Cr(ae[X%ae.length]));let{a:Oe,b:nt,c:yt,d:k}=h.palette;y.uniform3f(R.uPalA,Oe[0],Oe[1],Oe[2]),y.uniform3f(R.uPalB,nt[0],nt[1],nt[2]),y.uniform3f(R.uPalC,yt[0],yt[1],yt[2]),y.uniform3f(R.uPalD,k[0],k[1],k[2]),y.clearColor(0,0,0,0),y.clear(y.COLOR_BUFFER_BIT),document.body.appendChild(S);let ht=h.hold>=h.strike,dt="waiting",Ke=performance.now(),Ze=0,at=0,ft=0,Rt=1,bt=1,rt={gather:O,haze:se,progress:0,strength:0},ce=null,be=[],z=new Set,re=()=>{ce?.skipTransition(),ee?.end(),ee=null},we=X=>{re(),X instanceof PointerEvent&&X.isPrimary&&X.button===0&&Lr(X)},Le=()=>{ce=null;for(let X of be)X.cancel();be=[];for(let X of na)removeEventListener(X,we,!0);b.removeAttribute("data-sweep"),Tr(z),e?.removeAttribute("data-sweep-kept"),dt==="run"&&re()},ve=()=>{ft=performance.now(),Rt=rt.strength,bt=rt.gather,dt="run"},Mt=()=>{dt="turn",ee?.still(),aa(z),b.setAttribute("data-sweep",""),Ce&&e?.setAttribute("data-sweep-kept","");let X=Promise.resolve(),Te=!1,Pe=document.startViewTransition(async()=>{X=Promise.resolve().then(u),Te=!await Promise.race([X.then(()=>!0,()=>!0),fn(Sr).then(()=>!1)]),Te||aa(z)});ce=Pe,Pe.finished.catch(()=>{}).then(Le),Pe.ready.then(()=>{if(Te){Pe.skipTransition(),X.catch(()=>{}).then(()=>{re(),requestAnimationFrame(ve)});return}let Me=(Y,Q=0,Se=0)=>{try{let Fe=b.animate({clipPath:[De(0,Q,Se),De(1,Q,Se)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Y});Fe.pause(),be.push(Fe)}catch{}},V=(Y,Q=0,Se=0)=>{if(!le)return!1;try{let Fe=Lt=>{let ut=(K.start+(K.end-K.start)*Lt)*te-le.crest,Tt=I?te-ut-le.length:ut;return G?`${(Tt-Q).toFixed(1)}px ${-Se}px`:`${-Q}px ${(Tt-Se).toFixed(1)}px`},Be=G?`${le.length}px ${Z}px`:`${D}px ${le.length}px`,We=`url("${le.url}")`,mt=b.animate({maskImage:[We,We],maskSize:[Be,Be],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Fe(0),Fe(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Y});return mt.pause(),be.push(mt),!0}catch{return!1}},$=(Y,Q=0,Se=0)=>{V(Y,Q,Se)||Me(Y,Q,Se)};$("::view-transition-old(root)");let q=ee?.canvas.getBoundingClientRect();if(q&&$("::view-transition-new(sweep-lean)",q.left,q.top),Ce)try{let Y=b.animate({opacity:[1,1,0,0],offset:[0,je[0],je[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});Y.pause(),be.push(Y)}catch{}for(let Y of na)addEventListener(Y,we,{capture:!0,passive:!0});ve()},()=>X.catch(()=>{}).then(()=>{re(),ve()}))},Ve=()=>{ee?.end(),ee=null,ke.end(),ce?.skipTransition(),S.remove(),Ct=!1,B&&(B.inert=!1,L?.isConnected&&document.activeElement===document.body&&L.focus({preventScroll:!0}))};return Promise.all([d,fn(h.gather)]).then(W).then(()=>{Ze=performance.now(),at=rt.gather,dt="snap"},Ve),v.drive(()=>{if(!Ct)return!1;let X=performance.now(),{gather:Te,haze:Pe,progress:Me,strength:V}=rt,$={along:0,ring:0};if(dt==="waiting"||dt==="snap"){let q=_((X-Ke)/(h.gather+h.beat));if(Te=O+Math.max(0,h.hold-O)*At(q)*q,Pe=ht?Math.max(se,Math.min(1,Te)):se,V=(ht?1:.55)*At(q),Me=h.peek*At(q),dt==="snap"){let Y=Math.max(h.strike,at),Q=Y>0?h.snap*(1-at/Y):0,Se=Q>0?_((X-Ze)/Q):1;Te=at+(Y-at)*Ar(Se),Pe=se+(1-se)*At(Se),V=Math.max(V,At(Se)),Se>=1&&Mt()}}else if(dt==="run"){let q=X-ft,Y=_(q/h.run),Q=Math.max(0,1-q/h.release)**2;Te=bt*Q,Pe=Math.min(1,bt)*Q;let Se=h.rippleRun>0?_(q/h.rippleRun):1;$={along:qe.peek+(1-qe.peek)*(1-(1-Se)**2.4),ring:h.ripple*(1-Se)**1.2*At(_(q/h.ramp))},Me=h.peek+(1-h.peek)*(1-(1-Y)**2.4),V=(Re?1-At(_((Y-.7)/.3)):(1-Y)**1.2)*(Rt+(1-Rt)*At(_(q/h.ramp)));for(let Fe of be)Fe.currentTime=_(Me)*1e3;if(ce&&Me>=pe&&re(),Y>=1)return Ve(),!1}return rt={gather:Te,haze:Pe,progress:Me,strength:V},ee?.lean(Te,Pe),ke.to(Te),ee?.ripple($.along,$.ring),y.uniform1f(R.uTime,(X-F.born)/1e3),y.uniform1f(R.uProgress,Me),y.uniform1f(R.uAlpha,_(V*h.alpha,0,1.5)),y.uniform1f(R.uUnderA,dt==="run"?tt(Me):1),y.uniform1f(R.uDusk,_(h.dusk)*_(Te)),Ce&&ge(),y.clear(y.COLOR_BUFFER_BIT),y.drawArrays(y.TRIANGLE_STRIP,0,4),!0}),!0}function Ea(t,e=pn.from){let a=t.getBoundingClientRect(),o=e==="center"&&t.matches('[role="slider"]'),r={x:o?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2},s=0;for(let g of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,g.getBoundingClientRect().bottom);let d=s<r.y?s:0,u=e==="top"?{x:r.x,y:d}:e==="bottom"?{x:r.x,y:innerHeight}:e==="left"?{x:0,y:r.y}:e==="right"?{x:innerWidth,y:r.y}:r,l=e==="center"&&s<r.y?(r.y-s)/qe.reach:1/0,h=o&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:u,keep:t.closest("[data-sweep-keep]")??t,under:h,span:Math.min(innerWidth,innerHeight,l),above:d,from:e}}
/* Prepare GPU resources in separate idle turns, without taking a page snapshot. */
async function prepareSweep({ cardOnly = false } = {}) {
  const canPrepare = () => cardOnly
    ? !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches
    : Fr();
  const prepare = initialize => new Promise(resolve => {
    const run = () => {
      if (Ct || Sa || !canPrepare()) return resolve(null);
      try { resolve(initialize()); } catch { resolve(null); }
    };
    if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 160 });
    else setTimeout(run, 32);
  });

  if (cardOnly) {
    await prepare(kr);
    return;
  }
  if (!canPrepare() || !await prepare(un)) return;
  if (pn.look === "wave") {
    if (await prepare(kr)) await prepare(fr);
  } else {
    await prepare(Er);
  }
}

/* Composite the frozen scene, blurred scrim, and chooser into one texture. */
function captureChooser(card, backdrop, scrim, rect, ratio, picture) {
  const style = getComputedStyle(scrim);
  const filter = style.backdropFilter || style.webkitBackdropFilter || "none";
  const blur = Number(/blur\(([\d.]+)px\)/.exec(filter)?.[1]) || 0;
  // Include a blur margin so the texture stays filled at the viewport edges.
  const pad = Math.ceil(3 * blur * ratio);
  const margin = pad / ratio;
  const behind = document.createElement("canvas");
  behind.width = picture.width + 2 * pad;
  behind.height = picture.height + 2 * pad;
  const background = behind.getContext("2d");
  const context = picture.getContext("2d");
  if (!background || !context) return false;
  const area = { left: rect.left - margin, top: rect.top - margin, right: rect.right + margin, bottom: rect.bottom + margin };
  background.setTransform(ratio, 0, 0, ratio, 0, 0);
  background.fillStyle = getComputedStyle(document.body).backgroundColor;
  background.fillRect(0, 0, behind.width / ratio, behind.height / ratio);
  on(background, backdrop, { origin: area, region: area });

  context.filter = filter.replace(/blur\([\d.]+px\)/, `blur(${blur * ratio}px)`);
  context.drawImage(behind, -pad, -pad);
  context.filter = "none";
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.fillStyle = style.backgroundColor;
  context.fillRect(0, 0, rect.width, rect.height);
  on(context, card, { origin: rect, region: rect });
  return true;
}

async function sweepChooser({ card, backdrop, scrim, anchor, colors }) {
  if (Ct || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const engine = kr();
  if (!engine || engine.renderer.lost) return;
  const { canvas, renderer, pictures: [picture] } = engine;
  const chooser = scrim.parentElement;
  const rect = chooser.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return;
  /* Same design scale and "center" + classic intro wave as the original page sweep. */
  const scale = _(Math.sqrt(rect.width * rect.height / jo), .6, 2.2);
  const width = rect.width / scale, height = rect.height / scale;
  const target = anchor.getBoundingClientRect();
  const point = {
    x: (target.left - rect.left) / scale,
    y: (target.top - rect.top) / scale,
    w: target.width / scale,
    h: target.height / scale,
  };
  const ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1200000 / (rect.width * rect.height)));
  canvas.width = picture.width = Math.max(1, Math.round(rect.width * ratio));
  canvas.height = picture.height = Math.max(1, Math.round(rect.height * ratio));
  if (!captureChooser(card, backdrop, scrim, rect, ratio, picture)) return;
  const base = Xn("center");
  const wave = {
    ...base,
    anticipation: 0.35,
    gatherGlow: 0,
    gatherDots: 0,
    // Чуть медленнее волна и чуть больше искажений.
    travel: base.travel * 1.12,
    particleLife: base.particleLife * 1.1,
    aberration: 0.22,
    amplitude: base.amplitude * 1.12,
    swell: base.swell * 1.12,
    lensWidth: base.lensWidth * 1.08,
  };
  wave.palette = ei(colors, pn.palette);
  wave.cornerRadius = 0;
  wave.hairlineWidth /= Math.sqrt(scale);
  wave.particleSize /= Math.sqrt(scale);
  const light = ti(Ln(document.body));
  const tuned = light ? Hn(wave) : wave;
  const duration = Tn(tuned) * 1000;
  const field = kn();
  const particles = $n(tuned);
  const dots = { data: new Float32Array(particles.length * 3), count: 0 };
  const dot = { x: 0, y: 0, a: 0 };
  Object.assign(canvas.style, {
    position: "absolute",
    left: "0",
    top: "0",
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderRadius: "",
  });

  Ct = true;
  try {
    renderer.setScreen(picture, width, height, tuned.blur);
    chooser.appendChild(canvas);
    await new Promise(resolve => {
      let frame;
      const finish = () => {
        cancelAnimationFrame(frame);
        removeEventListener("resize", finish);
        document.removeEventListener("visibilitychange", finish);
        resolve();
      };
      addEventListener("resize", finish);
      document.addEventListener("visibilitychange", finish);
      const start = performance.now();
      function draw(now) {
        const progress = (now - start) / duration;
        if (progress >= 1 || renderer.lost) {
          finish();
          return;
        }
        qn(progress, point, width, height, tuned, null, field);
        dots.count = 0;
        for (const particle of particles) {
          Vn(particle, field, point, tuned, dot);
          if (dot.a <= .002) continue;
          const index = dots.count++ * 3;
          dots.data[index] = dot.x;
          dots.data[index + 1] = dot.y;
          dots.data[index + 2] = Math.floor(particle.size * 10) + Math.min(dot.a, .999);
        }
        renderer.render(field, tuned, sr(progress * duration / 1000, width, height, 0, tuned.rimPulse), dots, {
          floor: 0, gain: 1, round: true, same: true, light, release: 0,
        });
        frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);
    });
  } finally {
    canvas.remove();
    renderer.clearScreen("content");
    Ct = false;
  }
}

window.GlassSweep={sweepPage:zr,sweepFrom:Ea,sweepChooser,prepareSweep,stopSweep:Pr,SWEEP:pn};})();
