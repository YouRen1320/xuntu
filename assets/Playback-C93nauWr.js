import{c as w2,o as Sl,w as bi,a as yl,b as Ye,d as Pn,e as xe,F as Hs,r as El,n as Tl,u as ve,f as Zr,N as bl,Z as Al,g as Vs,t as Kn,h as ks,i as wl,j as Ln,P as R2,M as C2,L as P2,k as kr,l as D2,m as Rl,p as Cl,q as Pl,s as Dl,v as Ll,x as oi,R as Ul,y as rs,z as Il,A as ho,B as Nl}from"./index-BhuArLm-.js";const Fl=w2("pause",[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]);const Ol=w2("play",[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]);const Fa="180",Ri={ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bl=0,uo=1,zl=2,L2=1,Hl=2,vn=3,Bn=0,Ie=1,Je=2,Fn=0,Ci=1,fo=2,po=3,mo=4,Vl=5,Zn=100,kl=101,Gl=102,Wl=103,Xl=104,Yl=200,ql=201,Zl=202,jl=203,Gs=204,Ws=205,Kl=206,$l=207,Jl=208,Ql=209,tc=210,ec=211,nc=212,ic=213,rc=214,Xs=0,Ys=1,qs=2,Di=3,Zs=4,js=5,Ks=6,$s=7,Oa=0,sc=1,ac=2,On=0,oc=1,lc=2,cc=3,hc=4,uc=5,fc=6,dc=7,U2=300,Li=301,Ui=302,Js=303,Qs=304,ts=306,ta=1e3,$n=1001,ea=1002,Ve=1003,pc=1004,fr=1005,ln=1006,ss=1007,Jn=1008,un=1009,I2=1010,N2=1011,Qi=1012,Ba=1013,ti=1014,cn=1015,lr=1016,za=1017,Ha=1018,tr=1020,F2=35902,O2=35899,B2=1021,z2=1022,en=1023,er=1026,nr=1027,Va=1028,ka=1029,H2=1030,Ga=1031,Wa=1033,Gr=33776,Wr=33777,Xr=33778,Yr=33779,na=35840,ia=35841,ra=35842,sa=35843,aa=36196,oa=37492,la=37496,ca=37808,ha=37809,ua=37810,fa=37811,da=37812,pa=37813,ma=37814,ga=37815,_a=37816,xa=37817,va=37818,Ma=37819,Sa=37820,ya=37821,Ea=36492,Ta=36494,ba=36495,Aa=36283,wa=36284,Ra=36285,Ca=36286,mc=3200,gc=3201,Xa=0,_c=1,Un="",He="srgb",Ii="srgb-linear",jr="linear",Qt="srgb",li=7680,go=519,xc=512,vc=513,Mc=514,V2=515,Sc=516,yc=517,Ec=518,Tc=519,Pa=35044,_o="300 es",hn=2e3,Kr=2001;class ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xo=1234567;const $i=Math.PI/180,ir=180/Math.PI;function Sn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Ft(i,t,e){return Math.max(t,Math.min(e,i))}function Ya(i,t){return(i%t+t)%t}function bc(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ac(i,t,e){return i!==t?(e-i)/(t-i):0}function Ji(i,t,e){return(1-e)*i+e*t}function wc(i,t,e,n){return Ji(i,t,1-Math.exp(-e*n))}function Rc(i,t=1){return t-Math.abs(Ya(i,t*2)-t)}function Cc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dc(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lc(i,t){return i+Math.random()*(t-i)}function Uc(i){return i*(.5-Math.random())}function Ic(i){i!==void 0&&(xo=i);let t=xo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nc(i){return i*$i}function Fc(i){return i*ir}function Oc(i){return(i&i-1)===0&&i!==0}function Bc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hc(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),d=a((t+n)/2),f=s((t-n)/2),u=a((t-n)/2),p=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*d,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*d,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Oi={DEG2RAD:$i,RAD2DEG:ir,generateUUID:Sn,clamp:Ft,euclideanModulo:Ya,mapLinear:bc,inverseLerp:Ac,lerp:Ji,damp:wc,pingpong:Rc,smoothstep:Cc,smootherstep:Pc,randInt:Dc,randFloat:Lc,randFloatSpread:Uc,seededRandom:Ic,degToRad:Nc,radToDeg:Fc,isPowerOfTwo:Oc,ceilPowerOfTwo:Bc,floorPowerOfTwo:zc,setQuaternionFromProperEuler:Hc,normalize:$t,denormalize:Qe};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],d=n[r+2],f=n[r+3];const u=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==u||l!==p||d!==g){let m=1-o;const h=c*u+l*p+d*g+f*v,T=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const R=Math.sqrt(M),b=Math.atan2(R,h*T);m=Math.sin(m*b)/R,o=Math.sin(o*b)/R}const _=o*T;if(c=c*m+u*_,l=l*m+p*_,d=d*m+g*_,f=f*m+v*_,m===1-o){const R=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=R,l*=R,d*=R,f*=R}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],d=n[r+3],f=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+d*f+c*p-l*u,t[e+1]=c*g+d*u+l*f-o*p,t[e+2]=l*g+d*p+o*u-c*f,t[e+3]=d*g-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(r/2),f=o(s/2),u=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*d*f+l*p*g,this._y=l*p*f-u*d*g,this._z=l*d*g+u*p*f,this._w=l*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+l*p*g,this._y=l*p*f-u*d*g,this._z=l*d*g-u*p*f,this._w=l*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-l*p*g,this._y=l*p*f+u*d*g,this._z=l*d*g+u*p*f,this._w=l*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-l*p*g,this._y=l*p*f+u*d*g,this._z=l*d*g-u*p*f,this._w=l*d*f+u*p*g;break;case"YZX":this._x=u*d*f+l*p*g,this._y=l*p*f+u*d*g,this._z=l*d*g-u*p*f,this._w=l*d*f-u*p*g;break;case"XZY":this._x=u*d*f-l*p*g,this._y=l*p*f-u*d*g,this._z=l*d*g+u*p*f,this._w=l*d*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],f=e[10],u=n+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(d-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ft(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-n*l,this._z=s*d+a*l+n*c-r*o,this._w=a*d-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),f=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),d=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+c*l+a*f-o*d,this.y=n+c*d+o*l-s*f,this.z=r+c*f+s*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this.z=Ft(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this.z=Ft(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return as.copy(this).projectOnVector(t),this.sub(as)}reflect(t){return this.sub(as.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const as=new L,vo=new ei;class Ht{constructor(t,e,n,r,s,a,o,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){const d=this.elements;return d[0]=t,d[1]=r,d[2]=o,d[3]=e,d[4]=s,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=r[0],m=r[3],h=r[6],T=r[1],M=r[4],_=r[7],R=r[2],b=r[5],C=r[8];return s[0]=a*v+o*T+c*R,s[3]=a*m+o*M+c*b,s[6]=a*h+o*_+c*C,s[1]=l*v+d*T+f*R,s[4]=l*m+d*M+f*b,s[7]=l*h+d*_+f*C,s[2]=u*v+p*T+g*R,s[5]=u*m+p*M+g*b,s[8]=u*h+p*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-n*s*d+n*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=d*a-o*l,u=o*c-d*s,p=l*s-a*c,g=e*f+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(r*l-d*n)*v,t[2]=(o*n-r*a)*v,t[3]=u*v,t[4]=(d*e-r*c)*v,t[5]=(r*s-o*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(os.makeScale(t,e)),this}rotate(t){return this.premultiply(os.makeRotation(-t)),this}translate(t,e){return this.premultiply(os.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const os=new Ht;function k2(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vc(){const i=$r("canvas");return i.style.display="block",i}const Mo={};function rr(i){i in Mo||(Mo[i]=!0,console.warn(i))}function kc(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const So=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yo=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gc(){const i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Qt&&(r.r=yn(r.r),r.g=yn(r.g),r.b=yn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Un?jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:So,fromXYZ:yo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:So,fromXYZ:yo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}const Zt=Gc();function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ci;class Wc{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ci===void 0&&(ci=$r("canvas")),ci.width=t.width,ci.height=t.height;const r=ci.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=yn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xc=0;class qa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ls(r[a].image)):s.push(ls(r[a]))}else s=ls(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ls(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yc=0;const cs=new L;class we extends ri{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,n=$n,r=$n,s=ln,a=Jn,o=en,c=un,l=we.DEFAULT_ANISOTROPY,d=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=Sn(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cs).x}get height(){return this.source.getSize(cs).y}get depth(){return this.source.getSize(cs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==U2)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ta:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ta:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=U2;we.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,r=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],d=c[4],f=c[8],u=c[1],p=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(p+1)/2,R=(h+1)/2,b=(d+u)/4,C=(f+v)/4,D=(g+m)/4;return M>_&&M>R?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=C/n):_>R?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=D/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=C/s,r=D/s),this.set(n,r,s,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-v)/T,this.z=(u-d)/T,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this.z=Ft(this.z,t.z,e.z),this.w=Ft(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this.z=Ft(this.z,t,e),this.w=Ft(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qc extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new we(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new qa(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class G2 extends we{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zc extends we{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ze):Ze.fromBufferAttribute(s,a),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ki),pr.subVectors(this.max,ki),hi.subVectors(t.a,ki),ui.subVectors(t.b,ki),fi.subVectors(t.c,ki),Tn.subVectors(ui,hi),bn.subVectors(fi,ui),Vn.subVectors(hi,fi);let e=[0,-Tn.z,Tn.y,0,-bn.z,bn.y,0,-Vn.z,Vn.y,Tn.z,0,-Tn.x,bn.z,0,-bn.x,Vn.z,0,-Vn.x,-Tn.y,Tn.x,0,-bn.y,bn.x,0,-Vn.y,Vn.x,0];return!hs(e,hi,ui,fi,pr)||(e=[1,0,0,0,1,0,0,0,1],!hs(e,hi,ui,fi,pr))?!1:(mr.crossVectors(Tn,bn),e=[mr.x,mr.y,mr.z],hs(e,hi,ui,fi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const pn=[new L,new L,new L,new L,new L,new L,new L,new L],Ze=new L,dr=new fn,hi=new L,ui=new L,fi=new L,Tn=new L,bn=new L,Vn=new L,ki=new L,pr=new L,mr=new L,kn=new L;function hs(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){kn.fromArray(i,s);const o=r.x*Math.abs(kn.x)+r.y*Math.abs(kn.y)+r.z*Math.abs(kn.z),c=t.dot(kn),l=e.dot(kn),d=n.dot(kn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const jc=new fn,Gi=new L,us=new L;class si{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jc.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);const e=Gi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Gi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(us.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(us)),this.expandByPoint(Gi.copy(t.center).sub(us))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const mn=new L,fs=new L,gr=new L,An=new L,ds=new L,_r=new L,ps=new L;class W2{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){fs.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),An.copy(this.origin).sub(fs);const s=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=An.dot(this.direction),c=-An.dot(gr),l=An.lengthSq(),d=Math.abs(1-a*a);let f,u,p,g;if(d>0)if(f=a*c-o,u=a*o-c,g=s*d,f>=0)if(u>=-g)if(u<=g){const v=1/d;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(fs).addScaledVector(gr,u),p}intersectSphere(t,e){mn.subVectors(t.center,this.origin);const n=mn.dot(this.direction),r=mn.dot(mn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),d>=0?(s=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,r,s){ds.subVectors(e,t),_r.subVectors(n,t),ps.crossVectors(ds,_r);let a=this.direction.dot(ps),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);const c=o*this.direction.dot(_r.crossVectors(An,_r));if(c<0)return null;const l=o*this.direction.dot(ds.cross(An));if(l<0||c+l>a)return null;const d=-o*An.dot(ps);return d<0?null:this.at(d/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,r,s,a,o,c,l,d,f,u,p,g,v,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,d,f,u,p,g,v,m)}set(t,e,n,r,s,a,o,c,l,d,f,u,p,g,v,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/di.setFromMatrixColumn(t,0).length(),s=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=a*d,p=a*f,g=o*d,v=o*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*d,p=c*f,g=l*d,v=l*f;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*d,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*d,p=c*f,g=l*d,v=l*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*d,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*d,p=a*f,g=o*d,v=o*f;e[0]=c*d,e[4]=g*l-p,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*d,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=u*f+v,e[5]=a*d,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*d,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kc,t,$c)}lookAt(t,e,n){const r=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),wn.crossVectors(n,Be),wn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),wn.crossVectors(n,Be)),wn.normalize(),xr.crossVectors(Be,wn),r[0]=wn.x,r[4]=xr.x,r[8]=Be.x,r[1]=wn.y,r[5]=xr.y,r[9]=Be.y,r[2]=wn.z,r[6]=xr.z,r[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],h=n[14],T=n[3],M=n[7],_=n[11],R=n[15],b=r[0],C=r[4],D=r[8],S=r[12],y=r[1],P=r[5],F=r[9],H=r[13],k=r[2],Y=r[6],G=r[10],it=r[14],V=r[3],ot=r[7],K=r[11],lt=r[15];return s[0]=a*b+o*y+c*k+l*V,s[4]=a*C+o*P+c*Y+l*ot,s[8]=a*D+o*F+c*G+l*K,s[12]=a*S+o*H+c*it+l*lt,s[1]=d*b+f*y+u*k+p*V,s[5]=d*C+f*P+u*Y+p*ot,s[9]=d*D+f*F+u*G+p*K,s[13]=d*S+f*H+u*it+p*lt,s[2]=g*b+v*y+m*k+h*V,s[6]=g*C+v*P+m*Y+h*ot,s[10]=g*D+v*F+m*G+h*K,s[14]=g*S+v*H+m*it+h*lt,s[3]=T*b+M*y+_*k+R*V,s[7]=T*C+M*P+_*Y+R*ot,s[11]=T*D+M*F+_*G+R*K,s[15]=T*S+M*H+_*it+R*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],h=t[15];return g*(+s*c*f-r*l*f-s*o*u+n*l*u+r*o*p-n*c*p)+v*(+e*c*p-e*l*u+s*a*u-r*a*p+r*l*d-s*c*d)+m*(+e*l*f-e*o*p-s*a*f+n*a*p+s*o*d-n*l*d)+h*(-r*o*d-e*c*f+e*o*u+r*a*f-n*a*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],h=t[15],T=f*m*l-v*u*l+v*c*p-o*m*p-f*c*h+o*u*h,M=g*u*l-d*m*l-g*c*p+a*m*p+d*c*h-a*u*h,_=d*v*l-g*f*l+g*o*p-a*v*p-d*o*h+a*f*h,R=g*f*c-d*v*c-g*o*u+a*v*u+d*o*m-a*f*m,b=e*T+n*M+r*_+s*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=T*C,t[1]=(v*u*s-f*m*s-v*r*p+n*m*p+f*r*h-n*u*h)*C,t[2]=(o*m*s-v*c*s+v*r*l-n*m*l-o*r*h+n*c*h)*C,t[3]=(f*c*s-o*u*s-f*r*l+n*u*l+o*r*p-n*c*p)*C,t[4]=M*C,t[5]=(d*m*s-g*u*s+g*r*p-e*m*p-d*r*h+e*u*h)*C,t[6]=(g*c*s-a*m*s-g*r*l+e*m*l+a*r*h-e*c*h)*C,t[7]=(a*u*s-d*c*s+d*r*l-e*u*l-a*r*p+e*c*p)*C,t[8]=_*C,t[9]=(g*f*s-d*v*s-g*n*p+e*v*p+d*n*h-e*f*h)*C,t[10]=(a*v*s-g*o*s+g*n*l-e*v*l-a*n*h+e*o*h)*C,t[11]=(d*o*s-a*f*s-d*n*l+e*f*l+a*n*p-e*o*p)*C,t[12]=R*C,t[13]=(d*v*r-g*f*r+g*n*u-e*v*u-d*n*m+e*f*m)*C,t[14]=(g*o*r-a*v*r-g*n*c+e*v*c+a*n*m-e*o*m)*C,t[15]=(a*f*r-d*o*r+d*n*c-e*f*c-a*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,d=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+n,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,d=a+a,f=o+o,u=s*l,p=s*d,g=s*f,v=a*d,m=a*f,h=o*f,T=c*l,M=c*d,_=c*f,R=n.x,b=n.y,C=n.z;return r[0]=(1-(v+h))*R,r[1]=(p+_)*R,r[2]=(g-M)*R,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(u+h))*b,r[6]=(m+T)*b,r[7]=0,r[8]=(g+M)*C,r[9]=(m-T)*C,r[10]=(1-(u+v))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=di.set(r[0],r[1],r[2]).length();const a=di.set(r[4],r[5],r[6]).length(),o=di.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],je.copy(this);const l=1/s,d=1/a,f=1/o;return je.elements[0]*=l,je.elements[1]*=l,je.elements[2]*=l,je.elements[4]*=d,je.elements[5]*=d,je.elements[6]*=d,je.elements[8]*=f,je.elements[9]*=f,je.elements[10]*=f,e.setFromRotationMatrix(je),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=hn,c=!1){const l=this.elements,d=2*s/(e-t),f=2*s/(n-r),u=(e+t)/(e-t),p=(n+r)/(n-r);let g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===hn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Kr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=hn,c=!1){const l=this.elements,d=2/(e-t),f=2/(n-r),u=-(e+t)/(e-t),p=-(n+r)/(n-r);let g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===hn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Kr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const di=new L,je=new ae,Kc=new L(0,0,0),$c=new L(1,1,1),wn=new L,xr=new L,Be=new L,Eo=new ae,To=new ei;class nn{constructor(t=0,e=0,n=0,r=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],f=r[2],u=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return To.setFromEuler(this),this.setFromQuaternion(To,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class X2{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jc=0;const bo=new L,pi=new ei,gn=new ae,vr=new L,Wi=new L,Qc=new L,th=new ei,Ao=new L(1,0,0),wo=new L(0,1,0),Ro=new L(0,0,1),Co={type:"added"},eh={type:"removed"},mi={type:"childadded",child:null},ms={type:"childremoved",child:null};class Me extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new L,e=new nn,n=new ei,r=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ht}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Ao,t)}rotateY(t){return this.rotateOnAxis(wo,t)}rotateZ(t){return this.rotateOnAxis(Ro,t)}translateOnAxis(t,e){return bo.copy(t).applyQuaternion(this.quaternion),this.position.add(bo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ao,t)}translateY(t){return this.translateOnAxis(wo,t)}translateZ(t){return this.translateOnAxis(Ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Wi,vr,this.up):gn.lookAt(vr,Wi,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),pi.setFromRotationMatrix(gn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Co),mi.child=t,this.dispatchEvent(mi),mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eh),ms.child=t,this.dispatchEvent(ms),ms.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Co),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,t,Qc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,th,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Me.DEFAULT_UP=new L(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ke=new L,_n=new L,gs=new L,xn=new L,gi=new L,_i=new L,Po=new L,_s=new L,xs=new L,vs=new L,Ms=new ne,Ss=new ne,ys=new ne;class tn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ke.subVectors(t,e),r.cross(Ke);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ke.subVectors(r,e),_n.subVectors(n,e),gs.subVectors(t,e);const a=Ke.dot(Ke),o=Ke.dot(_n),c=Ke.dot(gs),l=_n.dot(_n),d=_n.dot(gs),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,p=(l*c-o*d)*u,g=(a*d-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xn.x),c.addScaledVector(a,xn.y),c.addScaledVector(o,xn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ms.setScalar(0),Ss.setScalar(0),ys.setScalar(0),Ms.fromBufferAttribute(t,e),Ss.fromBufferAttribute(t,n),ys.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ms,s.x),a.addScaledVector(Ss,s.y),a.addScaledVector(ys,s.z),a}static isFrontFacing(t,e,n,r){return Ke.subVectors(n,e),_n.subVectors(t,e),Ke.cross(_n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Ke.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;gi.subVectors(r,n),_i.subVectors(s,n),_s.subVectors(t,n);const c=gi.dot(_s),l=_i.dot(_s);if(c<=0&&l<=0)return e.copy(n);xs.subVectors(t,r);const d=gi.dot(xs),f=_i.dot(xs);if(d>=0&&f<=d)return e.copy(r);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(gi,a);vs.subVectors(t,s);const p=gi.dot(vs),g=_i.dot(vs);if(g>=0&&p<=g)return e.copy(s);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(_i,o);const m=d*g-p*f;if(m<=0&&f-d>=0&&p-g>=0)return Po.subVectors(s,r),o=(f-d)/(f-d+(p-g)),e.copy(r).addScaledVector(Po,o);const h=1/(m+v+u);return a=v*h,o=u*h,e.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Y2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Es(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Zt.workingColorSpace){if(t=Ya(t,1),e=Ft(e,0,1),n=Ft(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Es(a,s,t+1/3),this.g=Es(a,s,t),this.b=Es(a,s,t-1/3)}return Zt.colorSpaceToWorking(this,r),this}setStyle(t,e=He){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Y2[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Zt.workingToColorSpace(be.copy(this),t),Math.round(Ft(be.r*255,0,255))*65536+Math.round(Ft(be.g*255,0,255))*256+Math.round(Ft(be.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(be.copy(this),e);const n=be.r,r=be.g,s=be.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=d<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=He){Zt.workingToColorSpace(be.copy(this),t);const e=be.r,n=be.g,r=be.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Mr);const n=Ji(Rn.h,Mr.h,e),r=Ji(Rn.s,Mr.s,e),s=Ji(Rn.l,Mr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new Gt;Gt.NAMES=Y2;let nh=0;class Bi extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ci,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Ws,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=go,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==go&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Mn extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=new L,Sr=new At;let ih=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ih++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qe(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$t(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qe(e,this.array)),e}setX(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qe(e,this.array)),e}setY(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qe(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qe(e,this.array)),e}setW(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class q2 extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Z2 extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let rh=0;const We=new ae,Ts=new Me,xi=new L,ze=new fn,Xi=new fn,_e=new L;class Ne extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k2(t)?Z2:q2)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ht().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return Ts.lookAt(t),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];ze.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(ze.min,Xi.min),ze.expandByPoint(_e),_e.addVectors(ze.max,Xi.max),ze.expandByPoint(_e)):(ze.expandByPoint(Xi.min),ze.expandByPoint(Xi.max))}ze.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)_e.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(_e));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)_e.fromBufferAttribute(o,l),c&&(xi.fromBufferAttribute(t,l),_e.add(xi)),r=Math.max(r,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new L,c[D]=new L;const l=new L,d=new L,f=new L,u=new At,p=new At,g=new At,v=new L,m=new L;function h(D,S,y){l.fromBufferAttribute(n,D),d.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),u.fromBufferAttribute(s,D),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),d.sub(l),f.sub(l),p.sub(u),g.sub(u);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),o[D].add(v),o[S].add(v),o[y].add(v),c[D].add(m),c[S].add(m),c[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,S=T.length;D<S;++D){const y=T[D],P=y.start,F=y.count;for(let H=P,k=P+F;H<k;H+=3)h(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new L,_=new L,R=new L,b=new L;function C(D){R.fromBufferAttribute(r,D),b.copy(R);const S=o[D];M.copy(S),M.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(b,S);const P=_.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,P)}for(let D=0,S=T.length;D<S;++D){const y=T[D],P=y.start,F=y.count;for(let H=P,k=P+F;H<k;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new L,s=new L,a=new L,o=new L,c=new L,l=new L,d=new L,f=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,c){const l=o.array,d=o.itemSize,f=o.normalized,u=new l.constructor(c.length*d);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let h=0;h<d;h++)u[g++]=l[p++]}return new qe(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,f=l.length;d<f;d++){const u=l[d],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];d.push(p.toJSON(t.data))}d.length>0&&(r[c]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(e))}const s=t.morphAttributes;for(const l in s){const d=[],f=s[l];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,d=a.length;l<d;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Do=new ae,Gn=new W2,yr=new si,Lo=new L,Er=new L,Tr=new L,br=new L,bs=new L,Ar=new L,Uo=new L,wr=new L;class Ae extends Me{constructor(t=new Ne,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Ar.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],f=s[c];d!==0&&(bs.fromBufferAttribute(f,t),a?Ar.addScaledVector(bs,d):Ar.addScaledVector(bs.sub(e),d))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),Gn.copy(t.ray).recast(t.near),!(yr.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(yr,Lo)===null||Gn.origin.distanceToSquared(Lo)>(t.far-t.near)**2))&&(Do.copy(s).invert(),Gn.copy(t.ray).applyMatrix4(Do),!(n.boundingBox!==null&&Gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],h=a[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,R=M;_<R;_+=3){const b=o.getX(_),C=o.getX(_+1),D=o.getX(_+2);r=Rr(this,h,t,n,l,d,f,b,C,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){const T=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);r=Rr(this,a,t,n,l,d,f,T,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],h=a[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,R=M;_<R;_+=3){const b=_,C=_+1,D=_+2;r=Rr(this,h,t,n,l,d,f,b,C,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){const T=m,M=m+1,_=m+2;r=Rr(this,a,t,n,l,d,f,T,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function sh(i,t,e,n,r,s,a,o){let c;if(t.side===Ie?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===Bn,o),c===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(wr);return l<e.near||l>e.far?null:{distance:l,point:wr.clone(),object:i}}function Rr(i,t,e,n,r,s,a,o,c,l){i.getVertexPosition(o,Er),i.getVertexPosition(c,Tr),i.getVertexPosition(l,br);const d=sh(i,t,e,n,Er,Tr,br,Uo);if(d){const f=new L;tn.getBarycoord(Uo,Er,Tr,br,f),r&&(d.uv=tn.getInterpolatedAttribute(r,o,c,l,f,new At)),s&&(d.uv1=tn.getInterpolatedAttribute(s,o,c,l,f,new At)),a&&(d.normal=tn.getInterpolatedAttribute(a,o,c,l,f,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new L,materialIndex:0};tn.getNormal(Er,Tr,br,u.normal),d.face=u,d.barycoord=f}return d}class zi extends Ne{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function g(v,m,h,T,M,_,R,b,C,D,S){const y=_/C,P=R/D,F=_/2,H=R/2,k=b/2,Y=C+1,G=D+1;let it=0,V=0;const ot=new L;for(let K=0;K<G;K++){const lt=K*P-H;for(let mt=0;mt<Y;mt++){const It=mt*y-F;ot[v]=It*T,ot[m]=lt*M,ot[h]=k,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[h]=b>0?1:-1,d.push(ot.x,ot.y,ot.z),f.push(mt/C),f.push(1-K/D),it+=1}}for(let K=0;K<D;K++)for(let lt=0;lt<C;lt++){const mt=u+lt+Y*K,It=u+lt+Y*(K+1),Yt=u+(lt+1)+Y*(K+1),Xt=u+(lt+1)+Y*K;c.push(mt,It,Xt),c.push(It,Yt,Xt),V+=6}o.addGroup(p,V,S),p+=V,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ni(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Pe(i){const t={};for(let e=0;e<i.length;e++){const n=Ni(i[e]);for(const r in n)t[r]=n[r]}return t}function ah(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function j2(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Za={clone:Ni,merge:Pe};var oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=ah(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class K2 extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new L,Io=new At,No=new At;class $e extends K2{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Io,No),e.subVectors(No,Io)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vi=-90,Mi=1;class ch extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $e(vi,Mi,t,e);r.layers=this.layers,this.add(r);const s=new $e(vi,Mi,t,e);s.layers=this.layers,this.add(s);const a=new $e(vi,Mi,t,e);a.layers=this.layers,this.add(a);const o=new $e(vi,Mi,t,e);o.layers=this.layers,this.add(o);const c=new $e(vi,Mi,t,e);c.layers=this.layers,this.add(c);const l=new $e(vi,Mi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,d),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $2 extends we{constructor(t=[],e=Li,n,r,s,a,o,c,l,d){super(t,e,n,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hh extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new $2(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Fn});s.uniforms.tEquirect.value=e;const a=new Ae(r,s),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=ln),new ch(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class In extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uh={type:"move"};class As{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uh)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Fo extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new L;class Nn{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qe(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$t(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$t(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$t(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$t(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$t(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qe(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qe(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qe(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qe(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nn(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dh extends we{constructor(t=null,e=1,n=1,r,s,a,o,c,l=Ve,d=Ve,f,u){super(null,a,o,c,l,d,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oo extends qe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Si=new ae,Bo=new ae,Cr=[],zo=new fn,ph=new ae,Yi=new Ae,qi=new si;class mh extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ph)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),zo.copy(t.boundingBox).applyMatrix4(Si),this.boundingBox.union(zo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),qi.copy(t.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Yi.geometry=this.geometry,Yi.material=this.material,Yi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Si),Bo.multiplyMatrices(n,Si),Yi.matrixWorld=Bo,Yi.raycast(t,Cr);for(let a=0,o=Cr.length;a<o;a++){const c=Cr[a];c.instanceId=s,c.object=this,e.push(c)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(r*this.count),r,this.count,Va,cn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ws=new L,gh=new L,_h=new Ht;class Dn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ws.subVectors(n,e).cross(gh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ws),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_h.getNormalMatrix(t),r=this.coplanarPoint(ws).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new si,xh=new At(.5,.5),Pr=new L;class ja{constructor(t=new Dn,e=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],f=s[5],u=s[6],p=s[7],g=s[8],v=s[9],m=s[10],h=s[11],T=s[12],M=s[13],_=s[14],R=s[15];if(r[0].setComponents(l-a,p-d,h-g,R-T).normalize(),r[1].setComponents(l+a,p+d,h+g,R+T).normalize(),r[2].setComponents(l+o,p+f,h+v,R+M).normalize(),r[3].setComponents(l-o,p-f,h-v,R-M).normalize(),n)r[4].setComponents(c,u,m,_).normalize(),r[5].setComponents(l-c,p-u,h-m,R-_).normalize();else if(r[4].setComponents(l-c,p-u,h-m,R-_).normalize(),e===hn)r[5].setComponents(l+c,p+u,h+m,R+_).normalize();else if(e===Kr)r[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){Wn.center.set(0,0,0);const e=xh.distanceTo(t.center);return Wn.radius=.7071067811865476+e,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Pr.x=r.normal.x>0?t.max.x:t.min.x,Pr.y=r.normal.y>0?t.max.y:t.min.y,Pr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vh extends we{constructor(t,e,n,r,s,a,o,c,l){super(t,e,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class J2 extends we{constructor(t,e,n=ti,r,s,a,o=Ve,c=Ve,l,d=er,f=1){if(d!==er&&d!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,r,s,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Q2 extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ka extends Ne{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new L,d=new At;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const p=n+f/e*r;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Jr extends Ne{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],f=[],u=[],p=[];let g=0;const v=[],m=n/2;let h=0;T(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function T(){const _=new L,R=new L;let b=0;const C=(e-t)/n;for(let D=0;D<=s;D++){const S=[],y=D/s,P=y*(e-t)+t;for(let F=0;F<=r;F++){const H=F/r,k=H*c+o,Y=Math.sin(k),G=Math.cos(k);R.x=P*Y,R.y=-y*n+m,R.z=P*G,f.push(R.x,R.y,R.z),_.set(Y,C,G).normalize(),u.push(_.x,_.y,_.z),p.push(H,1-y),S.push(g++)}v.push(S)}for(let D=0;D<r;D++)for(let S=0;S<s;S++){const y=v[S][D],P=v[S+1][D],F=v[S+1][D+1],H=v[S][D+1];(t>0||S!==0)&&(d.push(y,P,H),b+=3),(e>0||S!==s-1)&&(d.push(P,F,H),b+=3)}l.addGroup(h,b,0),h+=b}function M(_){const R=g,b=new At,C=new L;let D=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let F=1;F<=r;F++)f.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;const P=g;for(let F=0;F<=r;F++){const k=F/r*c+o,Y=Math.cos(k),G=Math.sin(k);C.x=S*G,C.y=m*y,C.z=S*Y,f.push(C.x,C.y,C.z),u.push(0,y,0),b.x=Y*.5+.5,b.y=G*.5*y+.5,p.push(b.x,b.y),g++}for(let F=0;F<r;F++){const H=R+F,k=P+F;_===!0?d.push(k,k+1,H):d.push(k+1,k,H),D+=3}l.addGroup(h,D,_===!0?1:2),h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $a extends Ne{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),l(n),d(),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(s.slice(),3)),this.setAttribute("uv",new fe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(T){const M=new L,_=new L,R=new L;for(let b=0;b<e.length;b+=3)p(e[b+0],M),p(e[b+1],_),p(e[b+2],R),c(M,_,R,T)}function c(T,M,_,R){const b=R+1,C=[];for(let D=0;D<=b;D++){C[D]=[];const S=T.clone().lerp(_,D/b),y=M.clone().lerp(_,D/b),P=b-D;for(let F=0;F<=P;F++)F===0&&D===b?C[D][F]=S:C[D][F]=S.clone().lerp(y,F/P)}for(let D=0;D<b;D++)for(let S=0;S<2*(b-D)-1;S++){const y=Math.floor(S/2);S%2===0?(u(C[D][y+1]),u(C[D+1][y]),u(C[D][y])):(u(C[D][y+1]),u(C[D+1][y+1]),u(C[D+1][y]))}}function l(T){const M=new L;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(T),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function d(){const T=new L;for(let M=0;M<s.length;M+=3){T.x=s[M+0],T.y=s[M+1],T.z=s[M+2];const _=m(T)/2/Math.PI+.5,R=h(T)/Math.PI+.5;a.push(_,1-R)}g(),f()}function f(){for(let T=0;T<a.length;T+=6){const M=a[T+0],_=a[T+2],R=a[T+4],b=Math.max(M,_,R),C=Math.min(M,_,R);b>.9&&C<.1&&(M<.2&&(a[T+0]+=1),_<.2&&(a[T+2]+=1),R<.2&&(a[T+4]+=1))}}function u(T){s.push(T.x,T.y,T.z)}function p(T,M){const _=T*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const T=new L,M=new L,_=new L,R=new L,b=new At,C=new At,D=new At;for(let S=0,y=0;S<s.length;S+=9,y+=6){T.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),b.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),R.copy(T).add(M).add(_).divideScalar(3);const P=m(R);v(b,y+0,T,P),v(C,y+2,M,P),v(D,y+4,_,P)}}function v(T,M,_,R){R<0&&T.x===1&&(a[M]=T.x-1),_.x===0&&_.z===0&&(a[M]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function h(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.vertices,t.indices,t.radius,t.details)}}function Mh(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=tl(i,0,r,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=bh(i,t,s,e)),i.length>80*e){o=1/0,c=1/0;let d=-1/0,f=-1/0;for(let u=e;u<r;u+=e){const p=i[u],g=i[u+1];p<o&&(o=p),g<c&&(c=g),p>d&&(d=p),g>f&&(f=g)}l=Math.max(d-o,f-c),l=l!==0?32767/l:0}return sr(s,a,e,o,c,l,0),a}function tl(i,t,e,n,r){let s;if(r===Fh(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Ho(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Ho(a/n|0,i[a],i[a+1],s);return s&&Fi(s,s.next)&&(or(s),s=s.next),s}function ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fi(e,e.next)||ce(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Ph(i,n,r,s);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?yh(i,n,r,s):Sh(i)){t.push(c.i,i.i,l.i),or(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Eh(ii(i),t),sr(i,t,e,n,r,s,2)):a===2&&Th(i,t,e,n,r,s):sr(ii(i),t,e,n,r,s,1);break}}}function Sh(i){const t=i.prev,e=i,n=i.next;if(ce(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,c=e.y,l=n.y,d=Math.min(r,s,a),f=Math.min(o,c,l),u=Math.max(r,s,a),p=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=f&&g.y<=p&&ji(r,o,s,c,a,l,g.x,g.y)&&ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yh(i,t,e,n){const r=i.prev,s=i,a=i.next;if(ce(r,s,a)>=0)return!1;const o=r.x,c=s.x,l=a.x,d=r.y,f=s.y,u=a.y,p=Math.min(o,c,l),g=Math.min(d,f,u),v=Math.max(o,c,l),m=Math.max(d,f,u),h=Da(p,g,t,e,n),T=Da(v,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=h&&_&&_.z<=T;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&ji(o,d,c,f,l,u,M.x,M.y)&&ce(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&ji(o,d,c,f,l,u,_.x,_.y)&&ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=h;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&ji(o,d,c,f,l,u,M.x,M.y)&&ce(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=T;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&ji(o,d,c,f,l,u,_.x,_.y)&&ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Eh(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Fi(n,r)&&nl(n,e,e.next,r)&&ar(n,r)&&ar(r,n)&&(t.push(n.i,e.i,r.i),or(e),or(e.next),e=i=r),e=e.next}while(e!==i);return ii(e)}function Th(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uh(a,o)){let c=il(a,o);a=ii(a,a.next),c=ii(c,c.next),sr(a,t,e,n,r,s,0),sr(c,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function bh(i,t,e,n){const r=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,c=s<a-1?t[s+1]*n:i.length,l=tl(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Lh(l))}r.sort(Ah);for(let s=0;s<r.length;s++)e=wh(r[s],e);return e}function Ah(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function wh(i,t){const e=Rh(i,t);if(!e)return t;const n=il(e,i);return ii(n,n.next),ii(e,e.next)}function Rh(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,a;if(Fi(i,e))return e;do{if(Fi(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&el(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const f=Math.abs(r-e.y)/(n-e.x);ar(e,i)&&(f<d||f===d&&(e.x>a.x||e.x===a.x&&Ch(a,e)))&&(a=e,d=f)}e=e.next}while(e!==o);return a}function Ch(i,t){return ce(i.prev,i,t.prev)<0&&ce(t.next,i,i.next)<0}function Ph(i,t,e,n){let r=i;do r.z===0&&(r.z=Da(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Dh(r)}function Dh(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function Da(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lh(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function el(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function ji(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&el(i,t,e,n,r,s,a,o)}function Uh(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ih(i,t)&&(ar(i,t)&&ar(t,i)&&Nh(i,t)&&(ce(i.prev,i,t.prev)||ce(i,t.prev,t))||Fi(i,t)&&ce(i.prev,i,i.next)>0&&ce(t.prev,t,t.next)>0)}function ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fi(i,t){return i.x===t.x&&i.y===t.y}function nl(i,t,e,n){const r=Lr(ce(i,t,e)),s=Lr(ce(i,t,n)),a=Lr(ce(e,n,i)),o=Lr(ce(e,n,t));return!!(r!==s&&a!==o||r===0&&Dr(i,e,t)||s===0&&Dr(i,n,t)||a===0&&Dr(e,i,n)||o===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function Ih(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ar(i,t){return ce(i.prev,i,i.next)<0?ce(i,t,i.next)>=0&&ce(i,i.prev,t)>=0:ce(i,t,i.prev)<0||ce(i,i.next,t)<0}function Nh(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function il(i,t){const e=La(i.i,i.x,i.y),n=La(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ho(i,t,e,n){const r=La(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function La(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fh(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Oh{static triangulate(t,e,n=2){return Mh(t,e,n)}}class Qr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Qr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Vo(t),ko(n,t);let a=t.length;e.forEach(Vo);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,ko(n,e[c]);const o=Oh.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function Vo(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ko(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ja extends $a{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ja(t.radius,t.detail)}}class cr extends Ne{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,d=c+1,f=t/o,u=e/c,p=[],g=[],v=[],m=[];for(let h=0;h<d;h++){const T=h*u-a;for(let M=0;M<l;M++){const _=M*f-s;g.push(_,-T,0),v.push(0,0,1),m.push(M/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let T=0;T<o;T++){const M=T+l*h,_=T+l*(h+1),R=T+1+l*(h+1),b=T+1+l*h;p.push(M,_,b),p.push(_,R,b)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bh extends Ne{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,r=new L,s=new L;if(t.index!==null){const a=t.attributes.position,o=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){const f=c[l],u=f.start,p=f.count;for(let g=u,v=u+p;g<v;g+=3)for(let m=0;m<3;m++){const h=o.getX(g+m),T=o.getX(g+(m+1)%3);r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,T),Go(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{const a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){const d=3*o+l,f=3*o+(l+1)%3;r.fromBufferAttribute(a,d),s.fromBufferAttribute(a,f),Go(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new fe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Go(i,t,e){const n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(r)===!0?!1:(e.add(n),e.add(r),!0)}class Ur extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zh extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hh extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vh extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class rl extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kh extends rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Rs=new ae,Wo=new L,Xo=new L;class Gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wo),Xo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xo),e.updateMatrixWorld(),Rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rs,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qa extends K2{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wh extends Gh{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xh extends rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Wh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yh extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class qh extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Ua extends fh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class Yo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ft(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const qo=new At;class Zh{constructor(t=new At(1/0,1/0),e=new At(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qo.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qo).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zo=new L,Ir=new L,yi=new L,Ei=new L,Cs=new L,jh=new L,Kh=new L;class $h{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Zo.subVectors(t,this.start),Ir.subVectors(this.end,this.start);const n=Ir.dot(Ir);let s=Ir.dot(Zo)/n;return e&&(s=Ft(s,0,1)),s}closestPointToPoint(t,e,n){const r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=jh,n=Kh){const r=10000000000000001e-32;let s,a;const o=this.start,c=t.start,l=this.end,d=t.end;yi.subVectors(l,o),Ei.subVectors(d,c),Cs.subVectors(o,c);const f=yi.dot(yi),u=Ei.dot(Ei),p=Ei.dot(Cs);if(f<=r&&u<=r)return e.copy(o),n.copy(c),e.sub(n),e.dot(e);if(f<=r)s=0,a=p/u,a=Ft(a,0,1);else{const g=yi.dot(Cs);if(u<=r)a=0,s=Ft(-g/f,0,1);else{const v=yi.dot(Ei),m=f*u-v*v;m!==0?s=Ft((v*p-g*u)/m,0,1):s=0,a=(v*s+p)/u,a<0?(a=0,s=Ft(-g/f,0,1)):a>1&&(a=1,s=Ft((v-g)/f,0,1))}}return e.copy(o).add(yi.multiplyScalar(s)),n.copy(c).add(Ei.multiplyScalar(a)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Jh extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function jo(i,t,e,n){const r=Qh(n);switch(e){case B2:return i*t;case Va:return i*t/r.components*r.byteLength;case ka:return i*t/r.components*r.byteLength;case H2:return i*t*2/r.components*r.byteLength;case Ga:return i*t*2/r.components*r.byteLength;case z2:return i*t*3/r.components*r.byteLength;case en:return i*t*4/r.components*r.byteLength;case Wa:return i*t*4/r.components*r.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:case sa:return Math.max(i,16)*Math.max(t,8)/4;case na:case ra:return Math.max(i,8)*Math.max(t,8)/2;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case Ta:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qh(i){switch(i){case un:case I2:return{byteLength:1,components:1};case Qi:case N2:case lr:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case ti:case Ba:case cn:return{byteLength:4,components:1};case F2:case O2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);function sl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function t3(i){const t=new WeakMap;function e(o,c){const l=o.array,d=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const d=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,d);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var e3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n3=`#ifdef USE_ALPHAHASH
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
#endif`,i3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o3=`#ifdef USE_AOMAP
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
#endif`,l3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c3=`#ifdef USE_BATCHING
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
#endif`,h3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p3=`#ifdef USE_IRIDESCENCE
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
#endif`,m3=`#ifdef USE_BUMPMAP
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
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T3=`#define PI 3.141592653589793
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
} // validated`,b3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A3=`vec3 transformedNormal = objectNormal;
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
#endif`,w3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D3="gl_FragColor = linearToOutputTexel( gl_FragColor );",L3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U3=`#ifdef USE_ENVMAP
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
#endif`,I3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N3=`#ifdef USE_ENVMAP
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
#endif`,F3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O3=`#ifdef USE_ENVMAP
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
#endif`,B3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k3=`#ifdef USE_GRADIENTMAP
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
}`,G3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y3=`uniform bool receiveShadow;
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
#endif`,q3=`#ifdef USE_ENVMAP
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
#endif`,Z3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J3=`PhysicalMaterial material;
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
#endif`,Q3=`struct PhysicalMaterial {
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
}`,tu=`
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
#endif`,eu=`#if defined( RE_IndirectDiffuse )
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
#endif`,nu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ru=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,su=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,au=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ou=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hu=`#if defined( USE_POINTS_UV )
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
#endif`,uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gu=`#ifdef USE_MORPHTARGETS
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
#endif`,_u=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Su=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eu=`#ifdef USE_NORMALMAP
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
#endif`,Tu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ru=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Du=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zu=`float getShadowMask() {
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
}`,Hu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,ku=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gu=`#ifdef USE_SKINNING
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
#endif`,Wu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zu=`#ifdef USE_TRANSMISSION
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
#endif`,ju=`#ifdef USE_TRANSMISSION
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ef=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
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
}`,lf=`#if DEPTH_PACKING == 3200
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
}`,cf=`#define DISTANCE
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
}`,hf=`#define DISTANCE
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`uniform float scale;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#define LAMBERT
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
}`,xf=`#define LAMBERT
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
}`,vf=`#define MATCAP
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
}`,Mf=`#define MATCAP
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
}`,Sf=`#define NORMAL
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
}`,yf=`#define NORMAL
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
}`,Ef=`#define PHONG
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
}`,Tf=`#define PHONG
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
}`,bf=`#define STANDARD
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
}`,Af=`#define STANDARD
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
}`,wf=`#define TOON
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
}`,Rf=`#define TOON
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
}`,Cf=`uniform float size;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,Lf=`uniform vec3 color;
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
}`,Uf=`uniform float rotation;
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
}`,If=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:e3,alphahash_pars_fragment:n3,alphamap_fragment:i3,alphamap_pars_fragment:r3,alphatest_fragment:s3,alphatest_pars_fragment:a3,aomap_fragment:o3,aomap_pars_fragment:l3,batching_pars_vertex:c3,batching_vertex:h3,begin_vertex:u3,beginnormal_vertex:f3,bsdfs:d3,iridescence_fragment:p3,bumpmap_pars_fragment:m3,clipping_planes_fragment:g3,clipping_planes_pars_fragment:_3,clipping_planes_pars_vertex:x3,clipping_planes_vertex:v3,color_fragment:M3,color_pars_fragment:S3,color_pars_vertex:y3,color_vertex:E3,common:T3,cube_uv_reflection_fragment:b3,defaultnormal_vertex:A3,displacementmap_pars_vertex:w3,displacementmap_vertex:R3,emissivemap_fragment:C3,emissivemap_pars_fragment:P3,colorspace_fragment:D3,colorspace_pars_fragment:L3,envmap_fragment:U3,envmap_common_pars_fragment:I3,envmap_pars_fragment:N3,envmap_pars_vertex:F3,envmap_physical_pars_fragment:q3,envmap_vertex:O3,fog_vertex:B3,fog_pars_vertex:z3,fog_fragment:H3,fog_pars_fragment:V3,gradientmap_pars_fragment:k3,lightmap_pars_fragment:G3,lights_lambert_fragment:W3,lights_lambert_pars_fragment:X3,lights_pars_begin:Y3,lights_toon_fragment:Z3,lights_toon_pars_fragment:j3,lights_phong_fragment:K3,lights_phong_pars_fragment:$3,lights_physical_fragment:J3,lights_physical_pars_fragment:Q3,lights_fragment_begin:tu,lights_fragment_maps:eu,lights_fragment_end:nu,logdepthbuf_fragment:iu,logdepthbuf_pars_fragment:ru,logdepthbuf_pars_vertex:su,logdepthbuf_vertex:au,map_fragment:ou,map_pars_fragment:lu,map_particle_fragment:cu,map_particle_pars_fragment:hu,metalnessmap_fragment:uu,metalnessmap_pars_fragment:fu,morphinstance_vertex:du,morphcolor_vertex:pu,morphnormal_vertex:mu,morphtarget_pars_vertex:gu,morphtarget_vertex:_u,normal_fragment_begin:xu,normal_fragment_maps:vu,normal_pars_fragment:Mu,normal_pars_vertex:Su,normal_vertex:yu,normalmap_pars_fragment:Eu,clearcoat_normal_fragment_begin:Tu,clearcoat_normal_fragment_maps:bu,clearcoat_pars_fragment:Au,iridescence_pars_fragment:wu,opaque_fragment:Ru,packing:Cu,premultiplied_alpha_fragment:Pu,project_vertex:Du,dithering_fragment:Lu,dithering_pars_fragment:Uu,roughnessmap_fragment:Iu,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:Fu,shadowmap_pars_vertex:Ou,shadowmap_vertex:Bu,shadowmask_pars_fragment:zu,skinbase_vertex:Hu,skinning_pars_vertex:Vu,skinning_vertex:ku,skinnormal_vertex:Gu,specularmap_fragment:Wu,specularmap_pars_fragment:Xu,tonemapping_fragment:Yu,tonemapping_pars_fragment:qu,transmission_fragment:Zu,transmission_pars_fragment:ju,uv_pars_fragment:Ku,uv_pars_vertex:$u,uv_vertex:Ju,worldpos_vertex:Qu,background_vert:tf,background_frag:ef,backgroundCube_vert:nf,backgroundCube_frag:rf,cube_vert:sf,cube_frag:af,depth_vert:of,depth_frag:lf,distanceRGBA_vert:cf,distanceRGBA_frag:hf,equirect_vert:uf,equirect_frag:ff,linedashed_vert:df,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:_f,meshlambert_frag:xf,meshmatcap_vert:vf,meshmatcap_frag:Mf,meshnormal_vert:Sf,meshnormal_frag:yf,meshphong_vert:Ef,meshphong_frag:Tf,meshphysical_vert:bf,meshphysical_frag:Af,meshtoon_vert:wf,meshtoon_frag:Rf,points_vert:Cf,points_frag:Pf,shadow_vert:Df,shadow_frag:Lf,sprite_vert:Uf,sprite_frag:If},at={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ue={basic:{uniforms:Pe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Pe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Pe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Pe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Pe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Pe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Pe([at.points,at.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Pe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Pe([at.common,at.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Pe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Pe([at.sprite,at.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Pe([at.common,at.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Pe([at.lights,at.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Ue.physical={uniforms:Pe([Ue.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Nr={r:0,b:0,g:0},Xn=new nn,Nf=new ae;function Ff(i,t,e,n,r,s,a){const o=new Gt(0);let c=s===!0?0:1,l,d,f=null,u=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const R=g(M);R===null?h(o,c):R&&R.isColor&&(h(R,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===ts)?(d===void 0&&(d=new Ae(new zi(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ni(Ue.backgroundCube.uniforms),vertexShader:Ue.backgroundCube.vertexShader,fragmentShader:Ue.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Xn.copy(_.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Nf.makeRotationFromEuler(Xn)),d.material.toneMapped=Zt.getTransfer(R.colorSpace)!==Qt,(f!==R||u!==R.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,f=R,u=R.version,p=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ae(new cr(2,2),new En({name:"BackgroundMaterial",uniforms:Ni(Ue.background.uniforms),vertexShader:Ue.background.vertexShader,fragmentShader:Ue.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(R.colorSpace)!==Qt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=R,u=R.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function h(M,_){M.getRGB(Nr,j2(i)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,_,a)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),c=_,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,h(o,c)},render:v,addToRenderList:m,dispose:T}}function Of(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(y,P,F,H,k){let Y=!1;const G=f(H,F,P);s!==G&&(s=G,l(s.object)),Y=p(y,H,F,k),Y&&g(y,H,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(y,P,F,H),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function f(y,P,F){const H=F.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let Y=k[P.id];Y===void 0&&(Y={},k[P.id]=Y);let G=Y[H];return G===void 0&&(G=u(c()),Y[H]=G),G}function u(y){const P=[],F=[],H=[];for(let k=0;k<e;k++)P[k]=0,F[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,P,F,H){const k=s.attributes,Y=P.attributes;let G=0;const it=F.getAttributes();for(const V in it)if(it[V].location>=0){const K=k[V];let lt=Y[V];if(lt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),K===void 0||K.attribute!==lt||lt&&K.data!==lt.data)return!0;G++}return s.attributesNum!==G||s.index!==H}function g(y,P,F,H){const k={},Y=P.attributes;let G=0;const it=F.getAttributes();for(const V in it)if(it[V].location>=0){let K=Y[V];K===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));const lt={};lt.attribute=K,K&&K.data&&(lt.data=K.data),k[V]=lt,G++}s.attributes=k,s.attributesNum=G,s.index=H}function v(){const y=s.newAttributes;for(let P=0,F=y.length;P<F;P++)y[P]=0}function m(y){h(y,0)}function h(y,P){const F=s.newAttributes,H=s.enabledAttributes,k=s.attributeDivisors;F[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),k[y]!==P&&(i.vertexAttribDivisor(y,P),k[y]=P)}function T(){const y=s.newAttributes,P=s.enabledAttributes;for(let F=0,H=P.length;F<H;F++)P[F]!==y[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function M(y,P,F,H,k,Y,G){G===!0?i.vertexAttribIPointer(y,P,F,k,Y):i.vertexAttribPointer(y,P,F,H,k,Y)}function _(y,P,F,H){v();const k=H.attributes,Y=F.getAttributes(),G=P.defaultAttributeValues;for(const it in Y){const V=Y[it];if(V.location>=0){let ot=k[it];if(ot===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),ot!==void 0){const K=ot.normalized,lt=ot.itemSize,mt=t.get(ot);if(mt===void 0)continue;const It=mt.buffer,Yt=mt.type,Xt=mt.bytesPerElement,q=Yt===i.INT||Yt===i.UNSIGNED_INT||ot.gpuType===Ba;if(ot.isInterleavedBufferAttribute){const Z=ot.data,J=Z.stride,ht=ot.offset;if(Z.isInstancedInterleavedBuffer){for(let pt=0;pt<V.locationSize;pt++)h(V.location+pt,Z.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let pt=0;pt<V.locationSize;pt++)M(V.location+pt,lt/V.locationSize,Yt,K,J*Xt,(ht+lt/V.locationSize*pt)*Xt,q)}else{if(ot.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)h(V.location+Z,ot.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Z=0;Z<V.locationSize;Z++)M(V.location+Z,lt/V.locationSize,Yt,K,lt*Xt,lt/V.locationSize*Z*Xt,q)}}else if(G!==void 0){const K=G[it];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(V.location,K);break;case 3:i.vertexAttrib3fv(V.location,K);break;case 4:i.vertexAttrib4fv(V.location,K);break;default:i.vertexAttrib1fv(V.location,K)}}}}T()}function R(){D();for(const y in n){const P=n[y];for(const F in P){const H=P[F];for(const k in H)d(H[k].object),delete H[k];delete P[F]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const F in P){const H=P[F];for(const k in H)d(H[k].object),delete H[k];delete P[F]}delete n[y.id]}function C(y){for(const P in n){const F=n[P];if(F[y.id]===void 0)continue;const H=F[y.id];for(const k in H)d(H[k].object),delete H[k];delete F[y.id]}}function D(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Bf(i,t,e){let n;function r(l){n=l}function s(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function a(l,d,f){f!==0&&(i.drawArraysInstanced(n,l,d,f),e.update(d,n,f))}function o(l,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];e.update(p,n,1)}function c(l,d,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*u[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function zf(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==en&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cn&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:b}}function Hf(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Dn,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?d(null):l();else{const T=s?0:n,M=T*4;let _=h.clippingState||null;c.value=_,_=d(g,u,M,p);for(let R=0;R!==M;++R)_[R]=e[R];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const h=p+v*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,_=p;M!==v;++M,_+=4)a.copy(f[M]).applyMatrix4(T,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Vf(i){let t=new WeakMap;function e(a,o){return o===Js?a.mapping=Li:o===Qs&&(a.mapping=Ui),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Js||o===Qs)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new hh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const wi=4,Ko=[.125,.215,.35,.446,.526,.582],jn=20,Ps=new Qa,$o=new Gt;let Ds=null,Ls=0,Us=0,Is=!1;const qn=(1+Math.sqrt(5))/2,Ti=1/qn,Jo=[new L(-qn,Ti,0),new L(qn,Ti,0),new L(-Ti,0,qn),new L(Ti,0,qn),new L(0,qn,-Ti),new L(0,qn,Ti),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],kf=new L;class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=kf}=s;Ds=this._renderer.getRenderTarget(),Ls=this._renderer.getActiveCubeFace(),Us=this._renderer.getActiveMipmapLevel(),Is=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ds,Ls,Us),this._renderer.xr.enabled=Is,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Ui?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ds=this._renderer.getRenderTarget(),Ls=this._renderer.getActiveCubeFace(),Us=this._renderer.getActiveMipmapLevel(),Is=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:lr,format:en,colorSpace:Ii,depthBuffer:!1},r=t2(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=t2(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gf(s)),this._blurMaterial=Wf(s,t,e)}return r}_compileMaterial(t){const e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Ps)}_sceneToCubeUV(t,e,n,r,s){const c=new $e(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor($o),f.toneMapping=On,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new Mn({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),m=new Ae(new zi,v);let h=!1;const T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,h=!0):(v.color.copy($o),h=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[M]));const R=this._cubeSize;Fr(r,_*R,M>2?R:0,R,R),f.setRenderTarget(r),h&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=T}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Li||t.mapping===Ui;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=n2()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=e2());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ps)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Jo[(r-s-1)%Jo.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Ae(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*jn-1),v=s/g,m=isFinite(s)?1+Math.floor(d*v):jn;m>jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);const h=[];let T=0;for(let C=0;C<jn;++C){const D=C/v,S=Math.exp(-D*D/2);h.push(S),C===0?T+=S:C<m&&(T+=2*S)}for(let C=0;C<h.length;C++)h[C]=h[C]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const _=this._sizeLods[r],R=3*_*(r>M-wi?r-M+wi:0),b=4*(this._cubeSize-_);Fr(e,R,b,3*_,2*_),c.setRenderTarget(e),c.render(f,Ps)}}function Gf(i){const t=[],e=[],n=[];let r=i;const s=i-wi+1+Ko.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-wi?c=Ko[a-i+wi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,v=3,m=2,h=1,T=new Float32Array(v*g*p),M=new Float32Array(m*g*p),_=new Float32Array(h*g*p);for(let b=0;b<p;b++){const C=b%3*2/3-1,D=b>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];T.set(S,v*g*b),M.set(u,m*g*b);const y=[b,b,b,b,b,b];_.set(y,h*g*b)}const R=new Ne;R.setAttribute("position",new qe(T,v)),R.setAttribute("uv",new qe(M,m)),R.setAttribute("faceIndex",new qe(_,h)),t.push(R),r>wi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function t2(i,t,e){const n=new ni(i,t,e);return n.texture.mapping=ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Wf(i,t,e){const n=new Float32Array(jn),r=new L(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:to(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function e2(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:to(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function n2(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function to(){return`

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
	`}function Xf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Js||c===Qs,d=c===Li||c===Ui;if(l||d){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Qo(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return l&&p&&p.height>0||d&&p&&r(p)?(e===null&&(e=new Qo(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Yf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function qf(i,t,e,n){const r={},s=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)t.update(u[p],i.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const T=p.array;v=p.version;for(let M=0,_=T.length;M<_;M+=3){const R=T[M+0],b=T[M+1],C=T[M+2];u.push(R,b,b,C,C,R)}}else if(g!==void 0){const T=g.array;v=g.version;for(let M=0,_=T.length/3-1;M<_;M+=3){const R=M+0,b=M+1,C=M+2;u.push(R,b,b,C,C,R)}}else return;const m=new(k2(u)?Z2:q2)(u,1);m.version=v;const h=s.get(f);h&&t.remove(h),s.set(f,m)}function d(f){const u=s.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:d}}function Zf(i,t,e){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*a,g),e.update(p,n,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,n,1)}function f(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)l(u[h]/a,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,v,0,g);let h=0;for(let T=0;T<g;T++)h+=p[T]*v[T];e.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function jf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Kf(i,t,e){const n=new WeakMap,r=new ne;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const b=new Float32Array(_*R*4*f),C=new G2(b,_,R,f);C.type=cn,C.needsUpdate=!0;const D=M*4;for(let y=0;y<f;y++){const P=m[y],F=h[y],H=T[y],k=_*R*4*y;for(let Y=0;Y<P.count;Y++){const G=Y*D;p===!0&&(r.fromBufferAttribute(P,Y),b[k+G+0]=r.x,b[k+G+1]=r.y,b[k+G+2]=r.z,b[k+G+3]=0),g===!0&&(r.fromBufferAttribute(F,Y),b[k+G+4]=r.x,b[k+G+5]=r.y,b[k+G+6]=r.z,b[k+G+7]=0),v===!0&&(r.fromBufferAttribute(H,Y),b[k+G+8]=r.x,b[k+G+9]=r.y,b[k+G+10]=r.z,b[k+G+11]=H.itemSize===4?r.w:1)}}u={count:f,texture:C,size:new At(_,R)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function $f(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const al=new we,i2=new J2(1,1),ol=new G2,ll=new Zc,cl=new $2,r2=[],s2=[],a2=new Float32Array(16),o2=new Float32Array(9),l2=new Float32Array(4);function Hi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=r2[r];if(s===void 0&&(s=new Float32Array(r),r2[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function es(i,t){let e=s2[t];e===void 0&&(e=new Int32Array(t),s2[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function td(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function ed(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function nd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;l2.set(n),i.uniformMatrix2fv(this.addr,!1,l2),ge(e,n)}}function id(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;o2.set(n),i.uniformMatrix3fv(this.addr,!1,o2),ge(e,n)}}function rd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;a2.set(n),i.uniformMatrix4fv(this.addr,!1,a2),ge(e,n)}}function sd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ad(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function od(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function ld(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function cd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function ud(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function fd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function dd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(i2.compareFunction=V2,s=i2):s=al,e.setTexture2D(t||s,r)}function pd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ll,r)}function md(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||cl,r)}function gd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ol,r)}function _d(i){switch(i){case 5126:return Jf;case 35664:return Qf;case 35665:return td;case 35666:return ed;case 35674:return nd;case 35675:return id;case 35676:return rd;case 5124:case 35670:return sd;case 35667:case 35671:return ad;case 35668:case 35672:return od;case 35669:case 35673:return ld;case 5125:return cd;case 36294:return hd;case 36295:return ud;case 36296:return fd;case 35678:case 36198:case 36298:case 36306:case 35682:return dd;case 35679:case 36299:case 36307:return pd;case 35680:case 36300:case 36308:case 36293:return md;case 36289:case 36303:case 36311:case 36292:return gd}}function xd(i,t){i.uniform1fv(this.addr,t)}function vd(i,t){const e=Hi(t,this.size,2);i.uniform2fv(this.addr,e)}function Md(i,t){const e=Hi(t,this.size,3);i.uniform3fv(this.addr,e)}function Sd(i,t){const e=Hi(t,this.size,4);i.uniform4fv(this.addr,e)}function yd(i,t){const e=Hi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ed(i,t){const e=Hi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Td(i,t){const e=Hi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bd(i,t){i.uniform1iv(this.addr,t)}function Ad(i,t){i.uniform2iv(this.addr,t)}function wd(i,t){i.uniform3iv(this.addr,t)}function Rd(i,t){i.uniform4iv(this.addr,t)}function Cd(i,t){i.uniform1uiv(this.addr,t)}function Pd(i,t){i.uniform2uiv(this.addr,t)}function Dd(i,t){i.uniform3uiv(this.addr,t)}function Ld(i,t){i.uniform4uiv(this.addr,t)}function Ud(i,t,e){const n=this.cache,r=t.length,s=es(e,r);me(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||al,s[a])}function Id(i,t,e){const n=this.cache,r=t.length,s=es(e,r);me(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ll,s[a])}function Nd(i,t,e){const n=this.cache,r=t.length,s=es(e,r);me(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||cl,s[a])}function Fd(i,t,e){const n=this.cache,r=t.length,s=es(e,r);me(n,s)||(i.uniform1iv(this.addr,s),ge(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||ol,s[a])}function Od(i){switch(i){case 5126:return xd;case 35664:return vd;case 35665:return Md;case 35666:return Sd;case 35674:return yd;case 35675:return Ed;case 35676:return Td;case 5124:case 35670:return bd;case 35667:case 35671:return Ad;case 35668:case 35672:return wd;case 35669:case 35673:return Rd;case 5125:return Cd;case 36294:return Pd;case 36295:return Dd;case 36296:return Ld;case 35678:case 36198:case 36298:case 36306:case 35682:return Ud;case 35679:case 36299:case 36307:return Id;case 35680:case 36300:case 36308:case 36293:return Nd;case 36289:case 36303:case 36311:case 36292:return Fd}}class Bd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_d(e.type)}}class zd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Od(e.type)}}class Hd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Ns=/(\w+)(\])?(\[|\.)?/g;function c2(i,t){i.seq.push(t),i.map[t.id]=t}function Vd(i,t,e){const n=i.name,r=n.length;for(Ns.lastIndex=0;;){const s=Ns.exec(n),a=Ns.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){c2(e,l===void 0?new Bd(o,i,t):new zd(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Hd(o),c2(e,f)),e=f}}}class qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Vd(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function h2(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const kd=37297;let Gd=0;function Wd(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const u2=new Ht;function Xd(i){Zt._getMatrix(u2,Zt.workingColorSpace,i);const t=`mat3( ${u2.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function f2(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Wd(i.getShaderSource(t),o)}else return s}function Yd(i,t){const e=Xd(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qd(i,t){let e;switch(t){case oc:e="Linear";break;case lc:e="Reinhard";break;case cc:e="Cineon";break;case hc:e="ACESFilmic";break;case fc:e="AgX";break;case dc:e="Neutral";break;case uc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new L;function Zd(){Zt.getLuminanceCoefficients(Or);const i=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jd(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function Kd(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $d(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ki(i){return i!==""}function d2(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function p2(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(i){return i.replace(Jd,t1)}const Qd=new Map;function t1(i,t){let e=Vt[t];if(e===void 0){const n=Qd.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}const e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m2(i){return i.replace(e1,n1)}function n1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function g2(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function i1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===L2?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function r1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ui:t="ENVMAP_TYPE_CUBE";break;case ts:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ui&&(t="ENVMAP_MODE_REFRACTION"),t}function a1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oa:t="ENVMAP_BLENDING_MULTIPLY";break;case sc:t="ENVMAP_BLENDING_MIX";break;case ac:t="ENVMAP_BLENDING_ADD";break}return t}function o1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function l1(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=i1(e),l=r1(e),d=s1(e),f=a1(e),u=o1(e),p=jd(e),g=Kd(s),v=r.createProgram();let m,h,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ki).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ki).join(`
`),h.length>0&&(h+=`
`)):(m=[g2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),h=[g2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Vt.tonemapping_pars_fragment:"",e.toneMapping!==On?qd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Yd("linearToOutputTexel",e.outputColorSpace),Zd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ki).join(`
`)),a=Ia(a),a=d2(a,e),a=p2(a,e),o=Ia(o),o=d2(o,e),o=p2(o,e),a=m2(a),o=m2(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===_o?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=T+m+a,_=T+h+o,R=h2(r,r.VERTEX_SHADER,M),b=h2(r,r.FRAGMENT_SHADER,_);r.attachShader(v,R),r.attachShader(v,b),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(v)||"",H=r.getShaderInfoLog(R)||"",k=r.getShaderInfoLog(b)||"",Y=F.trim(),G=H.trim(),it=k.trim();let V=!0,ot=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,b);else{const K=f2(r,R,"vertex"),lt=f2(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+K+`
`+lt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||it==="")&&(ot=!1);ot&&(P.diagnostics={runnable:V,programLog:Y,vertexShader:{log:G,prefix:m},fragmentShader:{log:it,prefix:h}})}r.deleteShader(R),r.deleteShader(b),D=new qr(r,v),S=$d(r,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,kd)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gd++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}let c1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u1(t),e.set(t,n)),n}}class u1{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}}function f1(i,t,e,n,r,s,a){const o=new X2,c=new h1,l=new Set,d=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,F,H){const k=F.fog,Y=H.geometry,G=S.isMeshStandardMaterial?F.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),V=it&&it.mapping===ts?it.image.height:null,ot=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const K=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,lt=K!==void 0?K.length:0;let mt=0;Y.morphAttributes.position!==void 0&&(mt=1),Y.morphAttributes.normal!==void 0&&(mt=2),Y.morphAttributes.color!==void 0&&(mt=3);let It,Yt,Xt,q;if(ot){const Kt=Ue[ot];It=Kt.vertexShader,Yt=Kt.fragmentShader}else It=S.vertexShader,Yt=S.fragmentShader,c.update(S),Xt=c.getVertexShaderID(S),q=c.getFragmentShaderID(S);const Z=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ht=H.isInstancedMesh===!0,pt=H.isBatchedMesh===!0,Dt=!!S.map,kt=!!S.matcap,w=!!it,Nt=!!S.aoMap,Tt=!!S.lightMap,wt=!!S.bumpMap,dt=!!S.normalMap,jt=!!S.displacementMap,_t=!!S.emissiveMap,Bt=!!S.metalnessMap,he=!!S.roughnessMap,re=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,X=S.sheen>0,$=S.transmission>0,W=re&&!!S.anisotropyMap,bt=A&&!!S.clearcoatMap,rt=A&&!!S.clearcoatNormalMap,St=A&&!!S.clearcoatRoughnessMap,yt=O&&!!S.iridescenceMap,et=O&&!!S.iridescenceThicknessMap,ft=X&&!!S.sheenColorMap,Lt=X&&!!S.sheenRoughnessMap,Et=!!S.specularMap,ct=!!S.specularColorMap,zt=!!S.specularIntensityMap,U=$&&!!S.transmissionMap,nt=$&&!!S.thicknessMap,st=!!S.gradientMap,xt=!!S.alphaMap,Q=S.alphaTest>0,j=!!S.alphaHash,Mt=!!S.extensions;let Ot=On;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const ie={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:It,fragmentShader:Yt,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:pt,batchingColor:pt&&H._colorsTexture!==null,instancing:ht,instancingColor:ht&&H.instanceColor!==null,instancingMorph:ht&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ii,alphaToCoverage:!!S.alphaToCoverage,map:Dt,matcap:kt,envMap:w,envMapMode:w&&it.mapping,envMapCubeUVHeight:V,aoMap:Nt,lightMap:Tt,bumpMap:wt,normalMap:dt,displacementMap:u&&jt,emissiveMap:_t,normalMapObjectSpace:dt&&S.normalMapType===_c,normalMapTangentSpace:dt&&S.normalMapType===Xa,metalnessMap:Bt,roughnessMap:he,anisotropy:re,anisotropyMap:W,clearcoat:A,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:St,dispersion:x,iridescence:O,iridescenceMap:yt,iridescenceThicknessMap:et,sheen:X,sheenColorMap:ft,sheenRoughnessMap:Lt,specularMap:Et,specularColorMap:ct,specularIntensityMap:zt,transmission:$,transmissionMap:U,thicknessMap:nt,gradientMap:st,opaque:S.transparent===!1&&S.blending===Ci&&S.alphaToCoverage===!1,alphaMap:xt,alphaTest:Q,alphaHash:j,combine:S.combine,mapUv:Dt&&v(S.map.channel),aoMapUv:Nt&&v(S.aoMap.channel),lightMapUv:Tt&&v(S.lightMap.channel),bumpMapUv:wt&&v(S.bumpMap.channel),normalMapUv:dt&&v(S.normalMap.channel),displacementMapUv:jt&&v(S.displacementMap.channel),emissiveMapUv:_t&&v(S.emissiveMap.channel),metalnessMapUv:Bt&&v(S.metalnessMap.channel),roughnessMapUv:he&&v(S.roughnessMap.channel),anisotropyMapUv:W&&v(S.anisotropyMap.channel),clearcoatMapUv:bt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(S.sheenRoughnessMap.channel),specularMapUv:Et&&v(S.specularMap.channel),specularColorMapUv:ct&&v(S.specularColorMap.channel),specularIntensityMapUv:zt&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:nt&&v(S.thicknessMap.channel),alphaMapUv:xt&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(dt||re),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Dt||xt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Dt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===Qt,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===Qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Je,flipSided:S.side===Ie,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Mt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function h(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(T(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function T(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const y=g[S.type];let P;if(y){const F=Ue[y];P=Za.clone(F.uniforms)}else P=S.uniforms;return P}function R(S,y){let P;for(let F=0,H=d.length;F<H;F++){const k=d[F];if(k.cacheKey===y){P=k,++P.usedTimes;break}}return P===void 0&&(P=new l1(i,y,S,s),d.push(P)),P}function b(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function C(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:R,releaseProgram:b,releaseShaderCache:C,programs:d,dispose:D}}function d1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function p1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function x2(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,u,p,g,v,m){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=m),t++,h}function o(f,u,p,g,v,m){const h=a(f,u,p,g,v,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):e.push(h)}function c(f,u,p,g,v,m){const h=a(f,u,p,g,v,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):e.unshift(h)}function l(f,u){e.length>1&&e.sort(f||p1),n.length>1&&n.sort(u||_2),r.length>1&&r.sort(u||_2)}function d(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function m1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new x2,i.set(n,[a])):r>=s.length?(a=new x2,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function _1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let x1=0;function v1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M1(i){const t=new g1,e=_1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const r=new L,s=new ae,a=new ae;function o(l){let d=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,T=0,M=0,_=0,R=0,b=0,C=0;l.sort(v1);for(let S=0,y=l.length;S<y;S++){const P=l[S],F=P.color,H=P.intensity,k=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=F.r*H,f+=F.g*H,u+=F.b*H;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],H);C++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const it=P.shadow,V=e.get(P);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(H),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;const it=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,it.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=it.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Y,_++}v++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(F).multiplyScalar(H),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const it=P.shadow,V=e.get(P);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,V.shadowCameraNear=it.camera.near,V.shadowCameraFar=it.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(H),G.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[h]=G,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==h||D.numDirectionalShadows!==T||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==R||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=h,D.numDirectionalShadows=T,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=R,D.numLightProbes=C,n.version=x1++)}function c(l,d){let f=0,u=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let h=0,T=l.length;h<T;h++){const M=l[h];if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function v2(i){const t=new M1(i),e=[],n=[];function r(d){l.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function S1(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new v2(i),t.set(r,[o])):s>=a.length?(o=new v2(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`;function T1(i,t,e){let n=new ja;const r=new At,s=new At,a=new ne,o=new Hh({depthPacking:gc}),c=new Vh,l={},d=e.maxTextureSize,f={[Bn]:Ie,[Ie]:Bn,[Je]:Je},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:y1,fragmentShader:E1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L2;let h=this.type;this.render=function(b,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Fn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=h!==vn&&this.type===vn,k=h===vn&&this.type!==vn;for(let Y=0,G=b.length;Y<G;Y++){const it=b[Y],V=it.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ot=V.getFrameExtents();if(r.multiply(ot),s.copy(V.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ot.x),r.x=s.x*ot.x,V.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ot.y),r.y=s.y*ot.y,V.mapSize.y=s.y)),V.map===null||H===!0||k===!0){const lt=this.type!==vn?{minFilter:Ve,magFilter:Ve}:{};V.map!==null&&V.map.dispose(),V.map=new ni(r.x,r.y,lt),V.map.texture.name=it.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const K=V.getViewportCount();for(let lt=0;lt<K;lt++){const mt=V.getViewport(lt);a.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),F.viewport(a),V.updateMatrices(it,lt),n=V.getFrustum(),_(C,D,V.camera,it,this.type)}V.isPointLightShadow!==!0&&this.type===vn&&T(V,D),V.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,P)};function T(b,C){const D=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ni(r.x,r.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,D,u,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,D,p,v,null)}function M(b,C,D,S){let y=null;const P=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=y.uuid,H=C.uuid;let k=l[F];k===void 0&&(k={},l[F]=k);let Y=k[H];Y===void 0&&(Y=y.clone(),k[H]=Y,C.addEventListener("dispose",R)),y=Y}if(y.visible=C.visible,y.wireframe=C.wireframe,S===vn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:f[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=i.properties.get(y);F.light=D}return y}function _(b,C,D,S,y){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===vn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const H=t.update(b),k=b.material;if(Array.isArray(k)){const Y=H.groups;for(let G=0,it=Y.length;G<it;G++){const V=Y[G],ot=k[V.materialIndex];if(ot&&ot.visible){const K=M(b,ot,S,y);b.onBeforeShadow(i,b,C,D,H,K,V),i.renderBufferDirect(D,null,H,K,b,V),b.onAfterShadow(i,b,C,D,H,K,V)}}}else if(k.visible){const Y=M(b,k,S,y);b.onBeforeShadow(i,b,C,D,H,Y,null),i.renderBufferDirect(D,null,H,Y,b,null),b.onAfterShadow(i,b,C,D,H,Y,null)}}const F=b.children;for(let H=0,k=F.length;H<k;H++)_(F[H],C,D,S,y)}function R(b){b.target.removeEventListener("dispose",R);for(const D in l){const S=l[D],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const b1={[Xs]:Ys,[qs]:Ks,[Zs]:$s,[Di]:js,[Ys]:Xs,[Ks]:qs,[$s]:Zs,[js]:Di};function A1(i,t){function e(){let U=!1;const nt=new ne;let st=null;const xt=new ne(0,0,0,0);return{setMask:function(Q){st!==Q&&!U&&(i.colorMask(Q,Q,Q,Q),st=Q)},setLocked:function(Q){U=Q},setClear:function(Q,j,Mt,Ot,ie){ie===!0&&(Q*=Ot,j*=Ot,Mt*=Ot),nt.set(Q,j,Mt,Ot),xt.equals(nt)===!1&&(i.clearColor(Q,j,Mt,Ot),xt.copy(nt))},reset:function(){U=!1,st=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,st=null,xt=null,Q=null;return{setReversed:function(j){if(nt!==j){const Mt=t.get("EXT_clip_control");j?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),nt=j;const Ot=Q;Q=null,this.setClear(Ot)}},getReversed:function(){return nt},setTest:function(j){j?Z(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(j){st!==j&&!U&&(i.depthMask(j),st=j)},setFunc:function(j){if(nt&&(j=b1[j]),xt!==j){switch(j){case Xs:i.depthFunc(i.NEVER);break;case Ys:i.depthFunc(i.ALWAYS);break;case qs:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case Zs:i.depthFunc(i.EQUAL);break;case js:i.depthFunc(i.GEQUAL);break;case Ks:i.depthFunc(i.GREATER);break;case $s:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=j}},setLocked:function(j){U=j},setClear:function(j){Q!==j&&(nt&&(j=1-j),i.clearDepth(j),Q=j)},reset:function(){U=!1,st=null,xt=null,Q=null,nt=!1}}}function r(){let U=!1,nt=null,st=null,xt=null,Q=null,j=null,Mt=null,Ot=null,ie=null;return{setTest:function(Kt){U||(Kt?Z(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Kt){nt!==Kt&&!U&&(i.stencilMask(Kt),nt=Kt)},setFunc:function(Kt,dn,rn){(st!==Kt||xt!==dn||Q!==rn)&&(i.stencilFunc(Kt,dn,rn),st=Kt,xt=dn,Q=rn)},setOp:function(Kt,dn,rn){(j!==Kt||Mt!==dn||Ot!==rn)&&(i.stencilOp(Kt,dn,rn),j=Kt,Mt=dn,Ot=rn)},setLocked:function(Kt){U=Kt},setClear:function(Kt){ie!==Kt&&(i.clearStencil(Kt),ie=Kt)},reset:function(){U=!1,nt=null,st=null,xt=null,Q=null,j=null,Mt=null,Ot=null,ie=null}}}const s=new e,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,h=null,T=null,M=null,_=null,R=null,b=null,C=new Gt(0,0,0),D=0,S=!1,y=null,P=null,F=null,H=null,k=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,it=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=it>=2);let ot=null,K={};const lt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),It=new ne().fromArray(lt),Yt=new ne().fromArray(mt);function Xt(U,nt,st,xt){const Q=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<st;Mt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(nt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return j}const q={};q[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Di),wt(!1),dt(uo),Z(i.CULL_FACE),Nt(Fn);function Z(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function J(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function ht(U,nt){return f[U]!==nt?(i.bindFramebuffer(U,nt),f[U]=nt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function pt(U,nt){let st=p,xt=!1;if(U){st=u.get(nt),st===void 0&&(st=[],u.set(nt,st));const Q=U.textures;if(st.length!==Q.length||st[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Mt=Q.length;j<Mt;j++)st[j]=i.COLOR_ATTACHMENT0+j;st.length=Q.length,xt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,xt=!0);xt&&i.drawBuffers(st)}function Dt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const kt={[Zn]:i.FUNC_ADD,[kl]:i.FUNC_SUBTRACT,[Gl]:i.FUNC_REVERSE_SUBTRACT};kt[Wl]=i.MIN,kt[Xl]=i.MAX;const w={[Yl]:i.ZERO,[ql]:i.ONE,[Zl]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[tc]:i.SRC_ALPHA_SATURATE,[Jl]:i.DST_COLOR,[Kl]:i.DST_ALPHA,[jl]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[Ql]:i.ONE_MINUS_DST_COLOR,[$l]:i.ONE_MINUS_DST_ALPHA,[ec]:i.CONSTANT_COLOR,[nc]:i.ONE_MINUS_CONSTANT_COLOR,[ic]:i.CONSTANT_ALPHA,[rc]:i.ONE_MINUS_CONSTANT_ALPHA};function Nt(U,nt,st,xt,Q,j,Mt,Ot,ie,Kt){if(U===Fn){v===!0&&(J(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),U!==Vl){if(U!==m||Kt!==S){if((h!==Zn||_!==Zn)&&(i.blendEquation(i.FUNC_ADD),h=Zn,_=Zn),Kt)switch(U){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFunc(i.ONE,i.ONE);break;case po:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case po:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,M=null,R=null,b=null,C.set(0,0,0),D=0,m=U,S=Kt}return}Q=Q||nt,j=j||st,Mt=Mt||xt,(nt!==h||Q!==_)&&(i.blendEquationSeparate(kt[nt],kt[Q]),h=nt,_=Q),(st!==T||xt!==M||j!==R||Mt!==b)&&(i.blendFuncSeparate(w[st],w[xt],w[j],w[Mt]),T=st,M=xt,R=j,b=Mt),(Ot.equals(C)===!1||ie!==D)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ie),C.copy(Ot),D=ie),m=U,S=!1}function Tt(U,nt){U.side===Je?J(i.CULL_FACE):Z(i.CULL_FACE);let st=U.side===Ie;nt&&(st=!st),wt(st),U.blending===Ci&&U.transparent===!1?Nt(Fn):Nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const xt=U.stencilWrite;o.setTest(xt),xt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function dt(U){U!==Bl?(Z(i.CULL_FACE),U!==P&&(U===uo?i.cullFace(i.BACK):U===zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),P=U}function jt(U){U!==F&&(G&&i.lineWidth(U),F=U)}function _t(U,nt,st){U?(Z(i.POLYGON_OFFSET_FILL),(H!==nt||k!==st)&&(i.polygonOffset(nt,st),H=nt,k=st)):J(i.POLYGON_OFFSET_FILL)}function Bt(U){U?Z(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function he(U){U===void 0&&(U=i.TEXTURE0+Y-1),ot!==U&&(i.activeTexture(U),ot=U)}function re(U,nt,st){st===void 0&&(ot===null?st=i.TEXTURE0+Y-1:st=ot);let xt=K[st];xt===void 0&&(xt={type:void 0,texture:void 0},K[st]=xt),(xt.type!==U||xt.texture!==nt)&&(ot!==st&&(i.activeTexture(st),ot=st),i.bindTexture(U,nt||q[U]),xt.type=U,xt.texture=nt)}function A(){const U=K[ot];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){It.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),It.copy(U))}function Lt(U){Yt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Yt.copy(U))}function Et(U,nt){let st=l.get(nt);st===void 0&&(st=new WeakMap,l.set(nt,st));let xt=st.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(nt,U.name),st.set(U,xt))}function ct(U,nt){const xt=l.get(nt).get(U);c.get(nt)!==xt&&(i.uniformBlockBinding(nt,xt,U.__bindingPointIndex),c.set(nt,xt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ot=null,K={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,h=null,T=null,M=null,_=null,R=null,b=null,C=new Gt(0,0,0),D=0,S=!1,y=null,P=null,F=null,H=null,k=null,It.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:J,bindFramebuffer:ht,drawBuffers:pt,useProgram:Dt,setBlending:Nt,setMaterial:Tt,setFlipSided:wt,setCullFace:dt,setLineWidth:jt,setPolygonOffset:_t,setScissorTest:Bt,activeTexture:he,bindTexture:re,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:yt,texImage3D:et,updateUBOMapping:Et,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:St,texSubImage2D:X,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:bt,scissor:ft,viewport:Lt,reset:zt}}function w1(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):$r("canvas")}function v(A,x,O){let X=1;const $=re(A);if(($.width>O||$.height>O)&&(X=O/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const W=Math.floor(X*$.width),bt=Math.floor(X*$.height);f===void 0&&(f=g(W,bt));const rt=x?g(W,bt):f;return rt.width=W,rt.height=bt,rt.getContext("2d").drawImage(A,0,0,W,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+bt+")."),rt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function m(A){return A.generateMipmaps}function h(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,x,O,X,$=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=x;if(x===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),x===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){const bt=$?jr:Zt.getTransfer(X);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=bt===Qt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(A,x){let O;return A?x===null||x===ti||x===tr?O=i.DEPTH24_STENCIL8:x===cn?O=i.DEPTH32F_STENCIL8:x===Qi&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===tr?O=i.DEPTH_COMPONENT24:x===cn?O=i.DEPTH_COMPONENT32F:x===Qi&&(O=i.DEPTH_COMPONENT16),O}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ve&&A.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function b(A){const x=A.target;x.removeEventListener("dispose",b),D(x),x.isVideoTexture&&d.delete(x)}function C(A){const x=A.target;x.removeEventListener("dispose",C),y(x)}function D(A){const x=n.get(A);if(x.__webglInit===void 0)return;const O=A.source,X=u.get(O);if(X){const $=X[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(A),Object.keys(X).length===0&&u.delete(O)}n.remove(A)}function S(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const O=A.source,X=u.get(O);delete X[x.__cacheKey],a.memory.textures--}function y(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let $=0;$<x.__webglFramebuffer[X].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[X][$]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=A.textures;for(let X=0,$=O.length;X<$;X++){const W=n.get(O[X]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(O[X])}n.remove(A)}let P=0;function F(){P=0}function H(){const A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function k(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Y(A,x){const O=n.get(A);if(A.isVideoTexture&&Bt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,A,x);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function G(A,x){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){q(O,A,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function it(A,x){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){q(O,A,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function V(A,x){const O=n.get(A);if(A.version>0&&O.__version!==A.version){Z(O,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}const ot={[ta]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},K={[Ve]:i.NEAREST,[pc]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ss]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},lt={[xc]:i.NEVER,[Tc]:i.ALWAYS,[vc]:i.LESS,[V2]:i.LEQUAL,[Mc]:i.EQUAL,[Ec]:i.GEQUAL,[Sc]:i.GREATER,[yc]:i.NOTEQUAL};function mt(A,x){if(x.type===cn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===ss||x.magFilter===fr||x.magFilter===Jn||x.minFilter===ln||x.minFilter===ss||x.minFilter===fr||x.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ot[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ot[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ot[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,K[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,K[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ve||x.minFilter!==fr&&x.minFilter!==Jn||x.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function It(A,x){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",b));const X=x.source;let $=u.get(X);$===void 0&&($={},u.set(X,$));const W=k(x);if(W!==A.__cacheKey){$[W]===void 0&&($[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[W].usedTimes++;const bt=$[A.__cacheKey];bt!==void 0&&($[A.__cacheKey].usedTimes--,bt.usedTimes===0&&S(x)),A.__cacheKey=W,A.__webglTexture=$[W].texture}return O}function Yt(A,x,O){return Math.floor(Math.floor(A/O)/x)}function Xt(A,x,O,X){const W=A.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,X,x.data);else{W.sort((et,ft)=>et.start-ft.start);let bt=0;for(let et=1;et<W.length;et++){const ft=W[bt],Lt=W[et],Et=ft.start+ft.count,ct=Yt(Lt.start,x.width,4),zt=Yt(ft.start,x.width,4);Lt.start<=Et+1&&ct===zt&&Yt(Lt.start+Lt.count-1,x.width,4)===ct?ft.count=Math.max(ft.count,Lt.start+Lt.count-ft.start):(++bt,W[bt]=Lt)}W.length=bt+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let et=0,ft=W.length;et<ft;et++){const Lt=W[et],Et=Math.floor(Lt.start/4),ct=Math.ceil(Lt.count/4),zt=Et%x.width,U=Math.floor(Et/x.width),nt=ct,st=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,zt,U,nt,st,O,X,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function q(A,x,O){let X=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=i.TEXTURE_3D);const $=It(A,x),W=x.source;e.bindTexture(X,A.__webglTexture,i.TEXTURE0+O);const bt=n.get(W);if(W.version!==bt.__version||$===!0){e.activeTexture(i.TEXTURE0+O);const rt=Zt.getPrimaries(Zt.workingColorSpace),St=x.colorSpace===Un?null:Zt.getPrimaries(x.colorSpace),yt=x.colorSpace===Un||rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let et=v(x.image,!1,r.maxTextureSize);et=he(x,et);const ft=s.convert(x.format,x.colorSpace),Lt=s.convert(x.type);let Et=M(x.internalFormat,ft,Lt,x.colorSpace,x.isVideoTexture);mt(X,x);let ct;const zt=x.mipmaps,U=x.isVideoTexture!==!0,nt=bt.__version===void 0||$===!0,st=W.dataReady,xt=R(x,et);if(x.isDepthTexture)Et=_(x.format===nr,x.type),nt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Et,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Et,et.width,et.height,0,ft,Lt,null));else if(x.isDataTexture)if(zt.length>0){U&&nt&&e.texStorage2D(i.TEXTURE_2D,xt,Et,zt[0].width,zt[0].height);for(let Q=0,j=zt.length;Q<j;Q++)ct=zt[Q],U?st&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ct.width,ct.height,ft,Lt,ct.data):e.texImage2D(i.TEXTURE_2D,Q,Et,ct.width,ct.height,0,ft,Lt,ct.data);x.generateMipmaps=!1}else U?(nt&&e.texStorage2D(i.TEXTURE_2D,xt,Et,et.width,et.height),st&&Xt(x,et,ft,Lt)):e.texImage2D(i.TEXTURE_2D,0,Et,et.width,et.height,0,ft,Lt,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,zt[0].width,zt[0].height,et.depth);for(let Q=0,j=zt.length;Q<j;Q++)if(ct=zt[Q],x.format!==en)if(ft!==null)if(U){if(st)if(x.layerUpdates.size>0){const Mt=jo(ct.width,ct.height,x.format,x.type);for(const Ot of x.layerUpdates){const ie=ct.data.subarray(Ot*Mt/ct.data.BYTES_PER_ELEMENT,(Ot+1)*Mt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ot,ct.width,ct.height,1,ft,ie)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,et.depth,ft,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Et,ct.width,ct.height,et.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,et.depth,ft,Lt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Et,ct.width,ct.height,et.depth,0,ft,Lt,ct.data)}else{U&&nt&&e.texStorage2D(i.TEXTURE_2D,xt,Et,zt[0].width,zt[0].height);for(let Q=0,j=zt.length;Q<j;Q++)ct=zt[Q],x.format!==en?ft!==null?U?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ct.width,ct.height,ft,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Et,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?st&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ct.width,ct.height,ft,Lt,ct.data):e.texImage2D(i.TEXTURE_2D,Q,Et,ct.width,ct.height,0,ft,Lt,ct.data)}else if(x.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,et.width,et.height,et.depth),st)if(x.layerUpdates.size>0){const Q=jo(et.width,et.height,x.format,x.type);for(const j of x.layerUpdates){const Mt=et.data.subarray(j*Q/et.data.BYTES_PER_ELEMENT,(j+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,ft,Lt,Mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,Lt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,et.width,et.height,et.depth,0,ft,Lt,et.data);else if(x.isData3DTexture)U?(nt&&e.texStorage3D(i.TEXTURE_3D,xt,Et,et.width,et.height,et.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,Lt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Et,et.width,et.height,et.depth,0,ft,Lt,et.data);else if(x.isFramebufferTexture){if(nt)if(U)e.texStorage2D(i.TEXTURE_2D,xt,Et,et.width,et.height);else{let Q=et.width,j=et.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Et,Q,j,0,ft,Lt,null),Q>>=1,j>>=1}}else if(zt.length>0){if(U&&nt){const Q=re(zt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Et,Q.width,Q.height)}for(let Q=0,j=zt.length;Q<j;Q++)ct=zt[Q],U?st&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ft,Lt,ct):e.texImage2D(i.TEXTURE_2D,Q,Et,ft,Lt,ct);x.generateMipmaps=!1}else if(U){if(nt){const Q=re(et);e.texStorage2D(i.TEXTURE_2D,xt,Et,Q.width,Q.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Lt,et)}else e.texImage2D(i.TEXTURE_2D,0,Et,ft,Lt,et);m(x)&&h(X),bt.__version=W.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Z(A,x,O){if(x.image.length!==6)return;const X=It(A,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const W=n.get($);if($.version!==W.__version||X===!0){e.activeTexture(i.TEXTURE0+O);const bt=Zt.getPrimaries(Zt.workingColorSpace),rt=x.colorSpace===Un?null:Zt.getPrimaries(x.colorSpace),St=x.colorSpace===Un||bt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const yt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!yt&&!et?ft[j]=v(x.image[j],!0,r.maxCubemapSize):ft[j]=et?x.image[j].image:x.image[j],ft[j]=he(x,ft[j]);const Lt=ft[0],Et=s.convert(x.format,x.colorSpace),ct=s.convert(x.type),zt=M(x.internalFormat,Et,ct,x.colorSpace),U=x.isVideoTexture!==!0,nt=W.__version===void 0||X===!0,st=$.dataReady;let xt=R(x,Lt);mt(i.TEXTURE_CUBE_MAP,x);let Q;if(yt){U&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,zt,Lt.width,Lt.height);for(let j=0;j<6;j++){Q=ft[j].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){const Ot=Q[Mt];x.format!==en?Et!==null?U?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,Ot.width,Ot.height,Et,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,Ot.width,Ot.height,Et,ct,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,zt,Ot.width,Ot.height,0,Et,ct,Ot.data)}}}else{if(Q=x.mipmaps,U&&nt){Q.length>0&&xt++;const j=re(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,zt,j.width,j.height)}for(let j=0;j<6;j++)if(et){U?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Et,ct,ft[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,ft[j].width,ft[j].height,0,Et,ct,ft[j].data);for(let Mt=0;Mt<Q.length;Mt++){const ie=Q[Mt].image[j].image;U?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,ie.width,ie.height,Et,ct,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,zt,ie.width,ie.height,0,Et,ct,ie.data)}}else{U?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ct,ft[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,Et,ct,ft[j]);for(let Mt=0;Mt<Q.length;Mt++){const Ot=Q[Mt];U?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,Et,ct,Ot.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,zt,Et,ct,Ot.image[j])}}}m(x)&&h(i.TEXTURE_CUBE_MAP),W.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function J(A,x,O,X,$,W){const bt=s.convert(O.format,O.colorSpace),rt=s.convert(O.type),St=M(O.internalFormat,bt,rt,O.colorSpace),yt=n.get(x),et=n.get(O);if(et.__renderTarget=x,!yt.__hasExternalTextures){const ft=Math.max(1,x.width>>W),Lt=Math.max(1,x.height>>W);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,W,St,ft,Lt,x.depth,0,bt,rt,null):e.texImage2D($,W,St,ft,Lt,0,bt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,$,et.__webglTexture,0,jt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,$,et.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const X=x.depthTexture,$=X&&X.isDepthTexture?X.type:null,W=_(x.stencilBuffer,$),bt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=jt(x);_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,W,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,A)}else{const X=x.textures;for(let $=0;$<X.length;$++){const W=X[$],bt=s.convert(W.format,W.colorSpace),rt=s.convert(W.type),St=M(W.internalFormat,bt,rt,W.colorSpace),yt=jt(x);O&&_t(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,St,x.width,x.height):_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,St,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,St,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);const $=X.__webglTexture,W=jt(x);if(x.depthTexture.format===er)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===nr)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Dt(A){const x=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const X=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){const $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=X}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const X=A.texture.mipmaps;X&&X.length>0?pt(x.__webglFramebuffer[0],A):pt(x.__webglFramebuffer,A)}else if(O){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=i.createRenderbuffer(),ht(x.__webglDepthbuffer[X],A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}else{const X=A.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ht(x.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(A,x,O){const X=n.get(A);x!==void 0&&J(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Dt(A)}function w(A){const x=A.texture,O=n.get(A),X=n.get(x);A.addEventListener("dispose",C);const $=A.textures,W=A.isWebGLCubeRenderTarget===!0,bt=$.length>1;if(bt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=x.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let St=0;St<x.mipmaps.length;St++)O.__webglFramebuffer[rt][St]=i.createFramebuffer()}else O.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)O.__webglFramebuffer[rt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(bt)for(let rt=0,St=$.length;rt<St;rt++){const yt=n.get($[rt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_t(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){const St=$[rt];O.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);const yt=s.convert(St.format,St.colorSpace),et=s.convert(St.type),ft=M(St.internalFormat,yt,et,St.colorSpace,A.isXRRenderTarget===!0),Lt=jt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ft,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),mt(i.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)J(O.__webglFramebuffer[rt][St],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else J(O.__webglFramebuffer[rt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(x)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let rt=0,St=$.length;rt<St;rt++){const yt=$[rt],et=n.get(yt);let ft=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),mt(ft,yt),J(O.__webglFramebuffer,A,yt,i.COLOR_ATTACHMENT0+rt,ft,0),m(yt)&&h(ft)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,X.__webglTexture),mt(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)J(O.__webglFramebuffer[St],A,x,i.COLOR_ATTACHMENT0,rt,St);else J(O.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,rt,0);m(x)&&h(rt),e.unbindTexture()}A.depthBuffer&&Dt(A)}function Nt(A){const x=A.textures;for(let O=0,X=x.length;O<X;O++){const $=x[O];if(m($)){const W=T(A),bt=n.get($).__webglTexture;e.bindTexture(W,bt),h(W),e.unbindTexture()}}}const Tt=[],wt=[];function dt(A){if(A.samples>0){if(_t(A)===!1){const x=A.textures,O=A.width,X=A.height;let $=i.COLOR_BUFFER_BIT;const W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(A),rt=x.length>1;if(rt)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const St=A.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);const et=n.get(x[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,$,i.NEAREST),c===!0&&(Tt.length=0,wt.length=0,Tt.push(i.COLOR_ATTACHMENT0+yt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Tt.push(W),wt.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);const et=n.get(x[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function jt(A){return Math.min(r.maxSamples,A.samples)}function _t(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Bt(A){const x=a.render.frame;d.get(A)!==x&&(d.set(A,x),A.update())}function he(A,x){const O=A.colorSpace,X=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Ii&&O!==Un&&(Zt.getTransfer(O)===Qt?(X!==en||$!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=it,this.setTextureCube=V,this.rebindTextures=kt,this.setupRenderTarget=w,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=_t}function R1(i,t){function e(n,r=Un){let s;const a=Zt.getTransfer(r);if(n===un)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===F2)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===O2)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===I2)return i.BYTE;if(n===N2)return i.SHORT;if(n===Qi)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===B2)return i.ALPHA;if(n===z2)return i.RGB;if(n===en)return i.RGBA;if(n===er)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Va)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===H2)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===Yr)if(a===Qt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===ra||n===sa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===oa||n===la)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===aa||n===oa)return a===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===la)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===Sa||n===ya)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ca)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ga)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ta||n===ba)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ea)return a===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===wa||n===Ra||n===Ca)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Aa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`;class D1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Q2(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:C1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L1 extends ri{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,f=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new D1,h={},T=e.getContextAttributes();let M=null,_=null;const R=[],b=[],C=new At;let D=null;const S=new $e;S.viewport=new ne;const y=new $e;y.viewport=new ne;const P=[S,y],F=new qh;let H=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=R[q];return Z===void 0&&(Z=new As,R[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=R[q];return Z===void 0&&(Z=new As,R[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=R[q];return Z===void 0&&(Z=new As,R[q]=Z),Z.getHandSpace()};function Y(q){const Z=b.indexOf(q.inputSource);if(Z===-1)return;const J=R[Z];J!==void 0&&(J.update(q.inputSource,q.frame,l||a),J.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",it);for(let q=0;q<R.length;q++){const Z=b[q];Z!==null&&(b[q]=null,R[q].disconnect(Z))}H=null,k=null,m.reset();for(const q in h)delete h[q];t.setRenderTarget(M),p=null,u=null,f=null,r=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",G),r.addEventListener("inputsourceschange",it),T.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ht=null,pt=null;T.depth&&(pt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=T.stencil?nr:er,ht=T.stencil?tr:ti);const Dt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Dt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ni(u.textureWidth,u.textureHeight,{format:en,type:un,depthTexture:new J2(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const J={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ni(p.framebufferWidth,p.framebufferHeight,{format:en,type:un,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Xt.setContext(r),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(q){for(let Z=0;Z<q.removed.length;Z++){const J=q.removed[Z],ht=b.indexOf(J);ht>=0&&(b[ht]=null,R[ht].disconnect(J))}for(let Z=0;Z<q.added.length;Z++){const J=q.added[Z];let ht=b.indexOf(J);if(ht===-1){for(let Dt=0;Dt<R.length;Dt++)if(Dt>=b.length){b.push(J),ht=Dt;break}else if(b[Dt]===null){b[Dt]=J,ht=Dt;break}if(ht===-1)break}const pt=R[ht];pt&&pt.connect(J)}}const V=new L,ot=new L;function K(q,Z,J){V.setFromMatrixPosition(Z.matrixWorld),ot.setFromMatrixPosition(J.matrixWorld);const ht=V.distanceTo(ot),pt=Z.projectionMatrix.elements,Dt=J.projectionMatrix.elements,kt=pt[14]/(pt[10]-1),w=pt[14]/(pt[10]+1),Nt=(pt[9]+1)/pt[5],Tt=(pt[9]-1)/pt[5],wt=(pt[8]-1)/pt[0],dt=(Dt[8]+1)/Dt[0],jt=kt*wt,_t=kt*dt,Bt=ht/(-wt+dt),he=Bt*-wt;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(Bt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),pt[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const re=kt+Bt,A=w+Bt,x=jt-he,O=_t+(ht-he),X=Nt*w/A*re,$=Tt*w/A*re;q.projectionMatrix.makePerspective(x,O,X,$,re,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function lt(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Z=q.near,J=q.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(J=m.depthFar)),F.near=y.near=S.near=Z,F.far=y.far=S.far=J,(H!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,k=F.far),F.layers.mask=q.layers.mask|6,S.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;const ht=q.parent,pt=F.cameras;lt(F,ht);for(let Dt=0;Dt<pt.length;Dt++)lt(pt[Dt],ht);pt.length===2?K(F,S,y):F.projectionMatrix.copy(S.projectionMatrix),mt(q,F,ht)};function mt(q,Z,J){J===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(J.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return h[q]};let It=null;function Yt(q,Z){if(d=Z.getViewerPose(l||a),g=Z,d!==null){const J=d.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ht=!1;J.length!==F.cameras.length&&(F.cameras.length=0,ht=!0);for(let w=0;w<J.length;w++){const Nt=J[w];let Tt=null;if(p!==null)Tt=p.getViewport(Nt);else{const dt=f.getViewSubImage(u,Nt);Tt=dt.viewport,w===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let wt=P[w];wt===void 0&&(wt=new $e,wt.layers.enable(w),wt.viewport=new ne,P[w]=wt),wt.matrix.fromArray(Nt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Nt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),w===0&&(F.matrix.copy(wt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ht===!0&&F.cameras.push(wt)}const pt=r.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const w=f.getDepthInformation(J[0]);w&&w.isValid&&w.texture&&m.init(w,r.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let w=0;w<J.length;w++){const Nt=J[w].camera;if(Nt){let Tt=h[Nt];Tt||(Tt=new Q2,h[Nt]=Tt);const wt=f.getCameraImage(Nt);Tt.sourceTexture=wt}}}}for(let J=0;J<R.length;J++){const ht=b[J],pt=R[J];ht!==null&&pt!==void 0&&pt.update(ht,Z,l||a)}It&&It(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Xt=new sl;Xt.setAnimationLoop(Yt),this.setAnimationLoop=function(q){It=q},this.dispose=function(){}}}const Yn=new nn,U1=new ae;function I1(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,j2(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,T,M,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),d(m,h)):h.isMeshStandardMaterial?(s(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,_)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,T,M):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ie&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ie&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const T=t.get(h),M=T.envMap,_=T.envMapRotation;M&&(m.envMap.value=M,Yn.copy(_),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(Yn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,T,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*T,m.scale.value=M*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,T){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ie&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const T=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function N1(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,M){const _=M.program;n.uniformBlockBinding(T,_)}function l(T,M){let _=r[T.id];_===void 0&&(g(T),_=d(T),r[T.id]=_,T.addEventListener("dispose",m));const R=M.program;n.updateUBOMapping(T,R);const b=t.render.frame;s[T.id]!==b&&(u(T),s[T.id]=b)}function d(T){const M=f();T.__bindingPointIndex=M;const _=i.createBuffer(),R=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const M=r[T.id],_=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,C=_.length;b<C;b++){const D=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,y=D.length;S<y;S++){const P=D[S];if(p(P,b,S,R)===!0){const F=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let Y=0;Y<H.length;Y++){const G=H[Y],it=v(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+k,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,k),k+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,M,_,R){const b=T.value,C=M+"_"+_;if(R[C]===void 0)return typeof b=="number"||typeof b=="boolean"?R[C]=b:R[C]=b.clone(),!0;{const D=R[C];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return R[C]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(T){const M=T.uniforms;let _=0;const R=16;for(let C=0,D=M.length;C<D;C++){const S=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,P=S.length;y<P;y++){const F=S[y],H=Array.isArray(F.value)?F.value:[F.value];for(let k=0,Y=H.length;k<Y;k++){const G=H[k],it=v(G),V=_%R,ot=V%it.boundary,K=V+ot;_+=ot,K!==0&&R-K<it.storage&&(_+=R-K),F.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=it.storage}}}const b=_%R;return b>0&&(_+=R-b),T.__size=_,T.__cache={},this}function v(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){const M=T.target;M.removeEventListener("dispose",m);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const T in r)i.deleteBuffer(r[T]);a=[],r={},s={}}return{bind:c,update:l,dispose:h}}class F1{constructor(t={}){const{canvas:e=Vc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,h=null;const T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let R=!1;this._outputColorSpace=He;let b=0,C=0,D=null,S=-1,y=null;const P=new ne,F=new ne;let H=null;const k=new Gt(0);let Y=0,G=e.width,it=e.height,V=1,ot=null,K=null;const lt=new ne(0,0,G,it),mt=new ne(0,0,G,it);let It=!1;const Yt=new ja;let Xt=!1,q=!1;const Z=new ae,J=new L,ht=new ne,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function kt(){return D===null?V:1}let w=n;function Nt(E,I){return e.getContext(E,I)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),w===null){const I="webgl2";if(w=Nt(I,E),w===null)throw Nt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Tt,wt,dt,jt,_t,Bt,he,re,A,x,O,X,$,W,bt,rt,St,yt,et,ft,Lt,Et,ct,zt;function U(){Tt=new Yf(w),Tt.init(),Et=new R1(w,Tt),wt=new zf(w,Tt,t,Et),dt=new A1(w,Tt),wt.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),jt=new jf(w),_t=new d1,Bt=new w1(w,Tt,dt,_t,wt,Et,jt),he=new Vf(_),re=new Xf(_),A=new t3(w),ct=new Of(w,A),x=new qf(w,A,jt,ct),O=new $f(w,x,A,jt),et=new Kf(w,wt,Bt),rt=new Hf(_t),X=new f1(_,he,re,Tt,wt,ct,rt),$=new I1(_,_t),W=new m1,bt=new S1(Tt),yt=new Ff(_,he,re,dt,O,p,c),St=new T1(_,O,wt),zt=new N1(w,jt,wt,dt),ft=new Bf(w,Tt,jt),Lt=new Zf(w,Tt,jt),jt.programs=X.programs,_.capabilities=wt,_.extensions=Tt,_.properties=_t,_.renderLists=W,_.shadowMap=St,_.state=dt,_.info=jt}U();const nt=new L1(_,w);this.xr=nt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(G,it,!1))},this.getSize=function(E){return E.set(G,it)},this.setSize=function(E,I,B=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,it=I,e.width=Math.floor(E*V),e.height=Math.floor(I*V),B===!0&&(e.style.width=E+"px",e.style.height=I+"px"),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(G*V,it*V).floor()},this.setDrawingBufferSize=function(E,I,B){G=E,it=I,V=B,e.width=Math.floor(E*B),e.height=Math.floor(I*B),this.setViewport(0,0,E,I)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,I,B,z){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,I,B,z),dt.viewport(P.copy(lt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(mt)},this.setScissor=function(E,I,B,z){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,I,B,z),dt.scissor(F.copy(mt).multiplyScalar(V).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(E){dt.setScissorTest(It=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,B=!0){let z=0;if(E){let N=!1;if(D!==null){const tt=D.texture.format;N=tt===Wa||tt===Ga||tt===ka}if(N){const tt=D.texture.type,ut=tt===un||tt===ti||tt===Qi||tt===tr||tt===za||tt===Ha,vt=yt.getClearColor(),gt=yt.getClearAlpha(),Pt=vt.r,Ut=vt.g,Rt=vt.b;ut?(g[0]=Pt,g[1]=Ut,g[2]=Rt,g[3]=gt,w.clearBufferuiv(w.COLOR,0,g)):(v[0]=Pt,v[1]=Ut,v[2]=Rt,v[3]=gt,w.clearBufferiv(w.COLOR,0,v))}else z|=w.COLOR_BUFFER_BIT}I&&(z|=w.DEPTH_BUFFER_BIT),B&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),yt.dispose(),W.dispose(),bt.dispose(),_t.dispose(),he.dispose(),re.dispose(),O.dispose(),ct.dispose(),zt.dispose(),X.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",rn),nt.removeEventListener("sessionend",ro),zn.stop()};function st(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=jt.autoReset,I=St.enabled,B=St.autoUpdate,z=St.needsUpdate,N=St.type;U(),jt.autoReset=E,St.enabled=I,St.autoUpdate=B,St.needsUpdate=z,St.type=N}function Q(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){const I=E.target;I.removeEventListener("dispose",j),Mt(I)}function Mt(E){Ot(E),_t.remove(E)}function Ot(E){const I=_t.get(E).programs;I!==void 0&&(I.forEach(function(B){X.releaseProgram(B)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,B,z,N,tt){I===null&&(I=pt);const ut=N.isMesh&&N.matrixWorld.determinant()<0,vt=ml(E,I,B,z,N);dt.setMaterial(z,ut);let gt=B.index,Pt=1;if(z.wireframe===!0){if(gt=x.getWireframeAttribute(B),gt===void 0)return;Pt=2}const Ut=B.drawRange,Rt=B.attributes.position;let Wt=Ut.start*Pt,Jt=(Ut.start+Ut.count)*Pt;tt!==null&&(Wt=Math.max(Wt,tt.start*Pt),Jt=Math.min(Jt,(tt.start+tt.count)*Pt)),gt!==null?(Wt=Math.max(Wt,0),Jt=Math.min(Jt,gt.count)):Rt!=null&&(Wt=Math.max(Wt,0),Jt=Math.min(Jt,Rt.count));const ue=Jt-Wt;if(ue<0||ue===1/0)return;ct.setup(N,z,vt,B,gt);let se,ee=ft;if(gt!==null&&(se=A.get(gt),ee=Lt,ee.setIndex(se)),N.isMesh)z.wireframe===!0?(dt.setLineWidth(z.wireframeLinewidth*kt()),ee.setMode(w.LINES)):ee.setMode(w.TRIANGLES);else if(N.isLine){let Ct=z.linewidth;Ct===void 0&&(Ct=1),dt.setLineWidth(Ct*kt()),N.isLineSegments?ee.setMode(w.LINES):N.isLineLoop?ee.setMode(w.LINE_LOOP):ee.setMode(w.LINE_STRIP)}else N.isPoints?ee.setMode(w.POINTS):N.isSprite&&ee.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))ee.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ct=N._multiDrawStarts,oe=N._multiDrawCounts,qt=N._multiDrawCount,Fe=gt?A.get(gt).bytesPerElement:1,ai=_t.get(z).currentProgram.getUniforms();for(let Oe=0;Oe<qt;Oe++)ai.setValue(w,"_gl_DrawID",Oe),ee.render(Ct[Oe]/Fe,oe[Oe])}else if(N.isInstancedMesh)ee.renderInstances(Wt,ue,N.count);else if(B.isInstancedBufferGeometry){const Ct=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,oe=Math.min(B.instanceCount,Ct);ee.renderInstances(Wt,ue,oe)}else ee.render(Wt,ue)};function ie(E,I,B){E.transparent===!0&&E.side===Je&&E.forceSinglePass===!1?(E.side=Ie,E.needsUpdate=!0,ur(E,I,B),E.side=Bn,E.needsUpdate=!0,ur(E,I,B),E.side=Je):ur(E,I,B)}this.compile=function(E,I,B=null){B===null&&(B=E),h=bt.get(B),h.init(I),M.push(h),B.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),E!==B&&E.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();const z=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let ut=0;ut<tt.length;ut++){const vt=tt[ut];ie(vt,B,N),z.add(vt)}else ie(tt,B,N),z.add(tt)}),h=M.pop(),z},this.compileAsync=function(E,I,B=null){const z=this.compile(E,I,B);return new Promise(N=>{function tt(){if(z.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&z.delete(ut)}),z.size===0){N(E);return}setTimeout(tt,10)}Tt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Kt=null;function dn(E){Kt&&Kt(E)}function rn(){zn.stop()}function ro(){zn.start()}const zn=new sl;zn.setAnimationLoop(dn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(E){Kt=E,nt.setAnimationLoop(E),E===null?zn.stop():zn.start()},nt.addEventListener("sessionstart",rn),nt.addEventListener("sessionend",ro),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,I,D),h=bt.get(E,M.length),h.init(I),M.push(h),Z.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Yt.setFromProjectionMatrix(Z,hn,I.reversedDepth),q=this.localClippingEnabled,Xt=rt.init(this.clippingPlanes,q),m=W.get(E,T.length),m.init(),T.push(m),nt.enabled===!0&&nt.isPresenting===!0){const tt=_.xr.getDepthSensingMesh();tt!==null&&ns(tt,I,-1/0,_.sortObjects)}ns(E,I,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,K),Dt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Dt&&yt.addToRenderList(m,E),this.info.render.frame++,Xt===!0&&rt.beginShadows();const B=h.state.shadowsArray;St.render(B,E,I),Xt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,N=m.transmissive;if(h.setupLights(),I.isArrayCamera){const tt=I.cameras;if(N.length>0)for(let ut=0,vt=tt.length;ut<vt;ut++){const gt=tt[ut];ao(z,N,E,gt)}Dt&&yt.render(E);for(let ut=0,vt=tt.length;ut<vt;ut++){const gt=tt[ut];so(m,E,gt,gt.viewport)}}else N.length>0&&ao(z,N,E,I),Dt&&yt.render(E),so(m,E,I);D!==null&&C===0&&(Bt.updateMultisampleRenderTarget(D),Bt.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,I),ct.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(h=M[M.length-1],Xt===!0&&rt.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ns(E,I,B,z){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Yt.intersectsSprite(E)){z&&ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const ut=O.update(E),vt=E.material;vt.visible&&m.push(E,ut,vt,B,ht.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Yt.intersectsObject(E))){const ut=O.update(E),vt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ht.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),ht.copy(ut.boundingSphere.center)),ht.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(vt)){const gt=ut.groups;for(let Pt=0,Ut=gt.length;Pt<Ut;Pt++){const Rt=gt[Pt],Wt=vt[Rt.materialIndex];Wt&&Wt.visible&&m.push(E,ut,Wt,B,ht.z,Rt)}}else vt.visible&&m.push(E,ut,vt,B,ht.z,null)}}const tt=E.children;for(let ut=0,vt=tt.length;ut<vt;ut++)ns(tt[ut],I,B,z)}function so(E,I,B,z){const N=E.opaque,tt=E.transmissive,ut=E.transparent;h.setupLightsView(B),Xt===!0&&rt.setGlobalState(_.clippingPlanes,B),z&&dt.viewport(P.copy(z)),N.length>0&&hr(N,I,B),tt.length>0&&hr(tt,I,B),ut.length>0&&hr(ut,I,B),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ao(E,I,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[z.id]===void 0&&(h.state.transmissionRenderTarget[z.id]=new ni(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?lr:un,minFilter:Jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const tt=h.state.transmissionRenderTarget[z.id],ut=z.viewport||P;tt.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);const vt=_.getRenderTarget(),gt=_.getActiveCubeFace(),Pt=_.getActiveMipmapLevel();_.setRenderTarget(tt),_.getClearColor(k),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Dt&&yt.render(B);const Ut=_.toneMapping;_.toneMapping=On;const Rt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),h.setupLightsView(z),Xt===!0&&rt.setGlobalState(_.clippingPlanes,z),hr(E,B,z),Bt.updateMultisampleRenderTarget(tt),Bt.updateRenderTargetMipmap(tt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Jt=0,ue=I.length;Jt<ue;Jt++){const se=I[Jt],ee=se.object,Ct=se.geometry,oe=se.material,qt=se.group;if(oe.side===Je&&ee.layers.test(z.layers)){const Fe=oe.side;oe.side=Ie,oe.needsUpdate=!0,oo(ee,B,z,Ct,oe,qt),oe.side=Fe,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(Bt.updateMultisampleRenderTarget(tt),Bt.updateRenderTargetMipmap(tt))}_.setRenderTarget(vt,gt,Pt),_.setClearColor(k,Y),Rt!==void 0&&(z.viewport=Rt),_.toneMapping=Ut}function hr(E,I,B){const z=I.isScene===!0?I.overrideMaterial:null;for(let N=0,tt=E.length;N<tt;N++){const ut=E[N],vt=ut.object,gt=ut.geometry,Pt=ut.group;let Ut=ut.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),vt.layers.test(B.layers)&&oo(vt,I,B,gt,Ut,Pt)}}function oo(E,I,B,z,N,tt){E.onBeforeRender(_,I,B,z,N,tt),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,I,B,z,E,tt),N.transparent===!0&&N.side===Je&&N.forceSinglePass===!1?(N.side=Ie,N.needsUpdate=!0,_.renderBufferDirect(B,I,z,N,E,tt),N.side=Bn,N.needsUpdate=!0,_.renderBufferDirect(B,I,z,N,E,tt),N.side=Je):_.renderBufferDirect(B,I,z,N,E,tt),E.onAfterRender(_,I,B,z,N,tt)}function ur(E,I,B){I.isScene!==!0&&(I=pt);const z=_t.get(E),N=h.state.lights,tt=h.state.shadowsArray,ut=N.state.version,vt=X.getParameters(E,N.state,tt,I,B),gt=X.getProgramCacheKey(vt);let Pt=z.programs;z.environment=E.isMeshStandardMaterial?I.environment:null,z.fog=I.fog,z.envMap=(E.isMeshStandardMaterial?re:he).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",j),Pt=new Map,z.programs=Pt);let Ut=Pt.get(gt);if(Ut!==void 0){if(z.currentProgram===Ut&&z.lightsStateVersion===ut)return co(E,vt),Ut}else vt.uniforms=X.getUniforms(E),E.onBeforeCompile(vt,_),Ut=X.acquireProgram(vt,gt),Pt.set(gt,Ut),z.uniforms=vt.uniforms;const Rt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),co(E,vt),z.needsLights=_l(E),z.lightsStateVersion=ut,z.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ut,z.uniformsList=null,Ut}function lo(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=qr.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function co(E,I){const B=_t.get(E);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function ml(E,I,B,z,N){I.isScene!==!0&&(I=pt),Bt.resetTextureUnits();const tt=I.fog,ut=z.isMeshStandardMaterial?I.environment:null,vt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ii,gt=(z.isMeshStandardMaterial?re:he).get(z.envMap||ut),Pt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!B.morphAttributes.position,Wt=!!B.morphAttributes.normal,Jt=!!B.morphAttributes.color;let ue=On;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ue=_.toneMapping);const se=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ee=se!==void 0?se.length:0,Ct=_t.get(z),oe=h.state.lights;if(Xt===!0&&(q===!0||E!==y)){const Re=E===y&&z.id===S;rt.setState(z,E,Re)}let qt=!1;z.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==oe.state.version||Ct.outputColorSpace!==vt||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==gt||z.fog===!0&&Ct.fog!==tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Rt||Ct.morphNormals!==Wt||Ct.morphColors!==Jt||Ct.toneMapping!==ue||Ct.morphTargetsCount!==ee)&&(qt=!0):(qt=!0,Ct.__version=z.version);let Fe=Ct.currentProgram;qt===!0&&(Fe=ur(z,I,N));let ai=!1,Oe=!1,Vi=!1;const le=Fe.getUniforms(),ke=Ct.uniforms;if(dt.useProgram(Fe.program)&&(ai=!0,Oe=!0,Vi=!0),z.id!==S&&(S=z.id,Oe=!0),ai||y!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(w,"projectionMatrix",E.projectionMatrix),le.setValue(w,"viewMatrix",E.matrixWorldInverse);const De=le.map.cameraPosition;De!==void 0&&De.setValue(w,J.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&le.setValue(w,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(w,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Oe=!0,Vi=!0)}if(N.isSkinnedMesh){le.setOptional(w,N,"bindMatrix"),le.setOptional(w,N,"bindMatrixInverse");const Re=N.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),le.setValue(w,"boneTexture",Re.boneTexture,Bt))}N.isBatchedMesh&&(le.setOptional(w,N,"batchingTexture"),le.setValue(w,"batchingTexture",N._matricesTexture,Bt),le.setOptional(w,N,"batchingIdTexture"),le.setValue(w,"batchingIdTexture",N._indirectTexture,Bt),le.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(w,"batchingColorTexture",N._colorsTexture,Bt));const Ge=B.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&et.update(N,B,Fe),(Oe||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,le.setValue(w,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ke.envMap.value=gt,ke.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&I.environment!==null&&(ke.envMapIntensity.value=I.environmentIntensity),Oe&&(le.setValue(w,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&gl(ke,Vi),tt&&z.fog===!0&&$.refreshFogUniforms(ke,tt),$.refreshMaterialUniforms(ke,z,V,it,h.state.transmissionRenderTarget[E.id]),qr.upload(w,lo(Ct),ke,Bt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qr.upload(w,lo(Ct),ke,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(w,"center",N.center),le.setValue(w,"modelViewMatrix",N.modelViewMatrix),le.setValue(w,"normalMatrix",N.normalMatrix),le.setValue(w,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Re=z.uniformsGroups;for(let De=0,is=Re.length;De<is;De++){const Hn=Re[De];zt.update(Hn,Fe),zt.bind(Hn,Fe)}}return Fe}function gl(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function _l(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,I,B){const z=_t.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),_t.get(E.texture).__webglTexture=I,_t.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const B=_t.get(E);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0};const xl=w.createFramebuffer();this.setRenderTarget=function(E,I=0,B=0){D=E,b=I,C=B;let z=!0,N=null,tt=!1,ut=!1;if(E){const gt=_t.get(E);if(gt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(gt.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Bt.rebindTextures(E,_t.get(E.texture).__webglTexture,_t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Rt=E.depthTexture;if(gt.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(E.width!==Rt.image.width||E.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}const Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);const Ut=_t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[I])?N=Ut[I][B]:N=Ut[I],tt=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?N=_t.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[B]:N=Ut,P.copy(E.viewport),F.copy(E.scissor),H=E.scissorTest}else P.copy(lt).multiplyScalar(V).floor(),F.copy(mt).multiplyScalar(V).floor(),H=It;if(B!==0&&(N=xl),dt.bindFramebuffer(w.FRAMEBUFFER,N)&&z&&dt.drawBuffers(E,N),dt.viewport(P),dt.scissor(F),dt.setScissorTest(H),tt){const gt=_t.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,B)}else if(ut){const gt=I;for(let Pt=0;Pt<E.textures.length;Pt++){const Ut=_t.get(E.textures[Pt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,B,gt)}}else if(E!==null&&B!==0){const gt=_t.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,gt.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(E,I,B,z,N,tt,ut,vt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){dt.bindFramebuffer(w.FRAMEBUFFER,gt);try{const Pt=E.textures[vt],Ut=Pt.format,Rt=Pt.type;if(!wt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-z&&B>=0&&B<=E.height-N&&(E.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+vt),w.readPixels(I,B,z,N,Et.convert(Ut),Et.convert(Rt),tt))}finally{const Pt=D!==null?_t.get(D).__webglFramebuffer:null;dt.bindFramebuffer(w.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,I,B,z,N,tt,ut,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt)if(I>=0&&I<=E.width-z&&B>=0&&B<=E.height-N){dt.bindFramebuffer(w.FRAMEBUFFER,gt);const Pt=E.textures[vt],Ut=Pt.format,Rt=Pt.type;if(!wt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Wt),w.bufferData(w.PIXEL_PACK_BUFFER,tt.byteLength,w.STREAM_READ),E.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+vt),w.readPixels(I,B,z,N,Et.convert(Ut),Et.convert(Rt),0);const Jt=D!==null?_t.get(D).__webglFramebuffer:null;dt.bindFramebuffer(w.FRAMEBUFFER,Jt);const ue=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await kc(w,ue,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Wt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,tt),w.deleteBuffer(Wt),w.deleteSync(ue),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,B=0){const z=Math.pow(2,-B),N=Math.floor(E.image.width*z),tt=Math.floor(E.image.height*z),ut=I!==null?I.x:0,vt=I!==null?I.y:0;Bt.setTexture2D(E,0),w.copyTexSubImage2D(w.TEXTURE_2D,B,0,0,ut,vt,N,tt),dt.unbindTexture()};const vl=w.createFramebuffer(),Ml=w.createFramebuffer();this.copyTextureToTexture=function(E,I,B=null,z=null,N=0,tt=null){tt===null&&(N!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=N,N=0):tt=0);let ut,vt,gt,Pt,Ut,Rt,Wt,Jt,ue;const se=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(B!==null)ut=B.max.x-B.min.x,vt=B.max.y-B.min.y,gt=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,Ut=B.min.y,Rt=B.isBox3?B.min.z:0;else{const Ge=Math.pow(2,-N);ut=Math.floor(se.width*Ge),vt=Math.floor(se.height*Ge),E.isDataArrayTexture?gt=se.depth:E.isData3DTexture?gt=Math.floor(se.depth*Ge):gt=1,Pt=0,Ut=0,Rt=0}z!==null?(Wt=z.x,Jt=z.y,ue=z.z):(Wt=0,Jt=0,ue=0);const ee=Et.convert(I.format),Ct=Et.convert(I.type);let oe;I.isData3DTexture?(Bt.setTexture3D(I,0),oe=w.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Bt.setTexture2DArray(I,0),oe=w.TEXTURE_2D_ARRAY):(Bt.setTexture2D(I,0),oe=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,I.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,I.unpackAlignment);const qt=w.getParameter(w.UNPACK_ROW_LENGTH),Fe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),ai=w.getParameter(w.UNPACK_SKIP_PIXELS),Oe=w.getParameter(w.UNPACK_SKIP_ROWS),Vi=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,se.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,se.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Pt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ut),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Rt);const le=E.isDataArrayTexture||E.isData3DTexture,ke=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const Ge=_t.get(E),Re=_t.get(I),De=_t.get(Ge.__renderTarget),is=_t.get(Re.__renderTarget);dt.bindFramebuffer(w.READ_FRAMEBUFFER,De.__webglFramebuffer),dt.bindFramebuffer(w.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Hn=0;Hn<gt;Hn++)le&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_t.get(E).__webglTexture,N,Rt+Hn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_t.get(I).__webglTexture,tt,ue+Hn)),w.blitFramebuffer(Pt,Ut,ut,vt,Wt,Jt,ut,vt,w.DEPTH_BUFFER_BIT,w.NEAREST);dt.bindFramebuffer(w.READ_FRAMEBUFFER,null),dt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||_t.has(E)){const Ge=_t.get(E),Re=_t.get(I);dt.bindFramebuffer(w.READ_FRAMEBUFFER,vl),dt.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ml);for(let De=0;De<gt;De++)le?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ge.__webglTexture,N,Rt+De):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ge.__webglTexture,N),ke?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Re.__webglTexture,tt,ue+De):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Re.__webglTexture,tt),N!==0?w.blitFramebuffer(Pt,Ut,ut,vt,Wt,Jt,ut,vt,w.COLOR_BUFFER_BIT,w.NEAREST):ke?w.copyTexSubImage3D(oe,tt,Wt,Jt,ue+De,Pt,Ut,ut,vt):w.copyTexSubImage2D(oe,tt,Wt,Jt,Pt,Ut,ut,vt);dt.bindFramebuffer(w.READ_FRAMEBUFFER,null),dt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ke?E.isDataTexture||E.isData3DTexture?w.texSubImage3D(oe,tt,Wt,Jt,ue,ut,vt,gt,ee,Ct,se.data):I.isCompressedArrayTexture?w.compressedTexSubImage3D(oe,tt,Wt,Jt,ue,ut,vt,gt,ee,se.data):w.texSubImage3D(oe,tt,Wt,Jt,ue,ut,vt,gt,ee,Ct,se):E.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,tt,Wt,Jt,ut,vt,ee,Ct,se.data):E.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,tt,Wt,Jt,se.width,se.height,ee,se.data):w.texSubImage2D(w.TEXTURE_2D,tt,Wt,Jt,ut,vt,ee,Ct,se);w.pixelStorei(w.UNPACK_ROW_LENGTH,qt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Fe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ai),w.pixelStorei(w.UNPACK_SKIP_ROWS,Oe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Vi),tt===0&&I.generateMipmaps&&w.generateMipmap(oe),dt.unbindTexture()},this.initRenderTarget=function(E){_t.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){b=0,C=0,D=null,dt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const M2={type:"change"},eo={type:"start"},hl={type:"end"},Br=new W2,S2=new Dn,O1=Math.cos(70*Oi.DEG2RAD),pe=new L,Le=2*Math.PI,te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fs=1e-6;class B1 extends Jh{constructor(t,e=null){super(t,e),this.state=te.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ei,this._lastTargetPosition=new L,this._quat=new ei().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yo,this._sphericalDelta=new Yo,this._scale=1,this._panOffset=new L,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new L,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H1.bind(this),this._onPointerDown=z1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=Z1.bind(this),this._onMouseWheel=W1.bind(this),this._onKeyDown=X1.bind(this),this._onTouchStart=Y1.bind(this),this._onTouchMove=q1.bind(this),this._onMouseDown=k1.bind(this),this._onMouseMove=G1.bind(this),this._interceptControlDown=j1.bind(this),this._interceptControlUp=K1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(M2),this.update(),this.state=te.NONE}update(t=null){const e=this.object.position;pe.copy(e).sub(this.target),pe.applyQuaternion(this._quat),this._spherical.setFromVector3(pe),this.autoRotate&&this.state===te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Le:n>Math.PI&&(n-=Le),r<-Math.PI?r+=Le:r>Math.PI&&(r-=Le),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(pe.setFromSpherical(this._spherical),pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=pe.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Br.origin.copy(this.object.position),Br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Br.direction))<O1?this.object.lookAt(this.target):(S2.setFromNormalAndCoplanarPoint(this.object.up,this.target),Br.intersectPlane(S2,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Fs||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fs||this._lastTargetPosition.distanceToSquared(this.target)>Fs?(this.dispatchEvent(M2),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Le/60*this.autoRotateSpeed*t:Le/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pe.setFromMatrixColumn(e,0),pe.multiplyScalar(-t),this._panOffset.add(pe)}_panUp(t,e){this.screenSpacePanning===!0?pe.setFromMatrixColumn(e,1):(pe.setFromMatrixColumn(e,0),pe.crossVectors(this.object.up,pe)),pe.multiplyScalar(t),this._panOffset.add(pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;pe.copy(r).sub(this.target);let s=pe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Le*this._rotateDelta.x/e.clientHeight),this._rotateUp(Le*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Le*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Le*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Le*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Le*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Le*this._rotateDelta.x/e.clientHeight),this._rotateUp(Le*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function z1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function H1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function V1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hl),this.state=te.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function k1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=te.DOLLY;break;case Ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=te.ROTATE}break;case Ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=te.PAN}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(eo)}function G1(i){switch(this.state){case te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function W1(i){this.enabled===!1||this.enableZoom===!1||this.state!==te.NONE||(i.preventDefault(),this.dispatchEvent(eo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hl))}function X1(i){this.enabled!==!1&&this._handleKeyDown(i)}function Y1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=te.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=te.TOUCH_PAN;break;default:this.state=te.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=te.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=te.TOUCH_DOLLY_ROTATE;break;default:this.state=te.NONE}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(eo)}function q1(i){switch(this._trackPointer(i),this.state){case te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=te.NONE}}function Z1(i){this.enabled!==!1&&i.preventDefault()}function j1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ul(){let i=2019;return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function $1(i,t,e,n){return[[i-e/2,t-n/2],[i+e/2,t-n/2],[i+e/2,t+n/2],[i-e/2,t+n/2]]}function J1(){const i=[],t=[];function e([s,a],o,c){i.push(s,o,a),t.push(c.r,c.g,c.b)}function n(s,a,o,c,l){const d=s.map(([u,p])=>new At(u,p)),f=Qr.isClockWise(d);for(const u of Qr.triangulateShape(d,[]))for(const p of u)e(s[p],a+o,c);for(let u=0;u<s.length;u++){const p=s[u],g=s[(u+1)%s.length],v=g[0]-p[0],m=g[1]-p[1],h=(f?-1:1)*(.44*v-.89*m)/(Math.hypot(v,m)||1),T=l.clone().multiplyScalar(.83+.2*h),M=T.clone().multiplyScalar(.74);e(p,a,M),e(g,a,M),e(g,a+o,T),e(g,a+o,T),e(p,a+o,T),e(p,a,M)}}function r(){const s=new Ne;return s.setAttribute("position",new fe(i,3)),s.setAttribute("color",new fe(t,3)),new Ae(s,new Mn({vertexColors:!0,side:Je}))}return{slab:n,finish:r}}function Na(i,t,e=0,n=0){i.beginPath();for(const r of t)i.lineTo(r[0]+e,r[1]+n);i.closePath(),i.fill()}function Q1(i){const t=i.at(-1);return i.length&&t[0]===i[0][0]&&t[1]===i[0][1]?i.slice(0,-1):i}function tp(i,t,e,n,r,s){const a=ul(),o=r.buildings?.slice()||[],c=o.length===0,l=[],d=Math.min(1,2048/Math.max(t,e)),f=document.createElement("canvas");f.width=Math.ceil(t*d),f.height=Math.ceil(e*d);const u=f.getContext("2d",{willReadFrequently:!0});u.scale(d,d),u.drawImage(i,0,0,t,e),u.fillStyle="rgba(154,209,169,.24)";for(const h of r.parks||[])Na(u,h);u.lineWidth=s*13,u.strokeStyle="rgb(0,0,0)",u.lineCap="round",u.lineJoin="round";for(const h of n){u.beginPath();for(const T of h)u.lineTo(...T);u.stroke()}const p=u.getImageData(0,0,f.width,f.height).data;function g(h,T){const M=(Math.floor(T*d)*f.width+Math.floor(h*d))*4,_=p[M],R=p[M+1],b=p[M+2];return R>_+9&&R>b+3&&R>125?"park":_>=186&&_<250&&Math.abs(R-_)<14&&Math.abs(b-_)<18?"land":""}function v(h,T,M,_){const R=Math.max(5,Math.ceil(M*d/2)),b=Math.max(5,Math.ceil(_*d/2));for(let C=0;C<=R;C++)for(let D=0;D<=b;D++)if(g(h+M*(C/R-.5),T+_*(D/b-.5))!=="land")return!1;return!0}const m=Math.max(s*23,Math.sqrt(t*e/11e3));if(c)for(let h=m/2;h<t-m/2;h+=m)for(let T=m/2;T<e-m/2;T+=m){if(a()<.35)continue;const M=m*(.39+.36*a()),_=m*(.28+.25*a()),R=h+(.5-a())*m*.21,b=T+(.5-a())*m*.37;v(R,b,M,_)&&o.push({ring:$1(R,b,M,_),height:s*(6+a()**2*24)})}for(let h=0;h<18e3&&l.length<3600;h++){const T=a()*t,M=a()*e;g(T,M)==="park"&&l.push([T,M,(2.5+a()*2.6)*s])}return{blocks:o,trees:l}}function ep(i,{mapSize:t,features:e,paths:n},r,s){const[a,o]=t,c=Math.min(1,Math.min(s.capabilities.maxTextureSize,4096)/Math.max(a,o)),l=document.createElement("canvas");l.width=Math.round(a*c),l.height=Math.round(o*c);const d=l.getContext("2d");d.scale(c,c),d.drawImage(i,0,0,a,o);const{blocks:f,trees:u}=tp(l,a,o,n,e,r),p=new In,g=ul(),v=J1(),m=[16448765,15923195,16777215].map(_=>new Gt(_)),h=[13096936,14148074,12768732].map(_=>new Gt(_));d.fillStyle="rgba(52,74,106,.19)";for(const _ of f){const R=Q1(_.ring);if(R.length<3)continue;const b=Oi.clamp(_.height*1.9||r*11,r*3,r*55);Na(d,R,b*.36,b*.23),Na(d,R,b*.09,b*.06);const C=Math.floor(g()*h.length);if(v.slab(R,0,b,m[C],h[C]),R.length===4&&b>7*r){const D=R.map(([S,y],P)=>{const[F,H]=R[(P+2)%4];return[S+(F-S)*.36,y+(H-y)*.36]});v.slab(D,b,1.65*r,m[0],h[0])}}if(f.length&&p.add(v.finish()),u.length){const _=new mh(new Ja(1,0),new zh({flatShading:!0}),u.length),R=new Me,b=[6992780,9553312,7387794,9026944].map(C=>new Gt(C));d.fillStyle="rgba(49,97,91,.18)",u.forEach(([C,D,S],y)=>{R.position.set(C,S*.89,D),R.rotation.y=g()*Math.PI,R.scale.set(S,S*(1+g()*.6),S),R.updateMatrix(),_.setMatrixAt(y,R.matrix),_.setColorAt(y,b[y%b.length]),d.beginPath(),d.ellipse(C+S*.58,D+S*.5,S*1.2,S,.3,0,Math.PI*2),d.fill()}),p.add(_)}const T=new vh(l);T.colorSpace=He,T.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy());const M=new Ae(new cr(a,o),new Mn({map:T}));return M.rotation.x=-Math.PI/2,M.position.set(a/2,0,o/2),p.add(M),p}const Zi=new L;function Xe(i,t,e,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Zi.copy(t),Zi[n]=0,Zi.normalize();const l=.5*a/(a+o),d=1-Zi.angleTo(i)/c;return Math.sign(Zi[e])===1?d*l:o/(a+o)+l+l*(1-d)}class no extends zi{constructor(t=1,e=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new L,l=new L,d=new L(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,v=new L,m=.5/a;for(let h=0,T=0;h<f.length;h+=3,T+=2)switch(c.fromArray(f,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[h+0]=d.x*Math.sign(c.x)+l.x*s,f[h+1]=d.y*Math.sign(c.y)+l.y*s,f[h+2]=d.z*Math.sign(c.z)+l.z*s,u[h+0]=l.x,u[h+1]=l.y,u[h+2]=l.z,Math.floor(h/g)){case 0:v.set(1,0,0),p[T+0]=Xe(v,l,"z","y",s,n),p[T+1]=1-Xe(v,l,"y","z",s,e);break;case 1:v.set(-1,0,0),p[T+0]=1-Xe(v,l,"z","y",s,n),p[T+1]=1-Xe(v,l,"y","z",s,e);break;case 2:v.set(0,1,0),p[T+0]=1-Xe(v,l,"x","z",s,t),p[T+1]=Xe(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),p[T+0]=1-Xe(v,l,"x","z",s,t),p[T+1]=1-Xe(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),p[T+0]=1-Xe(v,l,"x","y",s,t),p[T+1]=1-Xe(v,l,"y","x",s,e);break;case 5:v.set(0,0,-1),p[T+0]=Xe(v,l,"x","y",s,t),p[T+1]=1-Xe(v,l,"y","x",s,e);break}}static fromJSON(t){return new no(t.width,t.height,t.depth,t.segments,t.radius)}}const y2=new fn,zr=new L;class fl extends Yh{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new fe(t,3)),this.setAttribute("uv",new fe(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const n=new Ua(e,6,1);return this.setAttribute("instanceStart",new Nn(n,3,0)),this.setAttribute("instanceEnd",new Nn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const n=new Ua(e,6,1);return this.setAttribute("instanceColorStart",new Nn(n,3,0)),this.setAttribute("instanceColorEnd",new Nn(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Bh(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),y2.setFromBufferAttribute(e),this.boundingBox.union(y2))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)zr.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(zr)),zr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(zr));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}at.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new At(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ue.line={uniforms:Za.merge([at.common,at.fog,at.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class io extends En{constructor(t){super({type:"LineMaterial",uniforms:Za.clone(Ue.line.uniforms),vertexShader:Ue.line.vertexShader,fragmentShader:Ue.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Os=new ne,E2=new L,T2=new L,Se=new ne,ye=new ne,sn=new ne,Bs=new L,zs=new ae,Ee=new $h,b2=new L,Hr=new fn,Vr=new si,an=new ne;let on,Qn;function A2(i,t,e){return an.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),an.multiplyScalar(1/an.w),an.x=Qn/e.width,an.y=Qn/e.height,an.applyMatrix4(i.projectionMatrixInverse),an.multiplyScalar(1/an.w),Math.abs(Math.max(an.x,an.y))}function np(i,t){const e=i.matrixWorld,n=i.geometry,r=n.attributes.instanceStart,s=n.attributes.instanceEnd,a=Math.min(n.instanceCount,r.count);for(let o=0,c=a;o<c;o++){Ee.start.fromBufferAttribute(r,o),Ee.end.fromBufferAttribute(s,o),Ee.applyMatrix4(e);const l=new L,d=new L;on.distanceSqToSegment(Ee.start,Ee.end,d,l),d.distanceTo(l)<Qn*.5&&t.push({point:d,pointOnLine:l,distance:on.origin.distanceTo(d),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function ip(i,t,e){const n=t.projectionMatrix,s=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,l=o.attributes.instanceEnd,d=Math.min(o.instanceCount,c.count),f=-t.near;on.at(1,sn),sn.w=1,sn.applyMatrix4(t.matrixWorldInverse),sn.applyMatrix4(n),sn.multiplyScalar(1/sn.w),sn.x*=s.x/2,sn.y*=s.y/2,sn.z=0,Bs.copy(sn),zs.multiplyMatrices(t.matrixWorldInverse,a);for(let u=0,p=d;u<p;u++){if(Se.fromBufferAttribute(c,u),ye.fromBufferAttribute(l,u),Se.w=1,ye.w=1,Se.applyMatrix4(zs),ye.applyMatrix4(zs),Se.z>f&&ye.z>f)continue;if(Se.z>f){const M=Se.z-ye.z,_=(Se.z-f)/M;Se.lerp(ye,_)}else if(ye.z>f){const M=ye.z-Se.z,_=(ye.z-f)/M;ye.lerp(Se,_)}Se.applyMatrix4(n),ye.applyMatrix4(n),Se.multiplyScalar(1/Se.w),ye.multiplyScalar(1/ye.w),Se.x*=s.x/2,Se.y*=s.y/2,ye.x*=s.x/2,ye.y*=s.y/2,Ee.start.copy(Se),Ee.start.z=0,Ee.end.copy(ye),Ee.end.z=0;const v=Ee.closestPointToPointParameter(Bs,!0);Ee.at(v,b2);const m=Oi.lerp(Se.z,ye.z,v),h=m>=-1&&m<=1,T=Bs.distanceTo(b2)<Qn*.5;if(h&&T){Ee.start.fromBufferAttribute(c,u),Ee.end.fromBufferAttribute(l,u),Ee.start.applyMatrix4(a),Ee.end.applyMatrix4(a);const M=new L,_=new L;on.distanceSqToSegment(Ee.start,Ee.end,_,M),e.push({point:_,pointOnLine:M,distance:on.origin.distanceTo(_),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}class rp extends Ae{constructor(t=new fl,e=new io({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,r=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)E2.fromBufferAttribute(e,a),T2.fromBufferAttribute(n,a),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+E2.distanceTo(T2);const s=new Ua(r,2,1);return t.setAttribute("instanceDistanceStart",new Nn(s,1,0)),t.setAttribute("instanceDistanceEnd",new Nn(s,1,1)),this}raycast(t,e){const n=this.material.worldUnits,r=t.camera;r===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;on=t.ray;const a=this.matrixWorld,o=this.geometry,c=this.material;Qn=c.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Vr.copy(o.boundingSphere).applyMatrix4(a);let l;if(n)l=Qn*.5;else{const f=Math.max(r.near,Vr.distanceToPoint(on.origin));l=A2(r,f,c.resolution)}if(Vr.radius+=l,on.intersectsSphere(Vr)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Hr.copy(o.boundingBox).applyMatrix4(a);let d;if(n)d=Qn*.5;else{const f=Math.max(r.near,Hr.distanceToPoint(on.origin));d=A2(r,f,c.resolution)}Hr.expandByScalar(d),on.intersectsBox(Hr)!==!1&&(n?np(this,e):ip(this,r,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Os),this.material.uniforms.resolution.value.set(Os.z,Os.w))}}class dl extends fl{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,n=new Float32Array(2*e);for(let r=0;r<e;r+=3)n[2*r]=t[r],n[2*r+1]=t[r+1],n[2*r+2]=t[r+2],n[2*r+3]=t[r+3],n[2*r+4]=t[r+4],n[2*r+5]=t[r+5];return super.setPositions(n),this}setColors(t){const e=t.length-3,n=new Float32Array(2*e);for(let r=0;r<e;r+=3)n[2*r]=t[r],n[2*r+1]=t[r+1],n[2*r+2]=t[r+2],n[2*r+3]=t[r+3],n[2*r+4]=t[r+4],n[2*r+5]=t[r+5];return super.setColors(n),this}setFromPoints(t){const e=t.length-1,n=new Float32Array(6*e);for(let r=0;r<e;r++)n[6*r]=t[r].x,n[6*r+1]=t[r].y,n[6*r+2]=t[r].z||0,n[6*r+3]=t[r+1].x,n[6*r+4]=t[r+1].y,n[6*r+5]=t[r+1].z||0;return super.setPositions(n),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class sp extends rp{constructor(t=new dl,e=new io({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}const ap=2122733,op=16020261;function lp(i,t){const e=[],n=[];let r=0;for(const[a,o]of i){const c=new L(a,0,o);if(e.length){const l=c.distanceTo(e.at(-1));if(l<.001)continue;r+=l}e.push(c),n.push(r)}function s(a){const o=Oi.clamp(a,0,r);if(o===0)return e[0].clone();const c=n.findIndex(l=>l>=o);return e[c-1].clone().lerp(e[c],(o-n[c-1])/(n[c]-n[c-1]))}return{vertices:e,length:r,at:s,urgent:t}}function cp(i,t){const e=t.slice(1).map((u,p)=>lp(i[p]?.length>1?i[p]:[t[p].xy,u.xy],u.urgent||t[p].urgent)),n=new In,r=(u,p)=>new io({color:u,linewidth:p,depthTest:!1,depthWrite:!1}),s=r(16777215,10),a=r(ap,6),o=r(op,6);for(const u of e){if(!u.length)continue;const p=new dl().setPositions(u.vertices.flatMap(g=>g.toArray()));for(const g of[s,u.urgent?o:a]){const v=new sp(p,g);v.renderOrder=g===s?1:u.urgent?3:2,v.frustumCulled=!1,n.add(v)}}const c=new In;n.add(c);function l(u,p){s.linewidth=p?7:10,a.linewidth=o.linewidth=p?4.5:6.5,c.children[0]?.geometry.dispose(),c.clear();const g=[];for(const h of e){const T=Math.floor(h.length/(95*u)),M=u*(p?3.6:5);for(let _=0;_<T;_++){const R=h.length*(_+.5)/T,b=h.at(R),C=h.at(R+M).sub(h.at(R-M)).normalize().multiplyScalar(M),D=new L(-C.z,0,C.x);for(const S of[-1,1]){const y=b.clone().addScaledVector(C,.72),P=b.clone().addScaledVector(C,-.6).addScaledVector(D,.59*S),F=b.clone().addScaledVector(C,-.12);g.push(...y.toArray(),...P.toArray(),...F.toArray())}}}if(!g.length)return;const v=new Ne;v.setAttribute("position",new fe(g,3));const m=new Ae(v,d);m.renderOrder=4,c.add(m)}const d=new Mn({color:16777215,side:Je,depthTest:!1,depthWrite:!1});function f(u,p,g,v){const m=e[Oi.clamp(p,0,e.length-1)];if(u.visible=!!m,!m)return;const h=p>=e.length?m.length:m.length*g,T=m.at(h+.24*v).sub(m.at(h-.24*v));u.position.copy(m.at(h)),u.rotation.y=-Math.atan2(T.z,T.x),u.scale.setScalar(v)}return{group:n,layout:l,drive:f}}function hp(){const i=new In,t=new Ur({color:16448767,roughness:.42}),e=new Ur({color:1139963,roughness:.44}),n=new Ur({color:1517116}),r=new Ur({color:2639972,roughness:.21}),s=new Mn({color:16750350}),a=new Mn({color:16663605}),o=new Mn({color:16774844});function c(p,g,v,m,h){const T=new Ae(p,g);return T.position.set(v,m,h),i.add(T),T}function l(p,g,v,m,h,T,M,_=.04){return c(new no(h,T,M,2,_),p,g,v,m)}const d=c(new Ka(1,32),new Mn({color:1652058,transparent:!0,opacity:.34}),.03,.01,.06);d.rotation.x=-Math.PI/2,d.scale.set(2.67,1.33,1),l(n,0,.48,0,4.86,.45,2.02,.13),l(e,0,.91,0,5,.82,2.18,.19),l(t,0,1.22,0,4.96,.51,2.14,.16);const f=l(r,-.28,1.82,0,4.11,1.21,2.04,.21),u=f.geometry.attributes.position;for(let p=0;p<u.count;p++){const g=u.getY(p)+.61;u.getX(p)>0&&u.setX(p,u.getX(p)-g*.5),u.setZ(p,u.getZ(p)*(1-g*.075))}f.geometry.computeVertexNormals(),l(t,-.54,2.36,0,3.44,.25,1.91,.12),l(e,-.55,2.49,0,1.37,.08,1.84),l(n,-.01,2.6,0,.45,.17,1.63),l(s,-.01,2.74,0,.41,.22,1.48,.08),l(n,2.49,.91,0,.1,.37,.98);for(const p of[-1,1]){l(t,-.44,1.84,p*.98,.16,.94,.11),l(t,-2.16,1.84,p*.94,.23,.97,.16),l(o,2.47,1.17,p*.74,.15,.27,.53,.08),l(a,-2.45,1.14,p*.83,.16,.5,.32,.07),l(n,1.32,1.51,p*1.12,.24,.21,.26);for(const g of[-1.56,1.57])c(new Jr(.48,.48,.34,24),n,g,.48,p*1.014).rotation.x=Math.PI/2,c(new Jr(.245,.245,.36,16),t,g,.48,p*1.02).rotation.x=Math.PI/2}return i}const pl=(i,t)=>{const e=i.__vccOpts||i;for(const[n,r]of t)e[n]=r;return e},up=["aria-label","aria-pressed","onClick"],fp={class:"stop-name"},dp={key:0},pp={key:0,class:"zoom-tools"},mp={__name:"Scene3D",props:{paths:{type:Array,required:!0},nodes:{type:Array,required:!0},leg:{type:Number,default:0},fraction:{type:Number,default:0},mapUrl:{type:String,required:!0},mapSize:{type:Array,required:!0},features:{type:Object,default:()=>({})},selected:String,showControls:{type:Boolean,default:!0}},emits:["unsupported","select"],setup(i,{expose:t,emit:e}){const n=i,r=e,s=kr(),a=new Map,o=new Fo,c=new Fo,l=new Qa,d=window.matchMedia("(max-width: 800px)");let f,u,p,g,v,m,h,T,M=0,_=0,R=0,b=1,C=1;const D=K=>Number.isFinite(K)?D2(K):K;function S(){if(!f||!m||(M=s.value.clientWidth,_=s.value.clientHeight,!M||!_))return;const K=d.matches,lt=K?104:119;R=K?88:215;const mt=Math.max(135,M-(K?80:165)),It=Math.max(90,_-lt-R),Yt=[...n.nodes.map(ht=>ht.xy),...n.paths.flat()],Xt=Math.PI*.28,q=Math.cos(Xt);let Z;for(const ht of[-18,18,-32,32,0]){const pt=ht*Math.PI/180,Dt=Math.cos(pt),kt=Math.sin(pt),w=new Zh;for(const[jt,_t]of Yt)w.expandByPoint(new At(Dt*jt-kt*_t,kt*jt+Dt*_t));const Nt=w.getSize(new At),Tt=w.getCenter(new At),wt=Math.max(Nt.x/mt,Nt.y*q/It,Math.min(...n.mapSize)/Math.max(M,_)*.17),dt=wt*(ht===0?1.15:Math.abs(ht)>20?1.06:1);(!Z||dt<Z.score)&&(Z={score:dt,resolution:wt,bearing:pt,x:Dt*Tt.x+kt*Tt.y,z:Dt*Tt.y-kt*Tt.x})}b=Z.resolution;const J=Math.max(...n.mapSize)*2;u.target.set(Z.x,0,Z.z),l.position.setFromSphericalCoords(J,Xt,Z.bearing).add(u.target),l.left=-M*b/2,l.right=M*b/2,l.top=_*b/2,l.bottom=-_*b/2,l.far=4*J,l.zoom=1,l.setViewOffset(M,_,0,(R-lt)/2,M,_),f.setSize(M,_,!1),u.update(),C=1,m.layout(b,K),k()}function y(K){l.zoom=Oi.clamp(l.zoom*K,u.minZoom,u.maxZoom),l.updateProjectionMatrix(),k()}t({fit:S,reset:S,change:y});function P(K){const lt=K.clone().project(l);return[(lt.x+1)*M/2,(1-lt.y)*_/2]}function F(){const K=d.matches,[lt,mt]=P(h.position),It=[],Yt=[],Xt=n.nodes.map((J,ht)=>{const[pt,Dt]=P(new L(J.xy[0],0,J.xy[1])),kt=J.id===n.selected?6:ht===n.leg+1?5:J.late?4:J.urgent?3:ht===n.leg?2:1;return{x:pt,y:Dt,n:J,i:ht,priority:kt}}).sort((J,ht)=>ht.priority-J.priority),q=(J,ht,pt,Dt)=>It.some(([kt,w,Nt,Tt])=>J<Nt+3&&J+pt>kt-3&&ht<Tt+3&&ht+Dt>w-3),Z=(K?18:26)*Math.sqrt(l.zoom);It.push([lt-Z,mt-Z*1.28,lt+Z,mt+Z*.67]),K?(It.push([M-120,0,M,55]),n.showControls&&It.push([M-120,_-62,M,_])):(It.push([M-69,0,M,198]),window.innerWidth<=1160?It.push([14,65,336,132]):It.push([M/2-211,10,M/2+211,83]));for(const{x:J,y:ht,n:pt,priority:Dt}of Xt){const kt=a.get(pt.id);if(!kt||(kt.hidden=J<0||J>M||ht<0||ht>_,kt.hidden))continue;const w=K?12:14,Nt=[24,46,64,84,107].find(dt=>!q(J-w,ht-dt-w,2*w,2*w))||24,Tt=ht-Nt;kt.style.transform="translate("+J+"px,"+Tt+"px)";const wt=Math.abs(J-lt)<Z&&ht>mt-Z&&ht-Nt<mt+Z*.67;kt.style.setProperty("--stem",(wt?Math.max(0,mt-Tt-Z*1.24):Nt)+"px"),kt.style.zIndex=Dt,It.push([J-w,Tt-w,J+w,Tt+w]),Yt.push({x:J,y:Tt,pin:kt,priority:Dt})}for(const{x:J,y:ht,pin:pt,priority:Dt}of Yt){const kt=pt.querySelector(".stop-name"),w=kt.offsetWidth,Nt=kt.offsetHeight,wt=[[-w/2,-Nt-19],[19,-Nt/2],[-w-19,-Nt/2],[-16,-Nt-19],[16-w,-Nt-19],[-w/2,19]].find(([_t,Bt])=>{const he=J+_t,re=ht+Bt;return he<4||re<50||he+w>M-4||re+Nt>_-R+22?!1:!q(he,re,w,Nt)});if(kt.style.visibility=wt||Dt>=5?"visible":"hidden",kt.style.visibility==="hidden")continue;const[dt,jt]=wt||[Math.max(4-J,Math.min(M-4-J-w,-w/2)),ht>Nt+69?-Nt-19:19];kt.style.transform="translate("+dt+"px,"+jt+"px)",It.push([J+dt,ht+jt,J+dt+w,ht+jt+Nt])}}function H(){T=null,!(!f||!m||!M||!_)&&(Math.abs(C-l.zoom)>.1*C&&(C=l.zoom,m.layout(b/C,d.matches)),m.drive(h,n.leg,n.fraction,b*(d.matches?7.1:9.6)/Math.sqrt(l.zoom)),f.clear(),f.render(o,l),f.clearDepth(),f.render(c,l),F())}function k(){!T&&f&&(T=requestAnimationFrame(H))}function Y(K){K?.removeFromParent(),K?.traverse(lt=>{lt.geometry?.dispose(),lt.material?.map?.dispose(),lt.material?.dispose(),lt.isInstancedMesh&&lt.dispose()})}function G(){if(!f||!g?.naturalWidth||!M)return;const K=ep(g,n,b,f);Y(v),o.add(v=K),k()}function it(){const K=new Image;g=K,K.onload=()=>{K===g&&G()},K.onerror=()=>{K===g&&r("unsupported")},K.src=n.mapUrl}function V(){f&&(Y(m?.group),m=cp(n.paths,n.nodes),o.add(m.group),S(),n.features?.buildings?.length||G())}function ot(){r("unsupported")}return Sl(()=>{const K=s.value.querySelector("canvas"),lt=K.getContext("webgl2",{antialias:!0,alpha:!1});if(!lt)return ot();try{f=new F1({canvas:K,context:lt,antialias:!0})}catch{return ot()}f.autoClear=!1,f.setClearColor(14937586),f.setPixelRatio(Math.min(2,window.devicePixelRatio)),u=new B1(l,K),u.minZoom=.62,u.maxZoom=5,u.minPolarAngle=.1,u.maxPolarAngle=Math.PI*.385,u.screenSpacePanning=!1,u.addEventListener("change",k);for(const mt of[o,c]){const It=new Xh(16775920,2.2);It.position.set(-6,9,-4),mt.add(new kh(16186623,12111074,2.05),It)}c.add(h=hp()),V(),it(),p=new ResizeObserver(()=>{S(),v||G()}),p.observe(s.value),d.addEventListener("change",S)}),bi(()=>n.mapUrl,it),bi(()=>n.features,G),bi(()=>JSON.stringify([n.paths,n.nodes.map(K=>[K.id,K.xy,K.urgent]),n.mapSize]),V),bi(()=>[n.fraction,n.leg,n.selected,n.nodes],k,{flush:"post"}),yl(()=>{d.removeEventListener("change",S),p?.disconnect(),u?.dispose(),cancelAnimationFrame(T),Y(o),Y(c),f?.dispose(),g=f=null}),(K,lt)=>(Ye(),Pn("div",{ref_key:"surface",ref:s,class:"scene-3d"},[xe("canvas",{"aria-label":"三维巡检路线，拖动旋转，滚轮缩放，按住右键拖动平移，双击重置视角",onDblclick:S,onWebglcontextlost:ot},null,32),(Ye(!0),Pn(Hs,null,El(i.nodes,(mt,It)=>(Ye(),Pn("div",{key:mt.id,ref_for:!0,ref:Yt=>Yt?ve(a).set(mt.id,Yt):ve(a).delete(mt.id),class:Tl(["stop-stem",{rush:mt.urgent,late:mt.late>0,active:mt.id===i.selected||It===i.leg+1,origin:It===0}])},[xe("button",{type:"button",class:"stop-pin","aria-label":mt.name+" "+D(mt.arrival),"aria-pressed":mt.id===i.selected,onClick:wl(Yt=>r("select",mt.id),["stop"])},[It?mt.urgent?(Ye(),Zr(ve(Al),{key:1,fill:"currentColor"})):(Ye(),Pn(Hs,{key:2},[Vs(Kn(It),1)],64)):(Ye(),Zr(ve(bl),{key:0,fill:"currentColor"})),xe("span",fp,[Vs(Kn(mt.name)+" ",1),xe("b",null,Kn(D(mt.arrival)),1),mt.late>0?(Ye(),Pn("em",dp,"超时 "+Kn(mt.late)+" 分钟",1)):ks("",!0)])],8,up)],2))),128)),i.showControls?(Ye(),Pn("div",pp,[xe("button",{type:"button",title:"放大","aria-label":"放大",onClick:lt[0]||(lt[0]=mt=>y(1.3))},[Ln(ve(R2))]),xe("button",{type:"button",title:"缩小","aria-label":"缩小",onClick:lt[1]||(lt[1]=mt=>y(1/1.3))},[Ln(ve(C2))]),xe("button",{type:"button",title:"重置视角","aria-label":"重置视角",onClick:S},[Ln(ve(P2))])])):ks("",!0)],512))}},gp=pl(mp,[["__scopeId","data-v-59aff1d5"]]),_p=JSON.parse('[{"ring":[[1759,1977],[1752,1980],[1747,1977],[1744,1971],[1747,1965],[1753,1962],[1759,1965],[1761,1971],[1759,1977]],"height":8},{"ring":[[1785,1982],[1779,1984],[1773,1981],[1771,1976],[1773,1970],[1779,1967],[1785,1970],[1787,1976],[1785,1982]],"height":9},{"ring":[[1993,2219],[1987,2217],[1984,2212],[1986,2206],[1992,2202],[1997,2204],[2001,2210],[1999,2216],[1993,2219]],"height":16},{"ring":[[1957,2210],[1951,2208],[1948,2202],[1950,2196],[1955,2193],[1962,2195],[1965,2200],[1963,2206],[1957,2210]],"height":14},{"ring":[[2172,2055],[2183,2019],[2189,2021],[2177,2058],[2182,2060],[2174,2084],[2184,2087],[2193,2060],[2203,2063],[2194,2091],[2217,2098],[2216,2104],[2163,2086],[2173,2055],[2172,2055]],"height":10},{"ring":[[2174,2093],[2190,2099],[2182,2122],[2213,2132],[2209,2144],[2178,2134],[2177,2139],[2161,2134],[2174,2093]],"height":7},{"ring":[[2091,2231],[2118,2233],[2111,2322],[2041,2322],[2041,2319],[2033,2318],[2036,2272],[2040,2273],[2042,2253],[2047,2253],[2047,2244],[2056,2244],[2056,2251],[2065,2251],[2065,2237],[2072,2238],[2073,2228],[2082,2229],[2082,2238],[2091,2239],[2091,2231]],"height":8},{"ring":[[2141,2251],[2171,2252],[2169,2287],[2157,2286],[2157,2295],[2138,2293],[2141,2251]],"height":12},{"ring":[[2186,2292],[2181,2292],[2177,2287],[2177,2281],[2182,2278],[2188,2278],[2192,2283],[2191,2289],[2186,2292]],"height":14},{"ring":[[2155,2190],[2199,2205],[2197,2210],[2200,2211],[2195,2227],[2148,2212],[2155,2190]],"height":13},{"ring":[[2143,2214],[2198,2232],[2195,2242],[2140,2224],[2143,2214]],"height":15},{"ring":[[2149,2162],[2159,2165],[2145,2210],[2134,2207],[2149,2162]],"height":15},{"ring":[[2169,2157],[2200,2167],[2195,2182],[2164,2172],[2169,2157]],"height":13},{"ring":[[2236,2198],[2247,2046],[2273,2048],[2272,2058],[2284,2058],[2274,2192],[2256,2191],[2256,2200],[2236,2198]],"height":12},{"ring":[[2241,2203],[2272,2205],[2269,2240],[2270,2240],[2267,2284],[2276,2285],[2273,2322],[2267,2322],[2214,2318],[2219,2236],[2238,2238],[2241,2203]],"height":16},{"ring":[[2201,2033],[2208,2035],[2201,2058],[2193,2056],[2201,2033]],"height":7},{"ring":[[2315,2018],[2266,2002],[2276,1971],[2288,1975],[2300,1939],[2336,1951],[2315,2018]],"height":8},{"ring":[[2310,1827],[2329,1833],[2321,1857],[2302,1851],[2310,1827]],"height":13},{"ring":[[2304,1861],[2310,1863],[2309,1865],[2313,1866],[2305,1892],[2301,1891],[2299,1896],[2293,1894],[2304,1861]],"height":11},{"ring":[[2334,1701],[2346,1705],[2322,1781],[2310,1777],[2334,1701]],"height":9},{"ring":[[2252,1464],[2276,1436],[2267,1429],[2279,1415],[2265,1402],[2317,1342],[2332,1356],[2336,1350],[2367,1377],[2367,1487],[2350,1507],[2328,1488],[2307,1512],[2252,1464]],"height":6},{"ring":[[2367,1831],[2349,1825],[2367,1771],[2367,1831]],"height":8},{"ring":[[2358,2112],[2367,2113],[2367,2206],[2351,2206],[2358,2112]],"height":15},{"ring":[[2279,2322],[2284,2263],[2277,2263],[2282,2203],[2327,2206],[2322,2271],[2316,2271],[2313,2307],[2321,2307],[2320,2316],[2337,2317],[2337,2322],[2279,2322]],"height":10},{"ring":[[1922,3184],[1931,3170],[1940,3176],[1932,3190],[1922,3184]],"height":11},{"ring":[[1787,3121],[1787,3081],[1791,3081],[1791,3121],[1787,3121]],"height":7},{"ring":[[2079,3303],[2079,3324],[2068,3324],[2067,3305],[2077,3305],[2077,3288],[2096,3289],[2096,3303],[2079,3303]],"height":12},{"ring":[[2093,3326],[2093,3332],[2069,3333],[2069,3327],[2093,3326]],"height":8},{"ring":[[2102,3330],[2102,3301],[2112,3301],[2112,3330],[2102,3330]],"height":14},{"ring":[[2137,3381],[2122,3380],[2122,3341],[2137,3341],[2137,3381]],"height":14},{"ring":[[2276,3218],[2276,3243],[2258,3243],[2258,3218],[2276,3218]],"height":15},{"ring":[[2343,3161],[2336,3161],[2335,3124],[2343,3124],[2343,3161]],"height":11},{"ring":[[2290,3120],[2289,3089],[2296,3088],[2296,3120],[2290,3120]],"height":9},{"ring":[[2237,3120],[2214,3120],[2214,3089],[2237,3089],[2237,3120]],"height":13},{"ring":[[2211,3108],[2211,3142],[2222,3142],[2222,3165],[2213,3165],[2213,3144],[2187,3144],[2187,3108],[2211,3108]],"height":11},{"ring":[[2215,3206],[2247,3206],[2247,3229],[2215,3229],[2215,3206]],"height":15},{"ring":[[2253,3190],[2283,3190],[2283,3212],[2253,3212],[2253,3190]],"height":6},{"ring":[[2210,3244],[2204,3244],[2204,3212],[2210,3212],[2210,3244]],"height":16},{"ring":[[2215,3233],[2246,3234],[2246,3247],[2215,3247],[2215,3233]],"height":7},{"ring":[[2178,3250],[2163,3249],[2164,3217],[2178,3217],[2178,3250]],"height":14},{"ring":[[2168,3157],[2185,3157],[2185,3166],[2168,3166],[2168,3157]],"height":15},{"ring":[[2183,3144],[2172,3144],[2172,3108],[2184,3108],[2183,3144]],"height":9},{"ring":[[2207,3090],[2207,3101],[2178,3101],[2178,3090],[2207,3090]],"height":6},{"ring":[[2266,3089],[2287,3089],[2287,3120],[2266,3120],[2266,3089]],"height":10},{"ring":[[2262,3089],[2262,3120],[2241,3120],[2240,3089],[2262,3089]],"height":8},{"ring":[[2169,2738],[2190,2739],[2180,2888],[2171,2887],[2170,2891],[2159,2890],[2158,2905],[2138,2904],[2134,2960],[2127,2959],[2126,2966],[2110,2966],[2108,2991],[2099,2991],[2101,2965],[2091,2964],[2092,2938],[2102,2939],[2104,2924],[2107,2924],[2112,2849],[2118,2850],[2121,2810],[2115,2809],[2117,2791],[2120,2791],[2122,2768],[2147,2770],[2148,2751],[2168,2753],[2169,2738]],"height":9},{"ring":[[1996,2625],[2010,2626],[1998,2783],[1968,2781],[1972,2735],[1967,2735],[1972,2677],[1992,2678],[1996,2625]],"height":6},{"ring":[[1983,2499],[2004,2500],[2002,2546],[1992,2545],[1989,2581],[1998,2581],[1998,2589],[1988,2589],[1987,2619],[1959,2617],[1966,2532],[1981,2533],[1983,2499]],"height":6},{"ring":[[2114,2282],[2099,2481],[2089,2480],[2090,2451],[2082,2450],[2086,2380],[2056,2378],[2057,2362],[2049,2361],[2051,2331],[2040,2330],[2041,2319],[2033,2318],[2036,2282],[2114,2282]],"height":9},{"ring":[[2186,2292],[2181,2292],[2177,2287],[2177,2282],[2191,2282],[2192,2283],[2191,2289],[2186,2292]],"height":16},{"ring":[[2169,2282],[2169,2287],[2157,2286],[2157,2295],[2138,2293],[2139,2282],[2169,2282]],"height":9},{"ring":[[2186,2342],[2182,2341],[2179,2336],[2180,2331],[2185,2329],[2189,2330],[2192,2335],[2191,2339],[2186,2342]],"height":8},{"ring":[[2049,2499],[2059,2500],[2054,2568],[2044,2567],[2049,2499]],"height":12},{"ring":[[2039,2573],[2053,2574],[2051,2598],[2056,2598],[2063,2501],[2087,2503],[2086,2514],[2090,2514],[2088,2540],[2092,2541],[2091,2563],[2080,2563],[2078,2582],[2087,2583],[2086,2600],[2097,2601],[2094,2633],[2092,2632],[2082,2766],[2072,2766],[2071,2794],[2061,2794],[2060,2812],[2048,2812],[2049,2808],[2028,2807],[2027,2825],[2016,2824],[2017,2806],[2012,2806],[2017,2728],[2033,2730],[2036,2685],[2057,2686],[2061,2629],[2024,2626],[2027,2572],[2039,2573],[2039,2573]],"height":6},{"ring":[[2135,2524],[2132,2530],[2135,2530],[2133,2550],[2128,2550],[2130,2524],[2135,2524]],"height":7},{"ring":[[2267,2282],[2267,2284],[2276,2285],[2273,2322],[2214,2318],[2216,2282],[2267,2282]],"height":14},{"ring":[[2287,2334],[2277,2333],[2276,2349],[2265,2349],[2260,2418],[2270,2419],[2268,2445],[2261,2445],[2257,2495],[2252,2495],[2252,2508],[2243,2508],[2242,2525],[2229,2524],[2227,2541],[2192,2538],[2202,2385],[2221,2386],[2222,2381],[2226,2382],[2228,2346],[2216,2346],[2217,2323],[2279,2326],[2282,2282],[2315,2282],[2313,2307],[2321,2307],[2320,2316],[2337,2317],[2334,2367],[2316,2366],[2316,2371],[2284,2369],[2287,2334]],"height":16},{"ring":[[2322,2381],[2337,2382],[2337,2392],[2321,2391],[2322,2381]],"height":9},{"ring":[[2367,3119],[2339,3120],[2339,3091],[2367,3091],[2367,3119]],"height":7},{"ring":[[2348,3124],[2367,3124],[2367,3138],[2348,3138],[2348,3124]],"height":10},{"ring":[[2347,3142],[2367,3143],[2367,3162],[2347,3162],[2347,3142]],"height":16},{"ring":[[2286,3801],[2319,3801],[2319,3815],[2287,3815],[2286,3801]],"height":14},{"ring":[[2315,3730],[2315,3738],[2298,3737],[2298,3729],[2315,3730]],"height":14},{"ring":[[2314,3686],[2314,3694],[2284,3694],[2284,3686],[2314,3686]],"height":13},{"ring":[[2314,3701],[2315,3709],[2285,3709],[2285,3701],[2314,3701]],"height":16},{"ring":[[2298,3715],[2315,3716],[2315,3725],[2298,3724],[2298,3715]],"height":15},{"ring":[[2254,3707],[2272,3707],[2272,3719],[2254,3719],[2254,3707]],"height":9},{"ring":[[2275,3661],[2315,3661],[2315,3678],[2275,3678],[2275,3661]],"height":13},{"ring":[[2284,3644],[2315,3644],[2315,3654],[2284,3654],[2284,3644]],"height":10},{"ring":[[2820,1232],[2847,1199],[2855,1206],[2846,1218],[2907,1272],[2901,1279],[2908,1286],[2895,1300],[2820,1232]],"height":6},{"ring":[[2963,1416],[2967,1423],[2956,1443],[2946,1447],[2935,1442],[2936,1426],[2963,1416]],"height":10},{"ring":[[2942,1647],[2947,1649],[2938,1667],[2937,1667],[2933,1674],[2928,1671],[2937,1653],[2938,1654],[2942,1647]],"height":14},{"ring":[[2511,1540],[2678,1657],[2661,1682],[2622,1656],[2628,1648],[2497,1556],[2511,1540]],"height":16},{"ring":[[2525,1431],[2532,1426],[2531,1423],[2565,1397],[2567,1400],[2569,1398],[2567,1395],[2582,1383],[2585,1387],[2598,1377],[2608,1391],[2535,1445],[2525,1431]],"height":15},{"ring":[[2327,1351],[2332,1356],[2336,1350],[2377,1386],[2371,1392],[2416,1430],[2350,1507],[2328,1488],[2327,1490],[2327,1351]],"height":8},{"ring":[[2396,1570],[2389,1569],[2384,1564],[2384,1557],[2391,1551],[2399,1552],[2403,1559],[2402,1566],[2396,1570]],"height":11},{"ring":[[2419,1589],[2412,1588],[2407,1583],[2407,1576],[2413,1570],[2420,1571],[2425,1578],[2424,1585],[2419,1589]],"height":8},{"ring":[[2334,1701],[2346,1705],[2327,1766],[2327,1724],[2334,1701]],"height":8},{"ring":[[2368,1766],[2374,1768],[2380,1749],[2388,1751],[2386,1759],[2392,1761],[2389,1769],[2395,1771],[2375,1834],[2349,1825],[2368,1766]],"height":6},{"ring":[[2437,1673],[2430,1673],[2423,1667],[2422,1660],[2428,1653],[2436,1652],[2443,1658],[2443,1668],[2437,1673]],"height":11},{"ring":[[2327,1948],[2336,1951],[2327,1981],[2327,1948]],"height":6},{"ring":[[2358,2112],[2380,2114],[2374,2207],[2351,2206],[2358,2112]],"height":9},{"ring":[[2510,2014],[2516,1965],[2529,1966],[2524,2016],[2510,2014]],"height":6},{"ring":[[2822,1666],[2851,1617],[2869,1628],[2839,1677],[2822,1666]],"height":16},{"ring":[[3103,1926],[3169,1925],[3169,1997],[3104,1997],[3103,1926]],"height":12},{"ring":[[3122,2096],[3122,2096],[3122,2079],[3123,2079],[3123,2071],[3138,2071],[3138,2072],[3144,2072],[3155,2072],[3169,2072],[3168,2102],[3139,2102],[3139,2101],[3122,2101],[3122,2096]],"height":6},{"ring":[[3108,2276],[3108,2271],[3114,2271],[3113,2264],[3122,2264],[3122,2263],[3132,2263],[3132,2271],[3147,2271],[3147,2253],[3138,2253],[3138,2248],[3149,2248],[3149,2242],[3166,2242],[3166,2249],[3153,2249],[3153,2255],[3166,2255],[3166,2271],[3165,2271],[3165,2279],[3166,2279],[3167,2292],[3166,2292],[3166,2301],[3159,2301],[3162,2308],[3160,2310],[3160,2313],[3146,2313],[3146,2309],[3132,2309],[3132,2311],[3122,2312],[3122,2294],[3102,2294],[3102,2289],[3109,2289],[3109,2283],[3101,2283],[3101,2278],[3108,2278],[3108,2282],[3114,2282],[3114,2276],[3108,2276]],"height":15},{"ring":[[3138,2224],[3149,2224],[3149,2225],[3166,2225],[3166,2238],[3137,2238],[3127,2238],[3127,2230],[3123,2230],[3123,2226],[3138,2225],[3138,2224]],"height":11},{"ring":[[3137,2221],[3123,2221],[3123,2216],[3137,2216],[3148,2216],[3148,2221],[3137,2221]],"height":14},{"ring":[[3138,2206],[3149,2206],[3148,2212],[3122,2212],[3122,2207],[3138,2207],[3138,2206]],"height":6},{"ring":[[3136,2170],[3137,2165],[3141,2166],[3140,2170],[3149,2170],[3149,2176],[3160,2176],[3160,2167],[3167,2167],[3167,2182],[3146,2182],[3147,2177],[3140,2177],[3140,2183],[3137,2183],[3137,2170],[3136,2170]],"height":9},{"ring":[[3183,2229],[3183,2221],[3200,2222],[3200,2227],[3209,2228],[3208,2233],[3199,2233],[3199,2229],[3183,2229]],"height":11},{"ring":[[3184,2249],[3184,2243],[3200,2243],[3200,2246],[3207,2246],[3207,2254],[3198,2254],[3198,2249],[3184,2249]],"height":11},{"ring":[[3207,2289],[3207,2281],[3216,2281],[3216,2266],[3231,2266],[3231,2272],[3223,2272],[3223,2277],[3233,2277],[3233,2282],[3214,2282],[3214,2289],[3212,2289],[3213,2301],[3209,2303],[3207,2300],[3207,2289],[3207,2289]],"height":13},{"ring":[[3237,2235],[3259,2235],[3259,2241],[3252,2241],[3252,2247],[3255,2247],[3255,2254],[3239,2254],[3239,2247],[3246,2247],[3245,2241],[3237,2241],[3237,2235]],"height":11},{"ring":[[3231,2285],[3231,2287],[3260,2287],[3260,2296],[3231,2296],[3217,2295],[3217,2285],[3231,2285]],"height":8},{"ring":[[3261,2286],[3261,2266],[3279,2266],[3280,2292],[3269,2293],[3268,2286],[3261,2286]],"height":10},{"ring":[[3379,2196],[3395,2186],[3406,2206],[3389,2215],[3379,2196]],"height":13},{"ring":[[3577,2150],[3577,2145],[3598,2145],[3598,2145],[3611,2145],[3611,2150],[3600,2150],[3577,2150]],"height":16},{"ring":[[3588,2177],[3611,2177],[3611,2184],[3610,2184],[3611,2193],[3592,2192],[3592,2183],[3583,2189],[3580,2183],[3588,2177]],"height":6},{"ring":[[3577,2140],[3577,2135],[3598,2134],[3598,2140],[3577,2140]],"height":6},{"ring":[[3613,2046],[3613,2025],[3618,2025],[3619,2031],[3623,2035],[3626,2035],[3626,2045],[3613,2046]],"height":13},{"ring":[[3578,1845],[3602,1845],[3602,1858],[3578,1858],[3578,1845]],"height":14},{"ring":[[3534,1844],[3555,1843],[3533,1863],[3534,1844]],"height":8},{"ring":[[3627,2166],[3627,2181],[3638,2185],[3636,2190],[3630,2188],[3618,2188],[3618,2166],[3627,2166]],"height":16},{"ring":[[3195,2318],[3195,2319],[3211,2319],[3209,2313],[3226,2309],[3227,2312],[3239,2312],[3239,2317],[3230,2317],[3230,2313],[3215,2317],[3215,2320],[3225,2319],[3225,2322],[3182,2322],[3182,2318],[3195,2318]],"height":8},{"ring":[[2469,2322],[2494,2280],[2511,2289],[2491,2322],[2469,2322]],"height":10},{"ring":[[2327,2316],[2337,2317],[2334,2367],[2327,2366],[2327,2316]],"height":12},{"ring":[[2451,2369],[2461,2352],[2457,2350],[2467,2333],[2463,2331],[2493,2282],[2498,2282],[2511,2289],[2459,2374],[2451,2369]],"height":16},{"ring":[[2557,2465],[2574,2465],[2575,2522],[2548,2521],[2548,2471],[2557,2465]],"height":9},{"ring":[[2592,2462],[2605,2462],[2605,2473],[2592,2473],[2592,2462]],"height":6},{"ring":[[2821,2428],[2870,2427],[2871,2451],[2821,2451],[2821,2428]],"height":12},{"ring":[[2830,2464],[2849,2464],[2849,2471],[2822,2472],[2823,2468],[2830,2468],[2830,2464]],"height":13},{"ring":[[2757,2637],[2789,2631],[2788,2649],[2757,2649],[2757,2637]],"height":13},{"ring":[[2965,2661],[2972,2662],[2969,2674],[2975,2674],[2976,2662],[2989,2662],[2989,2676],[2974,2676],[2974,2682],[2962,2682],[2962,2674],[2965,2674],[2965,2661]],"height":6},{"ring":[[2959,2686],[2989,2686],[2989,2701],[2964,2701],[2959,2695],[2959,2686]],"height":7},{"ring":[[2922,2698],[2925,2696],[2924,2686],[2934,2686],[2934,2680],[2927,2680],[2927,2666],[2929,2663],[2945,2663],[2945,2669],[2932,2669],[2931,2676],[2941,2676],[2941,2682],[2943,2682],[2943,2695],[2928,2697],[2922,2698]],"height":15},{"ring":[[2931,2732],[2925,2732],[2925,2724],[2914,2724],[2914,2719],[2928,2719],[2928,2713],[2936,2713],[2936,2710],[2941,2710],[2941,2717],[2934,2717],[2934,2720],[2927,2720],[2927,2726],[2934,2726],[2934,2724],[2939,2724],[2939,2731],[2931,2731],[2931,2732]],"height":15},{"ring":[[2937,2740],[2945,2740],[2945,2746],[2947,2746],[2947,2753],[2948,2753],[2948,2759],[2949,2759],[2949,2764],[2941,2764],[2941,2764],[2937,2764],[2937,2754],[2940,2754],[2940,2744],[2937,2744],[2937,2740]],"height":16},{"ring":[[2973,2765],[2977,2764],[2992,2758],[2992,2761],[3002,2761],[3002,2766],[3000,2766],[3000,2775],[2998,2775],[2998,2782],[2990,2782],[2990,2785],[2979,2785],[2979,2780],[2992,2780],[2992,2772],[2979,2776],[2973,2778],[2973,2774],[2957,2774],[2958,2769],[2973,2769],[2973,2765]],"height":9},{"ring":[[2907,2768],[2920,2768],[2920,2773],[2906,2773],[2906,2775],[2900,2775],[2900,2769],[2907,2769],[2907,2768]],"height":7},{"ring":[[2906,2779],[2906,2779],[2922,2779],[2922,2784],[2906,2784],[2906,2784],[2900,2785],[2900,2779],[2906,2779]],"height":12},{"ring":[[2827,2804],[2835,2804],[2835,2814],[2852,2814],[2852,2812],[2872,2814],[2872,2828],[2852,2828],[2852,2822],[2835,2821],[2828,2816],[2827,2804]],"height":9},{"ring":[[2828,2851],[2858,2851],[2859,2883],[2828,2883],[2828,2851]],"height":11},{"ring":[[2863,2857],[2862,2844],[2887,2844],[2887,2857],[2863,2857]],"height":16},{"ring":[[2876,2817],[2890,2817],[2890,2823],[2887,2825],[2876,2825],[2876,2817]],"height":15},{"ring":[[2900,2787],[2906,2787],[2906,2789],[2921,2789],[2921,2794],[2917,2794],[2917,2799],[2945,2799],[2945,2804],[2932,2804],[2932,2804],[2917,2804],[2917,2809],[2906,2809],[2906,2816],[2921,2816],[2921,2819],[2941,2820],[2941,2824],[2921,2824],[2921,2821],[2900,2821],[2901,2811],[2903,2811],[2903,2804],[2904,2804],[2904,2793],[2900,2793],[2900,2787]],"height":11},{"ring":[[2921,2808],[2941,2808],[2941,2813],[2921,2813],[2921,2808]],"height":8},{"ring":[[2953,2798],[2966,2798],[2966,2810],[2976,2800],[2980,2804],[2983,2801],[2993,2811],[2993,2802],[3000,2802],[3000,2823],[2990,2823],[2989,2824],[2982,2824],[2982,2817],[2975,2817],[2972,2820],[2963,2811],[2963,2820],[2945,2820],[2944,2812],[2953,2798]],"height":9},{"ring":[[2965,2846],[2986,2846],[2985,2859],[2965,2859],[2965,2846]],"height":11},{"ring":[[2654,2863],[2666,2863],[2666,2878],[2668,2884],[2664,2888],[2659,2886],[2654,2883],[2654,2863]],"height":12},{"ring":[[2394,3091],[2394,3119],[2339,3120],[2339,3091],[2394,3091]],"height":6},{"ring":[[2441,2984],[2459,2984],[2459,2991],[2441,2991],[2441,2984]],"height":16},{"ring":[[2348,3124],[2392,3124],[2392,3137],[2348,3138],[2348,3124]],"height":6},{"ring":[[2347,3142],[2392,3143],[2391,3162],[2347,3162],[2347,3142]],"height":15},{"ring":[[2343,3161],[2336,3161],[2335,3124],[2343,3124],[2343,3161]],"height":11},{"ring":[[2356,3184],[2378,3184],[2378,3191],[2356,3191],[2356,3184]],"height":6},{"ring":[[2421,3316],[2436,3316],[2436,3333],[2421,3333],[2421,3316]],"height":10},{"ring":[[2955,3432],[2978,3431],[2979,3436],[2975,3436],[2975,3439],[2970,3439],[2970,3436],[2963,3436],[2963,3439],[2958,3439],[2958,3436],[2955,3436],[2955,3432]],"height":14},{"ring":[[2930,3404],[2930,3396],[2961,3396],[2961,3404],[2967,3404],[2967,3396],[2988,3396],[2988,3408],[2961,3408],[2948,3407],[2948,3399],[2941,3399],[2941,3405],[2933,3405],[2930,3404]],"height":16},{"ring":[[2982,3124],[2982,3111],[2982,3104],[2997,3104],[2997,3111],[2997,3111],[2997,3131],[2984,3131],[2984,3124],[2982,3124]],"height":7},{"ring":[[2745,3231],[2751,3227],[2751,3224],[2747,3224],[2747,3220],[2749,3220],[2749,3218],[2760,3220],[2760,3216],[2744,3215],[2744,3210],[2748,3210],[2748,3211],[2750,3211],[2750,3209],[2764,3210],[2764,3206],[2769,3206],[2769,3213],[2764,3213],[2764,3224],[2753,3224],[2753,3227],[2755,3230],[2752,3234],[2745,3231]],"height":6},{"ring":[[2705,3199],[2709,3198],[2710,3226],[2705,3225],[2705,3199]],"height":7},{"ring":[[2963,3065],[2974,3063],[2974,3096],[2965,3098],[2962,3077],[2963,3065]],"height":12},{"ring":[[2980,3079],[3003,3080],[3003,3098],[2980,3098],[2980,3079]],"height":10},{"ring":[[2983,3018],[3002,3017],[3002,3051],[2983,3051],[2983,3018]],"height":14},{"ring":[[3023,2996],[3030,2999],[3030,3003],[3038,3006],[3023,3038],[3023,2996]],"height":13},{"ring":[[3124,3087],[3130,3098],[3132,3098],[3138,3112],[3105,3126],[3094,3101],[3124,3087]],"height":8},{"ring":[[3127,2984],[3128,3028],[3121,3024],[3121,3021],[3114,3018],[3127,2984]],"height":11},{"ring":[[3188,3022],[3192,3021],[3192,3044],[3186,3043],[3186,3024],[3188,3024],[3188,3022]],"height":7},{"ring":[[3246,3106],[3264,3105],[3264,3120],[3246,3121],[3246,3106]],"height":7},{"ring":[[3065,3139],[3061,3130],[3068,3127],[3068,3122],[3061,3125],[3058,3116],[3082,3105],[3086,3113],[3078,3117],[3079,3122],[3086,3119],[3090,3128],[3065,3139]],"height":16},{"ring":[[3046,3113],[3054,3130],[3051,3131],[3054,3139],[3033,3148],[3022,3124],[3046,3113]],"height":13},{"ring":[[3057,3247],[3057,3241],[3053,3241],[3054,3229],[3057,3229],[3057,3226],[3054,3226],[3054,3207],[3076,3207],[3076,3204],[3091,3204],[3091,3216],[3078,3216],[3078,3219],[3091,3220],[3091,3223],[3078,3222],[3078,3226],[3090,3226],[3090,3230],[3078,3229],[3078,3232],[3090,3232],[3090,3236],[3078,3236],[3078,3239],[3090,3240],[3090,3248],[3057,3247]],"height":6},{"ring":[[3132,3409],[3133,3390],[3160,3390],[3160,3409],[3132,3409]],"height":6},{"ring":[[3341,3476],[3341,3475],[3343,3471],[3344,3439],[3372,3440],[3372,3477],[3372,3502],[3370,3506],[3328,3505],[3329,3490],[3338,3483],[3341,3476]],"height":8},{"ring":[[3451,3180],[3469,3181],[3468,3208],[3451,3208],[3451,3180]],"height":12},{"ring":[[3497,3052],[3520,3043],[3520,3080],[3482,3080],[3482,3058],[3497,3052]],"height":7},{"ring":[[3579,2881],[3614,2881],[3613,2928],[3578,2928],[3579,2881]],"height":7},{"ring":[[3494,2786],[3494,2785],[3486,2779],[3474,2778],[3475,2773],[3487,2775],[3494,2780],[3492,2782],[3499,2782],[3499,2786],[3494,2786]],"height":6},{"ring":[[3611,2824],[3582,2799],[3580,2790],[3597,2791],[3622,2813],[3622,2821],[3611,2824]],"height":16},{"ring":[[3548,2749],[3532,2749],[3532,2744],[3549,2744],[3549,2739],[3553,2739],[3553,2749],[3548,2749]],"height":14},{"ring":[[3471,2716],[3473,2713],[3476,2715],[3482,2713],[3482,2723],[3469,2722],[3469,2726],[3464,2726],[3464,2714],[3471,2716]],"height":12},{"ring":[[3528,2714],[3547,2715],[3547,2713],[3552,2713],[3552,2725],[3545,2725],[3545,2729],[3529,2729],[3529,2724],[3547,2724],[3547,2719],[3528,2719],[3528,2714]],"height":10},{"ring":[[3528,2763],[3528,2758],[3547,2759],[3547,2758],[3551,2758],[3551,2775],[3547,2775],[3547,2773],[3528,2772],[3528,2763],[3528,2763]],"height":14},{"ring":[[3527,2778],[3551,2778],[3551,2796],[3547,2796],[3547,2793],[3531,2793],[3531,2784],[3527,2784],[3527,2778]],"height":7},{"ring":[[3460,2773],[3460,2779],[3431,2780],[3431,2774],[3460,2773]],"height":13},{"ring":[[3465,2765],[3465,2761],[3480,2761],[3480,2761],[3491,2761],[3491,2766],[3479,2766],[3465,2765]],"height":10},{"ring":[[3464,2756],[3464,2751],[3477,2752],[3493,2752],[3493,2756],[3477,2756],[3464,2756]],"height":9},{"ring":[[3396,2742],[3413,2745],[3428,2747],[3428,2751],[3411,2747],[3411,2748],[3396,2745],[3396,2742]],"height":10},{"ring":[[3402,2751],[3402,2752],[3408,2752],[3408,2754],[3414,2754],[3415,2757],[3429,2757],[3429,2761],[3416,2761],[3416,2758],[3396,2754],[3396,2751],[3402,2751]],"height":10},{"ring":[[3395,2726],[3395,2722],[3411,2722],[3411,2722],[3424,2722],[3424,2726],[3409,2726],[3409,2726],[3395,2726]],"height":7},{"ring":[[3409,2716],[3409,2717],[3396,2717],[3396,2713],[3411,2713],[3411,2712],[3424,2712],[3424,2717],[3409,2716]],"height":10},{"ring":[[3462,2703],[3462,2701],[3458,2701],[3459,2696],[3462,2696],[3462,2698],[3479,2698],[3497,2698],[3497,2696],[3501,2696],[3501,2701],[3498,2701],[3498,2703],[3462,2703]],"height":6},{"ring":[[3450,2696],[3454,2696],[3454,2701],[3449,2701],[3449,2703],[3429,2703],[3429,2698],[3450,2698],[3450,2696]],"height":10},{"ring":[[3408,2639],[3408,2635],[3436,2635],[3436,2639],[3408,2639]],"height":10},{"ring":[[3406,2696],[3426,2697],[3426,2703],[3401,2701],[3401,2696],[3406,2696]],"height":11},{"ring":[[3404,2692],[3404,2687],[3429,2688],[3429,2692],[3404,2692]],"height":11},{"ring":[[3358,2687],[3365,2687],[3365,2689],[3383,2689],[3383,2693],[3366,2693],[3366,2691],[3357,2691],[3357,2692],[3345,2692],[3345,2688],[3358,2688],[3358,2687]],"height":7},{"ring":[[3342,2716],[3351,2716],[3363,2716],[3363,2735],[3351,2735],[3351,2720],[3342,2719],[3342,2716]],"height":8},{"ring":[[3340,2816],[3347,2816],[3347,2823],[3349,2823],[3349,2826],[3365,2826],[3365,2830],[3352,2830],[3352,2829],[3343,2829],[3340,2826],[3340,2816]],"height":6},{"ring":[[3340,2859],[3338,2851],[3341,2850],[3356,2850],[3356,2859],[3340,2859]],"height":14},{"ring":[[3361,2849],[3383,2849],[3388,2853],[3389,2885],[3340,2885],[3339,2863],[3362,2863],[3361,2849]],"height":12},{"ring":[[3390,2794],[3388,2794],[3388,2802],[3371,2802],[3371,2790],[3377,2790],[3375,2780],[3396,2781],[3397,2776],[3406,2776],[3406,2779],[3413,2779],[3413,2781],[3419,2781],[3419,2783],[3424,2783],[3424,2788],[3423,2788],[3423,2794],[3413,2794],[3412,2787],[3409,2787],[3409,2781],[3397,2780],[3397,2787],[3390,2787],[3390,2794]],"height":6},{"ring":[[3424,2798],[3424,2818],[3411,2818],[3411,2798],[3424,2798]],"height":9},{"ring":[[3298,2807],[3298,2801],[3316,2801],[3317,2796],[3329,2797],[3329,2802],[3328,2802],[3329,2820],[3325,2823],[3309,2824],[3309,2823],[3298,2823],[3298,2807],[3298,2807]],"height":6},{"ring":[[3298,2791],[3298,2791],[3298,2782],[3317,2782],[3317,2778],[3329,2778],[3329,2787],[3329,2787],[3329,2793],[3314,2793],[3313,2797],[3309,2797],[3309,2797],[3298,2797],[3298,2791]],"height":6},{"ring":[[3281,2787],[3295,2787],[3295,2793],[3281,2793],[3281,2795],[3277,2795],[3277,2789],[3281,2789],[3281,2787]],"height":13},{"ring":[[3262,2806],[3284,2808],[3283,2813],[3262,2811],[3262,2806]],"height":14},{"ring":[[3262,2786],[3265,2786],[3263,2777],[3267,2777],[3265,2768],[3269,2768],[3267,2759],[3278,2759],[3278,2760],[3294,2760],[3294,2765],[3276,2765],[3276,2773],[3274,2776],[3274,2783],[3273,2783],[3273,2791],[3272,2793],[3267,2791],[3267,2793],[3264,2793],[3262,2786]],"height":14},{"ring":[[3231,2821],[3258,2821],[3258,2826],[3231,2826],[3231,2821]],"height":12},{"ring":[[3198,2821],[3226,2821],[3226,2826],[3198,2826],[3198,2821]],"height":11},{"ring":[[3031,2933],[3066,2949],[3072,2935],[3077,2937],[3073,2946],[3113,2963],[3104,2967],[3070,2953],[3068,2957],[3104,2973],[3094,2977],[3065,2964],[3062,2972],[3079,2979],[3074,2991],[3067,2996],[3061,3009],[3048,3004],[3048,3000],[3045,2999],[3057,2968],[3029,2956],[3025,2945],[3060,2961],[3062,2956],[3034,2943],[3031,2933]],"height":11},{"ring":[[3020,2866],[3027,2867],[3027,2908],[3020,2908],[3020,2866]],"height":15},{"ring":[[3057,2844],[3075,2844],[3075,2865],[3057,2865],[3057,2857],[3038,2857],[3038,2851],[3057,2851],[3057,2844]],"height":11},{"ring":[[3022,2850],[3036,2850],[3035,2861],[3022,2861],[3022,2850]],"height":6},{"ring":[[3010,2808],[3011,2808],[3011,2801],[3034,2801],[3048,2796],[3048,2798],[3062,2798],[3062,2806],[3078,2812],[3078,2817],[3061,2811],[3061,2813],[3051,2813],[3051,2809],[3024,2819],[3025,2820],[3048,2820],[3048,2819],[3062,2819],[3062,2820],[3083,2820],[3083,2819],[3099,2819],[3099,2824],[3064,2824],[3064,2823],[3047,2823],[3047,2824],[3033,2824],[3033,2820],[3015,2820],[3012,2816],[3010,2816],[3010,2808]],"height":12},{"ring":[[3051,2784],[3057,2784],[3057,2789],[3043,2789],[3044,2793],[3031,2797],[3009,2797],[3009,2792],[3031,2792],[3036,2791],[3052,2785],[3051,2784]],"height":7},{"ring":[[3072,2791],[3085,2791],[3085,2795],[3070,2795],[3070,2797],[3064,2797],[3064,2791],[3072,2791],[3072,2791]],"height":11},{"ring":[[3093,2801],[3099,2801],[3099,2807],[3095,2807],[3095,2814],[3082,2814],[3082,2809],[3093,2809],[3093,2801]],"height":7},{"ring":[[3085,2850],[3096,2850],[3096,2861],[3082,2861],[3082,2854],[3085,2853],[3085,2850]],"height":7},{"ring":[[3119,2815],[3143,2815],[3143,2821],[3119,2821],[3119,2815]],"height":8},{"ring":[[3121,2783],[3138,2782],[3138,2788],[3121,2788],[3121,2783]],"height":6},{"ring":[[3145,2796],[3162,2795],[3162,2801],[3143,2801],[3143,2804],[3119,2804],[3119,2798],[3145,2798],[3145,2796]],"height":9},{"ring":[[3142,2780],[3160,2780],[3160,2785],[3142,2786],[3142,2780]],"height":6},{"ring":[[3108,2737],[3109,2737],[3109,2727],[3111,2727],[3111,2721],[3128,2720],[3128,2721],[3150,2721],[3150,2720],[3158,2720],[3166,2728],[3166,2740],[3167,2740],[3167,2773],[3159,2773],[3159,2770],[3150,2770],[3150,2773],[3145,2773],[3145,2772],[3128,2772],[3128,2772],[3112,2772],[3112,2764],[3097,2764],[3097,2759],[3112,2759],[3112,2758],[3130,2758],[3130,2757],[3145,2757],[3145,2744],[3140,2744],[3140,2743],[3126,2743],[3126,2741],[3108,2741],[3108,2737]],"height":16},{"ring":[[3082,2709],[3082,2686],[3119,2686],[3119,2709],[3082,2709]],"height":14},{"ring":[[3074,2728],[3074,2728],[3074,2721],[3087,2721],[3087,2726],[3087,2726],[3087,2733],[3074,2733],[3074,2728]],"height":10},{"ring":[[3098,2750],[3113,2750],[3113,2748],[3132,2748],[3132,2753],[3112,2753],[3112,2755],[3098,2755],[3098,2754],[3081,2754],[3081,2751],[3098,2751],[3098,2750]],"height":15},{"ring":[[3074,2769],[3083,2769],[3091,2774],[3091,2776],[3085,2776],[3085,2780],[3091,2780],[3092,2783],[3072,2784],[3072,2779],[3083,2778],[3083,2774],[3074,2774],[3074,2769]],"height":13},{"ring":[[3024,2778],[3011,2778],[3011,2773],[3026,2773],[3026,2772],[3035,2772],[3038,2771],[3038,2758],[3037,2757],[3037,2752],[3047,2757],[3047,2753],[3056,2753],[3062,2756],[3059,2765],[3044,2765],[3045,2773],[3057,2774],[3057,2779],[3045,2778],[3045,2783],[3030,2786],[3030,2777],[3024,2777],[3024,2778]],"height":14},{"ring":[[3005,2718],[3017,2720],[3020,2728],[3016,2741],[3012,2745],[3005,2743],[3001,2739],[3004,2717],[3005,2718]],"height":8},{"ring":[[3048,2737],[3048,2737],[3038,2737],[3038,2726],[3042,2722],[3068,2722],[3068,2729],[3069,2729],[3069,2738],[3071,2738],[3071,2743],[3065,2743],[3065,2741],[3058,2741],[3058,2739],[3052,2739],[3052,2737],[3048,2737]],"height":9},{"ring":[[3042,2670],[3044,2663],[3054,2667],[3064,2664],[3065,2671],[3052,2674],[3042,2670]],"height":12},{"ring":[[2996,2662],[3030,2662],[3028,2711],[2992,2705],[2992,2662],[2996,2662]],"height":6},{"ring":[[3079,2636],[3079,2630],[3099,2630],[3098,2635],[3079,2636]],"height":11},{"ring":[[3102,2630],[3117,2630],[3117,2639],[3102,2639],[3102,2630]],"height":12},{"ring":[[3072,2676],[3072,2663],[3087,2663],[3087,2676],[3072,2676]],"height":11},{"ring":[[3097,2676],[3097,2663],[3112,2663],[3112,2676],[3097,2676]],"height":11},{"ring":[[3124,2676],[3124,2663],[3139,2663],[3139,2676],[3124,2676]],"height":11},{"ring":[[3138,2685],[3157,2685],[3158,2707],[3138,2707],[3138,2685]],"height":6},{"ring":[[3131,2641],[3131,2638],[3127,2638],[3127,2642],[3121,2642],[3121,2626],[3127,2626],[3127,2633],[3130,2633],[3131,2631],[3158,2631],[3158,2627],[3165,2627],[3165,2635],[3162,2637],[3152,2637],[3152,2642],[3131,2641]],"height":7},{"ring":[[3179,2636],[3179,2629],[3181,2626],[3193,2626],[3193,2628],[3206,2628],[3206,2626],[3224,2626],[3224,2625],[3233,2625],[3233,2625],[3260,2625],[3260,2625],[3275,2625],[3275,2631],[3262,2631],[3262,2630],[3233,2630],[3233,2629],[3223,2629],[3223,2631],[3205,2631],[3205,2633],[3193,2633],[3193,2643],[3180,2643],[3180,2636],[3179,2636]],"height":6},{"ring":[[3192,2684],[3192,2684],[3178,2684],[3178,2681],[3194,2681],[3194,2679],[3213,2679],[3213,2684],[3192,2684]],"height":6},{"ring":[[3179,2692],[3179,2688],[3193,2688],[3210,2688],[3210,2692],[3179,2692]],"height":12},{"ring":[[3178,2669],[3178,2669],[3178,2655],[3178,2655],[3178,2647],[3185,2648],[3185,2654],[3190,2653],[3193,2653],[3192,2657],[3191,2657],[3191,2664],[3193,2664],[3192,2668],[3191,2668],[3191,2671],[3185,2671],[3184,2677],[3178,2677],[3178,2669]],"height":10},{"ring":[[3150,2675],[3150,2662],[3159,2662],[3163,2665],[3163,2675],[3150,2675]],"height":13},{"ring":[[3192,2751],[3192,2755],[3179,2755],[3179,2750],[3195,2750],[3195,2748],[3211,2748],[3211,2751],[3192,2751]],"height":7},{"ring":[[3222,2774],[3222,2756],[3230,2756],[3230,2774],[3222,2774]],"height":8},{"ring":[[3192,2715],[3192,2719],[3179,2719],[3179,2714],[3195,2714],[3195,2712],[3211,2712],[3211,2715],[3192,2715]],"height":7},{"ring":[[3223,2720],[3223,2720],[3223,2714],[3233,2714],[3233,2714],[3246,2714],[3246,2718],[3233,2717],[3233,2723],[3223,2723],[3223,2720]],"height":13},{"ring":[[3246,2746],[3246,2755],[3242,2755],[3242,2762],[3249,2762],[3249,2763],[3259,2763],[3259,2753],[3255,2755],[3247,2740],[3247,2736],[3253,2736],[3253,2746],[3256,2743],[3263,2754],[3265,2754],[3264,2763],[3258,2763],[3258,2772],[3252,2772],[3252,2771],[3243,2771],[3243,2766],[3236,2766],[3236,2757],[3240,2757],[3240,2746],[3246,2746]],"height":11},{"ring":[[3248,2778],[3248,2776],[3258,2776],[3258,2780],[3258,2780],[3259,2793],[3259,2803],[3248,2803],[3248,2778]],"height":7},{"ring":[[3298,2736],[3298,2736],[3298,2698],[3313,2698],[3313,2697],[3323,2697],[3331,2706],[3331,2718],[3329,2718],[3329,2723],[3326,2723],[3326,2729],[3329,2729],[3329,2733],[3329,2733],[3326,2733],[3326,2738],[3329,2738],[3329,2742],[3326,2742],[3326,2748],[3329,2747],[3329,2752],[3326,2752],[3326,2758],[3329,2758],[3329,2773],[3314,2773],[3314,2776],[3298,2776],[3298,2752],[3298,2752],[3298,2742],[3298,2742],[3298,2736]],"height":8},{"ring":[[3288,2738],[3294,2736],[3295,2742],[3286,2745],[3286,2745],[3269,2746],[3269,2740],[3288,2740],[3288,2738]],"height":8},{"ring":[[3269,2721],[3288,2721],[3288,2721],[3294,2719],[3295,2725],[3290,2726],[3291,2734],[3283,2736],[3269,2736],[3269,2731],[3253,2731],[3253,2727],[3263,2727],[3263,2723],[3269,2723],[3269,2721]],"height":16},{"ring":[[3267,2711],[3276,2708],[3277,2711],[3293,2711],[3293,2716],[3279,2716],[3279,2714],[3269,2716],[3267,2711]],"height":13},{"ring":[[3268,2667],[3268,2667],[3268,2653],[3274,2653],[3274,2654],[3292,2654],[3292,2667],[3292,2667],[3292,2671],[3286,2671],[3286,2671],[3277,2671],[3268,2671],[3268,2667]],"height":9},{"ring":[[3279,2692],[3284,2690],[3285,2695],[3292,2695],[3295,2699],[3293,2699],[3293,2706],[3279,2706],[3279,2701],[3281,2701],[3279,2692]],"height":15},{"ring":[[3242,2677],[3242,2675],[3229,2675],[3229,2670],[3246,2670],[3246,2667],[3254,2667],[3254,2672],[3253,2672],[3252,2678],[3242,2677]],"height":7},{"ring":[[3239,2681],[3264,2681],[3264,2686],[3239,2685],[3239,2681]],"height":11},{"ring":[[3246,2660],[3247,2660],[3247,2653],[3263,2653],[3263,2665],[3254,2665],[3246,2664],[3246,2660]],"height":7},{"ring":[[3232,2634],[3245,2634],[3245,2634],[3277,2634],[3278,2634],[3295,2635],[3295,2635],[3316,2635],[3315,2633],[3328,2633],[3331,2634],[3331,2658],[3325,2653],[3325,2661],[3328,2661],[3331,2661],[3331,2693],[3327,2689],[3327,2694],[3307,2694],[3307,2693],[3296,2693],[3296,2686],[3269,2686],[3269,2681],[3294,2682],[3294,2682],[3308,2682],[3308,2678],[3309,2678],[3309,2672],[3298,2671],[3298,2665],[3297,2665],[3297,2658],[3297,2658],[3297,2650],[3247,2650],[3247,2648],[3233,2648],[3233,2640],[3232,2640],[3232,2634]],"height":16},{"ring":[[3286,2604],[3256,2604],[3256,2600],[3288,2600],[3288,2600],[3301,2600],[3301,2604],[3319,2604],[3319,2596],[3316,2596],[3316,2596],[3306,2596],[3306,2591],[3316,2591],[3316,2590],[3326,2590],[3326,2596],[3330,2596],[3330,2606],[3323,2608],[3323,2616],[3301,2616],[3301,2610],[3301,2610],[3301,2604],[3286,2604],[3286,2604]],"height":12},{"ring":[[3271,2614],[3271,2614],[3271,2608],[3298,2608],[3298,2618],[3271,2618],[3271,2614]],"height":7},{"ring":[[3240,2613],[3240,2613],[3240,2607],[3262,2607],[3262,2613],[3266,2613],[3266,2617],[3240,2617],[3240,2613]],"height":16},{"ring":[[3256,2564],[3272,2565],[3272,2564],[3285,2564],[3285,2568],[3270,2568],[3270,2569],[3243,2569],[3243,2565],[3256,2565],[3256,2564]],"height":13},{"ring":[[3255,2574],[3255,2575],[3272,2575],[3272,2572],[3285,2572],[3285,2576],[3270,2576],[3270,2579],[3257,2579],[3257,2578],[3243,2577],[3243,2574],[3255,2574]],"height":15},{"ring":[[3231,2543],[3231,2539],[3245,2539],[3245,2538],[3262,2538],[3262,2547],[3271,2547],[3271,2546],[3279,2546],[3280,2551],[3271,2551],[3261,2551],[3261,2551],[3246,2551],[3246,2544],[3245,2544],[3245,2543],[3231,2543]],"height":10},{"ring":[[3260,2560],[3247,2560],[3247,2556],[3261,2556],[3261,2555],[3270,2555],[3270,2556],[3280,2555],[3280,2560],[3271,2560],[3271,2559],[3260,2560],[3260,2560]],"height":12},{"ring":[[3304,2545],[3304,2549],[3301,2549],[3301,2551],[3293,2553],[3293,2556],[3288,2556],[3288,2558],[3283,2558],[3283,2552],[3288,2552],[3288,2550],[3296,2547],[3300,2543],[3304,2545]],"height":11},{"ring":[[3298,2489],[3298,2485],[3312,2485],[3312,2484],[3331,2484],[3331,2489],[3312,2489],[3312,2489],[3298,2489]],"height":11},{"ring":[[3277,2463],[3261,2462],[3261,2457],[3279,2457],[3301,2457],[3301,2463],[3277,2463]],"height":8},{"ring":[[3274,2499],[3274,2494],[3295,2495],[3295,2500],[3274,2499]],"height":7},{"ring":[[3259,2487],[3261,2487],[3261,2478],[3268,2478],[3268,2487],[3269,2487],[3270,2499],[3260,2499],[3259,2487]],"height":9},{"ring":[[3231,2463],[3231,2463],[3215,2463],[3215,2457],[3248,2457],[3248,2463],[3231,2463]],"height":6},{"ring":[[3262,2503],[3276,2503],[3276,2511],[3276,2511],[3276,2517],[3262,2517],[3262,2510],[3243,2510],[3243,2504],[3262,2504],[3262,2503]],"height":10},{"ring":[[3231,2528],[3231,2524],[3244,2524],[3244,2520],[3262,2520],[3262,2520],[3276,2520],[3276,2526],[3261,2526],[3261,2535],[3243,2535],[3243,2535],[3231,2535],[3231,2528],[3231,2528]],"height":14},{"ring":[[3213,2507],[3213,2507],[3213,2501],[3222,2501],[3222,2501],[3236,2501],[3236,2505],[3225,2505],[3225,2511],[3213,2511],[3213,2507]],"height":15},{"ring":[[3190,2491],[3190,2493],[3211,2493],[3211,2497],[3190,2497],[3190,2498],[3187,2498],[3187,2505],[3179,2505],[3179,2488],[3190,2491]],"height":11},{"ring":[[3178,2476],[3179,2476],[3179,2464],[3180,2464],[3180,2461],[3191,2461],[3191,2457],[3202,2457],[3202,2457],[3210,2457],[3210,2467],[3201,2467],[3201,2472],[3211,2472],[3211,2476],[3201,2476],[3201,2485],[3211,2485],[3211,2489],[3192,2489],[3192,2485],[3179,2484],[3178,2476]],"height":14},{"ring":[[3177,2515],[3179,2515],[3179,2508],[3191,2509],[3191,2501],[3199,2501],[3199,2507],[3210,2508],[3209,2513],[3209,2513],[3209,2524],[3209,2524],[3209,2534],[3209,2534],[3209,2539],[3193,2539],[3193,2537],[3185,2537],[3185,2544],[3177,2544],[3177,2533],[3177,2533],[3177,2527],[3185,2527],[3185,2521],[3192,2521],[3193,2513],[3184,2513],[3184,2521],[3177,2521],[3177,2515]],"height":13},{"ring":[[3177,2578],[3177,2578],[3177,2570],[3188,2570],[3188,2560],[3205,2560],[3205,2564],[3225,2564],[3225,2575],[3225,2575],[3225,2580],[3234,2580],[3234,2583],[3243,2583],[3243,2582],[3254,2582],[3254,2583],[3272,2583],[3272,2581],[3285,2581],[3285,2586],[3269,2586],[3269,2587],[3256,2587],[3256,2586],[3239,2586],[3236,2593],[3233,2591],[3233,2600],[3229,2600],[3229,2609],[3234,2609],[3234,2615],[3227,2615],[3227,2615],[3218,2615],[3218,2609],[3222,2609],[3222,2599],[3215,2599],[3215,2590],[3210,2590],[3210,2589],[3190,2589],[3190,2590],[3178,2590],[3178,2582],[3177,2582],[3177,2578]],"height":9},{"ring":[[3202,2609],[3179,2608],[3179,2604],[3193,2604],[3193,2595],[3209,2595],[3209,2602],[3214,2602],[3214,2607],[3202,2607],[3202,2609]],"height":10},{"ring":[[3154,2597],[3154,2575],[3160,2577],[3163,2580],[3163,2598],[3154,2597]],"height":15},{"ring":[[3119,2600],[3119,2594],[3134,2594],[3147,2594],[3147,2602],[3164,2602],[3164,2607],[3131,2608],[3131,2616],[3121,2616],[3121,2600],[3119,2600]],"height":11},{"ring":[[3120,2583],[3120,2578],[3133,2577],[3133,2578],[3148,2578],[3148,2583],[3136,2583],[3136,2583],[3120,2583]],"height":13},{"ring":[[3086,2543],[3086,2536],[3105,2536],[3105,2552],[3099,2552],[3091,2543],[3086,2543]],"height":12},{"ring":[[3071,2586],[3066,2587],[3063,2589],[3062,2597],[3052,2597],[3053,2586],[3062,2578],[3071,2576],[3071,2586]],"height":7},{"ring":[[3077,2599],[3077,2591],[3097,2591],[3097,2599],[3096,2599],[3096,2608],[3082,2608],[3082,2599],[3077,2599]],"height":6},{"ring":[[3078,2586],[3078,2576],[3097,2576],[3097,2586],[3078,2586]],"height":12},{"ring":[[3100,2619],[3100,2611],[3117,2611],[3117,2618],[3100,2619]],"height":8},{"ring":[[3059,2606],[3059,2639],[3050,2639],[3050,2606],[3059,2606]],"height":6},{"ring":[[3041,2582],[3035,2570],[3036,2533],[3032,2523],[3031,2497],[3081,2497],[3081,2563],[3064,2563],[3054,2566],[3047,2571],[3041,2582]],"height":13},{"ring":[[3087,2498],[3087,2489],[3102,2489],[3102,2498],[3087,2498]],"height":12},{"ring":[[3074,2489],[3063,2489],[3063,2478],[3057,2478],[3057,2484],[3042,2484],[3042,2465],[3059,2465],[3059,2467],[3067,2467],[3067,2475],[3074,2475],[3074,2489]],"height":10},{"ring":[[3087,2522],[3087,2509],[3102,2509],[3102,2522],[3087,2522]],"height":11},{"ring":[[3118,2506],[3117,2512],[3120,2517],[3127,2520],[3131,2518],[3137,2524],[3129,2529],[3116,2525],[3111,2518],[3110,2506],[3118,2506]],"height":15},{"ring":[[3111,2532],[3138,2532],[3151,2545],[3149,2547],[3150,2554],[3111,2554],[3111,2532]],"height":10},{"ring":[[3139,2525],[3138,2508],[3141,2505],[3144,2507],[3162,2507],[3162,2541],[3155,2541],[3139,2525]],"height":11},{"ring":[[3108,2498],[3108,2488],[3119,2488],[3119,2498],[3108,2498]],"height":6},{"ring":[[3123,2461],[3143,2462],[3143,2474],[3146,2479],[3150,2483],[3162,2483],[3162,2502],[3141,2502],[3137,2495],[3128,2495],[3128,2487],[3123,2486],[3123,2461]],"height":15},{"ring":[[3104,2458],[3104,2460],[3118,2460],[3118,2468],[3105,2468],[3105,2468],[3099,2468],[3099,2476],[3089,2476],[3089,2465],[3097,2465],[3097,2458],[3104,2458]],"height":6},{"ring":[[3101,2283],[3101,2282],[3166,2282],[3167,2292],[3166,2292],[3166,2301],[3159,2301],[3162,2308],[3160,2310],[3160,2313],[3146,2313],[3146,2309],[3132,2309],[3132,2311],[3122,2312],[3122,2294],[3102,2294],[3102,2289],[3109,2289],[3109,2283],[3101,2283]],"height":7},{"ring":[[3087,2323],[3087,2318],[3098,2318],[3098,2325],[3099,2325],[3099,2330],[3088,2330],[3088,2323],[3087,2323]],"height":13},{"ring":[[3139,2363],[3139,2356],[3156,2356],[3156,2359],[3162,2359],[3162,2363],[3139,2363]],"height":6},{"ring":[[3139,2352],[3139,2346],[3156,2346],[3156,2348],[3162,2348],[3162,2352],[3139,2352]],"height":16},{"ring":[[3121,2331],[3121,2333],[3135,2333],[3135,2336],[3152,2336],[3152,2331],[3164,2331],[3164,2336],[3155,2336],[3155,2342],[3136,2342],[3136,2348],[3124,2348],[3124,2344],[3102,2345],[3102,2331],[3121,2331]],"height":14},{"ring":[[3195,2318],[3195,2319],[3211,2319],[3209,2313],[3226,2309],[3227,2312],[3239,2312],[3239,2321],[3251,2321],[3251,2326],[3238,2326],[3238,2327],[3227,2327],[3227,2324],[3212,2325],[3212,2324],[3195,2324],[3195,2324],[3182,2325],[3182,2318],[3195,2318]],"height":11},{"ring":[[3207,2289],[3207,2282],[3214,2282],[3214,2289],[3212,2289],[3213,2301],[3209,2303],[3207,2300],[3207,2289],[3207,2289]],"height":15},{"ring":[[3192,2334],[3192,2335],[3180,2336],[3180,2330],[3194,2330],[3194,2329],[3208,2328],[3208,2329],[3222,2329],[3222,2334],[3210,2334],[3210,2333],[3192,2334]],"height":12},{"ring":[[3191,2363],[3179,2363],[3179,2358],[3195,2357],[3195,2349],[3207,2349],[3207,2351],[3223,2351],[3223,2350],[3230,2350],[3230,2355],[3221,2355],[3221,2356],[3206,2356],[3206,2362],[3191,2362],[3191,2363]],"height":7},{"ring":[[3191,2370],[3191,2371],[3179,2372],[3179,2366],[3193,2366],[3193,2365],[3206,2365],[3206,2370],[3191,2370]],"height":9},{"ring":[[3192,2379],[3192,2380],[3179,2381],[3179,2375],[3193,2375],[3193,2374],[3206,2374],[3206,2379],[3192,2379]],"height":12},{"ring":[[3178,2348],[3178,2338],[3182,2338],[3208,2338],[3208,2344],[3182,2344],[3182,2349],[3192,2349],[3192,2354],[3179,2354],[3179,2348],[3178,2348]],"height":6},{"ring":[[3168,2383],[3167,2435],[3162,2446],[3158,2447],[3104,2447],[3104,2416],[3120,2389],[3153,2389],[3153,2383],[3168,2383]],"height":15},{"ring":[[3179,2408],[3179,2408],[3179,2398],[3179,2393],[3191,2392],[3191,2394],[3210,2394],[3210,2394],[3222,2394],[3222,2399],[3221,2399],[3207,2399],[3207,2404],[3221,2404],[3221,2409],[3204,2409],[3204,2408],[3193,2408],[3193,2405],[3187,2405],[3187,2413],[3179,2413],[3179,2408]],"height":11},{"ring":[[3223,2445],[3211,2445],[3203,2433],[3203,2447],[3182,2448],[3179,2446],[3177,2443],[3177,2426],[3194,2426],[3196,2432],[3207,2432],[3206,2426],[3225,2426],[3225,2425],[3246,2425],[3246,2425],[3250,2426],[3250,2442],[3223,2442],[3223,2445]],"height":15},{"ring":[[3261,2396],[3261,2396],[3254,2396],[3254,2391],[3263,2391],[3263,2390],[3272,2387],[3274,2392],[3261,2396]],"height":7},{"ring":[[3255,2400],[3255,2401],[3266,2400],[3266,2399],[3276,2396],[3277,2401],[3265,2405],[3258,2405],[3258,2405],[3247,2405],[3247,2400],[3255,2400]],"height":14},{"ring":[[3255,2429],[3269,2428],[3270,2433],[3262,2433],[3263,2439],[3271,2439],[3271,2444],[3256,2445],[3255,2429]],"height":14},{"ring":[[3252,2346],[3252,2346],[3229,2346],[3229,2341],[3252,2341],[3266,2341],[3266,2346],[3252,2346]],"height":13},{"ring":[[3236,2336],[3236,2331],[3251,2331],[3251,2331],[3265,2331],[3265,2336],[3236,2336]],"height":10},{"ring":[[3231,2285],[3231,2287],[3260,2287],[3260,2296],[3231,2296],[3231,2296],[3217,2295],[3217,2285],[3231,2285]],"height":8},{"ring":[[3261,2286],[3261,2282],[3280,2282],[3280,2292],[3269,2293],[3268,2286],[3261,2286]],"height":11},{"ring":[[3313,2475],[3315,2475],[3315,2469],[3323,2469],[3323,2461],[3329,2461],[3329,2467],[3327,2467],[3327,2475],[3331,2475],[3331,2480],[3313,2480],[3313,2480],[3299,2480],[3299,2475],[3313,2476],[3313,2475]],"height":16},{"ring":[[3312,2493],[3330,2493],[3330,2497],[3299,2497],[3299,2493],[3312,2493],[3312,2493]],"height":12},{"ring":[[3386,2464],[3386,2459],[3424,2459],[3424,2464],[3386,2464]],"height":12},{"ring":[[3382,2484],[3384,2484],[3384,2476],[3385,2476],[3385,2468],[3405,2468],[3405,2466],[3423,2466],[3423,2472],[3427,2472],[3427,2477],[3426,2477],[3427,2486],[3420,2487],[3420,2487],[3401,2487],[3401,2488],[3382,2488],[3382,2484]],"height":15},{"ring":[[3373,2525],[3373,2511],[3394,2511],[3394,2536],[3387,2536],[3387,2525],[3373,2525]],"height":11},{"ring":[[3339,2522],[3344,2522],[3344,2523],[3357,2523],[3357,2527],[3346,2527],[3346,2545],[3346,2545],[3346,2553],[3339,2553],[3339,2547],[3340,2547],[3339,2539],[3340,2539],[3339,2527],[3339,2527],[3339,2522]],"height":9},{"ring":[[3309,2506],[3309,2502],[3324,2502],[3324,2501],[3330,2501],[3330,2523],[3324,2523],[3324,2506],[3309,2506]],"height":16},{"ring":[[3339,2562],[3339,2556],[3349,2556],[3349,2559],[3363,2559],[3363,2563],[3362,2563],[3362,2570],[3342,2570],[3342,2562],[3339,2562]],"height":15},{"ring":[[3311,2565],[3312,2565],[3312,2571],[3305,2571],[3305,2565],[3296,2565],[3296,2570],[3289,2570],[3289,2563],[3297,2563],[3297,2559],[3305,2559],[3304,2556],[3311,2555],[3311,2565]],"height":10},{"ring":[[3342,2583],[3361,2583],[3361,2596],[3342,2596],[3342,2583]],"height":16},{"ring":[[3364,2583],[3375,2583],[3375,2631],[3377,2631],[3377,2636],[3358,2636],[3358,2628],[3354,2628],[3354,2611],[3366,2611],[3366,2608],[3341,2608],[3341,2600],[3364,2600],[3364,2583]],"height":15},{"ring":[[3366,2566],[3368,2566],[3368,2553],[3384,2553],[3384,2560],[3407,2560],[3407,2571],[3385,2571],[3385,2571],[3365,2571],[3366,2566]],"height":13},{"ring":[[3422,2551],[3422,2552],[3417,2552],[3417,2547],[3424,2547],[3424,2546],[3440,2546],[3440,2552],[3422,2551]],"height":8},{"ring":[[3421,2566],[3421,2566],[3463,2566],[3463,2571],[3442,2570],[3442,2571],[3421,2570],[3421,2571],[3416,2571],[3416,2566],[3421,2566]],"height":16},{"ring":[[3388,2503],[3407,2503],[3409,2515],[3405,2515],[3405,2508],[3388,2508],[3388,2503]],"height":6},{"ring":[[3413,2516],[3413,2505],[3417,2505],[3417,2508],[3437,2507],[3438,2513],[3450,2513],[3450,2519],[3431,2519],[3431,2523],[3414,2523],[3414,2516],[3413,2516]],"height":12},{"ring":[[3434,2462],[3434,2458],[3448,2458],[3448,2458],[3464,2458],[3464,2464],[3448,2464],[3448,2462],[3434,2462]],"height":13},{"ring":[[3434,2486],[3434,2486],[3434,2478],[3446,2478],[3446,2480],[3464,2480],[3464,2480],[3483,2481],[3483,2486],[3467,2486],[3467,2486],[3446,2486],[3446,2490],[3434,2490],[3434,2486]],"height":15},{"ring":[[3435,2493],[3451,2499],[3451,2500],[3467,2500],[3467,2504],[3451,2504],[3468,2511],[3468,2512],[3484,2512],[3484,2510],[3500,2511],[3500,2516],[3482,2516],[3482,2516],[3469,2516],[3452,2510],[3452,2504],[3435,2498],[3435,2493]],"height":7},{"ring":[[3448,2467],[3464,2468],[3464,2470],[3485,2470],[3485,2464],[3467,2464],[3467,2459],[3486,2459],[3486,2457],[3502,2457],[3502,2473],[3502,2473],[3502,2479],[3486,2479],[3486,2475],[3467,2475],[3467,2473],[3448,2473],[3448,2472],[3434,2472],[3434,2468],[3448,2468],[3448,2467]],"height":11},{"ring":[[3468,2496],[3468,2496],[3450,2494],[3451,2491],[3470,2493],[3470,2491],[3482,2491],[3482,2496],[3468,2496]],"height":7},{"ring":[[3523,2501],[3523,2496],[3544,2496],[3544,2502],[3523,2501]],"height":6},{"ring":[[3523,2491],[3523,2485],[3544,2485],[3545,2491],[3523,2491]],"height":11},{"ring":[[3544,2535],[3544,2539],[3522,2538],[3522,2533],[3545,2533],[3545,2531],[3557,2531],[3557,2535],[3544,2535]],"height":7},{"ring":[[3526,2526],[3525,2506],[3543,2506],[3544,2526],[3526,2526]],"height":11},{"ring":[[3470,2505],[3470,2501],[3484,2501],[3484,2501],[3500,2501],[3500,2506],[3484,2506],[3484,2505],[3470,2505]],"height":14},{"ring":[[3501,2572],[3501,2567],[3516,2567],[3516,2574],[3533,2574],[3533,2584],[3544,2584],[3549,2584],[3553,2588],[3553,2600],[3554,2611],[3553,2631],[3553,2655],[3554,2655],[3554,2666],[3552,2666],[3552,2694],[3552,2694],[3552,2699],[3549,2702],[3520,2702],[3520,2701],[3514,2701],[3513,2703],[3509,2702],[3509,2699],[3506,2699],[3506,2695],[3512,2695],[3512,2696],[3524,2696],[3524,2678],[3524,2666],[3523,2666],[3523,2660],[3526,2660],[3526,2664],[3534,2664],[3533,2657],[3549,2657],[3549,2651],[3535,2651],[3535,2648],[3519,2648],[3519,2644],[3535,2644],[3535,2639],[3536,2639],[3536,2630],[3550,2630],[3550,2623],[3537,2623],[3537,2619],[3549,2619],[3549,2614],[3535,2614],[3535,2610],[3549,2610],[3549,2605],[3532,2604],[3532,2607],[3518,2607],[3518,2603],[3534,2603],[3534,2600],[3549,2601],[3549,2600],[3549,2592],[3547,2589],[3516,2589],[3516,2571],[3501,2572]],"height":13},{"ring":[[3485,2567],[3485,2567],[3485,2560],[3497,2560],[3497,2565],[3497,2565],[3497,2571],[3485,2571],[3485,2567]],"height":6},{"ring":[[3542,2566],[3543,2569],[3521,2569],[3521,2563],[3545,2563],[3545,2561],[3556,2561],[3556,2565],[3542,2566]],"height":12},{"ring":[[3543,2556],[3543,2559],[3521,2559],[3522,2553],[3545,2553],[3545,2551],[3556,2551],[3556,2556],[3543,2556]],"height":12},{"ring":[[3543,2546],[3543,2548],[3522,2548],[3522,2542],[3546,2542],[3546,2541],[3557,2541],[3557,2546],[3543,2546]],"height":7},{"ring":[[3579,2390],[3594,2389],[3593,2396],[3599,2396],[3600,2398],[3607,2400],[3608,2405],[3610,2404],[3641,2434],[3637,2442],[3593,2442],[3593,2440],[3598,2437],[3598,2431],[3593,2431],[3586,2438],[3578,2440],[3579,2390]],"height":6},{"ring":[[3642,2750],[3647,2750],[3647,2755],[3642,2755],[3625,2756],[3625,2751],[3642,2750]],"height":6},{"ring":[[3647,2820],[3626,2821],[3626,2814],[3647,2814],[3647,2820]],"height":15},{"ring":[[3628,2853],[3647,2853],[3647,2909],[3627,2909],[3628,2853]],"height":12},{"ring":[[3124,3843],[3144,3843],[3144,3861],[3124,3861],[3124,3843]],"height":11},{"ring":[[3032,3870],[3034,3868],[3041,3871],[3057,3866],[3062,3869],[3064,3876],[3061,3877],[3052,3874],[3036,3878],[3032,3876],[3032,3870]],"height":15},{"ring":[[3033,3895],[3033,3889],[3036,3886],[3052,3891],[3062,3887],[3064,3889],[3062,3895],[3057,3898],[3041,3893],[3035,3896],[3033,3895]],"height":15},{"ring":[[3128,3782],[3155,3787],[3153,3826],[3124,3824],[3128,3782]],"height":7},{"ring":[[3540,3612],[3550,3612],[3550,3602],[3556,3602],[3556,3653],[3540,3653],[3540,3612]],"height":8},{"ring":[[3575,3626],[3620,3626],[3620,3654],[3617,3657],[3575,3656],[3575,3626]],"height":6},{"ring":[[3772,1736],[3777,1736],[3777,1736],[3792,1736],[3792,1741],[3779,1741],[3779,1741],[3772,1741],[3772,1736]],"height":8},{"ring":[[3743,1733],[3749,1733],[3749,1734],[3756,1734],[3756,1735],[3763,1735],[3763,1740],[3757,1740],[3757,1739],[3750,1740],[3750,1739],[3743,1739],[3743,1733]],"height":14},{"ring":[[3718,1731],[3724,1731],[3724,1732],[3731,1732],[3731,1733],[3738,1733],[3738,1738],[3733,1739],[3733,1737],[3726,1737],[3726,1736],[3718,1736],[3718,1731]],"height":16},{"ring":[[3736,1707],[3736,1701],[3746,1702],[3758,1702],[3758,1707],[3749,1707],[3736,1707]],"height":16},{"ring":[[3734,1719],[3734,1713],[3749,1713],[3763,1713],[3762,1719],[3749,1719],[3749,1719],[3734,1719]],"height":7},{"ring":[[3740,1697],[3740,1691],[3757,1691],[3757,1697],[3740,1697]],"height":12},{"ring":[[3777,1688],[3777,1683],[3789,1683],[3789,1683],[3803,1683],[3802,1689],[3789,1689],[3789,1688],[3777,1688]],"height":13},{"ring":[[3795,1736],[3801,1736],[3801,1736],[3810,1736],[3816,1736],[3816,1741],[3811,1742],[3811,1742],[3803,1742],[3803,1741],[3796,1741],[3795,1736]],"height":12},{"ring":[[3775,1880],[3775,1894],[3787,1894],[3787,1880],[3795,1880],[3795,1900],[3767,1900],[3767,1880],[3775,1880]],"height":9},{"ring":[[3613,2046],[3613,2025],[3618,2025],[3619,2031],[3623,2035],[3626,2035],[3626,2045],[3613,2046]],"height":13},{"ring":[[3664,2058],[3664,2053],[3685,2053],[3685,2058],[3664,2058]],"height":7},{"ring":[[3648,2032],[3647,2026],[3665,2026],[3689,2026],[3689,2032],[3665,2031],[3648,2032]],"height":12},{"ring":[[3680,2047],[3679,2042],[3702,2042],[3702,2047],[3680,2047]],"height":11},{"ring":[[3692,2032],[3692,2026],[3723,2026],[3723,2032],[3692,2032]],"height":15},{"ring":[[3663,2105],[3660,2099],[3663,2096],[3680,2096],[3680,2105],[3663,2105]],"height":9},{"ring":[[3627,2166],[3627,2181],[3638,2185],[3636,2190],[3630,2188],[3618,2188],[3618,2166],[3627,2166]],"height":16},{"ring":[[3644,2171],[3644,2166],[3662,2166],[3662,2167],[3700,2167],[3700,2168],[3723,2168],[3723,2173],[3702,2173],[3702,2173],[3682,2173],[3665,2173],[3665,2171],[3644,2171]],"height":13},{"ring":[[3693,2162],[3693,2157],[3725,2157],[3725,2162],[3693,2162]],"height":7},{"ring":[[3702,2182],[3702,2177],[3722,2177],[3722,2182],[3702,2182]],"height":8},{"ring":[[3666,2193],[3666,2187],[3683,2187],[3683,2188],[3705,2188],[3722,2187],[3722,2193],[3686,2193],[3686,2193],[3666,2193]],"height":12},{"ring":[[4070,2147],[4082,2146],[4088,2201],[4076,2203],[4075,2200],[4070,2171],[4070,2147]],"height":7},{"ring":[[4391,2161],[4406,2162],[4406,2175],[4391,2175],[4391,2161]],"height":15},{"ring":[[4459,2209],[4459,2228],[4457,2231],[4396,2230],[4392,2226],[4394,2202],[4452,2205],[4459,2209]],"height":11},{"ring":[[4695,2214],[4707,2214],[4707,2211],[4718,2211],[4718,2209],[4735,2209],[4735,2216],[4726,2216],[4725,2221],[4714,2221],[4714,2222],[4695,2222],[4695,2214]],"height":8},{"ring":[[4841,1496],[4841,1471],[4857,1471],[4857,1496],[4841,1496]],"height":14},{"ring":[[4837,1472],[4837,1493],[4821,1493],[4821,1472],[4837,1472]],"height":7},{"ring":[[4861,1473],[4881,1473],[4881,1483],[4861,1483],[4861,1473]],"height":10},{"ring":[[4904,1446],[4922,1446],[4922,1455],[4903,1455],[4904,1446]],"height":9},{"ring":[[4872,1357],[4914,1357],[4914,1363],[4872,1363],[4872,1357]],"height":15},{"ring":[[4645,1427],[4726,1427],[4727,1466],[4645,1466],[4645,1427]],"height":16},{"ring":[[4267,1342],[4299,1342],[4299,1381],[4267,1381],[4267,1342]],"height":16},{"ring":[[4494,1380],[4494,1367],[4514,1367],[4514,1380],[4494,1380]],"height":9},{"ring":[[4530,1402],[4517,1402],[4517,1358],[4531,1358],[4530,1402]],"height":6},{"ring":[[4513,1385],[4513,1398],[4493,1398],[4493,1385],[4513,1385]],"height":9},{"ring":[[4517,1355],[4517,1320],[4531,1320],[4531,1355],[4517,1355]],"height":7},{"ring":[[4567,1237],[4567,1266],[4556,1266],[4556,1237],[4567,1237]],"height":6},{"ring":[[4572,1235],[4572,1213],[4584,1213],[4585,1235],[4572,1235]],"height":6},{"ring":[[4544,1236],[4543,1272],[4529,1272],[4530,1236],[4544,1236]],"height":13},{"ring":[[4441,1265],[4470,1238],[4477,1246],[4448,1273],[4441,1265]],"height":12},{"ring":[[4652,1213],[4627,1213],[4627,1204],[4652,1203],[4652,1213]],"height":8},{"ring":[[4588,1222],[4607,1221],[4607,1234],[4588,1234],[4588,1222]],"height":8},{"ring":[[4808,1261],[4808,1232],[4827,1232],[4826,1261],[4808,1261]],"height":12},{"ring":[[4784,1259],[4804,1259],[4805,1275],[4785,1276],[4784,1259]],"height":7},{"ring":[[4785,1255],[4785,1239],[4804,1239],[4804,1255],[4785,1255]],"height":9},{"ring":[[4873,1320],[4913,1321],[4913,1337],[4893,1337],[4893,1354],[4870,1353],[4870,1339],[4873,1339],[4873,1320]],"height":16},{"ring":[[4852,1242],[4882,1242],[4882,1257],[4852,1258],[4852,1242]],"height":12},{"ring":[[4831,1260],[4831,1232],[4847,1232],[4847,1260],[4831,1260]],"height":11},{"ring":[[3607,2400],[3608,2405],[3610,2404],[3641,2434],[3637,2442],[3607,2442],[3607,2400]],"height":12},{"ring":[[3748,2496],[3754,2490],[3768,2505],[3762,2511],[3758,2507],[3745,2508],[3735,2520],[3729,2514],[3748,2496]],"height":14},{"ring":[[4067,2458],[4117,2458],[4122,2513],[4063,2515],[4067,2458]],"height":6},{"ring":[[4153,2652],[4159,2654],[4158,2674],[4153,2674],[4153,2652]],"height":7},{"ring":[[4229,2627],[4281,2626],[4275,2651],[4252,2658],[4232,2661],[4228,2646],[4229,2627]],"height":6},{"ring":[[4238,2745],[4258,2749],[4257,2754],[4237,2750],[4238,2745]],"height":16},{"ring":[[4031,2863],[4053,2865],[4053,2883],[4029,2881],[4031,2863]],"height":13},{"ring":[[3842,2717],[3858,2746],[3842,2756],[3842,2717]],"height":14},{"ring":[[3755,2776],[3755,2772],[3775,2772],[3793,2772],[3793,2776],[3774,2776],[3755,2776]],"height":13},{"ring":[[3733,2778],[3733,2779],[3718,2781],[3718,2787],[3731,2787],[3731,2792],[3710,2793],[3710,2790],[3703,2790],[3703,2787],[3697,2786],[3697,2783],[3710,2782],[3710,2778],[3736,2775],[3736,2774],[3750,2775],[3750,2779],[3733,2778]],"height":6},{"ring":[[3713,2755],[3715,2755],[3715,2752],[3722,2752],[3722,2756],[3724,2756],[3724,2754],[3731,2754],[3731,2762],[3726,2762],[3726,2764],[3722,2764],[3722,2761],[3716,2762],[3713,2755]],"height":13},{"ring":[[3667,2755],[3667,2751],[3687,2751],[3687,2751],[3710,2751],[3710,2756],[3690,2756],[3690,2755],[3667,2755]],"height":16},{"ring":[[3688,2778],[3688,2773],[3699,2773],[3703,2771],[3710,2771],[3710,2775],[3703,2776],[3699,2778],[3688,2778]],"height":10},{"ring":[[3642,2750],[3664,2750],[3664,2755],[3644,2755],[3625,2756],[3625,2751],[3642,2750]],"height":13},{"ring":[[3644,2775],[3644,2770],[3664,2770],[3664,2775],[3644,2775]],"height":8},{"ring":[[3644,2784],[3644,2779],[3664,2778],[3664,2784],[3644,2784]],"height":6},{"ring":[[3611,2824],[3607,2821],[3607,2799],[3622,2813],[3622,2821],[3611,2824]],"height":6},{"ring":[[3628,2853],[3658,2853],[3658,2909],[3627,2909],[3628,2853]],"height":12},{"ring":[[3677,2813],[3677,2801],[3682,2801],[3681,2809],[3704,2808],[3704,2813],[3682,2813],[3682,2813],[3677,2813]],"height":9},{"ring":[[3669,2808],[3669,2820],[3626,2821],[3626,2814],[3666,2814],[3666,2808],[3669,2808]],"height":7},{"ring":[[3684,2798],[3684,2793],[3702,2793],[3702,2798],[3698,2798],[3698,2805],[3689,2805],[3688,2798],[3684,2798]],"height":11},{"ring":[[3731,2801],[3731,2801],[3710,2802],[3710,2798],[3733,2798],[3733,2797],[3750,2797],[3750,2801],[3731,2801]],"height":15},{"ring":[[3763,2842],[3795,2841],[3795,2873],[3792,2873],[3792,2891],[3762,2891],[3763,2842]],"height":13},{"ring":[[3607,2881],[3614,2881],[3613,2928],[3607,2928],[3607,2881]],"height":12},{"ring":[[3826,3484],[3836,3484],[3852,3502],[3852,3514],[3826,3513],[3826,3484]],"height":9},{"ring":[[3836,3551],[3857,3551],[3856,3559],[3836,3559],[3836,3551]],"height":15},{"ring":[[4258,3410],[4264,3401],[4281,3412],[4275,3421],[4258,3410]],"height":15},{"ring":[[4261,3306],[4299,3306],[4300,3311],[4281,3312],[4261,3312],[4261,3306]],"height":10},{"ring":[[4261,3292],[4300,3292],[4300,3299],[4261,3299],[4261,3292]],"height":13},{"ring":[[4233,3299],[4242,3305],[4243,3302],[4258,3311],[4260,3332],[4227,3312],[4233,3299]],"height":12},{"ring":[[4239,3279],[4255,3279],[4255,3298],[4239,3298],[4239,3279]],"height":9},{"ring":[[4238,3267],[4257,3267],[4257,3273],[4238,3273],[4238,3267]],"height":14},{"ring":[[4261,3278],[4300,3278],[4300,3285],[4261,3285],[4261,3278]],"height":13},{"ring":[[4262,3238],[4262,3219],[4268,3219],[4268,3239],[4281,3239],[4281,3245],[4262,3245],[4262,3238],[4262,3238]],"height":12},{"ring":[[4238,3250],[4257,3250],[4257,3256],[4238,3256],[4238,3250]],"height":14},{"ring":[[4241,3221],[4257,3221],[4257,3241],[4241,3241],[4241,3221]],"height":8},{"ring":[[4357,3074],[4367,3071],[4372,3066],[4382,3064],[4383,3076],[4381,3093],[4367,3095],[4366,3093],[4367,3088],[4345,3091],[4344,3089],[4357,3080],[4357,3074]],"height":9},{"ring":[[4563,3167],[4571,3157],[4571,3157],[4579,3145],[4599,3145],[4598,3154],[4611,3154],[4612,3173],[4591,3174],[4591,3174],[4563,3175],[4563,3167]],"height":14},{"ring":[[4577,3251],[4597,3266],[4591,3274],[4571,3261],[4577,3251]],"height":6},{"ring":[[4355,3249],[4368,3251],[4368,3244],[4358,3244],[4358,3237],[4371,3237],[4372,3240],[4371,3255],[4355,3256],[4355,3249]],"height":11},{"ring":[[4362,3153],[4356,3142],[4363,3130],[4365,3108],[4382,3110],[4379,3141],[4367,3157],[4362,3153]],"height":7},{"ring":[[4324,3162],[4340,3162],[4340,3157],[4346,3157],[4346,3169],[4324,3168],[4324,3162]],"height":11},{"ring":[[4267,3136],[4305,3118],[4308,3125],[4269,3141],[4267,3136]],"height":14},{"ring":[[4280,3160],[4304,3161],[4303,3169],[4280,3169],[4280,3160]],"height":10},{"ring":[[4270,3179],[4272,3179],[4272,3170],[4277,3171],[4277,3179],[4295,3178],[4295,3187],[4275,3187],[4275,3200],[4295,3200],[4295,3210],[4288,3210],[4288,3207],[4277,3207],[4277,3214],[4272,3214],[4272,3206],[4270,3206],[4271,3200],[4271,3187],[4270,3179]],"height":12},{"ring":[[4281,3217],[4305,3218],[4304,3226],[4281,3226],[4281,3217]],"height":10},{"ring":[[4307,3186],[4325,3186],[4325,3203],[4307,3203],[4307,3186]],"height":13},{"ring":[[4324,3225],[4325,3219],[4346,3219],[4346,3231],[4340,3231],[4340,3226],[4324,3225]],"height":11},{"ring":[[4281,3259],[4262,3259],[4262,3253],[4300,3253],[4300,3259],[4281,3259],[4281,3259]],"height":11},{"ring":[[4280,3265],[4299,3265],[4299,3271],[4280,3271],[4280,3265]],"height":14},{"ring":[[4282,3322],[4301,3322],[4301,3328],[4282,3328],[4282,3322]],"height":14},{"ring":[[4292,3338],[4300,3343],[4295,3351],[4300,3354],[4299,3356],[4286,3347],[4292,3338]],"height":11},{"ring":[[4346,3293],[4359,3294],[4359,3289],[4367,3289],[4365,3305],[4364,3305],[4363,3331],[4357,3330],[4358,3305],[4346,3305],[4346,3293]],"height":11},{"ring":[[4350,3286],[4350,3258],[4370,3258],[4368,3286],[4350,3286]],"height":14},{"ring":[[4347,3366],[4357,3367],[4358,3340],[4362,3340],[4360,3369],[4355,3372],[4347,3371],[4346,3370],[4347,3366]],"height":13},{"ring":[[4666,3281],[4686,3281],[4687,3286],[4665,3287],[4666,3281]],"height":6},{"ring":[[4733,3183],[4754,3183],[4754,3188],[4733,3188],[4733,3183]],"height":7},{"ring":[[4690,3250],[4709,3249],[4709,3255],[4690,3256],[4690,3250]],"height":14},{"ring":[[4667,3242],[4686,3242],[4686,3247],[4667,3247],[4667,3242]],"height":9},{"ring":[[4667,3255],[4685,3255],[4686,3261],[4667,3261],[4667,3255]],"height":8},{"ring":[[4642,3252],[4657,3253],[4656,3261],[4662,3261],[4662,3281],[4650,3280],[4650,3270],[4640,3270],[4642,3252]],"height":10},{"ring":[[4612,3207],[4612,3224],[4617,3224],[4617,3233],[4591,3233],[4591,3207],[4612,3207]],"height":11},{"ring":[[4632,3209],[4653,3209],[4653,3229],[4632,3230],[4632,3209]],"height":9},{"ring":[[4655,3157],[4661,3157],[4666,3153],[4675,3152],[4675,3170],[4703,3169],[4703,3176],[4676,3176],[4655,3176],[4655,3157]],"height":10},{"ring":[[4606,3116],[4620,3128],[4614,3138],[4595,3137],[4591,3134],[4606,3116]],"height":8},{"ring":[[4655,3109],[4660,3109],[4662,3116],[4660,3119],[4657,3122],[4653,3119],[4645,3131],[4643,3129],[4629,3148],[4627,3156],[4623,3158],[4617,3153],[4655,3109]],"height":14},{"ring":[[4710,3153],[4727,3153],[4727,3172],[4710,3172],[4710,3166],[4720,3167],[4720,3161],[4711,3161],[4710,3153]],"height":6},{"ring":[[4735,3172],[4756,3172],[4756,3177],[4734,3178],[4735,3172]],"height":11},{"ring":[[4708,3136],[4727,3136],[4727,3144],[4708,3144],[4708,3136]],"height":13},{"ring":[[4616,3101],[4633,3079],[4651,3090],[4631,3113],[4616,3101]],"height":8},{"ring":[[4757,2994],[4781,2996],[4780,3001],[4757,2999],[4757,2994]],"height":12},{"ring":[[4613,2785],[4632,2786],[4632,2804],[4612,2804],[4610,2799],[4612,2799],[4612,2790],[4610,2790],[4610,2776],[4582,2776],[4582,2768],[4620,2769],[4620,2775],[4613,2776],[4613,2785]],"height":8},{"ring":[[4612,2837],[4618,2843],[4614,2846],[4619,2853],[4620,2856],[4629,2852],[4633,2864],[4614,2871],[4609,2860],[4616,2857],[4610,2849],[4605,2854],[4600,2848],[4612,2837]],"height":15},{"ring":[[4638,2821],[4660,2821],[4660,2826],[4654,2827],[4654,2836],[4638,2836],[4638,2831],[4638,2831],[4638,2821]],"height":13},{"ring":[[4540,2881],[4542,2879],[4540,2878],[4542,2876],[4544,2877],[4544,2874],[4548,2867],[4547,2866],[4548,2863],[4548,2862],[4549,2860],[4564,2866],[4572,2863],[4580,2863],[4587,2864],[4594,2871],[4597,2880],[4596,2888],[4598,2889],[4590,2899],[4580,2903],[4579,2899],[4562,2892],[4560,2891],[4559,2893],[4541,2884],[4542,2882],[4540,2881]],"height":13},{"ring":[[4545,2785],[4546,2785],[4548,2799],[4546,2799],[4546,2801],[4531,2801],[4529,2796],[4526,2796],[4527,2786],[4527,2783],[4521,2782],[4518,2772],[4534,2772],[4545,2772],[4545,2785]],"height":14},{"ring":[[4481,2790],[4495,2790],[4495,2796],[4481,2796],[4481,2798],[4468,2798],[4468,2792],[4481,2792],[4481,2790]],"height":11},{"ring":[[4450,2792],[4435,2792],[4435,2785],[4445,2785],[4445,2780],[4441,2780],[4441,2777],[4459,2777],[4459,2790],[4456,2790],[4456,2787],[4450,2787],[4450,2792]],"height":12},{"ring":[[4440,2827],[4479,2827],[4479,2836],[4479,2856],[4440,2844],[4442,2835],[4440,2827]],"height":6},{"ring":[[4467,2885],[4493,2885],[4493,2890],[4490,2890],[4490,2893],[4486,2893],[4486,2898],[4484,2898],[4482,2902],[4467,2902],[4467,2894],[4476,2894],[4476,2889],[4467,2889],[4467,2885]],"height":16},{"ring":[[4480,2932],[4482,2933],[4479,2939],[4467,2931],[4445,2925],[4442,2914],[4449,2913],[4450,2920],[4459,2922],[4458,2911],[4475,2913],[4484,2911],[4485,2918],[4474,2920],[4483,2923],[4480,2932]],"height":14},{"ring":[[4392,2884],[4413,2884],[4413,2885],[4413,2896],[4406,2896],[4406,2891],[4397,2891],[4397,2895],[4397,2902],[4400,2902],[4413,2909],[4417,2898],[4424,2900],[4419,2915],[4415,2913],[4414,2916],[4398,2909],[4391,2909],[4391,2902],[4392,2902],[4392,2895],[4395,2895],[4395,2891],[4392,2891],[4392,2884]],"height":15},{"ring":[[4284,2787],[4302,2788],[4300,2801],[4302,2801],[4302,2806],[4284,2806],[4284,2801],[4297,2801],[4297,2793],[4284,2793],[4284,2787]],"height":9},{"ring":[[4306,2801],[4309,2801],[4309,2793],[4307,2793],[4307,2788],[4322,2788],[4322,2792],[4312,2792],[4312,2801],[4322,2801],[4322,2806],[4306,2806],[4306,2801]],"height":14},{"ring":[[4330,2790],[4351,2790],[4351,2801],[4330,2802],[4330,2790]],"height":16},{"ring":[[4378,2794],[4399,2794],[4399,2782],[4388,2782],[4387,2792],[4378,2792],[4378,2782],[4386,2782],[4385,2775],[4402,2777],[4403,2779],[4406,2779],[4407,2782],[4402,2782],[4402,2794],[4409,2794],[4409,2798],[4412,2798],[4412,2801],[4378,2801],[4378,2794]],"height":11},{"ring":[[4382,2834],[4385,2834],[4385,2832],[4382,2832],[4382,2826],[4387,2826],[4381,2826],[4381,2818],[4398,2818],[4398,2820],[4412,2819],[4412,2818],[4411,2841],[4400,2841],[4404,2845],[4403,2848],[4401,2848],[4401,2853],[4405,2853],[4405,2854],[4408,2853],[4407,2874],[4405,2873],[4405,2874],[4388,2873],[4388,2875],[4385,2875],[4385,2867],[4385,2859],[4384,2859],[4384,2853],[4399,2853],[4399,2848],[4397,2848],[4399,2841],[4382,2840],[4382,2834]],"height":13},{"ring":[[4371,2728],[4371,2723],[4390,2723],[4390,2721],[4397,2721],[4397,2726],[4392,2726],[4392,2728],[4371,2728]],"height":10},{"ring":[[4371,2715],[4371,2710],[4390,2710],[4390,2708],[4397,2708],[4397,2713],[4392,2713],[4392,2715],[4371,2715]],"height":10},{"ring":[[4377,2764],[4384,2764],[4384,2760],[4399,2759],[4401,2762],[4403,2762],[4404,2766],[4384,2766],[4385,2775],[4386,2780],[4377,2780],[4377,2764]],"height":7},{"ring":[[4328,2774],[4331,2774],[4331,2766],[4328,2766],[4328,2761],[4344,2761],[4344,2766],[4334,2766],[4334,2774],[4344,2774],[4344,2779],[4328,2779],[4328,2774]],"height":11},{"ring":[[4323,2766],[4322,2766],[4322,2774],[4323,2774],[4323,2779],[4307,2779],[4306,2774],[4318,2774],[4318,2766],[4306,2766],[4306,2761],[4323,2761],[4323,2766]],"height":9},{"ring":[[4371,2701],[4371,2696],[4390,2696],[4390,2694],[4397,2694],[4397,2699],[4392,2699],[4392,2701],[4371,2701]],"height":10},{"ring":[[4504,2663],[4496,2657],[4513,2634],[4522,2640],[4504,2663]],"height":13},{"ring":[[4473,2687],[4473,2682],[4493,2682],[4493,2687],[4473,2687]],"height":8},{"ring":[[4472,2699],[4472,2694],[4493,2694],[4493,2699],[4472,2699]],"height":7},{"ring":[[4442,2689],[4442,2686],[4447,2686],[4447,2680],[4451,2680],[4451,2685],[4459,2686],[4459,2693],[4463,2693],[4463,2698],[4457,2698],[4457,2706],[4461,2706],[4461,2711],[4456,2711],[4456,2719],[4458,2719],[4458,2724],[4453,2723],[4453,2726],[4453,2731],[4455,2731],[4455,2736],[4449,2736],[4449,2738],[4428,2737],[4428,2733],[4448,2733],[4448,2726],[4432,2725],[4432,2721],[4451,2721],[4451,2718],[4451,2713],[4435,2713],[4435,2708],[4452,2709],[4452,2701],[4436,2701],[4437,2695],[4452,2695],[4452,2690],[4442,2689]],"height":12},{"ring":[[4433,2754],[4432,2750],[4446,2750],[4446,2753],[4459,2753],[4460,2769],[4458,2771],[4445,2771],[4445,2769],[4436,2769],[4436,2754],[4433,2754]],"height":11},{"ring":[[4480,2749],[4495,2749],[4495,2755],[4481,2755],[4480,2757],[4468,2757],[4468,2751],[4480,2751],[4480,2749]],"height":13},{"ring":[[4480,2776],[4494,2776],[4494,2783],[4480,2783],[4480,2785],[4468,2785],[4468,2779],[4480,2779],[4480,2776]],"height":16},{"ring":[[4481,2762],[4495,2762],[4495,2769],[4481,2769],[4481,2771],[4468,2771],[4468,2765],[4481,2765],[4481,2762]],"height":6},{"ring":[[4472,2737],[4472,2731],[4492,2731],[4492,2737],[4472,2737]],"height":15},{"ring":[[4472,2724],[4472,2719],[4492,2719],[4492,2724],[4472,2724]],"height":8},{"ring":[[4472,2712],[4472,2706],[4492,2706],[4492,2712],[4472,2712]],"height":15},{"ring":[[4506,2721],[4515,2721],[4515,2722],[4528,2721],[4528,2722],[4537,2722],[4539,2729],[4537,2729],[4537,2733],[4531,2733],[4531,2735],[4527,2736],[4513,2736],[4513,2726],[4506,2727],[4506,2721]],"height":9},{"ring":[[4499,2711],[4532,2710],[4532,2714],[4520,2714],[4520,2716],[4499,2716],[4499,2711]],"height":13},{"ring":[[4498,2702],[4498,2697],[4520,2697],[4520,2695],[4526,2695],[4526,2701],[4522,2701],[4522,2702],[4498,2702]],"height":16},{"ring":[[4515,2751],[4517,2746],[4525,2746],[4525,2744],[4541,2744],[4542,2746],[4542,2749],[4526,2748],[4525,2751],[4515,2751]],"height":7},{"ring":[[4526,2757],[4541,2757],[4542,2761],[4526,2761],[4525,2764],[4516,2763],[4517,2759],[4526,2759],[4526,2757]],"height":16},{"ring":[[4550,2744],[4570,2745],[4571,2750],[4550,2750],[4550,2744]],"height":11},{"ring":[[4550,2758],[4571,2758],[4571,2764],[4550,2763],[4550,2758]],"height":6},{"ring":[[4581,2743],[4605,2743],[4605,2761],[4583,2761],[4582,2755],[4583,2755],[4583,2748],[4581,2746],[4581,2743]],"height":6},{"ring":[[4581,2727],[4585,2727],[4584,2718],[4580,2716],[4580,2713],[4605,2713],[4606,2732],[4582,2733],[4581,2727]],"height":16},{"ring":[[4526,2653],[4539,2663],[4531,2677],[4512,2671],[4526,2653]],"height":12},{"ring":[[4572,2615],[4578,2619],[4578,2628],[4575,2637],[4565,2648],[4544,2661],[4541,2659],[4552,2631],[4559,2621],[4567,2616],[4572,2615]],"height":8},{"ring":[[4586,2563],[4592,2564],[4595,2567],[4599,2576],[4598,2584],[4588,2598],[4581,2597],[4577,2582],[4579,2570],[4586,2563]],"height":16},{"ring":[[4453,2583],[4459,2601],[4440,2613],[4450,2625],[4434,2641],[4426,2653],[4415,2680],[4399,2675],[4397,2678],[4381,2677],[4390,2649],[4403,2626],[4432,2596],[4453,2583]],"height":15},{"ring":[[4588,2498],[4594,2498],[4600,2502],[4604,2508],[4609,2519],[4607,2529],[4598,2545],[4591,2546],[4584,2546],[4577,2518],[4577,2511],[4588,2498]],"height":14},{"ring":[[4921,3156],[4921,3161],[4902,3161],[4903,3155],[4921,3156]],"height":12},{"ring":[[3607,3626],[3620,3626],[3620,3654],[3617,3657],[3607,3657],[3607,3626]],"height":11},{"ring":[[4174,3808],[4145,3803],[4153,3749],[4182,3753],[4174,3808]],"height":16},{"ring":[[4205,3750],[4197,3802],[4182,3800],[4190,3748],[4205,3750]],"height":14},{"ring":[[4227,3897],[4228,3938],[4212,3938],[4211,3897],[4227,3897]],"height":9},{"ring":[[4029,3831],[4052,3831],[4053,3881],[4029,3881],[4029,3831]],"height":13},{"ring":[[4394,3710],[4400,3734],[4366,3742],[4360,3718],[4394,3710]],"height":7},{"ring":[[4270,3738],[4267,3759],[4232,3754],[4235,3733],[4270,3738]],"height":10},{"ring":[[4293,3679],[4293,3693],[4274,3693],[4274,3679],[4293,3679]],"height":10},{"ring":[[4973,1261],[4973,1269],[4945,1270],[4945,1261],[4973,1261]],"height":9},{"ring":[[4887,1320],[4913,1321],[4913,1337],[4893,1337],[4893,1354],[4887,1353],[4887,1320]],"height":6},{"ring":[[5017,1273],[5017,1256],[5029,1256],[5029,1273],[5017,1273]],"height":7},{"ring":[[5013,1255],[5013,1262],[4996,1262],[4996,1256],[5013,1255]],"height":7},{"ring":[[4993,1256],[4993,1262],[4976,1262],[4976,1256],[4993,1256]],"height":12},{"ring":[[5082,1256],[5082,1269],[5055,1269],[5055,1256],[5082,1256]],"height":15},{"ring":[[4944,1377],[4973,1377],[4973,1383],[4944,1383],[4944,1377]],"height":13},{"ring":[[4887,1357],[4914,1357],[4914,1363],[4887,1363],[4887,1357]],"height":11},{"ring":[[4904,1446],[4922,1446],[4922,1455],[4903,1455],[4904,1446]],"height":9},{"ring":[[5286,2207],[5287,2207],[5288,2202],[5301,2206],[5300,2210],[5298,2210],[5297,2214],[5285,2210],[5286,2207]],"height":10},{"ring":[[5212,2515],[5224,2511],[5223,2509],[5237,2506],[5242,2505],[5243,2508],[5255,2509],[5252,2516],[5232,2516],[5217,2521],[5212,2515]],"height":11},{"ring":[[5197,3013],[5213,3008],[5215,3017],[5200,3022],[5197,3013]],"height":13},{"ring":[[4921,3156],[4921,3161],[4902,3161],[4903,3155],[4921,3156]],"height":12},{"ring":[[5274,3291],[5274,3292],[5285,3283],[5287,3286],[5277,3295],[5279,3297],[5262,3311],[5257,3306],[5274,3291]],"height":12}]'),xp=JSON.parse("[[[1422,1981],[1474,1993],[1520,1971],[1548,1974],[1595,2006],[1578,2145],[1578,2155],[1571,2178],[1557,2201],[1540,2234],[1534,2254],[1528,2284],[1526,2315],[1526,2322],[1296,2322],[1326,2216],[1390,2090],[1406,2058],[1422,1981]],[[2030,1355],[2026,1366],[2025,1351],[2027,1331],[2045,1319],[2053,1309],[2057,1284],[2059,1255],[2075,1237],[2105,1236],[2119,1241],[2162,1270],[2160,1272],[2171,1283],[2153,1304],[2121,1333],[2116,1331],[2082,1369],[2074,1366],[2062,1355],[2057,1339],[2042,1335],[2030,1355]],[[2024,1372],[2027,1390],[2038,1396],[2043,1401],[2031,1411],[2029,1416],[2115,1488],[2107,1506],[2107,1510],[2110,1510],[2115,1514],[2103,1528],[2131,1556],[2146,1541],[2152,1539],[2157,1544],[2160,1544],[2178,1558],[2162,1576],[2174,1589],[2169,1596],[2161,1594],[2153,1611],[2154,1622],[2147,1645],[2135,1637],[2134,1651],[2113,1661],[2096,1656],[2092,1682],[2087,1700],[2086,1701],[2079,1696],[2077,1697],[2077,1706],[2071,1724],[2064,1736],[2061,1749],[2058,1748],[2055,1756],[2058,1757],[2047,1797],[2037,1794],[2021,1785],[2019,1782],[2007,1778],[2002,1781],[1997,1794],[1991,1817],[1996,1833],[1979,1880],[1963,1880],[1947,1888],[1927,1913],[1915,1916],[1898,1901],[1896,1879],[1896,1858],[1901,1843],[1914,1839],[1928,1831],[1927,1823],[1907,1822],[1887,1793],[1896,1756],[1895,1735],[1905,1723],[1915,1723],[1936,1721],[1947,1716],[1956,1695],[1964,1684],[1976,1678],[1990,1669],[2002,1655],[2012,1639],[2009,1630],[1998,1631],[1972,1631],[1964,1636],[1951,1636],[1941,1638],[1927,1632],[1918,1633],[1916,1661],[1908,1662],[1902,1636],[1906,1623],[1900,1614],[1899,1603],[1893,1591],[1893,1585],[1903,1558],[1904,1540],[1917,1523],[1919,1506],[1924,1491],[1924,1481],[1939,1441],[1947,1432],[1983,1377],[1986,1358],[1991,1349],[2012,1337],[2008,1346],[2009,1355],[2009,1361],[2006,1366],[2006,1369],[2015,1372],[2019,1367],[2022,1362],[2024,1372]],[[1770,2322],[1767,2303],[1785,2286],[1789,2258],[1825,2234],[1836,2220],[1829,2198],[1820,2201],[1833,2178],[1850,2174],[1864,2177],[1878,2188],[1872,2222],[1882,2225],[1873,2247],[1873,2255],[1886,2261],[1881,2265],[1887,2290],[1887,2303],[1882,2314],[1887,2322],[1770,2322]],[[1573,3602],[1568,3579],[1572,3565],[1571,3544],[1568,3528],[1576,3514],[1603,3497],[1593,3453],[1607,3433],[1688,3448],[1715,3456],[1758,3494],[1765,3505],[1782,3522],[1797,3536],[1816,3552],[1832,3571],[1840,3590],[1842,3602],[1573,3602]],[[1819,2905],[1801,2931],[1792,2947],[1785,2972],[1781,3009],[1781,3039],[1783,3046],[1803,3066],[1806,3079],[1733,3079],[1718,3095],[1720,3104],[1767,3148],[1760,3166],[1728,3170],[1758,3220],[1769,3241],[1774,3259],[1751,3265],[1739,3290],[1737,3296],[1743,3306],[1748,3328],[1747,3333],[1768,3336],[1764,3356],[1758,3360],[1753,3392],[1875,3397],[1897,3480],[1791,3515],[1850,3570],[1855,3599],[1855,3602],[1573,3602],[1571,3593],[1564,3565],[1556,3541],[1555,3523],[1553,3504],[1527,3426],[1518,3408],[1513,3392],[1497,3338],[1490,3291],[1486,3266],[1480,3247],[1470,3223],[1462,3192],[1461,3175],[1461,3136],[1458,3123],[1449,3094],[1435,2999],[1422,2934],[1484,2919],[1483,2891],[1491,2891],[1491,2918],[1528,2917],[1577,2930],[1594,2907],[1601,2891],[1606,2888],[1619,2886],[1630,2890],[1632,2881],[1649,2865],[1689,2842],[1714,2831],[1819,2905]],[[1594,3361],[1585,3432],[1585,3444],[1597,3495],[1584,3507],[1570,3514],[1557,3518],[1527,3426],[1518,3408],[1513,3392],[1497,3338],[1490,3291],[1486,3266],[1480,3247],[1470,3223],[1462,3192],[1461,3175],[1461,3136],[1458,3123],[1449,3094],[1452,3078],[1461,3051],[1461,3030],[1457,3027],[1456,3024],[1459,3019],[1466,3016],[1468,3007],[1462,2996],[1467,2972],[1454,2960],[1459,2947],[1462,2929],[1466,2923],[1484,2919],[1483,2891],[1491,2891],[1491,2918],[1528,2917],[1529,2951],[1528,2972],[1513,3069],[1509,3087],[1505,3135],[1511,3221],[1516,3249],[1522,3272],[1531,3295],[1542,3313],[1552,3327],[1572,3341],[1594,3361]],[[1625,3213],[1626,3211],[1654,3178],[1661,3164],[1666,3160],[1676,3148],[1677,3147],[1678,3152],[1685,3151],[1694,3134],[1699,3129],[1708,3133],[1707,3134],[1707,3137],[1710,3141],[1719,3148],[1720,3150],[1719,3152],[1645,3221],[1623,3248],[1608,3259],[1602,3263],[1562,3279],[1555,3281],[1543,3286],[1541,3286],[1537,3279],[1533,3268],[1529,3254],[1526,3237],[1518,3165],[1517,3143],[1517,3132],[1518,3117],[1522,3096],[1525,3078],[1527,3059],[1538,2990],[1545,2991],[1550,2988],[1566,2946],[1568,2948],[1567,2952],[1569,2957],[1568,2960],[1566,2963],[1559,2982],[1554,3001],[1554,3020],[1557,3033],[1544,3034],[1539,3062],[1547,3076],[1555,3081],[1563,3084],[1566,3097],[1579,3148],[1585,3163],[1590,3167],[1587,3173],[1590,3178],[1591,3184],[1591,3189],[1579,3200],[1576,3206],[1574,3213],[1574,3222],[1579,3233],[1585,3235],[1601,3236],[1602,3236],[1617,3223],[1622,3217],[1625,3213]],[[1528,2282],[1528,2284],[1526,2315],[1528,2440],[1528,2466],[1522,2492],[1524,2506],[1530,2521],[1528,2623],[1523,2755],[1525,2857],[1528,2917],[1491,2918],[1491,2891],[1483,2891],[1484,2919],[1422,2934],[1409,2880],[1393,2837],[1367,2788],[1346,2752],[1322,2701],[1300,2628],[1292,2575],[1284,2457],[1292,2336],[1307,2282],[1528,2282]],[[1728,3170],[1758,3220],[1769,3241],[1774,3259],[1751,3265],[1739,3290],[1737,3296],[1743,3306],[1748,3328],[1746,3346],[1738,3350],[1737,3346],[1730,3348],[1722,3342],[1712,3359],[1712,3365],[1705,3368],[1703,3373],[1690,3373],[1664,3355],[1654,3363],[1647,3360],[1639,3351],[1630,3350],[1622,3319],[1630,3291],[1629,3277],[1636,3252],[1639,3246],[1642,3234],[1705,3173],[1728,3170]],[[2047,3216],[2050,3208],[2062,3199],[2066,3186],[2061,3181],[2050,3166],[2045,3144],[2070,3100],[2082,3101],[2097,3094],[2087,3073],[2110,3035],[2124,3020],[2141,2985],[2154,2990],[2159,3003],[2176,3021],[2192,3031],[2171,3075],[2167,3106],[2160,3126],[2138,3135],[2136,3155],[2161,3150],[2163,3169],[2150,3183],[2144,3196],[2153,3224],[2118,3219],[2094,3223],[2047,3216]],[[1714,2831],[1722,2808],[1703,2811],[1702,2790],[1709,2786],[1708,2775],[1715,2755],[1726,2741],[1717,2730],[1714,2721],[1734,2696],[1736,2653],[1739,2646],[1722,2635],[1723,2622],[1737,2615],[1732,2610],[1733,2606],[1738,2604],[1753,2612],[1761,2601],[1755,2595],[1759,2583],[1767,2581],[1784,2556],[1763,2543],[1754,2531],[1737,2540],[1726,2552],[1722,2539],[1737,2526],[1733,2514],[1732,2506],[1725,2504],[1706,2514],[1697,2510],[1705,2492],[1736,2492],[1743,2486],[1729,2450],[1707,2458],[1699,2465],[1683,2442],[1693,2414],[1707,2416],[1719,2393],[1736,2336],[1750,2335],[1756,2338],[1764,2350],[1775,2348],[1767,2303],[1785,2286],[1786,2282],[1885,2282],[1887,2290],[1887,2303],[1882,2314],[1888,2324],[1896,2333],[1905,2352],[1909,2364],[1916,2384],[1902,2375],[1894,2356],[1883,2370],[1907,2391],[1913,2389],[1925,2392],[1916,2411],[1913,2433],[1917,2437],[1916,2461],[1936,2462],[1943,2469],[1941,2478],[1927,2490],[1926,2500],[1931,2502],[1939,2518],[1941,2526],[1938,2536],[1922,2542],[1903,2558],[1899,2566],[1898,2574],[1899,2584],[1902,2593],[1910,2604],[1916,2606],[1924,2606],[1932,2600],[1942,2608],[1942,2613],[1936,2619],[1931,2628],[1927,2652],[1924,2661],[1930,2663],[1939,2662],[1946,2660],[1953,2654],[1962,2652],[1964,2656],[1963,2671],[1959,2688],[1953,2705],[1950,2737],[1956,2748],[1956,2783],[1937,2779],[1928,2784],[1937,2798],[1936,2807],[1941,2810],[1933,2819],[1924,2828],[1919,2828],[1915,2825],[1910,2824],[1902,2836],[1876,2838],[1867,2844],[1869,2852],[1847,2865],[1842,2877],[1836,2883],[1832,2896],[1826,2896],[1824,2893],[1819,2895],[1794,2881],[1791,2885],[1801,2899],[1800,2903],[1801,2909],[1799,2916],[1794,2920],[1790,2925],[1764,2921],[1761,2926],[1764,2939],[1774,2956],[1750,3006],[1752,3021],[1739,3065],[1731,3072],[1722,3077],[1718,3081],[1714,3080],[1660,3035],[1649,3034],[1639,3038],[1629,3047],[1618,3074],[1622,3078],[1624,3076],[1654,3100],[1646,3110],[1647,3126],[1689,3131],[1692,3134],[1692,3137],[1685,3151],[1678,3152],[1677,3147],[1676,3148],[1666,3160],[1661,3164],[1654,3178],[1646,3188],[1613,3211],[1612,3211],[1610,3212],[1609,3213],[1604,3211],[1601,3210],[1601,3207],[1598,3206],[1594,3199],[1593,3184],[1587,3173],[1590,3167],[1585,3153],[1590,3150],[1594,3142],[1593,3136],[1591,3132],[1587,3132],[1585,3136],[1578,3135],[1579,3125],[1577,3116],[1571,3112],[1566,3095],[1557,3033],[1554,3020],[1554,3001],[1559,2982],[1566,2963],[1568,2960],[1569,2957],[1567,2952],[1568,2948],[1577,2930],[1594,2907],[1601,2891],[1606,2888],[1619,2886],[1630,2890],[1632,2881],[1649,2865],[1689,2842],[1714,2831]],[[1656,3499],[1677,3504],[1689,3519],[1695,3536],[1698,3549],[1709,3566],[1722,3572],[1734,3576],[1746,3583],[1753,3598],[1754,3602],[1581,3602],[1577,3584],[1573,3542],[1575,3523],[1591,3508],[1603,3501],[1613,3500],[1628,3502],[1641,3499],[1656,3499]],[[1845,3562],[1862,3591],[1856,3706],[1876,3710],[1877,3794],[1956,3788],[1966,3831],[2022,3777],[2035,3794],[1974,3863],[2016,3971],[2069,3878],[2096,3902],[2048,4022],[2122,4123],[2156,4229],[2289,4202],[2317,4233],[2332,4281],[2338,4326],[2151,4325],[1863,4442],[1751,4428],[1657,4418],[1636,4296],[1595,4165],[1390,3671],[1351,3562],[1845,3562]],[[1628,3796],[1619,3793],[1613,3788],[1606,3773],[1605,3767],[1608,3755],[1607,3753],[1604,3749],[1602,3744],[1586,3678],[1580,3641],[1577,3618],[1568,3579],[1572,3565],[1572,3562],[1824,3562],[1832,3571],[1840,3590],[1843,3605],[1838,3646],[1826,3698],[1820,3716],[1810,3731],[1802,3741],[1792,3754],[1784,3764],[1750,3771],[1728,3774],[1647,3797],[1628,3796]],[[1841,3562],[1850,3570],[1855,3599],[1855,3630],[1842,3692],[1848,3693],[1841,3738],[1824,3788],[1830,3806],[1816,3818],[1770,3815],[1756,3807],[1738,3792],[1750,3771],[1728,3774],[1647,3797],[1628,3796],[1619,3793],[1613,3788],[1606,3773],[1605,3767],[1608,3755],[1607,3753],[1604,3749],[1602,3744],[1586,3678],[1580,3641],[1577,3618],[1571,3593],[1564,3565],[1563,3562],[1841,3562]],[[1706,3562],[1709,3566],[1722,3572],[1734,3576],[1746,3583],[1753,3598],[1755,3608],[1772,3613],[1786,3612],[1801,3606],[1814,3611],[1823,3625],[1813,3672],[1802,3696],[1790,3704],[1778,3721],[1755,3727],[1745,3720],[1736,3720],[1721,3725],[1700,3736],[1695,3766],[1659,3776],[1638,3777],[1622,3776],[1614,3768],[1597,3705],[1596,3686],[1596,3673],[1577,3584],[1575,3562],[1706,3562]],[[3463,1660],[3459,1651],[3461,1636],[3452,1626],[3447,1616],[3445,1608],[3446,1600],[3448,1592],[3453,1585],[3457,1569],[3452,1567],[3436,1542],[3447,1533],[3447,1523],[3460,1523],[3488,1528],[3496,1530],[3505,1535],[3511,1541],[3517,1537],[3527,1528],[3536,1518],[3537,1511],[3534,1503],[3523,1495],[3511,1485],[3490,1461],[3475,1435],[3559,1375],[3560,1378],[3560,1671],[3472,1672],[3463,1660]],[[3647,1382],[3626,1377],[3626,1397],[3575,1398],[3575,1384],[3577,1378],[3579,1375],[3630,1343],[3647,1335],[3647,1382]],[[2918,2322],[2918,2301],[2915,2297],[2885,2286],[2872,2271],[2848,2272],[2831,2258],[2827,2243],[2833,2217],[2829,2207],[2819,2201],[2808,2191],[2802,2178],[2798,2169],[2719,2083],[2795,2001],[2800,2005],[2908,2004],[2909,2036],[2917,2053],[2929,2062],[2950,2067],[2959,2067],[2976,2066],[2994,2050],[3013,2044],[3013,2003],[3099,2002],[3100,2031],[3111,2031],[3111,2046],[3122,2046],[3122,2102],[3136,2102],[3136,2189],[3124,2202],[3120,2209],[3117,2209],[3118,2227],[3124,2236],[3121,2241],[3123,2248],[3122,2256],[3120,2261],[3113,2262],[3108,2270],[3102,2275],[3099,2281],[3094,2283],[3085,2284],[3085,2322],[2918,2322]],[[2909,1824],[2928,1829],[2935,1831],[2940,1838],[2943,1848],[2945,1880],[2939,1882],[2914,1883],[2904,1886],[2895,1894],[2887,1897],[2867,1902],[2856,1911],[2842,1921],[2823,1926],[2808,1925],[2801,1923],[2805,1899],[2817,1874],[2839,1847],[2883,1809],[2909,1824]],[[2778,1784],[2753,1768],[2777,1774],[2790,1774],[2797,1773],[2806,1771],[2814,1767],[2827,1759],[2833,1753],[2863,1760],[2844,1791],[2818,1823],[2784,1888],[2802,1846],[2805,1826],[2802,1812],[2796,1801],[2788,1792],[2778,1784]],[[2549,1244],[2560,1217],[2571,1193],[2600,1195],[2622,1203],[2607,1239],[2584,1268],[2549,1244]],[[2492,1252],[2516,1241],[2543,1243],[2577,1267],[2569,1276],[2571,1279],[2533,1317],[2503,1299],[2492,1252]],[[3275,2318],[3285,2317],[3291,2311],[3297,2297],[3303,2289],[3310,2285],[3338,2283],[3342,2281],[3358,2271],[3384,2253],[3394,2242],[3403,2231],[3408,2228],[3414,2226],[3441,2222],[3437,2241],[3434,2266],[3434,2286],[3432,2295],[3433,2300],[3432,2313],[3436,2322],[3275,2322],[3275,2318]],[[3303,2289],[3310,2285],[3338,2283],[3342,2281],[3358,2272],[3385,2253],[3395,2242],[3404,2231],[3408,2228],[3414,2226],[3441,2223],[3437,2241],[3434,2265],[3433,2285],[3432,2295],[3432,2300],[3431,2312],[3436,2322],[3275,2322],[3276,2318],[3285,2317],[3292,2311],[3297,2297],[3303,2289]],[[3306,2077],[3307,2074],[3317,2072],[3323,2073],[3332,2076],[3339,2092],[3339,2097],[3349,2118],[3348,2126],[3340,2138],[3341,2147],[3353,2163],[3353,2169],[3347,2174],[3343,2178],[3332,2181],[3326,2176],[3322,2166],[3321,2156],[3315,2156],[3310,2151],[3306,2141],[3300,2130],[3299,2121],[3305,2117],[3306,2109],[3304,2091],[3307,2084],[3306,2077]],[[3463,1660],[3459,1651],[3461,1636],[3452,1626],[3447,1616],[3445,1608],[3446,1600],[3448,1592],[3453,1585],[3462,1556],[3457,1552],[3453,1551],[3450,1548],[3451,1542],[3455,1532],[3460,1531],[3463,1529],[3473,1529],[3498,1537],[3507,1546],[3507,1560],[3495,1588],[3498,1599],[3508,1606],[3525,1611],[3536,1620],[3539,1636],[3527,1651],[3492,1666],[3474,1666],[3463,1660]],[[3039,2600],[3039,2649],[2921,2649],[2919,2585],[2917,2561],[2915,2535],[2916,2454],[3028,2455],[3032,2523],[3036,2533],[3035,2570],[3041,2582],[3039,2600]],[[2922,2451],[2922,2399],[2918,2371],[2918,2301],[2915,2297],[2885,2286],[2882,2282],[3097,2282],[3094,2283],[3085,2284],[3085,2328],[3088,2327],[3088,2330],[3095,2332],[3101,2331],[3102,2346],[3123,2346],[3123,2387],[3117,2388],[3107,2401],[3101,2415],[3100,2429],[3100,2452],[2922,2451]],[[2922,2451],[2887,2451],[2888,2432],[2892,2426],[2887,2417],[2886,2401],[2887,2380],[2884,2361],[2883,2341],[2918,2341],[2918,2371],[2922,2400],[2922,2451]],[[3461,3436],[3448,3436],[3436,3439],[3403,3472],[3397,3489],[3394,3510],[3375,3509],[3375,3385],[3417,3311],[3422,3306],[3563,3305],[3563,3349],[3523,3351],[3514,3353],[3503,3358],[3495,3368],[3496,3383],[3494,3397],[3496,3421],[3503,3436],[3511,3448],[3526,3452],[3563,3452],[3563,3467],[3511,3468],[3496,3458],[3472,3439],[3461,3436]],[[3016,3054],[3040,3002],[3061,3012],[3068,3004],[3076,2999],[3080,2993],[3082,2986],[3102,2978],[3113,2969],[3115,2964],[3112,2961],[3081,2947],[3094,2919],[3141,2917],[3151,2979],[3152,3053],[3124,3053],[3124,3078],[3016,3122],[3016,3054]],[[2947,2701],[3003,2711],[3001,2729],[3000,2737],[3001,2751],[2996,2752],[2972,2764],[2955,2767],[2950,2767],[2949,2746],[2944,2737],[2941,2735],[2943,2711],[2947,2701]],[[3569,2511],[3570,2454],[3617,2453],[3616,2465],[3615,2471],[3606,2479],[3602,2485],[3602,2494],[3606,2501],[3595,2509],[3588,2510],[3578,2511],[3569,2511]],[[2703,3048],[2698,3045],[2685,3017],[2681,3006],[2678,2999],[2677,2964],[2702,2964],[2702,2971],[2713,2971],[2712,2985],[2777,2984],[2777,2987],[2815,2987],[2813,3035],[2812,3039],[2809,3043],[2805,3047],[2802,3048],[2703,3048]],[[3615,2471],[3616,2465],[3617,2453],[3647,2453],[3647,2483],[3623,2483],[3615,2471]],[[3127,2837],[3129,2882],[3139,2903],[3141,2917],[3121,2918],[3104,2863],[3100,2837],[3127,2837]],[[3124,3053],[3173,3054],[3172,3174],[3091,3174],[3088,3158],[3101,3156],[3097,3140],[3107,3136],[3125,3128],[3137,3121],[3140,3116],[3141,3111],[3141,3107],[3134,3089],[3130,3075],[3124,3078],[3124,3053]],[[3143,3174],[3172,3174],[3168,3288],[3132,3266],[3143,3174]],[[3017,3509],[3160,3511],[3160,3541],[3075,3545],[3017,3552],[3017,3509]],[[3178,3268],[3187,3262],[3199,3263],[3200,3281],[3205,3287],[3219,3295],[3225,3303],[3226,3312],[3218,3331],[3218,3338],[3217,3382],[3200,3381],[3198,3501],[3166,3503],[3175,3292],[3178,3268]],[[2924,3182],[2948,3181],[2933,3225],[2917,3251],[2886,3288],[2878,3305],[2882,3334],[2889,3367],[2900,3387],[2914,3401],[2936,3409],[2966,3411],[3002,3410],[3001,3427],[2964,3429],[2932,3427],[2912,3421],[2896,3410],[2880,3392],[2866,3366],[2856,3344],[2854,3326],[2859,3304],[2916,3210],[2924,3190],[2924,3182]],[[2927,3058],[2946,3058],[2945,3088],[2950,3117],[2950,3140],[2943,3140],[2943,3144],[2950,3144],[2949,3171],[2932,3171],[2931,3130],[2925,3098],[2927,3058]],[[2607,3049],[2625,3050],[2627,3072],[2629,3075],[2674,3074],[2656,3104],[2652,3107],[2647,3107],[2642,3106],[2632,3100],[2627,3095],[2617,3082],[2613,3074],[2609,3066],[2607,3049]],[[2541,3364],[2559,3363],[2561,3362],[2618,3374],[2649,3374],[2649,3364],[2647,3355],[2647,3346],[2652,3352],[2667,3349],[2708,3339],[2713,3329],[2724,3329],[2752,3320],[2753,3324],[2790,3312],[2797,3312],[2796,3332],[2808,3332],[2808,3338],[2792,3339],[2791,3341],[2785,3343],[2784,3347],[2780,3347],[2780,3362],[2779,3367],[2775,3371],[2761,3375],[2757,3377],[2736,3384],[2721,3392],[2712,3411],[2682,3418],[2618,3418],[2588,3417],[2584,3416],[2583,3404],[2569,3406],[2567,3380],[2558,3377],[2540,3385],[2541,3364]],[[3266,3392],[3266,3390],[3311,3389],[3310,3435],[3312,3438],[3344,3439],[3343,3471],[3338,3483],[3333,3486],[3329,3490],[3328,3505],[3265,3503],[3266,3392]],[[3199,2779],[3245,2778],[3246,2818],[3200,2817],[3199,2779]],[[3441,2704],[3461,2704],[3461,2731],[3464,2731],[3464,2768],[3429,2766],[3429,2740],[3441,2740],[3441,2704]],[[2722,2733],[2714,2742],[2707,2758],[2698,2765],[2690,2765],[2683,2768],[2653,2772],[2644,2769],[2621,2760],[2617,2748],[2613,2725],[2603,2723],[2604,2715],[2603,2708],[2603,2683],[2611,2665],[2611,2643],[2604,2627],[2593,2604],[2585,2599],[2573,2585],[2575,2569],[2580,2557],[2585,2551],[2588,2531],[2607,2486],[2612,2484],[2638,2482],[2648,2483],[2660,2486],[2664,2498],[2664,2511],[2662,2547],[2657,2556],[2659,2566],[2664,2571],[2667,2573],[2670,2578],[2689,2603],[2704,2628],[2714,2638],[2716,2642],[2725,2649],[2728,2675],[2728,2691],[2727,2702],[2722,2733]],[[3275,2318],[3285,2317],[3291,2311],[3297,2297],[3303,2289],[3310,2285],[3338,2283],[3341,2282],[3434,2282],[3434,2286],[3432,2295],[3433,2300],[3432,2313],[3436,2322],[3438,2330],[3439,2349],[3442,2373],[3443,2396],[3415,2395],[3409,2399],[3409,2416],[3403,2423],[3403,2450],[3310,2451],[3300,2433],[3287,2428],[3269,2358],[3269,2335],[3271,2327],[3275,2322],[3275,2318]],[[2660,2486],[2664,2498],[2664,2511],[2662,2547],[2657,2556],[2659,2566],[2664,2571],[2667,2573],[2670,2578],[2689,2603],[2704,2628],[2714,2638],[2716,2642],[2725,2649],[2728,2675],[2728,2691],[2727,2702],[2721,2733],[2714,2742],[2707,2758],[2698,2765],[2690,2765],[2683,2768],[2653,2772],[2644,2769],[2621,2760],[2617,2748],[2613,2725],[2603,2723],[2604,2715],[2603,2708],[2603,2683],[2611,2665],[2611,2643],[2604,2627],[2593,2604],[2585,2599],[2573,2585],[2575,2569],[2580,2557],[2585,2551],[2588,2531],[2607,2486],[2612,2484],[2638,2482],[2648,2483],[2660,2486]],[[3303,2289],[3310,2285],[3338,2283],[3341,2282],[3433,2282],[3433,2285],[3432,2295],[3432,2300],[3431,2312],[3436,2322],[3438,2330],[3439,2336],[3439,2342],[3442,2373],[3443,2396],[3415,2395],[3409,2399],[3408,2416],[3403,2423],[3403,2450],[3310,2451],[3300,2433],[3287,2428],[3269,2358],[3269,2335],[3271,2327],[3275,2323],[3276,2318],[3285,2317],[3292,2311],[3297,2297],[3303,2289]],[[3422,3771],[3494,3731],[3507,3725],[3522,3721],[3577,3717],[3613,3716],[3622,3717],[3636,3716],[3647,3716],[3647,3993],[3642,3995],[3631,4004],[3605,4019],[3588,4024],[3574,4026],[3526,4028],[3503,4026],[3466,4013],[3446,4001],[3415,3986],[3404,3973],[3400,3963],[3393,3942],[3389,3928],[3388,3918],[3388,3909],[3392,3883],[3410,3842],[3416,3824],[3422,3771]],[[3843,1857],[3842,1755],[3817,1673],[3800,1588],[3799,1440],[3848,1464],[3862,1477],[3877,1533],[3881,1570],[3885,1582],[3893,1632],[3900,1665],[3910,1702],[3920,1698],[3916,1720],[3917,1733],[3940,1795],[3986,1861],[3848,1863],[3843,1857]],[[3843,2322],[3844,2178],[3848,2176],[3945,2180],[3948,2183],[3933,2273],[3931,2322],[3843,2322]],[[3607,1247],[3647,1316],[3620,1330],[3607,1321],[3607,1247]],[[3783,1490],[3765,1479],[3742,1479],[3742,1463],[3732,1461],[3721,1450],[3712,1424],[3712,1404],[3705,1391],[3669,1389],[3656,1385],[3626,1377],[3626,1397],[3607,1397],[3607,1358],[3630,1343],[3650,1333],[3664,1347],[3667,1348],[3676,1347],[3669,1325],[3709,1317],[3731,1345],[3745,1370],[3761,1361],[3783,1344],[3783,1490]],[[3939,2014],[3853,2014],[3848,2012],[3847,2008],[3846,1917],[3847,1907],[3847,1878],[3851,1875],[3945,1875],[3945,1939],[3940,1989],[3939,2014]],[[3951,2164],[3877,2161],[3869,2160],[3848,2159],[3844,2156],[3843,2153],[3843,2125],[3842,2118],[3842,2069],[3843,2060],[3843,2035],[3845,2031],[3847,2031],[3933,2031],[3945,2119],[3951,2137],[3952,2162],[3951,2164]],[[3759,2246],[3786,2227],[3830,2217],[3829,2266],[3802,2266],[3786,2287],[3758,2287],[3754,2289],[3736,2269],[3758,2268],[3759,2246]],[[4747,2322],[4731,2308],[4726,2300],[4725,2292],[4732,2276],[4739,2265],[4750,2261],[4765,2261],[4765,2263],[4774,2263],[4777,2266],[4793,2259],[4809,2257],[4825,2259],[4843,2271],[4856,2257],[4861,2253],[4870,2254],[4876,2242],[4874,2233],[4749,2232],[4752,2197],[4757,2195],[4851,2195],[4866,2197],[4918,2197],[4918,2230],[4915,2234],[4887,2233],[4890,2241],[4907,2241],[4913,2245],[4918,2250],[4918,2260],[4920,2268],[4924,2274],[4927,2275],[4927,2322],[4747,2322]],[[3784,1266],[3804,1261],[3817,1263],[3821,1264],[3836,1279],[3861,1280],[3852,1259],[3863,1277],[3878,1297],[3877,1300],[3862,1301],[3846,1298],[3800,1300],[3794,1294],[3784,1266]],[[4881,1994],[4842,1975],[4827,1971],[4816,1970],[4768,1960],[4755,1961],[4751,1960],[4749,1956],[4753,1933],[4754,1907],[4761,1896],[4766,1894],[4777,1894],[4788,1901],[4799,1908],[4809,1912],[4820,1915],[4834,1913],[4840,1908],[4845,1897],[4852,1886],[4857,1882],[4877,1872],[4886,1871],[4893,1868],[4898,1873],[4899,1880],[4900,1933],[4899,1949],[4895,1962],[4881,1994]],[[3899,1213],[3893,1209],[3888,1201],[3857,1142],[3844,1109],[3838,1090],[3833,1071],[3827,1032],[3826,1012],[3827,1002],[4092,1002],[4092,1018],[4088,1040],[4072,1046],[4086,1056],[4087,1061],[4093,1067],[4105,1090],[4111,1089],[4119,1105],[4122,1122],[4123,1141],[4121,1161],[4112,1173],[4094,1188],[4072,1202],[4052,1208],[4033,1205],[3987,1207],[3958,1218],[3906,1215],[3899,1213]],[[4787,1685],[4801,1690],[4809,1696],[4817,1710],[4820,1713],[4823,1717],[4827,1724],[4828,1728],[4816,1731],[4810,1735],[4793,1740],[4791,1746],[4795,1754],[4804,1766],[4802,1776],[4800,1781],[4795,1788],[4795,1792],[4803,1795],[4794,1806],[4791,1812],[4789,1823],[4789,1832],[4786,1838],[4772,1843],[4762,1846],[4753,1847],[4743,1851],[4738,1849],[4723,1836],[4718,1830],[4697,1799],[4692,1797],[4683,1796],[4678,1791],[4687,1776],[4715,1738],[4724,1741],[4729,1738],[4730,1732],[4738,1730],[4742,1725],[4744,1718],[4734,1715],[4733,1710],[4741,1696],[4743,1696],[4748,1698],[4755,1699],[4761,1698],[4769,1696],[4777,1691],[4781,1686],[4787,1685]],[[4758,1652],[4785,1652],[4796,1648],[4811,1639],[4827,1636],[4846,1636],[4859,1640],[4872,1645],[4900,1649],[4913,1655],[4926,1662],[4927,1663],[4927,1745],[4926,1745],[4916,1740],[4915,1730],[4918,1718],[4912,1711],[4870,1730],[4867,1734],[4860,1727],[4855,1717],[4854,1709],[4862,1697],[4862,1692],[4853,1698],[4847,1698],[4838,1688],[4807,1687],[4783,1677],[4767,1691],[4762,1694],[4755,1692],[4747,1691],[4748,1676],[4752,1668],[4753,1655],[4758,1652]],[[4927,1761],[4927,1823],[4915,1826],[4909,1816],[4893,1811],[4887,1802],[4886,1787],[4892,1774],[4902,1764],[4910,1761],[4926,1761],[4927,1761]],[[4630,2317],[4635,2245],[4665,2243],[4675,2246],[4676,2253],[4678,2257],[4677,2261],[4678,2264],[4686,2263],[4693,2256],[4702,2255],[4709,2266],[4714,2279],[4721,2280],[4725,2284],[4725,2292],[4726,2300],[4731,2308],[4747,2322],[4630,2322],[4630,2317]],[[3842,2441],[3843,2282],[3932,2282],[3931,2323],[3960,2442],[3959,2446],[3957,2448],[3848,2449],[3842,2441]],[[3905,2459],[3964,2460],[3994,2572],[3997,2594],[3997,2606],[3999,2614],[3999,2631],[4002,2638],[4007,2646],[4013,2651],[4021,2655],[4030,2657],[4032,2661],[4025,2743],[3961,2715],[3948,2700],[3941,2678],[3943,2595],[3941,2551],[3909,2474],[3905,2459]],[[4050,2671],[4052,2672],[4051,2686],[4129,2724],[4129,2744],[4133,2746],[4131,2782],[4115,2773],[4096,2769],[4060,2752],[4055,2750],[4043,2750],[4050,2671]],[[4498,2913],[4513,2910],[4517,2910],[4520,2911],[4523,2913],[4527,2924],[4534,2936],[4542,2944],[4530,2966],[4486,2949],[4498,2913]],[[3607,2453],[3617,2453],[3616,2465],[3615,2471],[3607,2478],[3607,2453]],[[3615,2471],[3616,2465],[3617,2453],[3669,2453],[3693,2484],[3623,2483],[3615,2471]],[[3790,2282],[3786,2287],[3758,2287],[3754,2289],[3747,2282],[3790,2282]],[[4641,2464],[4632,2462],[4636,2456],[4644,2451],[4658,2449],[4663,2447],[4669,2444],[4686,2429],[4700,2424],[4700,2421],[4704,2420],[4712,2421],[4712,2420],[4710,2413],[4709,2404],[4710,2398],[4712,2391],[4724,2374],[4735,2366],[4746,2360],[4751,2355],[4754,2348],[4754,2340],[4752,2332],[4748,2323],[4731,2308],[4726,2300],[4725,2292],[4730,2282],[4927,2282],[4927,2466],[4641,2464]],[[4304,2902],[4373,2926],[4378,2929],[4388,2965],[4390,2988],[4370,2989],[4367,2973],[4354,2964],[4338,2957],[4328,2953],[4294,2931],[4304,2902]],[[4314,3181],[4305,3181],[4305,3205],[4307,3207],[4324,3207],[4325,3227],[4339,3227],[4339,3231],[4346,3232],[4346,3217],[4355,3217],[4354,3239],[4353,3245],[4349,3249],[4343,3251],[4312,3251],[4302,3249],[4288,3239],[4280,3232],[4280,3226],[4305,3226],[4305,3217],[4302,3214],[4299,3209],[4297,3202],[4297,3193],[4297,3184],[4302,3175],[4307,3171],[4313,3170],[4324,3162],[4324,3168],[4325,3171],[4325,3182],[4314,3181]],[[4268,3159],[4257,3151],[4255,3145],[4259,3141],[4265,3136],[4268,3142],[4282,3137],[4285,3141],[4319,3123],[4338,3122],[4340,3135],[4349,3138],[4366,3158],[4362,3181],[4356,3181],[4357,3171],[4349,3170],[4349,3156],[4338,3156],[4338,3161],[4324,3161],[4313,3169],[4303,3169],[4304,3161],[4279,3160],[4279,3169],[4269,3169],[4272,3162],[4268,3159]],[[4152,3539],[4184,3539],[4283,3543],[4329,3549],[4328,3556],[4316,3571],[4310,3573],[4295,3602],[4147,3602],[4141,3592],[4152,3539]],[[4237,3214],[4236,3180],[4240,3165],[4248,3151],[4255,3145],[4257,3151],[4271,3161],[4264,3176],[4264,3194],[4268,3215],[4237,3214]],[[4359,3028],[4350,3041],[4315,3055],[4296,3065],[4282,3079],[4266,3086],[4255,3101],[4237,3113],[4219,3120],[4198,3119],[4187,3135],[4172,3144],[4151,3129],[4145,3103],[4144,3084],[4156,3065],[4155,3049],[4146,3033],[4150,3021],[4160,3015],[4162,3006],[4181,2998],[4194,2987],[4205,2952],[4229,2930],[4260,2926],[4291,2934],[4294,2931],[4328,2953],[4338,2957],[4354,2964],[4367,2973],[4370,2986],[4370,3006],[4359,3028]],[[4650,3296],[4664,3299],[4683,3298],[4696,3305],[4697,3324],[4692,3340],[4677,3354],[4669,3368],[4665,3386],[4645,3406],[4615,3413],[4612,3424],[4623,3431],[4620,3439],[4597,3443],[4579,3427],[4564,3408],[4561,3392],[4574,3370],[4610,3348],[4614,3334],[4615,3318],[4624,3310],[4642,3299],[4650,3296]],[[4654,3419],[4678,3407],[4698,3410],[4724,3411],[4745,3433],[4745,3468],[4741,3485],[4726,3496],[4691,3492],[4660,3504],[4635,3505],[4636,3484],[4642,3458],[4637,3446],[4640,3431],[4645,3424],[4654,3419]],[[4864,3389],[4887,3397],[4901,3409],[4907,3419],[4914,3426],[4913,3438],[4896,3450],[4888,3465],[4878,3475],[4871,3462],[4857,3454],[4857,3464],[4864,3489],[4860,3504],[4842,3507],[4822,3503],[4820,3490],[4823,3473],[4822,3455],[4828,3440],[4838,3435],[4845,3416],[4851,3413],[4864,3415],[4869,3407],[4865,3401],[4862,3394],[4864,3389]],[[4840,3112],[4871,3116],[4877,3131],[4894,3156],[4897,3185],[4908,3172],[4922,3172],[4927,3174],[4927,3253],[4918,3253],[4907,3247],[4897,3251],[4884,3276],[4873,3278],[4843,3278],[4823,3282],[4804,3284],[4797,3286],[4778,3284],[4781,3271],[4736,3265],[4733,3275],[4723,3276],[4715,3268],[4712,3255],[4714,3245],[4734,3216],[4747,3209],[4752,3201],[4754,3190],[4756,3177],[4761,3171],[4768,3168],[4790,3170],[4790,3148],[4791,3138],[4794,3130],[4804,3126],[4816,3125],[4818,3123],[4820,3109],[4840,3112]],[[4840,3110],[4842,3095],[4842,3083],[4845,3073],[4852,3063],[4861,3052],[4894,3025],[4903,3026],[4907,3036],[4912,3040],[4917,3043],[4926,3038],[4927,3038],[4927,3102],[4912,3119],[4840,3110]],[[4386,2924],[4415,2932],[4419,2943],[4420,2949],[4445,2959],[4445,2963],[4444,2973],[4445,2979],[4443,2988],[4441,2998],[4435,3005],[4418,3005],[4416,2998],[4398,2996],[4397,2981],[4395,2961],[4386,2924]],[[4630,2317],[4633,2282],[4723,2282],[4725,2284],[4725,2292],[4726,2300],[4731,2308],[4748,2323],[4754,2339],[4754,2348],[4751,2355],[4746,2360],[4735,2366],[4724,2374],[4717,2385],[4701,2388],[4693,2393],[4678,2390],[4666,2383],[4665,2373],[4656,2366],[4642,2361],[4633,2355],[4631,2344],[4630,2332],[4630,2317]],[[4747,2601],[4755,2606],[4761,2621],[4772,2624],[4783,2618],[4778,2597],[4790,2593],[4809,2598],[4828,2613],[4843,2621],[4862,2609],[4867,2591],[4861,2570],[4899,2541],[4909,2531],[4917,2521],[4924,2521],[4924,2532],[4927,2541],[4927,2605],[4902,2611],[4887,2618],[4873,2618],[4870,2624],[4878,2635],[4901,2643],[4920,2657],[4926,2676],[4919,2691],[4903,2699],[4880,2702],[4866,2683],[4849,2665],[4839,2650],[4832,2655],[4814,2663],[4811,2678],[4811,2694],[4804,2710],[4772,2734],[4758,2744],[4715,2745],[4700,2750],[4692,2760],[4688,2776],[4678,2785],[4663,2793],[4654,2796],[4635,2763],[4617,2711],[4627,2695],[4651,2693],[4685,2681],[4710,2667],[4723,2649],[4747,2601]],[[4768,3602],[4769,3598],[4782,3584],[4790,3573],[4790,3558],[4789,3550],[4791,3540],[4823,3538],[4825,3545],[4832,3554],[4847,3555],[4867,3551],[4887,3588],[4893,3597],[4896,3602],[4768,3602]],[[4751,3602],[4699,3602],[4699,3598],[4689,3589],[4695,3577],[4709,3573],[4747,3579],[4746,3594],[4751,3602]],[[3607,3716],[3613,3716],[3622,3717],[3636,3716],[3663,3716],[3770,3717],[3800,3718],[3800,3761],[3802,3773],[3805,3826],[3804,3837],[3793,3887],[3779,3941],[3769,3963],[3756,3967],[3715,3969],[3697,3971],[3680,3976],[3664,3984],[3654,3990],[3642,3995],[3631,4004],[3607,4018],[3607,3716]],[[4323,3562],[4316,3571],[4310,3573],[4273,3645],[4265,3646],[4247,3676],[4238,3673],[4237,3663],[4240,3657],[4246,3656],[4256,3642],[4251,3628],[4247,3626],[4242,3630],[4244,3636],[4229,3652],[4222,3686],[4208,3696],[4172,3693],[4158,3666],[4152,3642],[4151,3610],[4141,3592],[4147,3562],[4323,3562]],[[4872,3562],[4887,3588],[4893,3597],[4919,3645],[4916,3676],[4907,3704],[4898,3713],[4894,3746],[4888,3736],[4866,3753],[4862,3764],[4882,3764],[4898,3770],[4906,3781],[4908,3805],[4896,3812],[4849,3791],[4832,3759],[4804,3742],[4786,3725],[4767,3712],[4761,3728],[4758,3741],[4752,3761],[4740,3762],[4737,3755],[4722,3756],[4715,3766],[4698,3767],[4686,3755],[4672,3741],[4648,3734],[4621,3729],[4605,3716],[4597,3701],[4591,3680],[4600,3669],[4622,3644],[4639,3630],[4652,3633],[4672,3620],[4679,3610],[4686,3606],[4699,3609],[4699,3598],[4689,3589],[4695,3577],[4709,3573],[4747,3579],[4746,3594],[4753,3607],[4753,3619],[4766,3633],[4775,3635],[4768,3623],[4765,3607],[4769,3598],[4782,3584],[4790,3573],[4790,3562],[4872,3562]],[[4887,2197],[4918,2197],[4918,2230],[4915,2234],[4887,2233],[4890,2241],[4907,2241],[4913,2245],[4918,2250],[4918,2260],[4920,2268],[4924,2274],[4931,2277],[4954,2277],[4969,2276],[4986,2280],[4988,2321],[4988,2322],[4887,2322],[4887,2197]],[[4887,1871],[4893,1868],[4898,1873],[4899,1880],[4900,1933],[4899,1949],[4895,1962],[4887,1982],[4887,1871]],[[4887,1647],[4900,1649],[4913,1655],[4926,1662],[4937,1671],[4955,1679],[4959,1677],[4959,1672],[4966,1666],[4972,1671],[4974,1681],[4984,1703],[4994,1710],[5003,1720],[5007,1731],[5012,1771],[5018,1787],[5012,1802],[4996,1803],[4983,1796],[4969,1795],[4948,1803],[4940,1819],[4915,1826],[4909,1816],[4893,1811],[4887,1802],[4887,1785],[4892,1774],[4902,1764],[4910,1761],[4926,1761],[4934,1754],[4940,1746],[4926,1745],[4916,1740],[4915,1730],[4918,1718],[4912,1711],[4887,1722],[4887,1647]],[[4978,1875],[4976,1870],[4976,1859],[4977,1853],[4986,1840],[4985,1831],[4988,1825],[5001,1821],[5012,1823],[5020,1827],[5025,1833],[5053,1849],[5067,1856],[5066,1867],[5065,1893],[5060,1905],[5055,1915],[5045,1921],[5020,1929],[5013,1933],[5002,1933],[4992,1927],[4986,1901],[4986,1889],[4978,1875]],[[4986,2282],[4988,2321],[4992,2329],[4998,2335],[5015,2345],[5023,2353],[5026,2361],[5025,2368],[5021,2377],[4996,2406],[4989,2415],[4989,2421],[4992,2428],[4997,2433],[5004,2438],[5011,2445],[5013,2454],[5012,2467],[4887,2466],[4887,2282],[4986,2282]],[[5345,3027],[5412,3044],[5464,3074],[5499,3075],[5503,3096],[5487,3106],[5449,3101],[5423,3089],[5399,3076],[5330,3054],[5345,3027]],[[4983,3515],[5022,3508],[5006,3566],[4982,3563],[4983,3515]],[[4887,2551],[4899,2541],[4909,2531],[4917,2521],[4924,2521],[4924,2532],[4928,2549],[4935,2562],[4945,2575],[4948,2586],[4941,2598],[4928,2605],[4902,2611],[4887,2618],[4887,2618],[4887,2551]],[[4887,2638],[4901,2643],[4920,2657],[4926,2676],[4919,2691],[4903,2699],[4887,2701],[4887,2638]],[[4887,3031],[4894,3025],[4903,3026],[4907,3036],[4912,3040],[4917,3043],[4926,3038],[4943,3037],[4948,3030],[4950,3011],[4971,2984],[4984,2977],[4995,2979],[4997,2982],[4996,3000],[4994,3012],[4999,3016],[4995,3028],[4993,3037],[4990,3042],[4986,3056],[4992,3065],[4991,3070],[4984,3077],[4959,3089],[4956,3099],[4944,3104],[4937,3102],[4936,3096],[4929,3099],[4912,3119],[4887,3116],[4887,3031]],[[4887,3146],[4894,3156],[4897,3185],[4908,3172],[4922,3172],[4934,3177],[4937,3186],[4935,3199],[4929,3207],[4929,3217],[4933,3228],[4929,3241],[4927,3252],[4918,3253],[4907,3247],[4897,3251],[4887,3271],[4887,3146]],[[4887,3396],[4887,3397],[4901,3409],[4907,3419],[4914,3426],[4913,3438],[4896,3450],[4888,3465],[4887,3467],[4887,3396]],[[5154,3478],[5160,3476],[5217,3509],[5219,3526],[5219,3533],[5214,3536],[5213,3544],[5216,3547],[5222,3546],[5229,3551],[5230,3560],[5251,3593],[5249,3602],[5243,3602],[5226,3590],[5213,3602],[5199,3602],[5177,3592],[5175,3602],[4961,3602],[4960,3592],[4977,3574],[5013,3568],[5023,3523],[5031,3500],[5067,3484],[5098,3468],[5114,3465],[5134,3469],[5154,3478]],[[5209,3411],[5212,3452],[5117,3445],[5079,3448],[5080,3455],[5069,3457],[5063,3446],[5047,3442],[5026,3455],[5032,3472],[5021,3478],[5003,3484],[4986,3489],[4968,3491],[4966,3466],[4975,3441],[4976,3417],[4983,3401],[4983,3385],[4989,3373],[5000,3364],[5019,3357],[5035,3349],[5035,3336],[5020,3338],[5012,3321],[5001,3316],[4995,3314],[5004,3286],[5005,3281],[5000,3276],[4991,3276],[4975,3275],[4967,3273],[4957,3265],[4947,3259],[4950,3234],[4964,3228],[4964,3215],[4962,3203],[4962,3195],[4975,3174],[4979,3166],[5007,3151],[5015,3141],[5022,3135],[5031,3132],[5039,3133],[5051,3140],[5058,3141],[5061,3136],[5058,3127],[5051,3116],[5051,3107],[5052,3102],[5061,3094],[5066,3094],[5070,3099],[5070,3105],[5075,3113],[5084,3111],[5092,3106],[5120,3104],[5128,3098],[5141,3091],[5154,3088],[5183,3109],[5190,3143],[5209,3142],[5211,3149],[5202,3155],[5190,3157],[5191,3163],[5187,3171],[5180,3180],[5170,3184],[5161,3199],[5182,3225],[5188,3237],[5190,3244],[5189,3251],[5183,3258],[5174,3261],[5161,3271],[5161,3278],[5167,3290],[5183,3290],[5185,3301],[5185,3331],[5177,3345],[5166,3353],[5140,3369],[5139,3377],[5144,3384],[5152,3385],[5164,3384],[5178,3376],[5184,3367],[5196,3363],[5207,3366],[5209,3404],[5209,3411]],[[5007,3562],[5006,3566],[4982,3563],[4982,3562],[5007,3562]],[[4887,3588],[4893,3597],[4919,3645],[4916,3676],[4907,3704],[4898,3713],[4894,3746],[4888,3736],[4887,3737],[4887,3588]],[[4887,3766],[4898,3770],[4906,3781],[4908,3805],[4896,3812],[4887,3808],[4887,3766]],[[5232,3562],[5251,3593],[5249,3606],[5226,3590],[5209,3606],[5177,3592],[5174,3605],[5148,3620],[5159,3651],[5202,3635],[5214,3637],[5221,3651],[5244,3643],[5255,3627],[5270,3626],[5282,3644],[5282,3662],[5273,3670],[5254,3675],[5241,3673],[5222,3673],[5215,3665],[5202,3657],[5191,3664],[5186,3679],[5185,3694],[5208,3710],[5221,3709],[5232,3705],[5239,3697],[5247,3692],[5258,3697],[5266,3705],[5267,3716],[5261,3721],[5266,3736],[5270,3749],[5286,3771],[5293,3810],[5297,3837],[5294,3853],[5273,3858],[5263,3866],[5260,3877],[5254,3891],[5242,3888],[5224,3893],[5215,3891],[5205,3900],[5190,3880],[5191,3864],[5185,3847],[5181,3825],[5175,3819],[5167,3826],[5165,3836],[5163,3853],[5175,3874],[5179,3892],[5196,3915],[5200,3941],[5206,3957],[5168,3972],[5147,3981],[5130,3991],[5120,3986],[5113,3979],[5093,3972],[5080,3961],[5074,3931],[5082,3921],[5098,3914],[5108,3907],[5110,3899],[5107,3889],[5097,3887],[5078,3897],[5064,3910],[5054,3931],[5040,3947],[5035,3964],[5008,3969],[4978,3945],[4973,3929],[4974,3910],[4980,3899],[5011,3894],[5018,3884],[5016,3862],[5006,3860],[4990,3864],[4984,3857],[4984,3851],[4977,3850],[4972,3855],[4970,3850],[4970,3847],[4962,3835],[4971,3811],[4972,3793],[4972,3764],[4980,3753],[4983,3724],[4992,3708],[4987,3682],[4971,3673],[4962,3638],[4960,3592],[4977,3574],[5013,3568],[5014,3562],[5232,3562]]]"),vp={buildings:_p,parks:xp},Mp={class:"zoom-tools"},Sp={class:"playback"},yp=["aria-label"],Ep={class:"playbody"},Tp={class:"playtitle"},bp={key:0,class:"red"},Ap=["min","max"],wp={__name:"Playback",props:["plan","selected"],emits:["unsupported","select"],setup(i,{emit:t}){const e=i,n=t,r=kr(),s=kr(!1),a=kr(oi),o=rs(()=>[{id:"depot",arrival:oi,end:oi},...e.plan.stops].map(m=>({...m,name:ho(m.id),xy:Il(m.id)}))),c=rs(()=>e.plan.stops.map((m,h)=>Nl(o.value[h].id,m.id))),l=rs(()=>{const m=e.plan.stops,h=m.findIndex(C=>a.value<C.end),T=h===-1?m.length-1:h,M=m[T],_=a.value-o.value[T].end,R=Math.min(1,Math.max(0,_/M.minutes)),b=h===-1?"巡检结束":(R<1?"前往":"作业中 · ")+ho(M.id);return{leg:T,fraction:R,stop:M,title:b}});let d,f;function u(){cancelAnimationFrame(d),s.value=!1}function p(m){a.value=Math.min(e.plan.end,a.value+Math.min(250,m-f)*.01),f=m,a.value>=e.plan.end?u():d=requestAnimationFrame(p)}function g(){if(s.value)return u();a.value>=e.plan.end&&(a.value=oi),s.value=!0,f=performance.now(),d=requestAnimationFrame(p)}function v(){u(),a.value=oi}return bi(()=>e.plan,v),bi(()=>e.selected,m=>{if(!m)return;const h=o.value.find(T=>T.id===m);h&&(u(),a.value=h.arrival)}),Rl(u),(m,h)=>(Ye(),Pn(Hs,null,[Ln(gp,{ref_key:"scene",ref:r,"map-url":ve(Pl),"map-size":ve(Cl),features:ve(vp),nodes:o.value,paths:c.value,leg:l.value.leg,fraction:l.value.fraction,"show-controls":!1,selected:i.selected,onSelect:h[0]||(h[0]=T=>n("select",T)),onUnsupported:h[1]||(h[1]=T=>n("unsupported"))},null,8,["map-url","map-size","features","nodes","paths","leg","fraction","selected"]),xe("div",Mp,[xe("button",{title:"放大","aria-label":"放大",onClick:h[2]||(h[2]=T=>r.value.change(1.3))},[Ln(ve(R2))]),xe("button",{title:"缩小","aria-label":"缩小",onClick:h[3]||(h[3]=T=>r.value.change(.77))},[Ln(ve(C2))]),xe("button",{"aria-label":"全程视图",title:"全程视图",onClick:h[4]||(h[4]=T=>r.value.fit())},[Ln(ve(P2))])]),xe("div",Sp,[xe("button",{class:"play","aria-label":s.value?"暂停推演":"播放推演",onClick:g},[s.value?(Ye(),Zr(ve(Fl),{key:0,size:16,fill:"currentColor"})):(Ye(),Zr(ve(Ol),{key:1,size:16,fill:"currentColor"}))],8,yp),xe("div",Ep,[xe("div",Tp,[xe("b",null,Kn(ve(D2)(Math.floor(a.value))),1),Vs(" "+Kn(l.value.title)+" ",1),l.value.stop.late?(Ye(),Pn("strong",bp,"晚 "+Kn(l.value.stop.late)+" 分钟",1)):ks("",!0)]),Dl(xe("input",{"onUpdate:modelValue":h[5]||(h[5]=T=>a.value=T),type:"range","aria-label":"推演时间",min:ve(oi),max:i.plan.end,step:".01",onInput:u},null,40,Ap),[[Ll,a.value,void 0,{number:!0}]])]),xe("button",{"aria-label":"从头开始",title:"从头开始",onClick:v},[Ln(ve(Ul))])])],64))}},Cp=pl(wp,[["__scopeId","data-v-2d188c62"]]);export{Cp as default};
